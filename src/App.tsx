import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { Chatbot } from './components/Chatbot';
import { HomePage } from './pages/HomePage';
import { CharactersPage } from './pages/CharactersPage';
import { TimelinePage } from './pages/TimelinePage';
import { AugmentationsPage } from './pages/AugmentationsPage';
import { FactionsPage } from './pages/FactionsPage';
import { GlossaryPage } from './pages/GlossaryPage';
import { StoryPage } from './pages/StoryPage';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">
        <Navigation />

        <main className="flex-1 px-4 md:px-6 pt-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/characters" element={<CharactersPage />} />
            <Route path="/timeline" element={<TimelinePage />} />
            <Route path="/augmentations" element={<AugmentationsPage />} />
            <Route path="/factions" element={<FactionsPage />} />
            <Route path="/glossary" element={<GlossaryPage />} />
            <Route path="/lore" element={<Navigate to="/factions" replace />} />
            <Route path="/story" element={<StoryPage />} />
          </Routes>
        </main>

        <footer className="border-t border-zinc-800 py-6 px-4 md:px-6 mt-auto">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-zinc-500">
            <span>Deus Ex Archive · Enciclopedia Interattiva del Transumanesimo (1118–2072)</span>
            <span className="font-mono">Archivio Storico · Edizione Completa</span>
          </div>
        </footer>

        <Chatbot />
      </div>
    </BrowserRouter>
  );
}
