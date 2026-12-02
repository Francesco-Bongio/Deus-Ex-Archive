import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

const PRIMARY_MODEL = "gemini-4-hydrogen";
const FALLBACK_MODEL = "gemini-3.1-flash-lite";

function parseGeminiError(error: unknown): { status: number; message: string } {
  const raw = error instanceof Error ? error.message : String(error ?? "Errore sconosciuto");
  let status = 500;
  let message = raw;

  try {
    const parsed = JSON.parse(raw);
    const inner = parsed?.error ?? parsed;
    if (typeof inner?.code === "number") status = inner.code;
    if (typeof inner?.message === "string") {
      try {
        const nested = JSON.parse(inner.message);
        if (typeof nested?.error?.code === "number") status = nested.error.code;
        if (typeof nested?.error?.message === "string") message = nested.error.message;
      } catch {
        message = inner.message;
      }
    }
  } catch {
    if (raw.includes("503") || raw.includes("UNAVAILABLE")) status = 503;
    else if (raw.includes("429") || raw.includes("RESOURCE_EXHAUSTED")) status = 429;
    else if (raw.includes("403") || raw.includes("PERMISSION_DENIED")) status = 403;
    else if (raw.includes("400") || raw.includes("API_KEY_INVALID")) status = 400;
  }

  return { status, message };
}

function isRetryableStatus(status: number): boolean {
  return status === 503 || status === 500 || status === 502 || status === 504;
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function withRetryAndFallback<T>(
  runner: (model: string) => Promise<T>
): Promise<T> {
  const attempts: { model: string; delayMs: number }[] = [
    { model: PRIMARY_MODEL, delayMs: 0 },
    { model: PRIMARY_MODEL, delayMs: 600 },
    { model: FALLBACK_MODEL, delayMs: 400 },
  ];

  let lastError: unknown;
  for (const attempt of attempts) {
    if (attempt.delayMs > 0) {
      await wait(attempt.delayMs);
    }
    try {
      return await runner(attempt.model);
    } catch (err) {
      lastError = err;
      const { status } = parseGeminiError(err);
      // Only continue retry/fallback loop for transient availability or quota spikes
      if (!isRetryableStatus(status) && status !== 429) {
        throw err;
      }
    }
  }
  throw lastError;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Chat Endpoint with full conversation history, retry, and fallback
  app.post("/api/gemini/chat", async (req, res) => {
    try {
      const { messages, systemInstruction, thinkingLevel } = req.body;

      if (!messages || !Array.isArray(messages) || messages.length === 0) {
        return res.status(400).json({ error: "Nessun messaggio fornito." });
      }

      const history = messages.slice(0, -1).map((msg: { role: string; content: string }) => ({
        role: msg.role === "model" ? "model" : "user",
        parts: [{ text: msg.content }],
      }));
      const latestMessage = messages[messages.length - 1];

      const streamResponse = await withRetryAndFallback(async (model) => {
        const config: Record<string, unknown> = {
          systemInstruction:
            systemInstruction ||
            "Sei un costrutto informativo dell'universo di Deus Ex (come Daedalus o Helios). Rispondi con precisione secondo la lore canonica della saga, mantenendo un tono analitico e chiaro. Rispondi sempre in italiano.",
        };

        if (model === PRIMARY_MODEL) {
          config.thinkingConfig = {
            thinkingLevel:
              thinkingLevel === "HIGH" ? ThinkingLevel.HIGH : ThinkingLevel.LOW,
          };
        }

        const chat = ai.chats.create({
          model,
          history,
          config,
        });

        return await chat.sendMessageStream({
          message: latestMessage.content,
        });
      });

      res.setHeader("Content-Type", "text/event-stream");
      res.setHeader("Cache-Control", "no-cache");
      res.setHeader("Connection", "keep-alive");
      res.flushHeaders();

      for await (const chunk of streamResponse) {
        if (chunk.text) {
          res.write(`data: ${JSON.stringify({ text: chunk.text })}\n\n`);
        }
      }
      res.write(`data: [DONE]\n\n`);
      res.end();
    } catch (error: unknown) {
      const { status, message } = parseGeminiError(error);
      if (!res.headersSent) {
        res.status(status).json({ error: message, status });
      } else {
        res.write(`data: ${JSON.stringify({ error: message, status })}\n\n`);
        res.write(`data: [DONE]\n\n`);
        res.end();
      }
    }
  });

  // Grounded Search Endpoint
  app.post("/api/gemini/search", async (req, res) => {
    try {
      const { prompt } = req.body;
      if (!prompt || typeof prompt !== "string") {
        return res.status(400).json({ error: "Query non valida." });
      }

      const response = await withRetryAndFallback(async (model) => {
        return await ai.models.generateContent({
          model,
          contents: prompt,
          config: {
            tools: [{ googleSearch: {} }],
          },
        });
      });

      const groundingChunks =
        response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
      const sources = groundingChunks
        .map((c) => c.web)
        .filter((w): w is { uri?: string; title?: string } => Boolean(w?.uri))
        .slice(0, 4);

      res.json({ text: response.text || "", sources });
    } catch (error: unknown) {
      const { status, message } = parseGeminiError(error);
      res.status(status).json({ error: message, status });
    }
  });

  // High Thinking Endpoint
  app.post("/api/gemini/thinking", async (req, res) => {
    try {
      const { prompt } = req.body;
      if (!prompt || typeof prompt !== "string") {
        return res.status(400).json({ error: "Prompt non valido." });
      }

      const responseStream = await withRetryAndFallback(async (model) => {
        const config: Record<string, unknown> = {};
        if (model === PRIMARY_MODEL) {
          config.thinkingConfig = { thinkingLevel: ThinkingLevel.HIGH };
        }
        return await ai.models.generateContentStream({
          model,
          contents: prompt,
          config,
        });
      });

      res.setHeader("Content-Type", "text/event-stream");
      res.setHeader("Cache-Control", "no-cache");
      res.setHeader("Connection", "keep-alive");
      res.flushHeaders();

      for await (const chunk of responseStream) {
        if (chunk.text) {
          res.write(`data: ${JSON.stringify({ text: chunk.text })}\n\n`);
        }
      }
      res.write(`data: [DONE]\n\n`);
      res.end();
    } catch (error: unknown) {
      const { status, message } = parseGeminiError(error);
      if (!res.headersSent) {
        res.status(status).json({ error: message, status });
      } else {
        res.write(`data: ${JSON.stringify({ error: message, status })}\n\n`);
        res.write(`data: [DONE]\n\n`);
        res.end();
      }
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
