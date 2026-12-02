# Deus Ex Archive — Enciclopedia Interattiva del Transumanesimo (1118–2072)

Applicazione web full-stack in italiano dedicata alla storia, alla geopolitica occulta, ai personaggi e alle tecnologie dell'universo **Deus Ex** (*Human Revolution*, *Mankind Divided*, *Deus Ex*, *Invisible War* e opere transmediali correlate).

---

## Funzionalità e Sezioni del Sito

### 1. Mappa Geopolitica Interattiva (`/`)
- **Planisfero vettoriale locale**: renderizzato interamente nel browser tramite `d3-geo`, `topojson-client` e dati geografici `world-atlas/countries-110m.json` senza dipendenze da CDN esterne.
- **Navigazione e filtri**: controlli di zoom, trascinamento (pan), reset vista e filtri per era (`2027`, `2029`, `2052`, `2072`), oltre a barra di ricerca integrata.
- **Dossier e Rete Aquinas**: cliccando sui nodi della mappa si apre il pannello contestuale della località (fazione dominante, livello di minaccia, figure chiave, rotte collegate) con il pulsante **Approfondisci su Rete Aquinas** per ottenere un report esteso via AI o fallback istantaneo sull'archivio locale.

### 2. Personaggi (`/characters`)
- **26 dossier completi** dedicati a protagonisti, antagonisti e figure secondarie chiave dell'intera saga (tra cui Adam Jensen, JC Denton, Paul Denton, Alex D, Bob Page, Morgan Everett, David Sarif, Megan Reed, Hugh Darrow, Eliza Cassan, Tracer Tong, Frank Pritchard, Faridah Malik, Jaron Namir, Zhao Yun Ru, Alex Vega, Jim Miller, Talos Rucker, Janus, Walton Simons, Gunther Hermann, Anna Navarre, Joseph Manderley, Daedalus/Helios e Luminon Saman).
- Ogni scheda include ruolo, citazione, classificazione tecnologica, biografia estesa, profilo tecnico, analisi psicologica, momenti chiave e collegamenti diretti alle schede correlate e alle città sulla mappa.

### 3. Cronologia Interattiva (`/timeline`)
- Linea temporale verticale navigabile dal **1118** al **2072** con filtri per era storica e nodi espandibili per consultare luoghi, figure coinvolte ed eventi completi.

### 4. Potenziamenti e Tecnologie (`/augmentations`)
- **24 moduli schedati** suddivisi in tre generazioni (*Meccanico 2027–2029*, *Nano-Aumentazione 2052*, *Biomod e Farmacologia*).
- **Schema anatomico SVG interattivo**: consente di filtrare i moduli cliccando direttamente su **Cranio**, **Torso**, **Braccia**, **Gambe** o sull'anello **Sistemico**, visualizzando profilo energetico, rischio di rigetto e impiego tattico.

### 5. Fazioni e Filosofia (`/factions`)
- Schede dettagliate delle **8 organizzazioni principali** (*Illuminati*, *Majestic 12*, *Sarif Industries*, *VersaLife*, *ARC*, *ApostleCorp*, *Gli Omar*, *Nuovi Templari*) identificate da **emblemi SVG minimalisti** ispirati ai loghi reali della serie.
- Sezione **Filosofia Architetturale** dedicata ai saggi tematici su transumanesimo, biopotere e singolarità algoritmica.

### 6. Glossario Interattivo (`/glossary`) & Tooltip Contestuali
- **30 voci enciclopediche** dedicate a concetti scientifici, politici e narrativi (*Nanotecnologia*, *Bioingegneria*, *Neuropozina*, *Rigetto Gliale*, *Piaga Grigia*, *Progetto White Helix*, *Progetto Hyron*, *Il Grande Collasso*, *Biomod*, ecc.).
- Il componente `GlossaryText` evidenzia automaticamente i termini all'interno dei testi di tutto il sito, mostrando una definizione rapida al passaggio del mouse e permettendo il salto diretto alla scheda completa nel glossario.

