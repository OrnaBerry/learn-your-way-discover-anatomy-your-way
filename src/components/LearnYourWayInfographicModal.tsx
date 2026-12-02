import React, { useState } from 'react';
import { X, Sparkles, BookOpen, Network, Headphones, CheckCircle2, FileText, Layers, ZoomIn, Download } from 'lucide-react';

interface LearnYourWayInfographicModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLaunchLiveSandbox: (tab?: 'text' | 'mindmap' | 'audio' | 'quiz' | 'gemini' | 'infographic') => void;
}

export const LearnYourWayInfographicModal: React.FC<LearnYourWayInfographicModalProps> = ({
  isOpen,
  onClose,
  onLaunchLiveSandbox,
}) => {
  const [activeView, setActiveView] = useState<'infographic' | 'architecture' | 'systems'>('infographic');
  const [isZoomed, setIsZoomed] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 select-none">
      <div className="bg-[#090e1a] border border-slate-700/80 rounded-2xl max-w-5xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Academic Modal Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/90">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-blue-400">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm sm:text-base font-semibold text-white tracking-tight">
                  Learn Your Way: Pedagogical Architecture & Anatomy Infographic
                </span>
                <span className="text-[11px] bg-blue-950 text-blue-300 px-2 py-0.5 rounded border border-blue-800/60 font-mono hidden sm:inline">
                  Google Learning Science
                </span>
              </div>
              <span className="text-xs text-slate-400">
                Peer-reviewed multimodal learning framework for medical & anatomical curricula
              </span>
            </div>
          </div>

          {/* View Toggles & Close */}
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center bg-slate-900 p-1 rounded-lg border border-slate-800 text-xs">
              <button
                onClick={() => setActiveView('infographic')}
                className={`px-3 py-1 rounded-md transition-colors ${
                  activeView === 'infographic'
                    ? 'bg-blue-600 text-white font-medium shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Core Infographic
              </button>
              <button
                onClick={() => setActiveView('architecture')}
                className={`px-3 py-1 rounded-md transition-colors ${
                  activeView === 'architecture'
                    ? 'bg-blue-600 text-white font-medium shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Transformation Pipeline
              </button>
              <button
                onClick={() => setActiveView('systems')}
                className={`px-3 py-1 rounded-md transition-colors ${
                  activeView === 'systems'
                    ? 'bg-blue-600 text-white font-medium shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Anatomy Systems Matrix
              </button>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {/* VIEW 1: Full Graphic Infographic */}
          {activeView === 'infographic' && (
            <div className="space-y-6">
              {/* Infographic Graphic Container */}
              <div
                className="relative w-full rounded-xl overflow-hidden border border-slate-800 bg-slate-950 shadow-2xl group cursor-pointer"
                onClick={() => setIsZoomed(!isZoomed)}
              >
                <img
                  src="/src/assets/images/learn_your_way_infographic_1790144099399.jpg"
                  alt="Learn Your Way Multimodal Anatomy Framework Infographic"
                  className={`w-full object-cover transition-transform duration-500 ${
                    isZoomed ? 'scale-125' : 'group-hover:scale-[1.01]'
                  }`}
                />
                <div className="absolute bottom-3 right-3 bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 text-xs text-slate-300 flex items-center gap-1.5 pointer-events-none">
                  <ZoomIn className="w-3.5 h-3.5 text-blue-400" />
                  <span>{isZoomed ? 'Click to minimize' : 'Click to zoom'}</span>
                </div>
              </div>

              {/* Clarifying Multi-Modal Pillars */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Pillar 1 */}
                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-7 h-7 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center">
                      <FileText className="w-4 h-4" />
                    </div>
                    <h4 className="text-xs font-semibold text-white">1. Immersive Text</h4>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Contextual AI micro-breakdowns embedded directly in textbook prose. Instant etymology, clinical high-yield facts, and anatomical mnemonics.
                  </p>
                  <button
                    onClick={() => {
                      onLaunchLiveSandbox('text');
                      onClose();
                    }}
                    className="mt-3 text-[11px] font-medium text-blue-400 hover:text-blue-300 flex items-center gap-1"
                  >
                    <span>Test Immersive Text</span>
                    <span>→</span>
                  </button>
                </div>

                {/* Pillar 2 */}
                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-7 h-7 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
                      <Network className="w-4 h-4" />
                    </div>
                    <h4 className="text-xs font-semibold text-white">2. Relational Mindmap</h4>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Dynamic graph theory model mapping cross-organ interdependencies: skeletal mineral leverage, muscular force generation, and capillary perfusion.
                  </p>
                  <button
                    onClick={() => {
                      onLaunchLiveSandbox('mindmap');
                      onClose();
                    }}
                    className="mt-3 text-[11px] font-medium text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
                  >
                    <span>Explore Mindmap</span>
                    <span>→</span>
                  </button>
                </div>

                {/* Pillar 3 */}
                <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-7 h-7 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center">
                      <Headphones className="w-4 h-4" />
                    </div>
                    <h4 className="text-xs font-semibold text-white">3. Commute Audio & Slides</h4>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Synthesized speech lectures paired with dual-coded high-yield slides, optimized for mobile transit retention during campus commutes.
                  </p>
                  <button
                    onClick={() => {
                      onLaunchLiveSandbox('audio');
                      onClose();
                    }}
                    className="mt-3 text-[11px] font-medium text-sky-400 hover:text-sky-300 flex items-center gap-1"
                  >
                    <span>Launch Commuter Audio</span>
                    <span>→</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* VIEW 2: Technical Pipeline */}
          {activeView === 'architecture' && (
            <div className="space-y-4">
              <div className="p-5 rounded-xl bg-slate-950 border border-slate-800">
                <h3 className="text-sm font-semibold text-white mb-2">
                  Multi-Modal Knowledge Ingestion Pipeline
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  Learn Your Way transforms dense static medical volumes (e.g. Gray's Anatomy, Netter's Atlas) into an adaptive, multimodal study ecosystem.
                </p>

                <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
                  <div className="w-full md:w-1/4 p-3 rounded-lg bg-slate-900 border border-slate-800 text-center">
                    <span className="font-semibold text-purple-400 block mb-1">Step 1: Curriculum Ingestion</span>
                    <span className="text-slate-400">Gemini Trained for Education: Semantic Extraction</span>
                  </div>
                  <span className="text-slate-500 font-bold hidden md:inline">➔</span>
                  <div className="w-full md:w-1/4 p-3 rounded-lg bg-slate-900 border border-slate-800 text-center">
                    <span className="font-semibold text-blue-400 block mb-1">Step 2: Semantic Graph</span>
                    <span className="text-slate-400">Entity Relation Extraction & System Taxonomy</span>
                  </div>
                  <span className="text-slate-500 font-bold hidden md:inline">➔</span>
                  <div className="w-full md:w-1/4 p-3 rounded-lg bg-slate-900 border border-slate-800 text-center">
                    <span className="font-semibold text-emerald-400 block mb-1">Step 3: Synthesis</span>
                    <span className="text-slate-400">Dual-Coded Multi-Modal Delivery & Retrieval</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-blue-950/20 border border-blue-900/40 text-xs text-slate-300">
                <span className="font-semibold text-blue-300 block mb-1">Cognitive Psychology Foundation:</span>
                Based on Paivio’s Dual-Coding Theory and Sweller’s Cognitive Load Theory: presenting anatomical systems simultaneously through spatial network visualizations (Mindmaps) and verbal narratives (Audio Lessons) lowers cognitive friction and cements long-term memory.
              </div>
            </div>
          )}

          {/* VIEW 3: Systems Matrix */}
          {activeView === 'systems' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400">
                      <th className="py-2.5 px-3 font-semibold">Anatomical System</th>
                      <th className="py-2.5 px-3 font-semibold">Primary Physiological Role</th>
                      <th className="py-2.5 px-3 font-semibold">Learn Your Way Adaptive Modality</th>
                      <th className="py-2.5 px-3 font-semibold">Cross-System Integration</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-900 text-slate-300">
                    <tr>
                      <td className="py-2.5 px-3 font-semibold text-amber-300">Skeletal</td>
                      <td className="py-2.5 px-3">206 bones, mechanical levers & hematopoiesis</td>
                      <td className="py-2.5 px-3 text-blue-400">Interactive Mindmap (Leverages)</td>
                      <td className="py-2.5 px-3 text-slate-400">Anchors muscular tendons, stores Ca2+</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-semibold text-pink-300">Muscular</td>
                      <td className="py-2.5 px-3">600+ striated & smooth muscles, force transduction</td>
                      <td className="py-2.5 px-3 text-blue-400">Immersive Text (Myofibril popup)</td>
                      <td className="py-2.5 px-3 text-slate-400">Demands continuous arterial O2 perfusion</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-semibold text-red-300">Cardiovascular</td>
                      <td className="py-2.5 px-3">Myocardial pump & 96,000 km vascular network</td>
                      <td className="py-2.5 px-3 text-blue-400">Commute Audio (Circulation flow)</td>
                      <td className="py-2.5 px-3 text-slate-400">Regulated by autonomic nervous signals</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-semibold text-indigo-300">Central Nervous</td>
                      <td className="py-2.5 px-3">Brain & spinal cord, action potentials</td>
                      <td className="py-2.5 px-3 text-blue-400">Narrated Slides (Synaptic transmission)</td>
                      <td className="py-2.5 px-3 text-slate-400">Discharges ACh across motor endplates</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 border-t border-slate-800 bg-slate-950 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-400">
            <span>Learn Your Way with Google</span>
            <span>·</span>
            <span>learnyourway.withgoogle.com</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                onLaunchLiveSandbox('text');
                onClose();
              }}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg shadow transition-colors flex items-center gap-1.5"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Launch Live Anatomy Sandbox</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
