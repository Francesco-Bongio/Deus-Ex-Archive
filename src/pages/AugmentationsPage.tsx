import React, { useState, useMemo } from 'react';
import { Cpu, Zap, AlertTriangle, ShieldCheck } from 'lucide-react';
import { AUGMENTATIONS, AugmentationItem } from '../data/deusExData';
import { GlossaryText } from '../components/GlossaryTooltip';

type GenFilter = 'all' | AugmentationItem['generation'];
type ZoneFilter = 'all' | AugmentationItem['zone'];

const GENERATIONS: { id: GenFilter; label: string }[] = [
  { id: 'all', label: 'Tutte le generazioni' },
  { id: 'Meccanico (2027–2029)', label: 'Meccanico (2027–2029)' },
  { id: 'Nano-Aumentazione (2052)', label: 'Nano-Aumentazione (2052)' },
  { id: 'Biomod / Farmacologia', label: 'Biomod e Farmacologia' },
];

const ZONES: { id: ZoneFilter; label: string }[] = [
  { id: 'all', label: 'Tutte le zone' },
  { id: 'Cranio', label: 'Cranio' },
  { id: 'Torso', label: 'Torso' },
  { id: 'Braccia', label: 'Braccia' },
  { id: 'Gambe', label: 'Gambe' },
  { id: 'Sistemico', label: 'Sistemico' },
];

