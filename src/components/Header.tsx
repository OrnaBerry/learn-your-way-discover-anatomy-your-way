import React from 'react';
import { Volume2, VolumeX, Sparkles, BookOpen, PlayCircle, Layers } from 'lucide-react';

interface HeaderProps {
  currentView: 'video' | 'anatomy';
  onViewChange: (view: 'video' | 'anatomy') => void;
  voiceEnabled: boolean;
  onToggleVoice: () => void;
  ambientEnabled: boolean;
  onToggleAmbient: () => void;
  onOpenInfographic: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onViewChange,
  voiceEnabled,
  onToggleVoice,
  ambientEnabled,
  onToggleAmbient,
  onOpenInfographic,
}) => {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between px-6 py-3.5 bg-[#090d16]/90 backdrop-blur-md border-b border-slate-800/80">
      {/* Zone 1: Single text element wordmark */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => onViewChange('video')}
          className="text-left group flex items-center gap-2.5 focus:outline-none"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 via-indigo-500 to-sky-400 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <div>
            <span className="text-base font-semibold tracking-tight text-white block">
              Learn Your Way
            </span>
          </div>
        </button>
        <span className="hidden sm:inline-block text-xs text-slate-400 border-l border-slate-700 pl-3">
          Anatomy & Physiology Edition
        </span>
      </div>

      {/* Zone 2: Navigation links */}
      <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-slate-300">
        <button
          onClick={() => onViewChange('video')}
          className={`hover:text-white transition-colors pb-0.5 ${
            currentView === 'video' ? 'text-blue-400 border-b-2 border-blue-400 font-semibold' : ''
          }`}
        >
          60s Overview Video
        </button>
        <button
          onClick={() => onViewChange('anatomy')}
          className={`hover:text-white transition-colors pb-0.5 ${
            currentView === 'anatomy' ? 'text-blue-400 border-b-2 border-blue-400 font-semibold' : ''
          }`}
        >
          Interactive Anatomy Sandbox
        </button>
        <button
          onClick={onOpenInfographic}
          className="hover:text-white transition-colors text-slate-300 flex items-center gap-1"
        >
          <Layers className="w-3.5 h-3.5 text-indigo-400" />
          <span>Multimodal Infographic</span>
        </button>
        <a
          href="https://learnyourway.withgoogle.com"
          target="_blank"
          rel="noreferrer"
          className="hover:text-white transition-colors text-slate-400"
        >
          Google Experiment
        </a>
      </nav>

      {/* Zone 3: 1-2 primary actions */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Voiceover narration toggle */}
        <button
          onClick={onToggleVoice}
          title={voiceEnabled ? 'Voiceover narration active (click to mute)' : 'Voiceover muted (click to unmute)'}
          className={`px-2.5 py-1.5 rounded-md text-xs font-medium flex items-center gap-1.5 transition-colors border ${
            voiceEnabled
              ? 'bg-blue-500/10 border-blue-500/30 text-blue-300 hover:bg-blue-500/20'
              : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:text-slate-200'
          }`}
        >
          {voiceEnabled ? <Volume2 className="w-3.5 h-3.5 text-blue-400" /> : <VolumeX className="w-3.5 h-3.5" />}
          <span className="hidden lg:inline">{voiceEnabled ? 'AI Voice On' : 'Voice Muted'}</span>
        </button>

        {/* Ambient music toggle */}
        <button
          onClick={onToggleAmbient}
          title={ambientEnabled ? 'Ambient audio on' : 'Ambient audio off'}
          className={`px-2.5 py-1.5 rounded-md text-xs font-medium hidden sm:flex items-center gap-1.5 transition-colors border ${
            ambientEnabled
              ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-300 hover:bg-indigo-500/20'
              : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:text-slate-200'
          }`}
        >
          <Layers className="w-3.5 h-3.5 text-indigo-400" />
          <span className="hidden xl:inline">{ambientEnabled ? 'Ambience On' : 'Ambience Off'}</span>
        </button>

        {/* Primary View Switcher CTA */}
        {currentView === 'video' ? (
          <button
            onClick={() => onViewChange('anatomy')}
            className="px-3.5 py-1.5 text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg hover:from-blue-500 hover:to-indigo-500 transition-all shadow-sm flex items-center gap-1.5 whitespace-nowrap active:scale-95"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Launch Anatomy Module</span>
          </button>
        ) : (
          <button
            onClick={() => onViewChange('video')}
            className="px-3.5 py-1.5 text-xs font-semibold text-white bg-slate-800 border border-slate-700 rounded-lg hover:bg-slate-700 transition-all shadow-sm flex items-center gap-1.5 whitespace-nowrap active:scale-95"
          >
            <PlayCircle className="w-3.5 h-3.5 text-blue-400" />
            <span>Back to 60s Video</span>
          </button>
        )}
      </div>
    </header>
  );
};
