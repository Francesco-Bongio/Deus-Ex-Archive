import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search, MapPin, ArrowUpRight, Cpu, Brain, BookOpen } from 'lucide-react';
import { CHARACTERS, MAP_LOCATIONS, CharacterDossier, EraId } from '../data/deusExData';
import { GlossaryText } from '../components/GlossaryTooltip';

const ERA_TABS: { id: EraId; label: string }[] = [
  { id: 'all', label: 'Tutti' },
  { id: '2027', label: '2027' },
  { id: '2029', label: '2029' },
  { id: '2052', label: '2052' },
  { id: '2072', label: '2072' },
];

function CharacterEmblem({ character }: { character: CharacterDossier }) {
  const initials = character.name
    .split(' ')
    .filter((w) => !w.startsWith('Dott'))
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <svg
      viewBox="0 0 120 120"
      className="w-20 h-20 md:w-24 md:h-24 shrink-0 rounded-xl bg-zinc-950 border border-amber-500/30"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`grad-${character.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(245, 158, 11, 0.2)" />
          <stop offset="100%" stopColor="rgba(24, 24, 27, 0.9)" />
        </linearGradient>
      </defs>
      <rect width="120" height="120" fill={`url(#grad-${character.id})`} />
      <polygon
        points="60,12 102,36 102,84 60,108 18,84 18,36"
        fill="none"
        stroke="rgba(245, 158, 11, 0.4)"
        strokeWidth="1.5"
      />
      <polygon
        points="60,22 93,41 93,79 60,98 27,79 27,41"
        fill="none"
        stroke="rgba(245, 158, 11, 0.18)"
        strokeWidth="1"
      />
      <text
        x="60"
        y="66"
        textAnchor="middle"
        className="font-mono text-2xl font-bold fill-amber-400"
      >
        {initials}
      </text>
    </svg>
  );
}

