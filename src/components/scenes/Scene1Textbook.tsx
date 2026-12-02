import React, { useEffect, useState } from 'react';
import { BookOpen, Sparkles, ArrowRight, MousePointer2 } from 'lucide-react';

interface Scene1Props {
  progress: number; // 0 to 1 within this scene (0 to 10s)
  onJumpToLive: () => void;
}

export const Scene1Textbook: React.FC<Scene1Props> = ({ progress, onJumpToLive }) => {
  // Phase 1 (0 to 0.48): Overwhelmed traditional textbook
  // Phase 2 (0.48 to 1.0): Transition to Learn Your Way homepage & click module
  const isTransitioning = progress > 0.48;
  const isModuleClicked = progress > 0.78;

  const [cursorPos, setCursorPos] = useState({ x: 10, y: 70 });

  useEffect(() => {
    if (progress <= 0.48) {
      setCursorPos({ x: 20, y: 80 });
    } else if (progress <= 0.78) {
      setCursorPos({ x: 50, y: 55 });
    } else {
      setCursorPos({ x: 50, y: 55 });
    }
  }, [progress]);

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#070b14] flex items-center justify-center select-none">
      {/* Background imagery */}
      <div
        className="absolute inset-0 transition-opacity duration-700 bg-cover bg-center"
        style={{
          backgroundImage: `url('/src/assets/images/student_dense_textbook_1790143545604.jpg')`,
          opacity: isTransitioning ? 0.15 : 0.4,
          filter: isTransitioning ? 'blur(8px)' : 'none',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-[#070b14]/70 to-[#070b14]/50" />

      {/* PHASE 1: Traditional Dense Textbook Struggle (0:00 - 0:05) */}
      <div
        className={`absolute inset-0 p-6 md:p-12 flex flex-col items-center justify-center transition-all duration-700 ${
          isTransitioning
            ? 'opacity-0 scale-95 pointer-events-none -translate-y-6'
            : 'opacity-100 scale-100'
        }`}
      >
        <div className="max-w-3xl w-full bg-amber-50/95 text-slate-900 rounded-lg shadow-2xl p-6 sm:p-8 border-4 border-amber-900/20 relative rotate-[-0.5deg]">
          {/* Simulated sticky note */}
          <div className="absolute -top-4 -right-4 bg-yellow-200 text-yellow-900 font-serif text-xs px-3 py-1.5 rounded shadow-md rotate-3 border border-yellow-300 font-semibold">
            Exam in 48 hrs: Chapters 14–22!
          </div>

          <div className="flex items-center justify-between border-b border-amber-300 pb-3 mb-4">
            <span className="text-xs uppercase tracking-widest text-amber-800 font-serif font-bold">
              Volume IV · Osteology & Musculoskeletal Topography
            </span>
            <span className="text-xs font-serif text-amber-700">p. 842</span>
          </div>

          <h3 className="font-serif text-xl sm:text-2xl font-bold text-amber-950 mb-3 leading-snug">
            § 84. Structural Dynamics of Trabecular Architecture & Synergistic Contraction
          </h3>

          <p className="font-serif text-xs sm:text-sm text-slate-700 leading-relaxed mb-4 text-justify line-clamp-4 sm:line-clamp-none">
            The axial skeleton comprises eighty individual osseous structures subject to mechanical torsional stress. Calcium hydroxyapatite crystals [Ca10(PO4)6(OH)2] form rigid compressive lattices, wherein Haversian canals transmit microvascular plexuses contiguous with periosteal innervation. Concurrently, concentric sarcomeric myofibrillar cross-bridges hydrolyze adenosine triphosphate to actuate torque across synovial articulation angles...
          </p>

          <div className="flex items-center gap-3 pt-2 border-t border-amber-200/80 text-xs text-amber-900/80">
            <span className="bg-red-100 text-red-700 font-semibold px-2 py-0.5 rounded">High Stress</span>
            <span>Over 600 muscles · 206 bones · 1,400 Latin terms</span>
          </div>
        </div>

        <div className="mt-5 text-center">
          <p className="text-sm font-medium text-slate-300 bg-slate-900/80 px-4 py-1.5 rounded-full border border-slate-700/60 inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-400 animate-ping" />
            Dense textbook memorization burnout
          </p>
        </div>
      </div>

      {/* PHASE 2: Transition to Learn Your Way Homepage (0:05 - 0:10) */}
      <div
        className={`absolute inset-0 p-4 sm:p-8 flex flex-col items-center justify-center transition-all duration-700 ${
          isTransitioning
            ? 'opacity-100 scale-100 translate-y-0'
            : 'opacity-0 scale-105 pointer-events-none translate-y-6'
        }`}
      >
        <div className="max-w-3xl w-full bg-slate-900/95 border border-slate-700 rounded-xl shadow-2xl p-5 sm:p-7 backdrop-blur-xl">
          {/* Simulated Browser Bar */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-5">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/70 inline-block" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/70 inline-block" />
              <span className="w-3 h-3 rounded-full bg-green-500/70 inline-block" />
            </div>
            <div className="bg-slate-950 px-4 py-1 rounded-md text-xs font-mono text-slate-400 border border-slate-800 flex items-center gap-2">
              <Sparkles className="w-3 h-3 text-blue-400" />
              learnyourway.withgoogle.com
            </div>
            <span className="text-xs text-slate-500">Google Experiment</span>
          </div>

          <div className="flex items-start justify-between mb-4">
            <div>
              <span className="text-xs font-semibold text-blue-400 tracking-wider uppercase">
                AI Curriculum Transformer
              </span>
              <h2 className="text-xl sm:text-2xl font-semibold text-white mt-1">
                Your Course Material, Reimagined
              </h2>
            </div>
            <span className="text-xs text-slate-400 bg-slate-800 px-2.5 py-1 rounded-md">
              Medical & Health Sciences
            </span>
          </div>

          {/* Module Card that gets clicked */}
          <div
            onClick={onJumpToLive}
            className={`mt-3 p-4 sm:p-5 rounded-xl border transition-all duration-500 cursor-pointer ${
              isModuleClicked
                ? 'bg-blue-600/20 border-blue-500 shadow-lg shadow-blue-500/10 scale-[1.02]'
                : 'bg-slate-800/80 border-slate-700 hover:border-slate-600'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-500/20 border border-blue-500/30 flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-white flex items-center gap-2">
                    Overview of Anatomy & Physiology
                    {isModuleClicked && (
                      <span className="text-xs bg-blue-500 text-white font-medium px-2 py-0.5 rounded-full animate-pulse">
                        Opening...
                      </span>
                    )}
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Cardiovascular, Skeletal & Muscular Systems · 4 Adaptive Learning Modes
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-right hidden sm:block">
                  <span className="text-xs font-medium text-emerald-400 block">AI Ingestion Ready</span>
                  <span className="text-[11px] text-blue-400 font-medium">Gemini for Education</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-md">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>

          {/* Simulated animated cursor */}
          <div
            className="absolute transition-all duration-700 pointer-events-none z-20"
            style={{
              left: `${cursorPos.x}%`,
              top: `${cursorPos.y}%`,
              opacity: isTransitioning ? 1 : 0,
            }}
          >
            <div className="flex items-center gap-1.5">
              <MousePointer2 className="w-6 h-6 text-blue-400 fill-blue-500 drop-shadow-md" />
              <span className="text-[10px] bg-blue-900/90 text-blue-200 px-1.5 py-0.5 rounded shadow border border-blue-400/40">
                Click to explore
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
