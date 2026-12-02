import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search, ArrowUpRight, Info } from 'lucide-react';
import { GLOSSARY_ENTRIES, GlossaryCategory, GlossaryEntry } from '../data/glossaryData';

type CategoryFilter = 'all' | GlossaryCategory;

const CATEGORY_TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'Tutti i termini' },
  { id: 'tecnologia', label: 'Tecnologia & Naniti' },
  { id: 'bioingegneria', label: 'Bioingegneria' },
  { id: 'cospirazione', label: 'Teorie Cospirative & Politica' },
  { id: 'filosofia', label: 'Filosofia' },
];

export function GlossaryPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [query, setQuery] = useState('');
  const [hoveredEntry, setHoveredEntry] = useState<GlossaryEntry | null>(null);
  const [selectedId, setSelectedId] = useState<string>(
    searchParams.get('term') || GLOSSARY_ENTRIES[0].id
  );

  useEffect(() => {
    const paramTerm = searchParams.get('term');
    if (paramTerm && GLOSSARY_ENTRIES.some((e) => e.id === paramTerm)) {
      setSelectedId(paramTerm);
    }
  }, [searchParams]);

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_ENTRIES.filter((entry) => {
      const matchCat = category === 'all' || entry.category === category;
      const matchQuery =
        !q ||
        entry.term.toLowerCase().includes(q) ||
        entry.shortDef.toLowerCase().includes(q) ||
        entry.detailedDef.toLowerCase().includes(q) ||
        entry.aliases.some((a) => a.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [category, query]);

  const activeEntry = useMemo(() => {
    return (
      GLOSSARY_ENTRIES.find((e) => e.id === selectedId) ||
      filteredEntries[0] ||
      GLOSSARY_ENTRIES[0]
    );
  }, [selectedId, filteredEntries]);

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setSearchParams({ term: id }, { replace: true });
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-zinc-800 pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-mono text-amber-400 tracking-wider">
            Lessico Enciclopedico · {GLOSSARY_ENTRIES.length} Voci
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-100">
            Glossario Interattivo
          </h1>
          <p className="text-sm md:text-base text-zinc-400 leading-relaxed">
            Passa il mouse su un termine per leggere la sintesi rapida nel tooltip, oppure selezionalo per consultare l'analisi tecnica e storica completa.
          </p>
        </div>

        <div className="relative w-full lg:w-72">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cerca termine (es. nanotecnologia)..."
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg pl-9 pr-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-amber-500"
          />
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-zinc-900 border border-zinc-800 rounded-lg">
        {CATEGORY_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setCategory(tab.id)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              category === tab.id
                ? 'bg-amber-500 text-zinc-950 font-semibold'
                : 'text-zinc-400 hover:text-zinc-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Interactive Term Grid + Detail Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Term Cards Grid with Hover Tooltips */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filteredEntries.length === 0 ? (
            <div className="sm:col-span-2 p-8 rounded-xl bg-zinc-900/60 border border-zinc-800 text-center text-sm text-zinc-400">
              Nessuna voce trovata per «{query}».
            </div>
          ) : (
            filteredEntries.map((entry) => {
              const isSelected = entry.id === activeEntry.id;
              const isHovered = hoveredEntry?.id === entry.id;
              return (
                <div
                  key={entry.id}
                  className="relative"
                  onMouseEnter={() => setHoveredEntry(entry)}
                  onMouseLeave={() => setHoveredEntry((prev) => (prev?.id === entry.id ? null : prev))}
                >
                  <button
                    type="button"
                    onClick={() => handleSelect(entry.id)}
                    onFocus={() => setHoveredEntry(entry)}
                    onBlur={() => setHoveredEntry((prev) => (prev?.id === entry.id ? null : prev))}
                    className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer h-full flex flex-col justify-between gap-3 ${
                      isSelected
                        ? 'bg-amber-500/10 border-amber-500/70'
                        : 'bg-zinc-900/60 border-zinc-800 hover:border-amber-500/40'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-zinc-400 mb-1">
                        <span className="text-amber-400 truncate">{entry.categoryLabel}</span>
                        <span className="tabular-nums shrink-0">{entry.era}</span>
                      </div>
                      <h2 className="text-lg font-bold text-zinc-100 flex items-center justify-between gap-2">
                        <span>{entry.term}</span>
                        <Info size={14} className="text-zinc-500 shrink-0" />
                      </h2>
                    </div>
                    <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                      {entry.shortDef}
                    </p>
                  </button>

                  {/* Hover Preview Tooltip */}
                  {isHovered && (
                    <div
                      role="tooltip"
                      className="hidden md:block absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-80 p-4 rounded-xl bg-zinc-950 border border-amber-500/60 shadow-2xl z-30 pointer-events-none"
                    >
                      <div className="flex items-center justify-between text-[11px] font-mono text-amber-400 mb-1">
                        <span>Definizione rapida</span>
                        <span>{entry.era}</span>
                      </div>
                      <p className="text-sm font-bold text-zinc-100 mb-1">{entry.term}</p>
                      <p className="text-xs text-zinc-300 leading-relaxed">{entry.shortDef}</p>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Selected Term Detail Panel */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-zinc-900/70 border border-zinc-800 rounded-xl p-6 space-y-5">
          <div className="space-y-2 border-b border-zinc-800 pb-4">
            <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
              <span className="text-amber-400">{activeEntry.categoryLabel}</span>
              <span className="tabular-nums">{activeEntry.era}</span>
            </div>
            <h2 className="text-3xl font-bold text-zinc-100">{activeEntry.term}</h2>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-medium text-zinc-200 leading-relaxed">
              {activeEntry.shortDef}
            </p>
            <p className="text-sm text-zinc-400 leading-relaxed">
              {activeEntry.detailedDef}
            </p>
          </div>

          <div className="border-t border-zinc-800 pt-4 space-y-2">
            <span className="text-xs font-mono text-zinc-500 block">Concetti correlati</span>
            <div className="flex flex-wrap gap-2">
              {activeEntry.relatedTerms.map((relName) => {
                const match = GLOSSARY_ENTRIES.find(
                  (e) => e.term.toLowerCase() === relName.toLowerCase()
                );
                if (!match) {
                  return (
                    <span
                      key={relName}
                      className="text-xs text-zinc-400 px-2.5 py-1 rounded bg-zinc-950 border border-zinc-800"
                    >
                      {relName}
                    </span>
                  );
                }
                return (
                  <button
                    key={match.id}
                    type="button"
                    onClick={() => handleSelect(match.id)}
                    className="px-2.5 py-1 rounded bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 hover:border-amber-500/50 hover:text-amber-300 transition-colors cursor-pointer"
                  >
                    {match.term}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => navigate(activeEntry.relatedRoute)}
              className="w-full py-2.5 px-4 rounded-lg bg-amber-500 text-zinc-950 font-semibold text-sm hover:bg-amber-400 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Esplora sezione collegata</span>
              <ArrowUpRight size={16} />
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