export function CharactersPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [eraFilter, setEraFilter] = useState<EraId>('all');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(
    searchParams.get('id') || CHARACTERS[0].id
  );

  useEffect(() => {
    const paramId = searchParams.get('id');
    if (paramId && CHARACTERS.some((c) => c.id === paramId)) {
      setSelectedId(paramId);
    }
  }, [searchParams]);

  const filteredCharacters = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CHARACTERS.filter((char) => {
      const matchesEra = eraFilter === 'all' || char.era === eraFilter;
      const matchesQuery =
        !q ||
        char.name.toLowerCase().includes(q) ||
        char.affiliation.toLowerCase().includes(q) ||
        char.role.toLowerCase().includes(q) ||
        char.bio.toLowerCase().includes(q);
      return matchesEra && matchesQuery;
    });
  }, [eraFilter, query]);

  const activeChar = useMemo(() => {
    return (
      CHARACTERS.find((c) => c.id === selectedId) ||
      filteredCharacters[0] ||
      CHARACTERS[0]
    );
  }, [selectedId, filteredCharacters]);

  const handleSelectChar = (id: string) => {
    setSelectedId(id);
    setSearchParams({ id }, { replace: true });
  };

  const activeLocation = MAP_LOCATIONS.find((l) => l.id === activeChar.locationId);

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-12">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-zinc-800 pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-mono text-amber-400 tracking-wider">
            Archivio Biografico · {CHARACTERS.length} Dossier Completi
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-100">
            Dossier Personaggi
          </h1>
          <p className="text-sm md:text-base text-zinc-400 leading-relaxed">
            Profili storici, specifiche dei potenziamenti e ritratti psicologici dei protagonisti e degli strateghi che plasmano il XXI secolo.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filtra per nome o fazione..."
              className="w-full sm:w-60 bg-zinc-900 border border-zinc-800 rounded-lg pl-9 pr-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-amber-500"
            />
          </div>

          <div className="flex items-center gap-1 p-1 bg-zinc-900 border border-zinc-800 rounded-lg">
            {ERA_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setEraFilter(tab.id)}
                className={`px-2.5 py-1.5 rounded-md text-xs font-mono transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  eraFilter === tab.id
                    ? 'bg-amber-500 text-zinc-950 font-semibold'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Master-Detail Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Character List */}
        <div className="lg:col-span-4 space-y-2 lg:max-h-[75vh] lg:overflow-y-auto lg:pr-2">
          {filteredCharacters.length === 0 ? (
            <div className="p-6 rounded-xl bg-zinc-900/60 border border-zinc-800 text-center text-sm text-zinc-400">
              Nessun personaggio trovato per i filtri selezionati.
            </div>
          ) : (
            filteredCharacters.map((char) => {
              const isSelected = char.id === activeChar.id;
              return (
                <button
                  key={char.id}
                  type="button"
                  onClick={() => handleSelectChar(char.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-amber-500/10 border-amber-500/70'
                      : 'bg-zinc-900/60 border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-lg font-semibold text-zinc-100">{char.name}</h2>
                    <span className="text-xs font-mono text-amber-400 tabular-nums shrink-0">
                      {char.era}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 mt-1 line-clamp-1">{char.role}</p>
                  <p className="text-[11px] font-mono text-zinc-500 mt-1.5 truncate">
                    {char.affiliation}
                  </p>
                </button>
              );
            })
          )}
        </div>

        {/* Detailed Character Dossier */}
        <article className="lg:col-span-8 bg-zinc-900/60 border border-zinc-800 rounded-xl p-6 md:p-8 space-y-8">
          {/* Identity Header */}
          <div className="flex flex-col sm:flex-row items-start gap-5 border-b border-zinc-800 pb-6">
            <CharacterEmblem character={activeChar} />
            <div className="space-y-2 flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-400">
                <span className="text-amber-400">{activeChar.codeName}</span>
                <span aria-hidden="true">·</span>
                <span>{activeChar.eraLabel}</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-100">
                {activeChar.name}
              </h2>
              <p className="text-sm text-zinc-300">{activeChar.role}</p>
            </div>
          </div>

          {/* Metadata Definition Grid */}
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm border-b border-zinc-800 pb-6">
            <div>
              <dt className="text-xs font-mono text-zinc-500 mb-1">Affiliazione</dt>
              <dd className="text-zinc-200 font-medium">{activeChar.affiliation}</dd>
            </div>
            <div>
              <dt className="text-xs font-mono text-zinc-500 mb-1">Stato Operativo</dt>
              <dd className="text-amber-300 font-medium">{activeChar.status}</dd>
            </div>
            <div>
              <dt className="text-xs font-mono text-zinc-500 mb-1">Classificazione Biologica</dt>
              <dd className="text-zinc-200">{activeChar.augmentationClass}</dd>
            </div>
            <div>
              <dt className="text-xs font-mono text-zinc-500 mb-1">Origine</dt>
              <dd className="text-zinc-200">{activeChar.origin}</dd>
            </div>
          </dl>

          {/* Iconic Quote */}
          <blockquote className="py-4 border-y border-zinc-800 text-lg md:text-xl italic text-zinc-200 leading-relaxed">
            {activeChar.quote}
          </blockquote>

          {/* 3-Part Detailed Analysis */}
          <div className="space-y-6">
            <section className="space-y-2">
              <h3 className="text-sm font-mono text-amber-400 flex items-center gap-2">
                <BookOpen size={15} />
                <span>Sommario Biografico</span>
              </h3>
              <p className="text-sm md:text-base text-zinc-300 leading-relaxed max-w-prose">
                <GlossaryText text={activeChar.bio} />
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="text-sm font-mono text-amber-400 flex items-center gap-2">
                <Cpu size={15} />
                <span>Profilo Tecnico e Potenziamenti</span>
              </h3>
              <p className="text-sm md:text-base text-zinc-300 leading-relaxed max-w-prose">
                <GlossaryText text={activeChar.technicalProfile} />
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="text-sm font-mono text-amber-400 flex items-center gap-2">
                <Brain size={15} />
                <span>Analisi Psicologica e Filosofica</span>
              </h3>
              <p className="text-sm md:text-base text-zinc-300 leading-relaxed max-w-prose">
                {activeChar.psychologicalAnalysis}
              </p>
            </section>
          </div>

          {/* Key Canonical Moments */}
          <section className="space-y-3 border-t border-zinc-800 pt-6">
            <h3 className="text-sm font-mono text-zinc-400">Momenti Chiave</h3>
            <ul className="space-y-2">
              {activeChar.keyMoments.map((moment, idx) => (
                <li key={idx} className="text-sm text-zinc-300 flex items-start gap-2.5">
                  <span className="font-mono text-amber-400 text-xs mt-1 tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span>{moment}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Cross-Links to Map & Related Characters */}
          <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-zinc-800 pt-6">
            <div className="space-y-2">
              <span className="text-xs font-mono text-zinc-500 block">Collegamenti nell'archivio</span>
              <div className="flex flex-wrap gap-2">
                {activeChar.relatedIds.map((relId) => {
                  const rel = CHARACTERS.find((c) => c.id === relId);
                  if (!rel) return null;
                  return (
                    <button
                      key={rel.id}
                      type="button"
                      onClick={() => handleSelectChar(rel.id)}
                      className="px-3 py-1.5 rounded-md bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 hover:border-amber-500/50 hover:text-amber-300 transition-colors cursor-pointer"
                    >
                      {rel.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {activeLocation && (
              <button
                type="button"
                onClick={() => navigate(`/?loc=${activeLocation.id}`)}
                className="px-4 py-2 rounded-lg bg-zinc-950 border border-amber-500/40 text-xs font-medium text-amber-300 hover:bg-amber-500 hover:text-zinc-950 transition-colors inline-flex items-center gap-2 shrink-0 cursor-pointer whitespace-nowrap"
              >
                <MapPin size={14} />
                <span>Vedi {activeLocation.name.split(',')[0]} sulla Mappa</span>
                <ArrowUpRight size={14} />
              </button>
            )}
          </section>
        </article>
      </div>
    </div>
  );
}
