import React, { useState, useMemo } from 'react';
import { ChevronDown, ChevronUp, MapPin, Users } from 'lucide-react';
import { TIMELINE_EVENTS, TimelineEvent } from '../data/deusExData';

type EraCatFilter = 'all' | TimelineEvent['eraCategory'];

const CATEGORIES: { id: EraCatFilter; label: string }[] = [
  { id: 'all', label: 'Tutta la cronologia' },
  { id: 'origini', label: 'Origini (1118–1307)' },
  { id: 'rinascimento', label: 'Rinascimento (2023–2027)' },
  { id: 'apartheid', label: 'Apartheid (2028–2029)' },
  { id: 'collasso', label: 'Piaga & Collasso (2030–2052)' },
  { id: 'futuro', label: 'Post-Collasso (2072)' },
];

export function TimelinePage() {
  const [selectedCat, setSelectedCat] = useState<EraCatFilter>('all');
  const [expandedIds, setExpandedIds] = useState<string[]>([TIMELINE_EVENTS[3].id]);

  const filteredEvents = useMemo(() => {
    if (selectedCat === 'all') return TIMELINE_EVENTS;
    return TIMELINE_EVENTS.filter((e) => e.eraCategory === selectedCat);
  }, [selectedCat]);

  const toggleNode = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const expandAll = () => {
    setExpandedIds(filteredEvents.map((e) => e.id));
  };

  const collapseAll = () => {
    setExpandedIds([]);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-zinc-800 pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-mono text-amber-400 tracking-wider">
            Cronistoria Canonica · 1118–2072
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-100">
            Linea Temporale
          </h1>
          <p className="text-sm md:text-base text-zinc-400 leading-relaxed">
            Seleziona gli snodi storici per consultare i rapporti completi sull'ascesa delle élite occulte, l'era delle aumentazioni e la singolarità algoritmica.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={expandAll}
            className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-zinc-300 hover:text-amber-300 hover:border-amber-500/40 transition-colors cursor-pointer whitespace-nowrap"
          >
            Espandi tutti
          </button>
          <button
            type="button"
            onClick={collapseAll}
            className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-xs text-zinc-300 hover:text-amber-300 hover:border-amber-500/40 transition-colors cursor-pointer whitespace-nowrap"
          >
            Comprimi
          </button>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-zinc-900 border border-zinc-800 rounded-lg">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCat(cat.id)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedCat === cat.id
                ? 'bg-amber-500 text-zinc-950 font-semibold'
                : 'text-zinc-400 hover:text-zinc-100'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Timeline List */}
      <div className="relative pl-6 md:pl-10 space-y-4">
        <div className="absolute left-2 md:left-4 top-4 bottom-4 w-px bg-zinc-800" />

        {filteredEvents.map((evt) => {
          const isExpanded = expandedIds.includes(evt.id);
          return (
            <div key={evt.id} className="relative">
              {/* Node Pin */}
              <div
                className={`absolute -left-6 md:-left-8 top-6 w-4 h-4 rounded-full border-2 transition-colors ${
                  isExpanded
                    ? 'bg-amber-500 border-amber-400'
                    : 'bg-zinc-950 border-zinc-600'
                }`}
              />

              <div
                className={`rounded-xl border transition-colors ${
                  isExpanded
                    ? 'bg-zinc-900 border-amber-500/60'
                    : 'bg-zinc-900/50 border-zinc-800 hover:border-zinc-700'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleNode(evt.id)}
                  className="w-full text-left p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                      <span className="text-amber-400 font-bold text-base tabular-nums">
                        {evt.year}
                      </span>
                      <span aria-hidden="true" className="text-zinc-600">·</span>
                      <span className="text-zinc-400">{evt.eraLabel}</span>
                    </div>
                    <h2 className="text-xl font-bold text-zinc-100">{evt.title}</h2>
                    <p className="text-sm text-zinc-400 leading-relaxed">{evt.summary}</p>
                  </div>

                  <div className="shrink-0 self-start sm:self-center p-2 rounded-lg border border-zinc-800 text-zinc-400">
                    {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-5 pb-5 pt-4 border-t border-zinc-800 space-y-4">
                    <p className="text-sm md:text-base text-zinc-300 leading-relaxed max-w-prose">
                      {evt.fullDesc}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400 pt-1">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin size={13} className="text-amber-400" />
                        <span>{evt.location}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users size={13} className="text-amber-400" />
                        <span>{evt.keyFigures.join(', ')}</span>
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
