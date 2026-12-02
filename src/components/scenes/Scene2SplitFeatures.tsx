import React, { useState, useEffect } from 'react';
import { Heart, Activity, Network, FileText, Info, Zap, Sparkles } from 'lucide-react';
import { audioFx } from '../../utils/audioSynthesizer.ts';

interface Scene2Props {
  progress: number; // 0 to 1 within this scene (10 to 25s)
  onJumpToLive: () => void;
}

export const Scene2SplitFeatures: React.FC<Scene2Props> = ({ progress, onJumpToLive }) => {
  // progress phases:
  // 0 - 0.45: Focusing on Immersive Text highlight on the left
  // 0.45 - 1.0: Student clicks "Mindmap", web springs to life on the right
  const isMindmapFocused = progress > 0.45;
  const [selectedTerm, setSelectedTerm] = useState<'cardio' | 'skeletal'>('cardio');
  const [selectedNode, setSelectedNode] = useState<string | null>(null);

  useEffect(() => {
    if (progress > 0.45 && !selectedNode) {
      setSelectedNode('skeletal');
    }
  }, [progress, selectedNode]);

  return (
    <div className="relative w-full h-full bg-[#080d1a] overflow-hidden flex flex-col justify-center p-3 sm:p-6 select-none">
      {/* Subtle anatomy background texture */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10 pointer-events-none"
        style={{ backgroundImage: `url('/src/assets/images/anatomy_systems_diagram_1790143561746.jpg')` }}
      />

      {/* Header bar indicating split view features */}
      <div className="flex items-center justify-between mb-3 px-2 z-10">
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-blue-400 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            Adaptive Learning Dual Engine
          </span>
          <span className="text-xs text-slate-500 hidden sm:inline">·</span>
          <span className="text-xs text-slate-400 hidden sm:inline">
            Side-by-side micro-definition & macro-architecture
          </span>
        </div>
        <button
          onClick={onJumpToLive}
          className="text-[11px] font-medium text-blue-400 hover:text-blue-300 bg-blue-950/60 hover:bg-blue-900/60 border border-blue-800/60 px-2.5 py-1 rounded transition-colors"
        >
          Try Full Sandbox →
        </button>
      </div>

      {/* The Split Screen Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-[82%] relative z-10">
        {/* LEFT PANEL: Immersive Text Feature */}
        <div
          className={`flex flex-col bg-slate-900/90 border rounded-xl p-4 transition-all duration-500 relative overflow-hidden ${
            !isMindmapFocused
              ? 'border-blue-500/80 ring-2 ring-blue-500/20 shadow-xl'
              : 'border-slate-800 opacity-90'
          }`}
        >
          <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-blue-500/20 text-blue-400 flex items-center justify-center">
                <FileText className="w-3.5 h-3.5" />
              </div>
              <h4 className="text-xs font-semibold text-slate-200">Immersive Text Mode</h4>
            </div>
            <span className="text-[10px] text-blue-400 bg-blue-950/80 px-2 py-0.5 rounded font-mono">
              AI Breakdown Active
            </span>
          </div>

          {/* Reading text with interactive highlight */}
          <div className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans space-y-3 flex-1 overflow-y-auto pr-1">
            <p>
              In human physiology, the{' '}
              <button
                onClick={() => {
                  setSelectedTerm('cardio');
                  audioFx.playChime();
                }}
                className={`relative font-semibold px-1.5 py-0.5 rounded cursor-pointer transition-all ${
                  selectedTerm === 'cardio'
                    ? 'bg-red-500/30 text-red-200 border-b-2 border-red-500 shadow-sm shadow-red-500/30'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                Cardiovascular System
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-400 ml-1 animate-pulse" />
              </button>{' '}
              functions in continuous synergy with the muscular and skeletal frameworks.
            </p>
            <p>
              Blood pumped by the myocardium carries essential oxygen to{' '}
              <button
                onClick={() => {
                  setSelectedTerm('skeletal');
                  audioFx.playChime();
                }}
                className={`font-semibold px-1.5 py-0.5 rounded cursor-pointer transition-all ${
                  selectedTerm === 'skeletal'
                    ? 'bg-amber-500/30 text-amber-200 border-b-2 border-amber-500'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                Skeletal Leverage
              </button>{' '}
              points, sustaining sarcomeric contraction and preventing metabolic lactic fatigue.
            </p>
          </div>

          {/* Dynamic AI Definition Pop-Up Card */}
          <div className="mt-3 p-3 rounded-lg bg-slate-950/95 border border-slate-700/80 shadow-2xl relative animate-in fade-in zoom-in-95 duration-300">
            {selectedTerm === 'cardio' ? (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-1.5">
                    <Heart className="w-3.5 h-3.5 text-red-400 fill-red-500" />
                    <span className="text-xs font-bold text-red-300">Cardiovascular System</span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">/kahr-dee-oh-VAS-kyuh-ler/</span>
                </div>
                <p className="text-[11px] text-slate-300 leading-snug">
                  The closed circulatory loop of heart and blood vessels delivering O2 and nutrients.
                </p>
                <div className="mt-2 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-400">
                  <span className="text-emerald-400 font-medium">Mnemonic: HPV-B (Heart, Pumps, Vessels, Blood)</span>
                  <span className="text-slate-500">7,500 L/day</span>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-amber-400" />
                    <span className="text-xs font-bold text-amber-300">Skeletal Leverage</span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">Class 1, 2 & 3 Levers</span>
                </div>
                <p className="text-[11px] text-slate-300 leading-snug">
                  Bones act as rigid mechanical levers pivoting around synovial joints actuated by tendons.
                </p>
                <div className="mt-2 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-400">
                  <span className="text-amber-400 font-medium">206 Bones · Axial & Appendicular</span>
                  <span className="text-slate-500">Focal Fulcrum</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT PANEL: Interactive Mindmap Feature */}
        <div
          className={`flex flex-col bg-slate-900/90 border rounded-xl p-4 transition-all duration-500 relative overflow-hidden ${
            isMindmapFocused
              ? 'border-indigo-500/80 ring-2 ring-indigo-500/20 shadow-xl'
              : 'border-slate-800 opacity-90'
          }`}
        >
          <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-2">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
                <Network className="w-3.5 h-3.5" />
              </div>
              <h4 className="text-xs font-semibold text-slate-200">Interactive Mindmap Mode</h4>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-indigo-400 bg-indigo-950/80 px-2 py-0.5 rounded font-mono">
                Relational Web
              </span>
            </div>
          </div>

          {/* Interactive Mindmap Web (SVG canvas) */}
          <div className="flex-1 relative w-full h-full rounded-lg bg-slate-950/80 border border-slate-800/60 overflow-hidden flex items-center justify-center">
            <svg className="w-full h-full absolute inset-0">
              <defs>
                <linearGradient id="grad-skel-musc" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#ec4899" stopOpacity="0.8" />
                </linearGradient>
                <linearGradient id="grad-card-musc" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ef4444" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#ec4899" stopOpacity="0.8" />
                </linearGradient>
              </defs>

              {/* Connecting lines between systems */}
              <line x1="28%" y1="35%" x2="72%" y2="35%" stroke="url(#grad-skel-musc)" strokeWidth="2.5" strokeDasharray="4 2" />
              <line x1="28%" y1="35%" x2="28%" y2="70%" stroke="#38bdf8" strokeWidth="2" strokeOpacity="0.5" />
              <line x1="28%" y1="70%" x2="72%" y2="35%" stroke="url(#grad-card-musc)" strokeWidth="2" strokeDasharray="4 2" />
              <line x1="72%" y1="35%" x2="72%" y2="70%" stroke="#818cf8" strokeWidth="2" strokeOpacity="0.5" />
            </svg>

            {/* Interactive Node 1: Skeletal System */}
            <button
              onClick={() => {
                setSelectedNode('skeletal');
                audioFx.playChime();
              }}
              style={{ left: '16%', top: '24%' }}
              className={`absolute transform -translate-x-1/2 -translate-y-1/2 p-2.5 rounded-xl border transition-all cursor-pointer ${
                selectedNode === 'skeletal'
                  ? 'bg-amber-500/20 border-amber-400 scale-110 shadow-lg shadow-amber-500/20'
                  : 'bg-slate-900 border-slate-700 hover:border-slate-500'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span className="text-[11px] font-semibold text-amber-200">Skeletal</span>
              </div>
              <span className="text-[9px] text-slate-400 block mt-0.5">206 bones leverage</span>
            </button>

            {/* Interactive Node 2: Muscular System */}
            <button
              onClick={() => {
                setSelectedNode('muscular');
                audioFx.playChime();
              }}
              style={{ left: '84%', top: '24%' }}
              className={`absolute transform -translate-x-1/2 -translate-y-1/2 p-2.5 rounded-xl border transition-all cursor-pointer ${
                selectedNode === 'muscular'
                  ? 'bg-pink-500/20 border-pink-400 scale-110 shadow-lg shadow-pink-500/20'
                  : 'bg-slate-900 border-slate-700 hover:border-slate-500'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-pink-400" />
                <span className="text-[11px] font-semibold text-pink-200">Muscular</span>
              </div>
              <span className="text-[9px] text-slate-400 block mt-0.5">600+ muscles force</span>
            </button>

            {/* Interactive Node 3: Cardiovascular System */}
            <button
              onClick={() => {
                setSelectedNode('cardio');
                audioFx.playChime();
              }}
              style={{ left: '16%', top: '76%' }}
              className={`absolute transform -translate-x-1/2 -translate-y-1/2 p-2.5 rounded-xl border transition-all cursor-pointer ${
                selectedNode === 'cardio'
                  ? 'bg-red-500/20 border-red-400 scale-110 shadow-lg shadow-red-500/20'
                  : 'bg-slate-900 border-slate-700 hover:border-slate-500'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-red-400" />
                <span className="text-[11px] font-semibold text-red-200">Cardiovascular</span>
              </div>
              <span className="text-[9px] text-slate-400 block mt-0.5">Perfusion & O2</span>
            </button>

            {/* Interactive Node 4: Nervous System */}
            <button
              onClick={() => {
                setSelectedNode('nervous');
                audioFx.playChime();
              }}
              style={{ left: '84%', top: '76%' }}
              className={`absolute transform -translate-x-1/2 -translate-y-1/2 p-2.5 rounded-xl border transition-all cursor-pointer ${
                selectedNode === 'nervous'
                  ? 'bg-indigo-500/20 border-indigo-400 scale-110 shadow-lg shadow-indigo-500/20'
                  : 'bg-slate-900 border-slate-700 hover:border-slate-500'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-indigo-400" />
                <span className="text-[11px] font-semibold text-indigo-200">Central Nervous</span>
              </div>
              <span className="text-[9px] text-slate-400 block mt-0.5">Motor impulses</span>
            </button>

            {/* Relationship Callout Pill Docked At Bottom to keep center clear */}
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 bg-slate-900/95 border border-indigo-500/40 rounded-lg px-3 py-1 text-center shadow-lg z-10 backdrop-blur-md">
              <span className="text-[10px] text-indigo-300 font-semibold flex items-center gap-1 justify-center">
                <Zap className="w-3 h-3 text-yellow-400" />
                Tendon & Lever Coupling · Tendons anchor muscle to bone
              </span>
            </div>
          </div>

          <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400 px-1">
            <span>Click any node to inspect systemic link</span>
            <span className="text-indigo-400 font-mono">Macro Architecture</span>
          </div>
        </div>
      </div>
    </div>
  );
};
