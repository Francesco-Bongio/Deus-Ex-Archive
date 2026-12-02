import React, { useState } from 'react';
import { Shield, BookOpen, Building2, UserCheck, Compass } from 'lucide-react';
import { FACTIONS, PHILOSOPHY_ESSAYS } from '../data/deusExData';
import { GlossaryText } from '../components/GlossaryTooltip';
import { FactionEmblem } from '../components/FactionEmblem';

export function FactionsPage() {
  const [activeSection, setActiveSection] = useState<'factions' | 'philosophy'>('factions');
  const [selectedFactionId, setSelectedFactionId] = useState<string>(FACTIONS[0].id);

  const activeFaction = FACTIONS.find((f) => f.id === selectedFactionId) || FACTIONS[0];

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-zinc-800 pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-mono text-amber-400 tracking-wider">
            Geopolitica Occulta e Ontologia · 1307–2072
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-100">
            Fazioni e Filosofia
          </h1>
          <p className="text-sm md:text-base text-zinc-400 leading-relaxed">
            Organizzazioni ombra, mega-corporazioni biotecnologiche, movimenti di resistenza e i paradigmi filosofici che governano l'universo di Deus Ex.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-zinc-900 border border-zinc-800 rounded-lg shrink-0">
          <button
            type="button"
            onClick={() => setActiveSection('factions')}
            className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5 ${
              activeSection === 'factions'
                ? 'bg-amber-500 text-zinc-950 font-semibold'
                : 'text-zinc-400 hover:text-zinc-100'
            }`}
          >
            <Shield size={14} />
            <span>Fazioni e Organizzazioni</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveSection('philosophy')}
            className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5 ${
              activeSection === 'philosophy'
                ? 'bg-amber-500 text-zinc-950 font-semibold'
                : 'text-zinc-400 hover:text-zinc-100'
            }`}
          >
            <BookOpen size={14} />
            <span>Filosofia Architetturale</span>
          </button>
        </div>
      </div>

      {activeSection === 'factions' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Faction Selector */}
          <div className="lg:col-span-4 space-y-2">
            {FACTIONS.map((faction) => {
              const isSelected = faction.id === activeFaction.id;
              return (
                <button
                  key={faction.id}
                  type="button"
                  onClick={() => setSelectedFactionId(faction.id)}
                  className={`group w-full text-left p-4 rounded-xl border transition-colors cursor-pointer flex items-center gap-3.5 ${
                    isSelected
                      ? 'bg-amber-500/10 border-amber-500/70'
                      : 'bg-zinc-900/60 border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? 'bg-amber-500/15 border-amber-500/60 text-amber-400'
                        : 'bg-zinc-950 border-zinc-800 text-zinc-400 group-hover:text-amber-300 group-hover:border-amber-500/30'
                    }`}
                  >
                    <FactionEmblem factionId={faction.id} className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-base font-semibold text-zinc-100 truncate">{faction.name}</h2>
                      <span className="text-xs font-mono text-amber-400 tabular-nums shrink-0">
                        {faction.era}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 mt-1 line-clamp-1">{faction.ideology}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Faction Profile */}
          <article className="lg:col-span-8 bg-zinc-900/60 border border-zinc-800 rounded-xl p-6 md:p-8 space-y-6">
            <div className="border-b border-zinc-800 pb-5 flex items-start gap-4">
              <div className="w-14 h-14 rounded-xl bg-zinc-950 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
                <FactionEmblem factionId={activeFaction.id} className="w-7 h-7" />
              </div>
              <div className="space-y-1.5 min-w-0">
                <span className="text-xs font-mono text-amber-400 tabular-nums block">
                  Attività storica: {activeFaction.era}
                </span>
                <h2 className="text-3xl font-bold text-zinc-100">{activeFaction.name}</h2>
                <p className="text-sm text-zinc-300">{activeFaction.ideology}</p>
              </div>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm border-b border-zinc-800 pb-6">
              <div>
                <dt className="text-xs font-mono text-zinc-500 mb-1 flex items-center gap-1.5">
                  <Building2 size={13} />
                  <span>Quartier Generale</span>
                </dt>
                <dd className="text-zinc-200">{activeFaction.headquarters}</dd>
              </div>
              <div>
                <dt className="text-xs font-mono text-zinc-500 mb-1 flex items-center gap-1.5">
                  <UserCheck size={13} />
                  <span>Leadership</span>
                </dt>
                <dd className="text-zinc-200">{activeFaction.leadership}</dd>
              </div>
            </dl>

            <div className="space-y-4">
              <div>
                <h3 className="text-xs font-mono text-amber-400 mb-2">Profilo Storico</h3>
                <p className="text-sm md:text-base text-zinc-300 leading-relaxed max-w-prose">
                  <GlossaryText text={activeFaction.summary} />
                </p>
              </div>

              <div>
                <h3 className="text-xs font-mono text-amber-400 mb-2 flex items-center gap-1.5">
                  <Compass size={14} />
                  <span>Obiettivo Strategico</span>
                </h3>
                <p className="text-sm md:text-base text-zinc-300 leading-relaxed max-w-prose">
                  {activeFaction.agenda}
                </p>
              </div>
            </div>

            <div className="border-t border-zinc-800 pt-5 space-y-2">
              <h3 className="text-xs font-mono text-zinc-400">Risorse e Asset Principali</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeFaction.keyAssets.map((asset, i) => (
                  <li
                    key={i}
                    className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-200"
                  >
                    {asset}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PHILOSOPHY_ESSAYS.map((essay, idx) => (
            <article
              key={essay.id}
              className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-6 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <span className="text-xs font-mono text-amber-400 tabular-nums">
                  0{idx + 1}. {essay.subtitle}
                </span>
                <h2 className="text-2xl font-bold text-zinc-100">{essay.title}</h2>
                <div className="space-y-3 text-sm text-zinc-300 leading-relaxed">
                  {essay.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}><GlossaryText text={p} /></p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
