import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search, X, ArrowRight, ExternalLink, Users, Clock, Cpu, Shield, BookOpen } from 'lucide-react';
import Markdown from 'react-markdown';
import { InteractiveWorldMap, LocationIntelResult } from '../components/InteractiveWorldMap';
import { GlossaryTerm } from '../components/GlossaryTooltip';
import { GLOSSARY_ENTRIES } from '../data/glossaryData';
import {
  MAP_LOCATIONS,
  CHARACTERS,
  TIMELINE_EVENTS,
  AUGMENTATIONS,
  FACTIONS,
  EraId,
  MapLocation,
} from '../data/deusExData';

const ERA_FILTERS: { id: EraId; label: string }[] = [
  { id: 'all', label: 'Tutte le ere' },
  { id: '2027', label: '2027 · Human Revolution' },
  { id: '2029', label: '2029 · Mankind Divided' },
  { id: '2052', label: '2052 · Deus Ex' },
  { id: '2072', label: '2072 · Invisible War' },
];

const FEATURED_GLOSSARY_IDS = [
  'nanotecnologia',
  'bioingegneria',
  'teoria-cospirativa',
  'neuropozina',
  'biopotere',
  'singolarita-algoritmica',
];

interface GroundingSource {
  uri?: string;
  title?: string;
}

