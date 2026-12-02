/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header.tsx';
import { VideoPlayer } from './components/VideoPlayer.tsx';
import { LiveAnatomyModule } from './components/live-module/LiveAnatomyModule.tsx';
import { ScriptStoryboardModal } from './components/ScriptStoryboardModal.tsx';
import { LearnYourWayInfographicModal } from './components/LearnYourWayInfographicModal.tsx';
import { audioFx } from './utils/audioSynthesizer.ts';

export default function App() {
  const [currentView, setCurrentView] = useState<'video' | 'anatomy'>('video');
  const [anatomyTab, setAnatomyTab] = useState<'text' | 'mindmap' | 'audio' | 'quiz' | 'gemini' | 'infographic'>('text');
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(true);
  const [ambientEnabled, setAmbientEnabled] = useState<boolean>(false);
  const [isStoryboardOpen, setIsStoryboardOpen] = useState<boolean>(false);
  const [isInfographicOpen, setIsInfographicOpen] = useState<boolean>(false);

  const handleToggleVoice = () => {
    setVoiceEnabled(!voiceEnabled);
    audioFx.playChime();
  };

  const handleToggleAmbient = () => {
    const next = !ambientEnabled;
    setAmbientEnabled(next);
    audioFx.toggleAmbientMusic(next);
  };

  const handleJumpToLive = (initialTab: 'text' | 'mindmap' | 'audio' | 'quiz' | 'gemini' | 'infographic' = 'text') => {
    setAnatomyTab(initialTab);
    setCurrentView('anatomy');
    audioFx.playTransition();
  };

  return (
    <div className="min-h-screen bg-[#070a12] text-slate-100 flex flex-col font-sans selection:bg-blue-500 selection:text-white">
      {/* Top Bar following Top Bar Contract */}
      <Header
        currentView={currentView}
        onViewChange={(view) => {
          setCurrentView(view);
          audioFx.playTransition();
        }}
        voiceEnabled={voiceEnabled}
        onToggleVoice={handleToggleVoice}
        ambientEnabled={ambientEnabled}
        onToggleAmbient={handleToggleAmbient}
        onOpenInfographic={() => setIsInfographicOpen(true)}
      />

      {/* Primary View */}
      <div className="flex-1 flex flex-col">
        {currentView === 'video' ? (
          <VideoPlayer
            voiceEnabled={voiceEnabled}
            onToggleVoice={handleToggleVoice}
            onOpenStoryboard={() => setIsStoryboardOpen(true)}
            onJumpToLive={handleJumpToLive}
          />
        ) : (
          <LiveAnatomyModule
            initialTab={anatomyTab}
            onBackToVideo={() => setCurrentView('video')}
            voiceEnabled={voiceEnabled}
          />
        )}
      </div>

      {/* Script Storyboard Modal */}
      <ScriptStoryboardModal
        isOpen={isStoryboardOpen}
        onClose={() => setIsStoryboardOpen(false)}
        onSelectScene={(_sceneId) => {
          setCurrentView('video');
        }}
      />

      {/* Pedagogical Infographic Modal */}
      <LearnYourWayInfographicModal
        isOpen={isInfographicOpen}
        onClose={() => setIsInfographicOpen(false)}
        onLaunchLiveSandbox={handleJumpToLive}
      />

      {/* Quiet Footer */}
      <footer className="mt-auto border-t border-slate-900 px-6 py-4 text-xs text-slate-400 flex flex-wrap items-center justify-between gap-3 bg-[#05080e]">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-slate-300">Learn Your Way</span>
          <span>·</span>
          <span>Google AI & Learning Science Experiment</span>
          <span>·</span>
          <span>Anatomy & Physiology 60s Showcase</span>
        </div>
        <div className="flex items-center gap-4">
          <a
            href="https://learnyourway.withgoogle.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-slate-200 transition-colors"
          >
            learnyourway.withgoogle.com
          </a>
          <span>·</span>
          <button
            onClick={() => setIsStoryboardOpen(true)}
            className="hover:text-slate-200 transition-colors"
          >
            Director's Script
          </button>
        </div>
      </footer>
    </div>
  );
}
