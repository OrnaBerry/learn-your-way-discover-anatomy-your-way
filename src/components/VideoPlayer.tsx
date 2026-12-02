import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  FileText,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  BookOpen,
  Layers,
  GraduationCap,
} from 'lucide-react';
import { VIDEO_SCENES } from '../data/videoData.ts';
import { Scene1Textbook } from './scenes/Scene1Textbook.tsx';
import { Scene2SplitFeatures } from './scenes/Scene2SplitFeatures.tsx';
import { Scene3CommuteAudio } from './scenes/Scene3CommuteAudio.tsx';
import { Scene4MontageQuiz } from './scenes/Scene4MontageQuiz.tsx';
import { Scene5CallToAction } from './scenes/Scene5CallToAction.tsx';
import { LearnYourWayInfographicModal } from './LearnYourWayInfographicModal.tsx';
import { audioFx, createSpeechEngine } from '../utils/audioSynthesizer.ts';

interface VideoPlayerProps {
  voiceEnabled: boolean;
  onToggleVoice: () => void;
  onOpenStoryboard: () => void;
  onJumpToLive: (initialTab?: 'text' | 'mindmap' | 'audio' | 'quiz' | 'gemini' | 'infographic') => void;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({
  voiceEnabled,
  onToggleVoice,
  onOpenStoryboard,
  onJumpToLive,
}) => {
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  // Default to 0.85x for measured, slow, unbroken academic delivery
  const [playbackRate, setPlaybackRate] = useState<number>(0.85);
  const [voiceGender, setVoiceGender] = useState<'female' | 'male'>('female');
  const [showCaptions, setShowCaptions] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isInfographicOpen, setIsInfographicOpen] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const lastSpokenSceneRef = useRef<number | null>(null);
  const speechEngine = React.useMemo(() => createSpeechEngine(), []);

  // Determine current active scene based on currentTime
  const currentScene =
    VIDEO_SCENES.find((s) => currentTime >= s.startTime && currentTime < s.endTime) ||
    VIDEO_SCENES[VIDEO_SCENES.length - 1];

  // Normalized progress within current scene [0, 1]
  const sceneDuration = currentScene.endTime - currentScene.startTime;
  const sceneProgress = Math.min(
    1,
    Math.max(0, (currentTime - currentScene.startTime) / sceneDuration),
  );

  // Playback timer ticker
  useEffect(() => {
    let animationFrameId: number;
    let lastTimestamp = performance.now();

    const tick = (now: number) => {
      const deltaSec = (now - lastTimestamp) / 1000;
      lastTimestamp = now;

      if (isPlaying) {
        setCurrentTime((prev) => {
          const next = prev + deltaSec * playbackRate;
          if (next >= 60) {
            setIsPlaying(false);
            speechEngine.stop();
            return 60;
          }
          return next;
        });
      }

      animationFrameId = requestAnimationFrame(tick);
    };

    animationFrameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPlaying, playbackRate, speechEngine]);

  // Voiceover coordination on scene change
  useEffect(() => {
    if (!isPlaying || !voiceEnabled) {
      if (!voiceEnabled) speechEngine.stop();
      return;
    }

    if (currentScene && currentScene.id !== lastSpokenSceneRef.current) {
      lastSpokenSceneRef.current = currentScene.id;
      speechEngine.speak(currentScene.audioText, playbackRate, undefined, voiceGender);
    }
  }, [isPlaying, voiceEnabled, currentScene, playbackRate, speechEngine, voiceGender]);

