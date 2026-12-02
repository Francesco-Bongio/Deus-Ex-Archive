import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, MapPin, Users, ArrowRight } from 'lucide-react';
import { GlossaryText } from '../components/GlossaryTooltip';
import { STORY_CHAPTERS, StoryMacroEra } from '../data/storyData';

const MACRO_ERAS: { id: StoryMacroEra; label: string }[] = [
  { id: 'all', label: 'Cronaca Integrale (12 Capitoli)' },
  { id: 'origini', label: 'Origini (1118–XX Sec.)' },
  { id: 'jensen', label: 'Era Meccanica (1993–2029)' },
  { id: 'denton', label: 'Era Nanotecnologica (2030–2052)' },
  { id: 'futuro', label: 'Post-Collasso (2053–2072)' },
];

export function StoryPage() {
  const [macroFilter, setMacroFilter] = useState<StoryMacroEra>('all');
  const [activeChapterId, setActiveChapterId] = useState(STORY_CHAPTERS[0].id);

  const visibleChapters = useMemo(() => {
    if (macroFilter === 'all') return STORY_CHAPTERS;
    return STORY_CHAPTERS.filter((c) => c.macroEra === macroFilter);
  }, [macroFilter]);

  useEffect(() => {
    if (visibleChapters.length > 0 && !visibleChapters.some((c) => c.id === activeChapterId)) {
      setActiveChapterId(visibleChapters[0].id);
    }
  }, [visibleChapters, activeChapterId]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) {
          const id = visible.target.id.replace('chapter-', '');
          setActiveChapterId(id);
        }
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: 0.05 }
    );

    visibleChapters.forEach((chap) => {
      const el = document.getElementById(`chapter-${chap.id}`);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [visibleChapters]);

  const scrollToChapter = (id: string) => {
    setActiveChapterId(id);
    const el = document.getElementById(`chapter-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-16">
      {/* Header */}
      <div className="border-b border-zinc-800 pb-6 space-y-4">
        <div className="space-y-2">
          <p className="text-xs font-mono text-amber-400 tracking-wider">
            Monografia Storica Completa · {STORY_CHAPTERS.length} Capitoli · 1118–2072
          </p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-100">
            Storia Completa dell'Universo di Deus Ex
          </h1>
          <p className="text-sm md:text-base text-zinc-400 max-w-3xl leading-relaxed">
            Dalla nascita finanziaria dei Templari nel XII secolo ai laboratori di White Helix, dalla crisi di Detroit e Panchaea all'Apartheid Meccanico di Praga, fino al colpo di Stato del Majestic 12, al Grande Collasso del 2052 e al destino della specie nel 2072.
          </p>
        </div>

        {/* Macro-Era Filter */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-zinc-900 border border-zinc-800 rounded-lg w-fit">
          {MACRO_ERAS.map((era) => (
            <button
              key={era.id}
              type="button"
              onClick={() => setMacroFilter(era.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                macroFilter === era.id
                  ? 'bg-amber-500 text-zinc-950 font-semibold'
                  : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              {era.label}
            </button>
          ))}
        </div>
      </div>

      {/* 2-Column Editorial Layout: Sticky Index + Reading Column */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Chapter Navigation Sidebar */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-zinc-900/60 border border-zinc-800 rounded-xl p-5 space-y-3">
          <div className="flex items-center justify-between gap-2 text-xs font-mono text-amber-400 pb-2 border-b border-zinc-800">
            <span className="inline-flex items-center gap-2">
              <BookOpen size={14} />
              <span>Indice dei Capitoli</span>
            </span>
            <span className="text-zinc-500 tabular-nums">{visibleChapters.length} sezioni</span>
          </div>
          <nav className="space-y-1 max-h-[65vh] overflow-y-auto pr-1">
            {visibleChapters.map((chap) => (
              <button
                key={chap.id}
                type="button"
                onClick={() => scrollToChapter(chap.id)}
                className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors flex items-start gap-2.5 cursor-pointer ${
                  activeChapterId === chap.id
                    ? 'bg-amber-500/10 text-amber-300 font-medium border border-amber-500/30'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-950/60 border border-transparent'
                }`}
              >
                <span className="font-mono text-amber-400 tabular-nums shrink-0 mt-0.5">
                  {chap.number}.
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block leading-snug">{chap.title}</span>
                  <span className="block text-[11px] font-mono text-zinc-500 tabular-nums mt-0.5">
                    {chap.era}
                  </span>
                </span>
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Reading Canvas */}
        <div className="lg:col-span-8 space-y-6">
          <article className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 md:p-10 space-y-12">
            {visibleChapters.map((chap, idx) => (
              <section
                key={chap.id}
                id={`chapter-${chap.id}`}
                className={`space-y-5 scroll-mt-24 ${idx > 0 ? 'pt-10 border-t border-zinc-800' : ''}`}
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-amber-400 tabular-nums">
                    <span>Capitolo {chap.number}</span>
                    <span aria-hidden="true" className="text-zinc-600">·</span>
                    <span>{chap.era}</span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-zinc-100 leading-tight">
                    {chap.title}
                  </h2>
                  <p className="text-sm text-zinc-400 font-medium">{chap.subtitle}</p>
                </div>

                {/* Metadata strip (no pills) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-3 border-y border-zinc-800/80 text-xs text-zinc-400">
                  <div className="flex items-start gap-2">
                    <Users size={14} className="text-amber-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-zinc-200 font-medium">Protagonisti:</strong> {chap.keyFigures}
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin size={14} className="text-amber-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-zinc-200 font-medium">Teatri:</strong> {chap.keyLocations}
                    </span>
                  </div>
                </div>

                <div className="space-y-4 max-w-prose">
                  {chap.paragraphs.map((paragraph, pIdx) => (
                    <p
                      key={pIdx}
                      className={`text-base text-zinc-300 leading-relaxed ${
                        idx === 0 && pIdx === 0
                          ? 'first-letter:text-4xl first-letter:font-bold first-letter:text-amber-400 first-letter:float-left first-letter:mr-3 first-letter:leading-none'
                          : ''
                      }`}
                    >
                      <GlossaryText text={paragraph} />
                    </p>
                  ))}
                </div>

                {/* Historical Turning Point Synthesis */}
                <div className="bg-zinc-950/90 border border-zinc-800 rounded-lg p-4 max-w-prose space-y-1">
                  <span className="text-[11px] font-mono text-amber-400 block">
                    Sintesi Storica · Capitolo {chap.number}
                  </span>
                  <p className="text-xs md:text-sm text-zinc-300 leading-relaxed">
                    <GlossaryText text={chap.synthesis} />
                  </p>
                </div>
              </section>
            ))}
          </article>

          {/* Archive Cross-navigation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              to="/timeline"
              className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 hover:border-amber-500/50 transition-colors flex items-center justify-between gap-3"
            >
              <div>
                <span className="text-xs font-mono text-amber-400 block">Archivio Cronologico</span>
                <span className="text-sm font-semibold text-zinc-100">
                  Esplora la Cronologia Interattiva
                </span>
              </div>
              <ArrowRight size={16} className="text-amber-400 shrink-0" />
            </Link>
            <Link
              to="/characters"
              className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800 hover:border-amber-500/50 transition-colors flex items-center justify-between gap-3"
            >
              <div>
                <span className="text-xs font-mono text-amber-400 block">Biografie Operative</span>
                <span className="text-sm font-semibold text-zinc-100">
                  Consulta i 26 Dossier Personaggi
                </span>
              </div>
              <ArrowRight size={16} className="text-amber-400 shrink-0" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