export function AugmentationsPage() {
  const [genFilter, setGenFilter] = useState<GenFilter>('all');
  const [zoneFilter, setZoneFilter] = useState<ZoneFilter>('all');

  const filteredItems = useMemo(() => {
    return AUGMENTATIONS.filter((item) => {
      const matchGen = genFilter === 'all' || item.generation === genFilter;
      const matchZone = zoneFilter === 'all' || item.zone === zoneFilter;
      return matchGen && matchZone;
    });
  }, [genFilter, zoneFilter]);

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12">
      {/* Header */}
      <div className="border-b border-zinc-800 pb-6 space-y-2">
        <p className="text-xs font-mono text-amber-400 tracking-wider">
          Catalogo Bio-Tecnologico · {AUGMENTATIONS.length} Moduli · Sarif / VersaLife / ApostleCorp
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-zinc-100">
          Potenziamenti e Tecnologie
        </h1>
        <p className="text-sm md:text-base text-zinc-400 max-w-2xl leading-relaxed">
          Evoluzione dall'ingegneria protesica del 2027 fino ai naniti cellulari del 2052 e ai biomod universali del 2072. Filtra per generazione tecnologica o distretto anatomico.
        </p>
      </div>

      {/* Interactive Anatomical Selector + Filters */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Interactive Anatomical Wireframe */}
        <div className="lg:col-span-4 bg-zinc-900/60 border border-zinc-800 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-zinc-100">Mappa Anatomica</h2>
            <button
              type="button"
              onClick={() => setZoneFilter('all')}
              className="text-xs font-mono text-amber-400 hover:underline cursor-pointer"
            >
              Mostra tutto
            </button>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-4 flex items-center justify-center">
            <svg viewBox="0 0 220 320" className="w-48 h-72" aria-label="Schema anatomico potenziamenti">
              {/* Grid lines */}
              <line x1="110" y1="10" x2="110" y2="310" stroke="rgba(245,158,11,0.12)" strokeDasharray="3 3" />
              <line x1="20" y1="90" x2="200" y2="90" stroke="rgba(245,158,11,0.12)" strokeDasharray="3 3" />

              {/* Sistemico Halo */}
              <circle
                cx="110"
                cy="160"
                r="100"
                fill={zoneFilter === 'Sistemico' ? 'rgba(245,158,11,0.06)' : 'transparent'}
                stroke={zoneFilter === 'Sistemico' ? '#fbbf24' : 'rgba(245,158,11,0.18)'}
                strokeWidth={zoneFilter === 'Sistemico' ? '2' : '1'}
                strokeDasharray="4 4"
                className="cursor-pointer transition-colors"
                onClick={() => setZoneFilter(zoneFilter === 'Sistemico' ? 'all' : 'Sistemico')}
              />

              {/* Cranio */}
              <g
                onClick={() => setZoneFilter(zoneFilter === 'Cranio' ? 'all' : 'Cranio')}
                className="cursor-pointer"
              >
                <circle
                  cx="110"
                  cy="46"
                  r="24"
                  fill={zoneFilter === 'Cranio' ? 'rgba(245,158,11,0.22)' : '#18181b'}
                  stroke={zoneFilter === 'Cranio' ? '#fbbf24' : '#71717a'}
                  strokeWidth="2"
                />
                <text x="110" y="50" textAnchor="middle" className="font-mono text-[10px] fill-zinc-200 pointer-events-none">
                  CRANIO
                </text>
              </g>

              {/* Torso Core */}
              <g
                onClick={() => setZoneFilter(zoneFilter === 'Torso' ? 'all' : 'Torso')}
                className="cursor-pointer"
              >
                <path
                  d="M78,86 L142,86 L138,168 L82,168 Z"
                  fill={zoneFilter === 'Torso' ? 'rgba(245,158,11,0.25)' : 'rgba(39,39,42,0.75)'}
                  stroke={zoneFilter === 'Torso' ? '#fbbf24' : '#71717a'}
                  strokeWidth="1.8"
                />
                <text x="110" y="131" textAnchor="middle" className="font-mono text-[10px] fill-zinc-200 pointer-events-none">
                  TORSO
                </text>
              </g>

              {/* Braccia (Left & Right) */}
              <g
                onClick={() => setZoneFilter(zoneFilter === 'Braccia' ? 'all' : 'Braccia')}
                className="cursor-pointer"
              >
                <rect
                  x="38"
                  y="92"
                  width="24"
                  height="96"
                  rx="8"
                  fill={zoneFilter === 'Braccia' ? 'rgba(245,158,11,0.25)' : '#18181b'}
                  stroke={zoneFilter === 'Braccia' ? '#fbbf24' : '#71717a'}
                  strokeWidth="1.8"
                />
                <rect
                  x="158"
                  y="92"
                  width="24"
                  height="96"
                  rx="8"
                  fill={zoneFilter === 'Braccia' ? 'rgba(245,158,11,0.25)' : '#18181b'}
                  stroke={zoneFilter === 'Braccia' ? '#fbbf24' : '#71717a'}
                  strokeWidth="1.8"
                />
                <text x="50" y="144" textAnchor="middle" className="font-mono text-[9px] fill-zinc-200 pointer-events-none">
                  SX
                </text>
                <text x="170" y="144" textAnchor="middle" className="font-mono text-[9px] fill-zinc-200 pointer-events-none">
                  DX
                </text>
              </g>

              {/* Gambe (Left & Right) */}
              <g
                onClick={() => setZoneFilter(zoneFilter === 'Gambe' ? 'all' : 'Gambe')}
                className="cursor-pointer"
              >
                <rect
                  x="83"
                  y="176"
                  width="22"
                  height="118"
                  rx="7"
                  fill={zoneFilter === 'Gambe' ? 'rgba(245,158,11,0.25)' : '#18181b'}
                  stroke={zoneFilter === 'Gambe' ? '#fbbf24' : '#71717a'}
                  strokeWidth="1.8"
                />
                <rect
                  x="115"
                  y="176"
                  width="22"
                  height="118"
                  rx="7"
                  fill={zoneFilter === 'Gambe' ? 'rgba(245,158,11,0.25)' : '#18181b'}
                  stroke={zoneFilter === 'Gambe' ? '#fbbf24' : '#71717a'}
                  strokeWidth="1.8"
                />
                <text x="94" y="238" textAnchor="middle" className="font-mono text-[9px] fill-zinc-200 pointer-events-none">
                  SX
                </text>
                <text x="126" y="238" textAnchor="middle" className="font-mono text-[9px] fill-zinc-200 pointer-events-none">
                  DX
                </text>
              </g>
            </svg>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {ZONES.map((z) => (
              <button
                key={z.id}
                type="button"
                onClick={() => setZoneFilter(z.id)}
                className={`px-2.5 py-1.5 rounded-md text-xs font-mono transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  zoneFilter === z.id
                    ? 'bg-amber-500 text-zinc-950 border-amber-500 font-semibold'
                    : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:text-zinc-200'
                }`}
              >
                {z.label}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Generation Filter & Cards */}
        <div className="lg:col-span-8 space-y-5">
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-zinc-900 border border-zinc-800 rounded-lg">
            {GENERATIONS.map((gen) => (
              <button
                key={gen.id}
                type="button"
                onClick={() => setGenFilter(gen.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  genFilter === gen.id
                    ? 'bg-amber-500 text-zinc-950 font-semibold'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {gen.label}
              </button>
            ))}
          </div>

          {filteredItems.length === 0 ? (
            <div className="p-8 rounded-xl bg-zinc-900/60 border border-zinc-800 text-center text-sm text-zinc-400">
              Nessun modulo registrato per questa combinazione di generazione e zona anatomica.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredItems.map((item) => (
                <article
                  key={item.id}
                  className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-5 flex flex-col justify-between gap-4 hover:border-amber-500/40 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-zinc-400">
                      <span className="text-amber-400">{item.zone}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{item.year}</span>
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-zinc-100">{item.name}</h3>
                      <p className="text-xs text-zinc-500 mt-0.5">{item.manufacturer}</p>
                    </div>

                    <p className="text-sm text-zinc-300 leading-relaxed">
                      <GlossaryText text={item.description} />
                    </p>
                  </div>

                  <div className="space-y-2 border-t border-zinc-800 pt-3 text-xs">
                    <div className="flex items-start gap-2 text-zinc-400">
                      <Zap size={14} className="text-amber-400 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-zinc-200 font-medium">Energia:</strong> {item.energyProfile}
                      </span>
                    </div>
                    <div className="flex items-start gap-2 text-zinc-400">
                      <AlertTriangle size={14} className="text-amber-400 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-zinc-200 font-medium">Rigetto:</strong> {item.rejectionRisk}
                      </span>
                    </div>
                    <div className="flex items-start gap-2 text-zinc-400">
                      <ShieldCheck size={14} className="text-amber-400 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-zinc-200 font-medium">Impiego tattico:</strong> {item.tacticalUse}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] font-mono text-zinc-500 pt-1">
                      <Cpu size={12} />
                      <span>{item.generation}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
