import React from 'react';
import { BookOpen, ExternalLink, RotateCcw, Sparkles } from 'lucide-react';

interface Scene5Props {
  progress: number; // 0 to 1 within this scene (50 to 60s)
  onJumpToLive: (initialTab?: 'text' | 'mindmap' | 'audio' | 'quiz' | 'gemini' | 'infographic') => void;
  onReplay: () => void;
}

export const Scene5CallToAction: React.FC<Scene5Props> = ({ onJumpToLive, onReplay }) => {
  return (
    <div className="relative w-full h-full bg-[#050811] overflow-hidden flex items-center justify-center p-6 sm:p-10 select-none">
      {/* Dynamic background glow */}
      <div className="absolute w-96 h-96 rounded-full bg-blue-600/15 blur-[100px] pointer-events-none" />
      <div className="absolute w-80 h-80 rounded-full bg-indigo-600/15 blur-[80px] pointer-events-none translate-x-32 translate-y-20" />

      {/* Hero Card */}
      <div className="relative z-10 max-w-2xl w-full text-center flex flex-col items-center">
        {/* Google Experiment 4-Color Accent Bars */}
        <div className="flex items-center gap-1.5 mb-4">
          <span className="w-6 h-1 rounded-full bg-[#4285F4]" />
          <span className="w-6 h-1 rounded-full bg-[#EA4335]" />
          <span className="w-6 h-1 rounded-full bg-[#FBBC05]" />
          <span className="w-6 h-1 rounded-full bg-[#34A853]" />
        </div>

        <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" />
          A Google AI Learning Experiment
        </span>

        <h1 className="text-2xl sm:text-4xl font-bold text-white tracking-tight mb-3 font-display">
          Ready to master anatomy your way?
        </h1>

        <p className="text-sm sm:text-base text-slate-300 max-w-lg mb-6 leading-relaxed">
          Learn Your Way is made possible with <span className="text-blue-400 font-semibold">Gemini trained for education</span>—adapting dense anatomy curricula into personalized Immersive Text, interactive Mindmaps, and commute audio.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full justify-center max-w-md">
          {/* Primary Action: Launch Anatomy Live */}
          <button
            onClick={() => onJumpToLive('text')}
            className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm rounded-xl shadow-lg shadow-blue-500/25 transition-all flex items-center justify-center gap-2 group active:scale-95"
          >
            <BookOpen className="w-4 h-4 group-hover:scale-110 transition-transform" />
            <span>Launch Anatomy Module Now</span>
          </button>

          {/* Secondary Action: Gemini Trained for Education */}
          <button
            onClick={() => onJumpToLive('gemini')}
            className="w-full sm:w-auto px-5 py-3 bg-slate-800/90 hover:bg-slate-750 text-slate-200 border border-slate-700 font-semibold text-sm rounded-xl transition-all flex items-center justify-center gap-2 active:scale-95"
          >
            <Sparkles className="w-4 h-4 text-sky-400" />
            <span>Gemini for Education</span>
          </button>
        </div>

        {/* Official URL Tag */}
        <div className="mt-6 flex items-center gap-2">
          <a
            href="https://learnyourway.withgoogle.com"
            target="_blank"
            rel="noreferrer"
            className="text-xs text-slate-400 hover:text-blue-400 flex items-center gap-1.5 transition-colors border-b border-dashed border-slate-700 pb-0.5"
          >
            <span>learnyourway.withgoogle.com</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <span className="text-slate-600">·</span>
          <button
            onClick={onReplay}
            className="text-xs text-slate-400 hover:text-white flex items-center gap-1 transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Watch Again (60s)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
