import React from 'react';
import { X, Play, Copy, Check, Sparkles, Clock, Eye, Volume2 } from 'lucide-react';
import { VIDEO_SCENES } from '../data/videoData.ts';

interface ScriptStoryboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectScene: (sceneId: number) => void;
}

export const ScriptStoryboardModal: React.FC<ScriptStoryboardModalProps> = ({
  isOpen,
  onClose,
  onSelectScene,
}) => {
  const [copied, setCopied] = React.useState(false);

  if (!isOpen) return null;

  const handleCopy = () => {
    const fullScript = VIDEO_SCENES.map(
      (s) =>
        `[${formatTime(s.startTime)} - ${formatTime(s.endTime)}] Visual: ${s.visualDescription}\nAudio (Voiceover): "${s.audioText}"`,
    ).join('\n\n');

    navigator.clipboard.writeText(
      `Title: Discover Anatomy Your Way\nTarget Length: 60 seconds\n\n${fullScript}\n\nTry it now at learnyourway.withgoogle.com`,
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  function formatTime(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-3xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-semibold text-white">
                Discover Anatomy Your Way — 60-Second Video Script & Storyboard
              </h3>
              <span className="text-xs text-slate-400">Target Length: 60 seconds · 5 Scenes</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-750 text-xs font-medium text-slate-300 flex items-center gap-1.5 transition-colors border border-slate-700"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy Script'}</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body: Scene by Scene breakdown */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {VIDEO_SCENES.map((scene) => (
            <div
              key={scene.id}
              className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/90 hover:border-slate-700 transition-all"
            >
              <div className="flex items-center justify-between mb-2.5">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-mono text-xs font-semibold">
                    {formatTime(scene.startTime)} - {formatTime(scene.endTime)}
                  </span>
                  <h4 className="text-xs sm:text-sm font-semibold text-white">{scene.title}</h4>
                </div>
                <button
                  onClick={() => {
                    onSelectScene(scene.id);
                    onClose();
                  }}
                  className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 font-medium bg-slate-900 hover:bg-slate-800 px-2 py-1 rounded border border-slate-800 transition-colors"
                >
                  <Play className="w-3 h-3 fill-blue-400" />
                  <span>Play Scene</span>
                </button>
              </div>

              {/* Visual description */}
              <div className="mb-2 text-xs text-slate-300 flex items-start gap-2 bg-slate-900/40 p-2.5 rounded-lg border border-slate-800/60">
                <Eye className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-400 font-medium">Visual: </span>
                  {scene.visualDescription}
                </div>
              </div>

              {/* Audio voiceover */}
              <div className="text-xs text-slate-200 flex items-start gap-2 bg-blue-950/30 p-2.5 rounded-lg border border-blue-900/40">
                <Volume2 className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-blue-300 font-medium">Audio (Voiceover): </span>
                  &ldquo;{scene.audioText}&rdquo;
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