export function HomePage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialLoc = searchParams.get('loc') || 'detroit';

  const [selectedEra, setSelectedEra] = useState<EraId>('all');
  const [activeLocId, setActiveLocId] = useState<string | null>(initialLoc);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState('');
  const [searchSources, setSearchSources] = useState<GroundingSource[]>([]);
  const [searchError, setSearchError] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [isQueryingLocation, setIsQueryingLocation] = useState(false);
  const [locationIntel, setLocationIntel] = useState<LocationIntelResult | null>(null);

  useEffect(() => {
    const locParam = searchParams.get('loc');
    if (locParam && MAP_LOCATIONS.some((l) => l.id === locParam)) {
      setActiveLocId(locParam);
    }
  }, [searchParams]);

  const handleSelectLoc = (id: string) => {
    setActiveLocId(id);
    setSearchParams({ loc: id }, { replace: true });
  };

  const handleEraChange = (era: EraId) => {
    setSelectedEra(era);
    if (era !== 'all') {
      const firstMatch = MAP_LOCATIONS.find((l) => l.era === era);
      if (firstMatch) {
        setActiveLocId(firstMatch.id);
      }
    }
  };

  const localMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length < 2) return [];
    const results: { type: string; title: string; subtitle: string; path: string }[] = [];

    for (const c of CHARACTERS) {
      if (
        c.name.toLowerCase().includes(q) ||
        c.affiliation.toLowerCase().includes(q) ||
        c.bio.toLowerCase().includes(q)
      ) {
        results.push({
          type: 'Personaggio',
          title: c.name,
          subtitle: c.role,
          path: `/characters?id=${c.id}`,
        });
      }
    }
    for (const l of MAP_LOCATIONS) {
      if (l.name.toLowerCase().includes(q) || l.detailedIntel.toLowerCase().includes(q)) {
        results.push({
          type: 'Località',
          title: l.name,
          subtitle: l.shortDesc,
          path: `/?loc=${l.id}`,
        });
      }
    }
    for (const g of GLOSSARY_ENTRIES) {
      if (g.term.toLowerCase().includes(q) || g.shortDef.toLowerCase().includes(q)) {
        results.push({
          type: 'Glossario',
          title: g.term,
          subtitle: g.shortDef,
          path: `/glossary?term=${g.id}`,
        });
      }
    }
    for (const a of AUGMENTATIONS) {
      if (a.name.toLowerCase().includes(q) || a.description.toLowerCase().includes(q)) {
        results.push({
          type: 'Potenziamento',
          title: a.name,
          subtitle: a.generation,
          path: '/augmentations',
        });
      }
    }
    for (const f of FACTIONS) {
      if (f.name.toLowerCase().includes(q) || f.summary.toLowerCase().includes(q)) {
        results.push({
          type: 'Fazione',
          title: f.name,
          subtitle: f.ideology,
          path: '/factions',
        });
      }
    }
    return results.slice(0, 6);
  }, [searchQuery]);

  const executeAquinasQuery = async (queryText: string) => {
    if (!queryText.trim() || isSearching) return;
    setIsSearching(true);
    setSearchError('');
    setSearchResults('');
    setSearchSources([]);

    try {
      const response = await fetch('/api/gemini/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Fornisci un'analisi concisa (massimo 2 paragrafi) in italiano relativa all'universo di Deus Ex riguardo a: "${queryText}". Cita eventi canonici, personaggi e contesti geopolitici pertinenti.`,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Risposta di rete non valida');
      }
      setSearchResults(data.text || 'Nessun risultato ricevuto dal nodo Aquinas.');
      setSearchSources(Array.isArray(data.sources) ? data.sources : []);
    } catch {
      setSearchError(
        'La ricerca AI esterna non è al momento disponibile. Consulta i risultati dell\'archivio locale qui sotto.'
      );
    } finally {
      setIsSearching(false);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeAquinasQuery(searchQuery);
  };

  const handleQueryLocation = async (loc: MapLocation) => {
    if (isQueryingLocation) return;
    setIsQueryingLocation(true);

    const buildLocalSynthesis = () => {
      const linkedNames = loc.linkedIds
        .map((id) => MAP_LOCATIONS.find((l) => l.id === id)?.name.split(',')[0])
        .filter(Boolean)
        .join(', ');
      const relatedEvents = TIMELINE_EVENTS.filter((evt) =>
        evt.location.toLowerCase().includes(loc.name.split(',')[0].toLowerCase())
      )
        .map((evt) => `**${evt.year} — ${evt.title}**: ${evt.summary}`)
        .join('\n\n');

      return [
        `${loc.detailedIntel}`,
        linkedNames ? `**Nodi di rete collegati:** ${linkedNames}.` : '',
        relatedEvents || '',
      ]
        .filter(Boolean)
        .join('\n\n');
    };

    try {
      const response = await fetch('/api/gemini/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Fornisci un dossier geopolitico conciso (massimo 2 paragrafi) in italiano sull'universo di Deus Ex riguardo alla località "${loc.name}" (${loc.eraLabel}, fazione: ${loc.faction}). Spiega il suo ruolo strategico nella trama e gli eventi principali che vi si svolgono.`,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.text) {
        throw new Error(data.error || 'Risposta non disponibile');
      }
      setLocationIntel({
        locId: loc.id,
        text: data.text,
        sourceMode: 'ai',
      });
    } catch {
      setLocationIntel({
        locId: loc.id,
        text: buildLocalSynthesis(),
        sourceMode: 'archive',
      });
    } finally {
      setIsQueryingLocation(false);
    }
  };

  const handleInspectCharacter = (charName: string) => {
    const match = CHARACTERS.find(
      (c) =>
        c.name.toLowerCase().includes(charName.toLowerCase()) ||
        charName.toLowerCase().includes(c.name.toLowerCase())
    );
    if (match) {
      navigate(`/characters?id=${match.id}`);
    } else {
      navigate('/characters');
    }
  };

  const featuredTerms = FEATURED_GLOSSARY_IDS.map((id) =>
    GLOSSARY_ENTRIES.find((e) => e.id === id)
  ).filter((e): e is NonNullable<typeof e> => Boolean(e));

  return (
    <div className="max-w-7xl mx-auto space-y-10 pb-12">
      {/* Header & Search */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-zinc-800 pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-mono text-amber-400 tracking-wider">
            Atlante Geopolitico · 2027–2072
          </p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-100">
            Mappa di Rete Globale
          </h1>
          <p className="text-sm md:text-base text-zinc-400 leading-relaxed">
            Esplora i centri nevralgici della saga di Deus Ex dal Rinascimento Cibernetico fino all'era post-Collasso, oppure interroga l'archivio globale.
          </p>
        </div>

        <form onSubmit={handleSearchSubmit} className="w-full lg:w-[26rem] shrink-0">
          <div className="relative flex items-center">
            <Search size={16} className="absolute left-3.5 text-zinc-500 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cerca nell'archivio o chiedi ad Aquinas..."
              className="w-full bg-zinc-900 border border-zinc-800 rounded-lg pl-10 pr-24 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-amber-500 transition-colors"
              disabled={isSearching}
            />
            <button
              disabled={isSearching || !searchQuery.trim()}
              type="submit"
              className="absolute right-1.5 px-3 py-1.5 rounded-md bg-amber-500 text-zinc-950 text-xs font-semibold hover:bg-amber-400 disabled:opacity-40 transition-colors cursor-pointer whitespace-nowrap"
            >
              {isSearching ? 'Analisi...' : 'Cerca'}
            </button>
          </div>
        </form>
      </section>

      {/* Search Results (Local + Aquinas Grounded) */}
      {(searchResults || searchError || (searchQuery.trim().length >= 2 && localMatches.length > 0)) && (
        <section className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <span className="text-xs font-mono text-amber-400">
              Risultati della ricerca per «{searchQuery}»
            </span>
            <button
              type="button"
              onClick={() => {
                setSearchResults('');
                setSearchError('');
                setSearchSources([]);
                setSearchQuery('');
              }}
              aria-label="Chiudi risultati"
              className="text-zinc-400 hover:text-zinc-100 p-1 cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>

          {localMatches.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-medium text-zinc-400">Corrispondenze nell'archivio locale</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {localMatches.map((item, idx) => (
                  <button
                    key={`${item.path}-${idx}`}
                    type="button"
                    onClick={() => navigate(item.path)}
                    className="text-left p-3 rounded-lg bg-zinc-950 border border-zinc-800 hover:border-amber-500/50 transition-colors cursor-pointer"
                  >
                    <span className="text-[11px] font-mono text-amber-400 block mb-0.5">{item.type}</span>
                    <span className="text-sm font-semibold text-zinc-100 block truncate">{item.title}</span>
                    <span className="text-xs text-zinc-400 block truncate mt-0.5">{item.subtitle}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {searchError && (
            <p className="text-sm text-amber-300 bg-amber-950/30 border border-amber-500/30 rounded-lg p-3">
              {searchError}
            </p>
          )}

          {searchResults && (
            <div className="space-y-3">
              <div className="prose prose-invert prose-sm max-w-none text-zinc-300 leading-relaxed">
                <Markdown>{searchResults}</Markdown>
              </div>
              {searchSources.length > 0 && (
                <div className="flex flex-wrap gap-3 pt-2 border-t border-zinc-800 text-xs text-zinc-400">
                  <span>Fonti:</span>
                  {searchSources.map((src, i) => (
                    <a
                      key={i}
                      href={src.uri}
                      target="_blank"
                      rel="noreferrer"
                      className="text-amber-400 hover:underline inline-flex items-center gap-1"
                    >
                      <span>{src.title || 'Fonte esterna'}</span>
                      <ExternalLink size={11} />
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* Era Filter Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-zinc-900 border border-zinc-800 rounded-lg">
          {ERA_FILTERS.map((era) => (
            <button
              key={era.id}
              type="button"
              onClick={() => handleEraChange(era.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedEra === era.id
                  ? 'bg-amber-500 text-zinc-950 font-semibold'
                  : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              {era.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive World Map */}
      <InteractiveWorldMap
        selectedEra={selectedEra}
        activeLocId={activeLocId}
        onSelectLoc={handleSelectLoc}
        onInspectCharacter={handleInspectCharacter}
        onQueryLocation={handleQueryLocation}
        isQueryingLocation={isQueryingLocation}
        locationIntel={locationIntel}
        onClearLocationIntel={() => setLocationIntel(null)}
      />

      {/* Interactive Glossary Preview Strip (Hover Tooltips) */}
      <section className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-800 pb-4">
          <div>
            <h2 className="text-xl font-bold text-zinc-100">Concetti Chiave dell'Universo</h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              Passa il mouse sui termini evidenziati per leggere la definizione istantanea.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/glossary')}
            className="text-xs font-mono text-amber-400 hover:text-amber-300 inline-flex items-center gap-1 cursor-pointer self-start sm:self-center whitespace-nowrap"
          >
            <BookOpen size={14} />
            <span>Apri glossario completo</span>
            <ArrowRight size={13} />
          </button>
        </div>

        <p className="text-sm md:text-base text-zinc-300 leading-relaxed">
          La saga di Deus Ex intreccia{' '}
          <GlossaryTerm entry={featuredTerms[0]} displayText="nanotecnologia" />,{' '}
          <GlossaryTerm entry={featuredTerms[1]} displayText="bioingegneria" /> e{' '}
          <GlossaryTerm entry={featuredTerms[2]} displayText="teoria cospirativa" />{' '}
          per raccontare come strumenti quali la{' '}
          <GlossaryTerm entry={featuredTerms[3]} displayText="Neuropozina" /> e il{' '}
          <GlossaryTerm entry={featuredTerms[4]} displayText="biopotere" /> trasformino il corpo umano in un terreno di scontro fino alla{' '}
          <GlossaryTerm entry={featuredTerms[5]} displayText="Singolarità Algoritmica" />.
        </p>
      </section>

      {/* Archive Section Overview */}
      <section className="pt-2 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-zinc-100">Sezioni dell'Archivio</h2>
          <span className="text-xs font-mono text-zinc-500">Accesso diretto ai dossier</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            type="button"
            onClick={() => navigate('/characters')}
            className="text-left p-5 rounded-xl bg-zinc-900/60 border border-zinc-800 hover:border-amber-500/50 transition-colors group cursor-pointer flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between text-amber-400">
              <Users size={20} />
              <span className="text-xs font-mono text-zinc-400 tabular-nums">{CHARACTERS.length} profili</span>
            </div>
            <div>
              <h3 className="text-base font-semibold text-zinc-100 group-hover:text-amber-300 transition-colors flex items-center justify-between">
                <span>Dossier Personaggi</span>
                <ArrowRight size={15} className="opacity-60 group-hover:translate-x-0.5 transition-transform" />
              </h3>
              <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                Biografie dettagliate, impianti cibernetici e analisi psicologiche da Jensen ad Alex D.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => navigate('/timeline')}
            className="text-left p-5 rounded-xl bg-zinc-900/60 border border-zinc-800 hover:border-amber-500/50 transition-colors group cursor-pointer flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between text-amber-400">
              <Clock size={20} />
              <span className="text-xs font-mono text-zinc-400 tabular-nums">{TIMELINE_EVENTS.length} eventi</span>
            </div>
            <div>
              <h3 className="text-base font-semibold text-zinc-100 group-hover:text-amber-300 transition-colors flex items-center justify-between">
                <span>Linea Temporale</span>
                <ArrowRight size={15} className="opacity-60 group-hover:translate-x-0.5 transition-transform" />
              </h3>
              <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                Dall'Ordine dei Templari del 1118 fino al Grande Collasso e alla Guerra Invisibile.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => navigate('/augmentations')}
            className="text-left p-5 rounded-xl bg-zinc-900/60 border border-zinc-800 hover:border-amber-500/50 transition-colors group cursor-pointer flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between text-amber-400">
              <Cpu size={20} />
              <span className="text-xs font-mono text-zinc-400 tabular-nums">{AUGMENTATIONS.length} moduli</span>
            </div>
            <div>
              <h3 className="text-base font-semibold text-zinc-100 group-hover:text-amber-300 transition-colors flex items-center justify-between">
                <span>Potenziamenti</span>
                <ArrowRight size={15} className="opacity-60 group-hover:translate-x-0.5 transition-transform" />
              </h3>
              <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                Schede tecniche di protesi meccaniche, naniti, biomod e tossine come Neuropozina e Orchid.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => navigate('/factions')}
            className="text-left p-5 rounded-xl bg-zinc-900/60 border border-zinc-800 hover:border-amber-500/50 transition-colors group cursor-pointer flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between text-amber-400">
              <Shield size={20} />
              <span className="text-xs font-mono text-zinc-400 tabular-nums">{FACTIONS.length} fazioni</span>
            </div>
            <div>
              <h3 className="text-base font-semibold text-zinc-100 group-hover:text-amber-300 transition-colors flex items-center justify-between">
                <span>Fazioni e Filosofia</span>
                <ArrowRight size={15} className="opacity-60 group-hover:translate-x-0.5 transition-transform" />
              </h3>
              <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                Illuminati, Majestic 12, Sarif Industries, ARC, ApostleCorp e saggi sul transumanesimo.
              </p>
            </div>
          </button>
        </div>
      </section>
    </div>
  );
}
