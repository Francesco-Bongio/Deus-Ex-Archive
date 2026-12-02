import React, { useMemo, useState, useRef } from 'react';
import { geoNaturalEarth1, geoPath, geoGraticule10 } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import worldAtlas from 'world-atlas/countries-110m.json';
import { ZoomIn, ZoomOut, RotateCcw, Crosshair, ArrowUpRight, Sparkles, Loader2, X } from 'lucide-react';
import Markdown from 'react-markdown';
import { MAP_LOCATIONS, MapLocation, EraId } from '../data/deusExData';

export interface LocationIntelResult {
  locId: string;
  text: string;
  sourceMode: 'ai' | 'archive';
}

interface InteractiveWorldMapProps {
  selectedEra: EraId;
  activeLocId: string | null;
  onSelectLoc: (id: string) => void;
  onInspectCharacter?: (charName: string) => void;
  onQueryLocation?: (loc: MapLocation) => void;
  isQueryingLocation?: boolean;
  locationIntel?: LocationIntelResult | null;
  onClearLocationIntel?: () => void;
}

const SVG_WIDTH = 1000;
const SVG_HEIGHT = 520;

export function InteractiveWorldMap({
  selectedEra,
  activeLocId,
  onSelectLoc,
  onInspectCharacter,
  onQueryLocation,
  isQueryingLocation = false,
  locationIntel = null,
  onClearLocationIntel,
}: InteractiveWorldMapProps) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const dossierRef = useRef<HTMLDivElement | null>(null);

  const countries = useMemo(() => {
    const topology = worldAtlas as unknown as Topology<{
      countries: GeometryCollection;
    }>;
    return feature(topology, topology.objects.countries);
  }, []);

  const projection = useMemo(() => {
    return geoNaturalEarth1()
      .scale(192)
      .translate([SVG_WIDTH / 2, SVG_HEIGHT / 2 + 18]);
  }, []);

  const pathGenerator = useMemo(() => geoPath(projection), [projection]);

  const graticulePath = useMemo(() => {
    return pathGenerator(geoGraticule10()) || '';
  }, [pathGenerator]);

  const countryPaths = useMemo(() => {
    return countries.features.map((feat, idx) => ({
      id: feat.id ?? idx,
      d: pathGenerator(feat) || '',
    }));
  }, [countries, pathGenerator]);

  const visibleLocations = useMemo(() => {
    if (selectedEra === 'all') return MAP_LOCATIONS;
    return MAP_LOCATIONS.filter((loc) => loc.era === selectedEra);
  }, [selectedEra]);

  const activeLoc = useMemo(() => {
    return MAP_LOCATIONS.find((l) => l.id === activeLocId) || null;
  }, [activeLocId]);

  const projectedNodes = useMemo(() => {
    return visibleLocations
      .map((loc) => {
        const coords = projection(loc.coordinates);
        if (!coords) return null;
        return { loc, x: coords[0], y: coords[1] };
      })
      .filter((item): item is { loc: MapLocation; x: number; y: number } => item !== null);
  }, [visibleLocations, projection]);

  const connectionArcs = useMemo(() => {
    const arcs: { id: string; d: string; highlighted: boolean }[] = [];
    const seenPairs = new Set<string>();
    const visibleSet = new Set(visibleLocations.map((l) => l.id));

    for (const loc of visibleLocations) {
      for (const targetId of loc.linkedIds) {
        if (!visibleSet.has(targetId)) continue;
        const pairKey = [loc.id, targetId].sort().join('--');
        if (seenPairs.has(pairKey)) continue;
        seenPairs.add(pairKey);

        const target = visibleLocations.find((l) => l.id === targetId);
        if (!target) continue;

        const d = pathGenerator({
          type: 'LineString',
          coordinates: [loc.coordinates, target.coordinates],
        });
        if (!d) continue;

        const highlighted = activeLocId === loc.id || activeLocId === target.id;
        arcs.push({ id: pairKey, d, highlighted });
      }
    }
    return arcs;
  }, [visibleLocations, pathGenerator, activeLocId]);

  const clampPan = (nextX: number, nextY: number, currentZoom: number) => {
    const maxOffsetX = (SVG_WIDTH * (currentZoom - 1)) / 2 + 120;
    const maxOffsetY = (SVG_HEIGHT * (currentZoom - 1)) / 2 + 80;
    return {
      x: Math.max(-maxOffsetX, Math.min(maxOffsetX, nextX)),
      y: Math.max(-maxOffsetY, Math.min(maxOffsetY, nextY)),
    };
  };

  const handleZoom = (delta: number) => {
    setZoom((prev) => {
      const next = Math.max(1, Math.min(4.5, Number((prev + delta).toFixed(2))));
      setPan((p) => clampPan(p.x, p.y, next));
      return next;
    });
  };

  const handleReset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const selectCity = (loc: MapLocation, zoomToCity = false) => {
    onSelectLoc(loc.id);
    if (zoomToCity) {
      const pt = projection(loc.coordinates);
      if (pt) {
        const targetZoom = Math.max(zoom, 2.1);
        const targetX = (SVG_WIDTH / 2 - pt[0]) * targetZoom;
        const targetY = (SVG_HEIGHT / 2 - pt[1]) * targetZoom;
        setZoom(targetZoom);
        setPan(clampPan(targetX, targetY, targetZoom));
      }
    }
    if (window.innerWidth < 1024 && dossierRef.current) {
      dossierRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const scaleRatioX = SVG_WIDTH / rect.width;
    const scaleRatioY = SVG_HEIGHT / rect.height;
    const dx = (e.clientX - dragStartRef.current.x) * scaleRatioX;
    const dy = (e.clientY - dragStartRef.current.y) * scaleRatioY;
    setPan(clampPan(dragStartRef.current.panX + dx, dragStartRef.current.panY + dy, zoom));
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const threatBadgeClass = (level: MapLocation['threatLevel']) => {
    switch (level) {
      case 'Massimo':
        return 'text-red-400 border-red-500/40 bg-red-950/40';
      case 'Critico':
        return 'text-amber-300 border-amber-500/40 bg-amber-950/40';
      case 'Elevato':
        return 'text-amber-400 border-amber-500/30 bg-zinc-900';
      default:
        return 'text-zinc-300 border-zinc-700 bg-zinc-900';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Map Viewport (8 cols on lg+) */}
      <div className="lg:col-span-8 flex flex-col bg-zinc-900/70 border border-zinc-800 rounded-xl overflow-hidden">
        {/* Map Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-zinc-800 bg-zinc-950/60">
          <div className="flex items-center gap-3 text-xs font-mono text-zinc-400">
            <span className="text-amber-400 font-semibold tabular-nums">
              {projectedNodes.length} nodi attivi
            </span>
            {activeLoc && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-zinc-200 truncate max-w-[200px]">
                  Selezionato: <strong className="text-amber-300">{activeLoc.name}</strong>
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleZoom(0.6)}
              aria-label="Ingrandisci mappa"
              className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-amber-400 hover:border-amber-500/40 transition-colors cursor-pointer"
            >
              <ZoomIn size={16} />
            </button>
            <button
              type="button"
              onClick={() => handleZoom(-0.6)}
              aria-label="Riduci mappa"
              className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-amber-400 hover:border-amber-500/40 transition-colors cursor-pointer"
            >
              <ZoomOut size={16} />
            </button>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Ripristina inquadratura"
              className="px-2.5 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300 hover:text-amber-400 hover:border-amber-500/40 transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw size={14} />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Interactive Map Canvas + HTML Pin Overlay */}
        <div
          ref={containerRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`relative w-full aspect-[1000/520] min-h-[300px] bg-zinc-950 overflow-hidden select-none touch-none ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          <svg
            viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
            className="w-full h-full block pointer-events-none"
            preserveAspectRatio="none"
          >
            <defs>
              <radialGradient id="mapBgGlow" cx="50%" cy="45%" r="60%">
                <stop offset="0%" stopColor="rgba(245, 158, 11, 0.08)" />
                <stop offset="100%" stopColor="rgba(9, 9, 11, 0)" />
              </radialGradient>
            </defs>

            <rect width={SVG_WIDTH} height={SVG_HEIGHT} fill="url(#mapBgGlow)" />

            <g
              transform={`translate(${SVG_WIDTH / 2 + pan.x}, ${SVG_HEIGHT / 2 + pan.y}) scale(${zoom}) translate(${-SVG_WIDTH / 2}, ${-SVG_HEIGHT / 2})`}
            >
              <path
                d={graticulePath}
                fill="none"
                stroke="rgba(245, 158, 11, 0.08)"
                strokeWidth={0.6 / zoom}
              />

              <g>
                {countryPaths.map((c) => (
                  <path
                    key={c.id}
                    d={c.d}
                    fill="#18181b"
                    stroke="rgba(245, 158, 11, 0.25)"
                    strokeWidth={0.65 / zoom}
                  />
                ))}
              </g>

              <g>
                {connectionArcs.map((arc) => (
                  <path
                    key={arc.id}
                    d={arc.d}
                    fill="none"
                    stroke={arc.highlighted ? '#f59e0b' : 'rgba(245, 158, 11, 0.22)'}
                    strokeWidth={(arc.highlighted ? 1.8 : 0.85) / zoom}
                    strokeDasharray={arc.highlighted ? undefined : `${3 / zoom} ${3 / zoom}`}
                  />
                ))}
              </g>
            </g>
          </svg>

          {/* Native HTML Button Markers synchronized to SVG coordinates */}
          {projectedNodes.map(({ loc, x, y }) => {
            const screenX = (x - SVG_WIDTH / 2) * zoom + SVG_WIDTH / 2 + pan.x;
            const screenY = (y - SVG_HEIGHT / 2) * zoom + SVG_HEIGHT / 2 + pan.y;
            const leftPct = (screenX / SVG_WIDTH) * 100;
            const topPct = (screenY / SVG_HEIGHT) * 100;

            if (leftPct < -5 || leftPct > 105 || topPct < -5 || topPct > 105) {
              return null;
            }

            const isSelected = loc.id === activeLocId;
            const isRightEdge = leftPct > 76;

            return (
              <button
                key={loc.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  selectCity(loc, false);
                }}
                aria-label={`Seleziona ${loc.name}`}
                aria-pressed={isSelected}
                style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center group cursor-pointer focus:outline-none ${
                  isSelected ? 'z-30' : 'z-10 hover:z-20'
                }`}
              >
                {/* Outer Ring */}
                <span
                  className={`absolute rounded-full border transition-all duration-150 pointer-events-none ${
                    isSelected
                      ? 'w-6 h-6 border-amber-400 bg-amber-500/15'
                      : 'w-4 h-4 border-amber-500/45 group-hover:w-5 group-hover:h-5 group-hover:border-amber-400'
                  }`}
                />
                {/* Core Dot */}
                <span
                  className={`relative rounded-full border-2 border-amber-400 transition-colors pointer-events-none ${
                    isSelected
                      ? 'w-3 h-3 bg-amber-400'
                      : 'w-2.5 h-2.5 bg-zinc-950 group-hover:bg-amber-400'
                  }`}
                />
                {/* City Label */}
                <span
                  className={`absolute top-1/2 -translate-y-1/2 pointer-events-none whitespace-nowrap font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded bg-zinc-950/90 border transition-all ${
                    isRightEdge ? 'right-7' : 'left-7'
                  } ${
                    isSelected
                      ? 'text-amber-300 border-amber-500/50 opacity-100'
                      : 'text-zinc-200 border-zinc-800 opacity-80 group-hover:opacity-100 group-hover:text-amber-300 group-hover:border-amber-500/40'
                  }`}
                >
                  {loc.name.split(',')[0]}
                </span>
              </button>
            );
          })}

          {/* Zoom Readout */}
          <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded bg-zinc-950/90 border border-zinc-800 text-[11px] font-mono text-zinc-400 tabular-nums pointer-events-none z-20">
            Zoom {zoom.toFixed(1)}x
          </div>
        </div>

        {/* Quick Node Selector Strip */}
        <div className="px-4 py-3 border-t border-zinc-800 bg-zinc-950/40 flex items-center gap-2 overflow-x-auto">
          {visibleLocations.map((loc) => (
            <button
              key={loc.id}
              type="button"
              onClick={() => selectCity(loc, true)}
              className={`px-3 py-1.5 rounded-md text-xs font-mono transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 border ${
                loc.id === activeLocId
                  ? 'bg-amber-500/15 text-amber-300 border-amber-500/50'
                  : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-zinc-200 hover:border-zinc-700'
              }`}
            >
              <Crosshair size={12} className={loc.id === activeLocId ? 'text-amber-400' : 'text-zinc-500'} />
              <span>{loc.name.split(',')[0]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Location Dossier Panel (4 cols on lg+) */}
      <div
        ref={dossierRef}
        className="lg:col-span-4 bg-zinc-900/70 border border-zinc-800 rounded-xl p-6 flex flex-col justify-between"
      >
        {activeLoc ? (
          <div className="space-y-5">
            <div className="space-y-2 border-b border-zinc-800 pb-4">
              <div className="flex items-center justify-between gap-2 text-xs font-mono text-zinc-400">
                <span>{activeLoc.region}</span>
                <span aria-hidden="true">·</span>
                <span>{activeLoc.eraLabel}</span>
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-zinc-100">
                {activeLoc.name}
              </h2>
              <p className="text-xs font-mono text-amber-400 tabular-nums">
                {activeLoc.coordinates[1].toFixed(2)}° N · {activeLoc.coordinates[0].toFixed(2)}° E
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-zinc-950/70 border border-zinc-800/80">
                <span className="block text-zinc-500 mb-1">Controllo fazione</span>
                <span className="text-zinc-200 font-medium">{activeLoc.faction}</span>
              </div>
              <div className="p-3 rounded-lg bg-zinc-950/70 border border-zinc-800/80">
                <span className="block text-zinc-500 mb-1">Livello di minaccia</span>
                <span className={`inline-block px-2 py-0.5 rounded border text-[11px] font-mono ${threatBadgeClass(activeLoc.threatLevel)}`}>
                  {activeLoc.threatLevel}
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-sm text-zinc-200 font-medium leading-relaxed">
                {activeLoc.shortDesc}
              </p>
              <p className="text-sm text-zinc-400 leading-relaxed">
                {activeLoc.detailedIntel}
              </p>
            </div>

            <div className="border-t border-zinc-800 pt-4 space-y-2">
              <span className="text-xs font-medium text-zinc-400 block">Figure chiave presenti</span>
              <div className="flex flex-wrap gap-2">
                {activeLoc.keyFigures.map((fig) => (
                  <button
                    key={fig}
                    type="button"
                    onClick={() => onInspectCharacter?.(fig)}
                    className="px-2.5 py-1 rounded bg-zinc-950 border border-zinc-800 text-xs text-zinc-300 hover:text-amber-300 hover:border-amber-500/40 transition-colors inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>{fig}</span>
                    <ArrowUpRight size={12} />
                  </button>
                ))}
              </div>
            </div>

            {onQueryLocation && (
              <div className="pt-2 space-y-3">
                <button
                  type="button"
                  disabled={isQueryingLocation}
                  onClick={() => onQueryLocation(activeLoc)}
                  className="w-full py-2.5 px-4 rounded-lg bg-amber-500 text-zinc-950 font-semibold text-sm hover:bg-amber-400 disabled:opacity-70 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isQueryingLocation ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>Interrogazione Aquinas...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles size={16} />
                      <span>Approfondisci su Rete Aquinas</span>
                    </>
                  )}
                </button>

                {locationIntel && locationIntel.locId === activeLoc.id && (
                  <div className="p-4 rounded-lg bg-zinc-950 border border-amber-500/40 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-amber-400">
                      <span>
                        {locationIntel.sourceMode === 'ai'
                          ? 'Rapporto Rete Aquinas'
                          : 'Sintesi Archivio Locale Aquinas'}
                      </span>
                      {onClearLocationIntel && (
                        <button
                          type="button"
                          onClick={onClearLocationIntel}
                          aria-label="Chiudi rapporto"
                          className="text-zinc-400 hover:text-zinc-100 p-0.5 cursor-pointer"
                        >
                          <X size={14} />
                        </button>
                      )}
                    </div>
                    <div className="prose prose-invert prose-xs max-w-none text-zinc-300 text-xs leading-relaxed">
                      <Markdown>{locationIntel.text}</Markdown>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-3">
            <Crosshair size={28} className="text-amber-500/60" />
            <h3 className="text-lg font-semibold text-zinc-200">Nessun nodo selezionato</h3>
            <p className="text-sm text-zinc-400 max-w-xs">
              Seleziona uno dei nodi geografici sulla mappa o dalla barra inferiore per consultare il dossier geopolitico.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
