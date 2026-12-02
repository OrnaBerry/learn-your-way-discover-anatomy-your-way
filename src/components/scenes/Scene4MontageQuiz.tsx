import React, { useEffect, useState } from 'react';
import { CheckCircle2, Award, Brain, Zap, Sparkles } from 'lucide-react';
import { audioFx } from '../../utils/audioSynthesizer.ts';

interface Scene4Props {
  progress: number; // 0 to 1 within this scene (40 to 50s)
  onJumpToLive: () => void;
}

export const Scene4MontageQuiz: React.FC<Scene4Props> = ({ progress, onJumpToLive }) => {
  // Phase:
  // 0 - 0.4: Question appears, options animate
  // 0.4 - 1.0: "Cardiovascular System" clicked -> correct explosion, student aha photo illuminates
  const isAnswered = progress > 0.35;
  const [playedSound, setPlayedSound] = useState(false);

  useEffect(() => {
    if (isAnswered && !playedSound) {
      audioFx.playSuccess();
      setPlayedSound(true);
    }
  }, [isAnswered, playedSound]);

  return (
    <div className="relative w-full h-full bg-[#070d18] overflow-hidden flex items-center justify-center p-4 sm:p-8 select-none">
      {/* Background with student aha moment photo */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-700"
        style={{
          backgroundImage: `url('/src/assets/images/student_aha_moment_1790143583797.jpg')`,
          opacity: isAnswered ? 0.35 : 0.15,
          transform: isAnswered ? 'scale(1.03)' : 'scale(1)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#070d18] via-[#070d18]/70 to-[#070d18]/40" />

      {/* Floating Learning Science Accents */}
      <div className="absolute top-4 left-6 z-20 flex items-center gap-2">
        <span className="text-xs font-semibold text-emerald-400 bg-emerald-950/80 border border-emerald-800/80 px-3 py-1 rounded-full flex items-center gap-1.5 shadow">
          <Brain className="w-3.5 h-3.5 text-emerald-400" />
          Active Retrieval Practice · Google AI
        </span>
      </div>

      <div className="relative z-10 max-w-4xl w-full grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Left / Center Quiz Card (7 cols) */}
        <div className="md:col-span-7 bg-slate-900/95 border border-slate-700 rounded-2xl p-5 sm:p-6 shadow-2xl backdrop-blur-md relative overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-400" />
              <span className="text-xs font-semibold text-slate-300">Quick Knowledge Check</span>
            </div>
            <span className="text-xs font-mono text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded flex items-center gap-1">
              <Zap className="w-3 h-3 text-emerald-400" />
              Question 1/3
            </span>
          </div>

          <h3 className="text-sm sm:text-base font-semibold text-white mb-4 leading-snug">
            Which system delivers oxygen-rich blood directly to contracting skeletal muscle fibers?
          </h3>

          {/* Options */}
          <div className="space-y-2.5">
            {/* Correct Option */}
            <div
              className={`p-3 rounded-xl border transition-all duration-400 flex items-center justify-between ${
                isAnswered
                  ? 'bg-emerald-950/80 border-emerald-500 shadow-lg shadow-emerald-500/20 text-white translate-x-1'
                  : 'bg-slate-800/80 border-slate-700 text-slate-200 hover:border-slate-600'
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold ${
                    isAnswered ? 'bg-emerald-500 text-slate-950' : 'bg-slate-700 text-slate-300'
                  }`}
                >
                  A
                </span>
                <span className="text-xs sm:text-sm font-medium">Cardiovascular System</span>
              </div>
              {isAnswered && (
                <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-semibold animate-in zoom-in-75">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Correct! +100 XP</span>
                </div>
              )}
            </div>

            {/* Distractor Option B */}
            <div className="p-3 rounded-xl border bg-slate-800/40 border-slate-800 text-slate-400 flex items-center gap-3 text-xs sm:text-sm">
              <span className="w-6 h-6 rounded-md bg-slate-800 text-slate-500 flex items-center justify-center text-xs font-bold">
                B
              </span>
              <span>Lymphatic Drainage System</span>
            </div>

            {/* Distractor Option C */}
            <div className="p-3 rounded-xl border bg-slate-800/40 border-slate-800 text-slate-400 flex items-center gap-3 text-xs sm:text-sm">
              <span className="w-6 h-6 rounded-md bg-slate-800 text-slate-500 flex items-center justify-center text-xs font-bold">
                C
              </span>
              <span>Integumentary Layer</span>
            </div>
          </div>

          {/* Explanation reveal upon answer */}
          <div
            className={`mt-4 pt-3 border-t border-slate-800 transition-all duration-500 ${
              isAnswered ? 'opacity-100 max-h-24' : 'opacity-0 max-h-0 overflow-hidden'
            }`}
          >
            <p className="text-xs text-slate-300 leading-relaxed">
              <span className="font-semibold text-emerald-400">Mastery Insight:</span> Arterial capillary beds dilate in response to nitric oxide release, matching perfusion directly to muscular metabolic demand.
            </p>
          </div>
        </div>

        {/* Right Montage Spotlight Card (5 cols) */}
        <div className="md:col-span-5 flex flex-col gap-3">
          <div
            className={`rounded-2xl border p-4 transition-all duration-500 ${
              isAnswered
                ? 'bg-slate-900/90 border-blue-500/40 shadow-xl'
                : 'bg-slate-900/60 border-slate-800 opacity-80'
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              <Award className="w-4 h-4 text-yellow-400" />
              <span className="text-xs font-semibold text-white">The Comprehension Shift</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Moving beyond rote flashcard fatigue: dynamic multi-sensory reinforcement embeds long-term anatomical recall.
            </p>
            <div className="mt-3 flex items-center justify-between text-[11px] text-blue-300 bg-blue-950/60 border border-blue-800/40 rounded-lg p-2">
              <span className="flex items-center gap-1.5 font-medium">
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                Adaptive Reinforcement
              </span>
              <span className="text-slate-400 font-mono">98% Retention</span>
            </div>
          </div>

          <button
            onClick={onJumpToLive}
            className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-750 border border-slate-700 text-xs font-medium text-slate-200 hover:text-white transition-colors flex items-center justify-center gap-2"
          >
            <span>Try this anatomy quiz live</span>
            <span className="text-blue-400">→</span>
          </button>
        </div>
      </div>
    </div>
  );
};