  // Keyboard shortcut: spacebar toggles play/pause
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space') {
        e.preventDefault();
        handleTogglePlay();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying, currentTime]);

  const handleTogglePlay = () => {
    if (currentTime >= 60) {
      setCurrentTime(0);
      lastSpokenSceneRef.current = null;
      setIsPlaying(true);
      return;
    }

    const nextPlayState = !isPlaying;
    setIsPlaying(nextPlayState);

    if (!nextPlayState) {
      speechEngine.stop();
    } else if (voiceEnabled && currentScene) {
      lastSpokenSceneRef.current = currentScene.id;
      speechEngine.speak(currentScene.audioText, playbackRate, undefined, voiceGender);
    }
  };

  const handleSeek = (newTime: number) => {
    const clamped = Math.max(0, Math.min(60, newTime));
    setCurrentTime(clamped);
    lastSpokenSceneRef.current = null;
    if (isPlaying && voiceEnabled) {
      const targetScene =
        VIDEO_SCENES.find((s) => clamped >= s.startTime && clamped < s.endTime) ||
        VIDEO_SCENES[VIDEO_SCENES.length - 1];
      if (targetScene) {
        lastSpokenSceneRef.current = targetScene.id;
        speechEngine.speak(targetScene.audioText, playbackRate);
      }
    }
  };

  const handleToggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  const handleJumpToScene = (sceneId: number) => {
    const target = VIDEO_SCENES.find((s) => s.id === sceneId);
    if (target) {
      handleSeek(target.startTime);
      audioFx.playTransition();
    }
  };

  function formatTime(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col items-center">
      {/* Academic Header Bar */}
      <div className="w-full flex flex-wrap items-center justify-between pb-3 mb-3 border-b border-slate-800 gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            <h1 className="text-lg sm:text-xl font-bold text-white font-display tracking-tight flex items-center gap-2">
              <span>Discover Anatomy Your Way</span>
              <span className="text-xs font-normal text-blue-400 bg-blue-950/90 border border-blue-800/60 px-2 py-0.5 rounded font-mono">
                60s Peer-Reviewed Curriculum
              </span>
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1.5">
            <GraduationCap className="w-3.5 h-3.5 text-slate-400" />
            <span>Google Learning Science multimodal framework: Immersive Text, Graph Mindmaps & Transit Audio.</span>
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {/* Infographic Button */}
          <button
            onClick={() => setIsInfographicOpen(true)}
            className="px-3 py-1.5 rounded-lg bg-indigo-950/80 hover:bg-indigo-900/80 text-xs font-medium text-indigo-200 border border-indigo-700/60 flex items-center gap-1.5 transition-colors shadow-sm"
          >
            <Layers className="w-3.5 h-3.5 text-indigo-400" />
            <span>View Infographic</span>
          </button>

          <button
            onClick={onOpenStoryboard}
            className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs font-medium text-slate-300 border border-slate-700 flex items-center gap-1.5 transition-colors"
          >
            <FileText className="w-3.5 h-3.5 text-blue-400" />
            <span>Script & Storyboard</span>
          </button>

          <button
            onClick={() => onJumpToLive('text')}
            className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white shadow transition-all flex items-center gap-1.5 active:scale-95"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Launch Anatomy Sandbox</span>
          </button>
        </div>
      </div>

      {/* Main Video Viewport (16:9 Aspect Ratio) - CENTER IS 100% CLEAN AND UNOBSTRUCTED */}
      <div
        ref={containerRef}
        className="w-full aspect-[16/9] max-h-[70vh] bg-black rounded-2xl overflow-hidden border border-slate-800 shadow-2xl relative flex flex-col justify-between group select-none"
      >
        {/* Render Scene Components (Unobstructed in center) */}
        <div className="absolute inset-0 z-0">
          {currentScene.id === 1 && (
            <Scene1Textbook
              progress={sceneProgress}
              onJumpToLive={() => onJumpToLive('text')}
            />
          )}
          {currentScene.id === 2 && (
            <Scene2SplitFeatures
              progress={sceneProgress}
              onJumpToLive={() => onJumpToLive('mindmap')}
            />
          )}
          {currentScene.id === 3 && (
            <Scene3CommuteAudio
              progress={sceneProgress}
              onJumpToLive={() => onJumpToLive('audio')}
            />
          )}
          {currentScene.id === 4 && (
            <Scene4MontageQuiz
              progress={sceneProgress}
              onJumpToLive={() => onJumpToLive('quiz')}
            />
          )}
          {currentScene.id === 5 && (
            <Scene5CallToAction
              progress={sceneProgress}
              onJumpToLive={onJumpToLive}
              onReplay={() => handleSeek(0)}
            />
          )}
        </div>

        {/* Top Overlay: Scene Index & Infographic / Sandbox Quick Access */}
        <div className="relative z-20 flex items-center justify-between p-3.5 pointer-events-auto bg-gradient-to-b from-black/85 via-black/40 to-transparent">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md bg-black/70 backdrop-blur-md border border-white/10 text-xs font-semibold text-white">
              Scene {currentScene.id} of 5
            </span>
            <span className="text-xs text-slate-300 font-medium hidden sm:inline">
              {currentScene.title}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsInfographicOpen(true)}
              className="px-2.5 py-1 rounded-lg bg-black/60 hover:bg-black/90 text-indigo-300 text-xs font-medium backdrop-blur-md border border-indigo-500/30 flex items-center gap-1.5 transition-all"
            >
              <Layers className="w-3 h-3 text-indigo-400" />
              <span className="hidden sm:inline">Framework Infographic</span>
            </button>
            <button
              onClick={() => {
                if (currentScene.id === 2) onJumpToLive('mindmap');
                else if (currentScene.id === 3) onJumpToLive('audio');
                else if (currentScene.id === 4) onJumpToLive('quiz');
                else if (currentScene.id === 5) onJumpToLive('gemini');
                else onJumpToLive('text');
              }}
              className="px-3 py-1 rounded-lg bg-blue-600/85 hover:bg-blue-600 text-white text-xs font-medium backdrop-blur-md border border-blue-400/30 flex items-center gap-1.5 shadow transition-all active:scale-95"
            >
              <Sparkles className="w-3 h-3 text-sky-200" />
              <span className="hidden sm:inline">Try {currentScene.keyFeature} Live</span>
              <span className="sm:hidden">Try Live</span>
            </button>
          </div>
        </div>

        {/* Big Center Play/Pause button on hover when paused */}
        {!isPlaying && (
          <div
            onClick={handleTogglePlay}
            className="absolute inset-0 z-20 flex items-center justify-center cursor-pointer bg-black/30 backdrop-blur-[2px] transition-all"
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-blue-600/90 text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-transform ring-4 ring-white/20">
              {currentTime >= 60 ? (
                <RotateCcw className="w-8 h-8" />
              ) : (
                <Play className="w-8 h-8 fill-white ml-1" />
              )}
            </div>
          </div>
        )}

        {/* Fullscreen Subtitle Rail Only (when in Fullscreen where outer rail isn't visible) */}
        {isFullscreen && showCaptions && (
          <div className="relative z-20 px-6 pb-2 text-center pointer-events-none">
            <div className="inline-block max-w-2xl bg-black/90 backdrop-blur-md px-4 py-1.5 rounded-xl border border-white/15 text-xs text-white shadow-2xl font-serif">
              <span className="text-blue-400 font-mono text-[11px] mr-2">VO:</span>
              &ldquo;{currentScene.audioText}&rdquo;
            </div>
          </div>
        )}

        {/* Bottom Video Controls & Scrubber */}
        <div className="relative z-20 bg-gradient-to-t from-black/95 via-black/85 to-transparent pt-6 pb-3 px-4 sm:px-6 pointer-events-auto">
          {/* Scrubber Timeline Bar with Scene Chapters */}
          <div className="relative w-full mb-3 flex items-center group/scrub">
            <div
              className="w-full h-2 bg-slate-800/90 rounded-full overflow-hidden cursor-pointer relative"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const clickX = e.clientX - rect.left;
                const ratio = clickX / rect.width;
                handleSeek(ratio * 60);
              }}
            >
              {/* Buffer / Progress Fill */}
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full transition-all"
                style={{ width: `${(currentTime / 60) * 100}%` }}
              />

              {/* Chapter division ticks on timeline */}
              {VIDEO_SCENES.map((s) => (
                <div
                  key={s.id}
                  style={{ left: `${(s.startTime / 60) * 100}%` }}
                  className="absolute top-0 bottom-0 w-0.5 bg-slate-950/80 pointer-events-none z-10"
                  title={`${s.title} (${s.startTime}s)`}
                />
              ))}
            </div>
          </div>

          {/* Controls Bottom Row */}
          <div className="flex items-center justify-between gap-2">
            {/* Left: Play/Pause, Prev/Next Scene, Timestamp */}
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={handleTogglePlay}
                className="w-8 h-8 rounded-full bg-white text-slate-900 flex items-center justify-center hover:scale-105 transition-transform"
                title={isPlaying ? 'Pause (Space)' : 'Play (Space)'}
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4 fill-slate-900" />
                ) : (
                  <Play className="w-4 h-4 fill-slate-900 ml-0.5" />
                )}
              </button>

              <button
                onClick={() => handleJumpToScene(Math.max(1, currentScene.id - 1))}
                disabled={currentScene.id === 1}
                className="text-slate-400 hover:text-white disabled:opacity-30 transition-colors p-1"
                title="Previous Scene"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                onClick={() => handleJumpToScene(Math.min(VIDEO_SCENES.length, currentScene.id + 1))}
                disabled={currentScene.id === VIDEO_SCENES.length}
                className="text-slate-400 hover:text-white disabled:opacity-30 transition-colors p-1"
                title="Next Scene"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => handleSeek(0)}
                className="text-slate-400 hover:text-white transition-colors p-1"
                title="Replay from beginning"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>

              {/* Time display */}
              <div className="text-xs font-mono text-slate-300 ml-1">
                <span>{formatTime(currentTime)}</span>
                <span className="text-slate-500"> / 1:00</span>
              </div>
            </div>

            {/* Center Chapter Pills (Desktop) */}
            <div className="hidden lg:flex items-center gap-1.5 text-[11px]">
              {VIDEO_SCENES.map((scene) => (
                <button
                  key={scene.id}
                  onClick={() => handleJumpToScene(scene.id)}
                  className={`px-2 py-1 rounded transition-colors ${
                    currentScene.id === scene.id
                      ? 'bg-blue-600 text-white font-medium shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 bg-slate-900/60'
                  }`}
                >
                  {formatTime(scene.startTime)} {scene.title.split(' ')[0]}
                </button>
              ))}
            </div>

            {/* Right: Narration Toggle, CC, Speed (Deliberate Academic Default), Fullscreen */}
            <div className="flex items-center gap-2">
              {/* Narration voice toggle */}
              <button
                onClick={onToggleVoice}
                className={`p-1.5 rounded-lg transition-colors ${
                  voiceEnabled ? 'text-blue-400 hover:text-blue-300' : 'text-slate-500 hover:text-slate-300'
                }`}
                title={voiceEnabled ? 'Mute AI Voiceover' : 'Enable AI Voiceover'}
              >
                {voiceEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>

              {/* CC Closed Captions Toggle */}
              <button
                onClick={() => setShowCaptions(!showCaptions)}
                className={`px-2 py-1 rounded text-[11px] font-mono font-bold transition-colors ${
                  showCaptions
                    ? 'bg-blue-500 text-white'
                    : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                }`}
                title="Toggle Narration Transcript Banner"
              >
                CC
              </button>

              {/* Voice Gender Selection (Default: Woman's Voice) */}
              <select
                value={voiceGender}
                onChange={(e) => {
                  const next = e.target.value as 'female' | 'male';
                  setVoiceGender(next);
                  speechEngine.setGender(next);
                  if (isPlaying && voiceEnabled && currentScene) {
                    speechEngine.speak(currentScene.audioText, playbackRate, undefined, next);
                  }
                }}
                className="bg-slate-900 border border-slate-700 text-slate-200 text-xs rounded px-2 py-1 focus:outline-none focus:border-blue-500 cursor-pointer"
                title="Narrator Voice"
              >
                <option value="female">🎙️ Woman's Voice (Academic)</option>
                <option value="male">🎙️ Man's Voice (Academic)</option>
              </select>

              {/* Measured Speech Speed selector */}
              <select
                value={playbackRate}
                onChange={(e) => setPlaybackRate(parseFloat(e.target.value))}
                className="bg-slate-900 border border-slate-700 text-slate-200 text-xs rounded px-1.5 py-1 focus:outline-none focus:border-blue-500 cursor-pointer"
                title="Voiceover Delivery Pace"
              >
                <option value={0.75}>0.75x Deliberate</option>
                <option value={0.85}>0.85x Academic (Slow & Steady)</option>
                <option value={1.0}>1.0x Standard</option>
                <option value={1.2}>1.2x Brisk</option>
              </select>

              {/* Fullscreen */}
              <button
                onClick={handleToggleFullscreen}
                className="text-slate-400 hover:text-white transition-colors p-1"
                title="Fullscreen"
              >
                {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* DEDICATED ACADEMIC NARRATION TRANSCRIPT RAIL: PLACED OUTSIDE VIDEO TO NEVER HIDE CENTER */}
      {showCaptions && (
        <div className="w-full mt-3 p-3 sm:p-4 rounded-xl bg-slate-900/95 border border-slate-800 shadow-md flex items-center justify-between gap-4 animate-in fade-in select-text">
          <div className="flex items-start gap-3">
            <div className="w-7 h-7 rounded-lg bg-blue-500/15 border border-blue-500/30 text-blue-400 flex items-center justify-center shrink-0 mt-0.5">
              <Volume2 className="w-4 h-4" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="text-[10px] font-mono font-bold text-blue-400 uppercase tracking-widest">
                  VOICEOVER TRANSCRIPT · SCENE {currentScene.id}
                </span>
                <span className="text-slate-600">·</span>
                <span className="text-xs text-slate-400 font-medium">{currentScene.title}</span>
                <span className="text-slate-600">·</span>
                <span className="text-[11px] text-slate-500 font-mono">
                  [{formatTime(currentScene.startTime)} - {formatTime(currentScene.endTime)}]
                </span>
                <span className="text-slate-600">·</span>
                <span className="text-[10px] bg-purple-950/80 text-purple-300 border border-purple-800/60 px-2 py-0.5 rounded-full font-medium">
                  {voiceGender === 'female' ? "Woman's Voice" : "Man's Voice"}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-100 font-sans leading-relaxed">
                &ldquo;{currentScene.audioText}&rdquo;
              </p>
            </div>
          </div>

          <div className="shrink-0 hidden md:flex flex-col items-end text-[11px] text-slate-400">
            <span className="font-mono text-blue-300">Pace: {playbackRate}x</span>
            <span className="text-[10px] text-purple-400 font-medium">
              {voiceGender === 'female' ? "Woman's Voice" : "Man's Voice"}
            </span>
          </div>
        </div>
      )}

      {/* Script Highlights & Scene Selector Drawer below Video */}
      <div className="w-full mt-5 grid grid-cols-1 md:grid-cols-5 gap-3">
        {VIDEO_SCENES.map((scene) => {
          const isActive = currentScene.id === scene.id;
          return (
            <div
              key={scene.id}
              onClick={() => handleJumpToScene(scene.id)}
              className={`p-3 rounded-xl border transition-all cursor-pointer ${
                isActive
                  ? 'bg-slate-800/90 border-blue-500 shadow-md ring-1 ring-blue-500/30'
                  : 'bg-slate-900/60 border-slate-800/80 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] mb-1">
                <span className="font-mono text-blue-400 font-semibold">
                  {formatTime(scene.startTime)} - {formatTime(scene.endTime)}
                </span>
                {isActive && (
                  <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
                )}
              </div>
              <h4 className="text-xs font-semibold text-white line-clamp-1 mb-1">{scene.title}</h4>
              <p className="text-[11px] text-slate-400 line-clamp-2 leading-snug">
                {scene.audioText}
              </p>
            </div>
          );
        })}
      </div>

      {/* Academic Infographic Modal */}
      <LearnYourWayInfographicModal
        isOpen={isInfographicOpen}
        onClose={() => setIsInfographicOpen(false)}
        onLaunchLiveSandbox={onJumpToLive}
      />
    </div>
  );
};
