import React, { useState, useEffect } from 'react';
import { Headphones, Play, Pause, FastForward, Presentation, Music, Sparkles } from 'lucide-react';
import { audioFx } from '../../utils/audioSynthesizer.ts';

interface Scene3Props {
  progress: number; // 0 to 1 within this scene (25 to 40s)
  onJumpToLive: () => void;
}

export const Scene3CommuteAudio: React.FC<Scene3Props> = ({ progress, onJumpToLive }) => {
  // 0 to 0.5: Audio Lesson Mode (headphones, waveform)
  // 0.5 to 1.0: Switches seamlessly to "Slides & Narration" mode
  const isSlidesMode = progress > 0.5;
  const [isPlaying, setIsPlaying] = useState(true);

  // Animated waveform bars
  const waveHeights = [40, 75, 95, 60, 80, 45, 90, 65, 35, 70, 85, 50, 95, 60, 40];

  return (
    <div className="relative w-full h-full bg-[#060a12] overflow-hidden flex items-center justify-center p-4 sm:p-8 select-none">
      {/* Commuter bus background */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-700"
        style={{
          backgroundImage: `url('/src/assets/images/student_commute_bus_1790143571855.jpg')`,
          opacity: 0.35,
          filter: 'brightness(0.75) contrast(1.1)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#060a12] via-[#060a12]/70 to-[#060a12]/40" />

      {/* Floating Context Pill */}
      <div className="absolute top-4 left-6 z-20 flex items-center gap-2">
        <span className="text-xs font-semibold text-sky-400 bg-sky-950/80 border border-sky-800/80 px-3 py-1 rounded-full flex items-center gap-1.5 shadow">
          <Headphones className="w-3.5 h-3.5 text-sky-400" />
          Commute Mode · Transit Optimized
        </span>
        <button
          onClick={onJumpToLive}
          className="text-[11px] font-medium text-slate-300 hover:text-white bg-slate-900/80 border border-slate-700 px-2.5 py-1 rounded-full hidden sm:inline"
        >
          Try in live sandbox
        </button>
      </div>

      {/* Centerpiece: High-fidelity Smartphone Container Mockup */}
      <div className="relative z-10 w-full max-w-[340px] sm:max-w-[380px] bg-slate-950 rounded-[32px] p-3.5 border-4 border-slate-700/80 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] ring-1 ring-white/10">
        {/* Dynamic Island / Speaker notch */}
        <div className="w-24 h-4 bg-slate-900 rounded-full mx-auto mb-3 flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-slate-800" />
        </div>

        {/* Mobile App Header */}
        <div className="flex items-center justify-between px-2 mb-3">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-semibold text-white">Learn Your Way</span>
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
          </div>
          {/* Segmented control showing mode switch */}
          <div className="flex items-center bg-slate-900 p-0.5 rounded-lg border border-slate-800 text-[10px]">
            <button
              className={`px-2 py-1 rounded-md transition-colors flex items-center gap-1 ${
                !isSlidesMode ? 'bg-sky-500 text-white font-medium shadow-sm' : 'text-slate-400'
              }`}
            >
              <Music className="w-3 h-3" />
              Audio
            </button>
            <button
              className={`px-2 py-1 rounded-md transition-colors flex items-center gap-1 ${
                isSlidesMode ? 'bg-indigo-500 text-white font-medium shadow-sm' : 'text-slate-400'
              }`}
            >
              <Presentation className="w-3 h-3" />
              Slides
            </button>
          </div>
        </div>

        {/* Mode View 1: Audio Lesson Mode */}
        {!isSlidesMode ? (
          <div className="p-4 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 animate-in fade-in duration-300">
            <div className="w-full h-32 rounded-xl bg-slate-900/90 border border-slate-800 flex flex-col items-center justify-center p-3 relative overflow-hidden mb-4">
              {/* Dynamic waveform visualization */}
              <div className="flex items-center gap-1.5 h-16 w-full justify-center">
                {waveHeights.map((h, i) => (
                  <div
                    key={i}
                    className="w-1.5 bg-gradient-to-t from-sky-500 to-blue-400 rounded-full transition-all duration-300"
                    style={{
                      height: isPlaying ? `${Math.min(100, Math.max(20, h * (0.6 + Math.sin(progress * 20 + i) * 0.4)))}%` : '15%',
                    }}
                  />
                ))}
              </div>
              <span className="text-[10px] text-sky-400 mt-2 font-mono flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-ping" />
                Live AI Narrator · Speed 1.25x
              </span>
            </div>

            <h5 className="text-sm font-semibold text-white truncate">
              Central Nervous System: Architecture & Synaptic Flow
            </h5>
            <p className="text-xs text-slate-400 mt-0.5">Overview of Anatomy · Unit 3 Audio Lecture</p>

            {/* Audio Scrubber */}
            <div className="mt-4">
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-sky-400 rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(100, (progress / 0.5) * 65 + 15)}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 mt-1">
                <span>04:12</span>
                <span>12:45</span>
              </div>
            </div>

            {/* Audio Controls */}
            <div className="flex items-center justify-center gap-6 mt-3">
              <button className="text-slate-400 hover:text-white transition-colors">
                <span className="text-[11px] font-mono font-medium">10s</span>
              </button>
              <button
                onClick={() => {
                  setIsPlaying(!isPlaying);
                  audioFx.playChime();
                }}
                className="w-10 h-10 rounded-full bg-sky-500 text-white flex items-center justify-center shadow-lg shadow-sky-500/25 hover:scale-105 transition-transform"
              >
                {isPlaying ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white ml-0.5" />}
              </button>
              <button className="text-slate-400 hover:text-white transition-colors">
                <FastForward className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          /* Mode View 2: Slides & Narration Mode */
          <div className="p-3.5 rounded-2xl bg-gradient-to-b from-indigo-950/40 to-slate-950 border border-indigo-500/30 animate-in fade-in duration-300">
            <div className="w-full h-36 rounded-xl bg-slate-900 border border-slate-800 p-3 flex flex-col justify-between mb-3 relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
                <span className="text-[10px] font-semibold text-indigo-300">Slide 1 of 4 · Brain & Cord</span>
                <span className="text-[9px] text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded">High Yield</span>
              </div>

              {/* Visual diagram representation */}
              <div className="flex items-center justify-around py-1">
                <div className="text-center">
                  <div className="w-9 h-9 rounded-full bg-indigo-500/20 border border-indigo-400/40 flex items-center justify-center mx-auto text-indigo-300 text-[10px] font-bold">
                    CNS
                  </div>
                  <span className="text-[9px] text-slate-300 mt-1 block">Brain + Cord</span>
                </div>
                <div className="text-indigo-400 font-bold text-xs">➔</div>
                <div className="text-center">
                  <div className="w-9 h-9 rounded-full bg-sky-500/20 border border-sky-400/40 flex items-center justify-center mx-auto text-sky-300 text-[10px] font-bold">
                    PNS
                  </div>
                  <span className="text-[9px] text-slate-300 mt-1 block">31 Pairs</span>
                </div>
              </div>

              <p className="text-[10px] text-slate-300 leading-snug bg-slate-950/60 p-1.5 rounded border border-slate-800/80">
                &ldquo;Sensory afferent signals enter the dorsal horn; motor efferent commands exit ventrally.&rdquo;
              </p>
            </div>

            <div className="flex items-center justify-between text-[11px] text-indigo-300 font-medium px-1">
              <span className="flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-indigo-400" />
                Synchronized voiceover active
              </span>
              <span className="text-[10px] text-slate-400">Swipe to advance</span>
            </div>
          </div>
        )}

        {/* Bottom home indicator bar */}
        <div className="w-28 h-1 bg-slate-700 rounded-full mx-auto mt-3" />
      </div>
    </div>
  );
};