### 7. Storia Completa (`/story`)
- Monografia storica in **12 capitoli** (dal 1118 al 2072) con filtri per macro-epoca, indice laterale sincronizzato allo scorrimento (`IntersectionObserver`), elenco di protagonisti/teatri operativi e riquadri di sintesi storica per ciascun capitolo.

### 8. Archivio AI (`Chatbot`)
- Costrutto informativo accessibile da qualsiasi pagina tramite il pannello flottante in basso a destra.
- Supporta conversazioni in streaming (SSE) sia in modalità rapida che in modalità analisi approfondita (*Thinking*), interfacciandosi con le rotte backend Express.

---

## Architettura Tecnica

- **Frontend**: React 19, TypeScript, Vite 6, React Router DOM 7, Tailwind CSS v4, Lucide Icons.
- **Cartografia**: `d3-geo`, `topojson-client`, `world-atlas`.
- **Backend (`server.ts`)**: server Express su porta `3000` che in sviluppo integra `vite.middlewares` e in produzione serve la build statica `dist/`, esponendo gli endpoint AI tramite `@google/genai`:
  - `POST /api/gemini/chat` — chat contestuale in streaming Server-Sent Events (SSE).
  - `POST /api/gemini/search` — interrogazioni informative per la Rete Aquinas con supporto di grounding.
  - `POST /api/gemini/thinking` — analisi approfondite ad alto livello di ragionamento in streaming SSE.
  - Gestione automatica di retry su errori temporanei (`503`/`5xx`) e fallback tra `gemini-4-hydrogen` e `gemini-3.1-flash-lite`.

---

## Struttura del Progetto

```text
├── server.ts                        # Server Express + endpoint API Gemini + middleware Vite
├── index.html                       # Entry HTML e metadati pagina
├── package.json                     # Dipendenze e script npm
├── .env.example                     # Template variabili d'ambiente
└── src/
    ├── App.tsx                      # Routing principale e layout globale
    ├── index.css                    # Configurazione Tailwind CSS v4 e font
    ├── components/
    │   ├── Chatbot.tsx              # Interfaccia Archivio AI (streaming SSE)
    │   ├── FactionEmblem.tsx        # Emblemi SVG delle fazioni
    │   ├── GlossaryTooltip.tsx      # Parser testuale e tooltip interattivi
    │   ├── InteractiveWorldMap.tsx  # Mappa geopolitica SVG + pin interattivi
    │   └── Navigation.tsx           # Barra di navigazione responsive
    ├── data/
    │   ├── deusExData.ts            # Località, 26 personaggi, timeline, 24 potenziamenti, fazioni
    │   ├── glossaryData.ts          # 30 voci del glossario e alias di riconoscimento
    │   └── storyData.ts             # 12 capitoli della monografia storica
    └── pages/
        ├── HomePage.tsx             # Mappa geopolitica e pannello Aquinas
        ├── CharactersPage.tsx       # Archivio personaggi
        ├── TimelinePage.tsx         # Cronologia verticale interattiva
        ├── AugmentationsPage.tsx    # Catalogo e mappa anatomica potenziamenti
        ├── FactionsPage.tsx         # Fazioni e saggi filosofici
        ├── GlossaryPage.tsx         # Glossario interattivo ricercabile
        └── StoryPage.tsx            # Monografia completa della saga
```

---

## Configurazione e Avvio

### Variabili d'ambiente
Copiare `.env.example` in `.env` e impostare la chiave API Gemini lato server (non esporla mai nel codice client):

```env
GEMINI_API_KEY="LA_TUA_CHIAVE_GEMINI"
APP_URL="http://localhost:3000"
```

### Comandi principali

```bash
# Installazione dipendenze
npm install

# Avvio ambiente di sviluppo (Express + Vite sulla porta 3000)
npm run dev

# Verifica tipi TypeScript
npm run lint

# Compilazione produzione (frontend Vite + bundle server)
npm run build

# Avvio server compilato in produzione
npm start
```
