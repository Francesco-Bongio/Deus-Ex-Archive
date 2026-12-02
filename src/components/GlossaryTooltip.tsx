import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, ArrowUpRight } from 'lucide-react';
import { GLOSSARY_ENTRIES, GlossaryEntry } from '../data/glossaryData';

interface GlossaryTermProps {
  entry: GlossaryEntry;
  displayText?: string;
}

export function GlossaryTerm({ entry, displayText }: GlossaryTermProps) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState<'top' | 'bottom'>('top');
  const triggerRef = useRef<HTMLSpanElement | null>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  const openTooltip = () => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      setPosition(rect.top < 210 ? 'bottom' : 'top');
    }
    setOpen(true);
  };

  const scheduleClose = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpen(false);
    }, 120);
  };

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) {
        window.clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  return (
    <span
      ref={triggerRef}
      className="relative inline-block"
      onMouseEnter={openTooltip}
      onMouseLeave={scheduleClose}
    >
      <button
        type="button"
        onFocus={openTooltip}
        onBlur={scheduleClose}
        onClick={(e) => {
          e.stopPropagation();
          if (open) {
            setOpen(false);
          } else {
            openTooltip();
          }
        }}
        className="inline text-amber-300 border-b border-dotted border-amber-400/70 hover:text-amber-200 hover:border-amber-300 transition-colors cursor-help font-medium focus:outline-none focus-visible:ring-1 focus-visible:ring-amber-400 rounded-xs"
        aria-expanded={open}
      >
        {displayText || entry.term}
      </button>

      {open && (
        <span
          role="tooltip"
          onMouseEnter={openTooltip}
          onMouseLeave={scheduleClose}
          className={`absolute left-1/2 -translate-x-1/2 z-50 w-72 sm:w-80 p-4 rounded-xl bg-zinc-950 border border-amber-500/50 shadow-2xl text-left block ${
            position === 'top' ? 'bottom-full mb-2' : 'top-full mt-2'
          }`}
        >
          <span className="flex items-center justify-between gap-2 text-[11px] font-mono text-amber-400 mb-1">
            <span>{entry.categoryLabel}</span>
            <span className="tabular-nums text-zinc-500">{entry.era}</span>
          </span>
          <span className="block text-sm font-bold text-zinc-100 mb-1.5">
            {entry.term}
          </span>
          <span className="block text-xs text-zinc-300 leading-relaxed font-normal mb-3">
            {entry.shortDef}
          </span>
          <span
            onClick={(e) => {
              e.stopPropagation();
              setOpen(false);
              navigate(`/glossary?term=${entry.id}`);
            }}
            className="inline-flex items-center gap-1 text-[11px] font-mono text-amber-400 hover:text-amber-300 cursor-pointer"
          >
            <BookOpen size={12} />
            <span>Apri scheda completa nel glossario</span>
            <ArrowUpRight size={12} />
          </span>
        </span>
      )}
    </span>
  );
}

// Build regex matching longest aliases first with word boundaries
const ALIAS_MAP = (() => {
  const map = new Map<string, GlossaryEntry>();
  const allAliases: string[] = [];
  for (const entry of GLOSSARY_ENTRIES) {
    for (const alias of [entry.term, ...entry.aliases]) {
      const lower = alias.toLowerCase();
      if (!map.has(lower)) {
        map.set(lower, entry);
        allAliases.push(alias);
      }
    }
  }
  allAliases.sort((a, b) => b.length - a.length);
  const escaped = allAliases.map((a) => a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`(?<![\\p{L}\\p{N}])(${escaped.join('|')})(?![\\p{L}\\p{N}])`, 'giu');
  return { map, regex };
})();

export function GlossaryText({ text }: { text: string }) {
  const parts = useMemo(() => {
    const tokens: (string | { entry: GlossaryEntry; matched: string; key: string })[] = [];
    const seenInBlock = new Set<string>();
    let lastIndex = 0;

    ALIAS_MAP.regex.lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = ALIAS_MAP.regex.exec(text)) !== null) {
      const matched = match[0];
      const entry = ALIAS_MAP.map.get(matched.toLowerCase());
      if (!entry || seenInBlock.has(entry.id)) continue;

      if (match.index > lastIndex) {
        tokens.push(text.slice(lastIndex, match.index));
      }
      seenInBlock.add(entry.id);
      tokens.push({ entry, matched, key: `${entry.id}-${match.index}` });
      lastIndex = match.index + matched.length;
    }

    if (lastIndex < text.length) {
      tokens.push(text.slice(lastIndex));
    }
    return tokens;
  }, [text]);

  return (
    <>
      {parts.map((part, i) =>
        typeof part === 'string' ? (
          <React.Fragment key={i}>{part}</React.Fragment>
        ) : (
          <GlossaryTerm key={part.key} entry={part.entry} displayText={part.matched} />
        )
      )}
    </>
  );
}
