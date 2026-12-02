import React, { useState } from 'react';
import {
  FileText,
  Network,
  Headphones,
  CheckCircle2,
  Upload,
  ArrowLeft,
  Volume2,
  Sparkles,
  Info,
  ChevronRight,
  ChevronLeft,
  Zap,
  RotateCcw,
  Check,
  AlertCircle,
  Share2,
  Layers,
  ZoomIn,
} from 'lucide-react';
import {
  ANATOMY_TERMS,
  MINDMAP_NODES,
  MINDMAP_EDGES,
  COMMUTE_SLIDES,
  QUIZ_QUESTIONS,
  SAMPLE_DOCUMENTS,
} from '../../data/anatomyData.ts';
import { AnatomyTerm } from '../../types.ts';
import { audioFx, createSpeechEngine } from '../../utils/audioSynthesizer.ts';

interface LiveAnatomyModuleProps {
  initialTab?: 'text' | 'mindmap' | 'audio' | 'quiz' | 'gemini' | 'infographic';
  onBackToVideo: () => void;
  voiceEnabled: boolean;
}

export const LiveAnatomyModule: React.FC<LiveAnatomyModuleProps> = ({
  initialTab = 'text',
  onBackToVideo,
  voiceEnabled,
}) => {
  const [activeTab, setActiveTab] = useState<'text' | 'mindmap' | 'audio' | 'quiz' | 'gemini' | 'infographic'>(initialTab);

  // Immersive text state
  const [selectedTerm, setSelectedTerm] = useState<AnatomyTerm | null>(ANATOMY_TERMS['cardiovascular']);

  // Mindmap state
  const [activeNodeId, setActiveNodeId] = useState<string>('cardiovascular');
  const [activeEdge, setActiveEdge] = useState<string | null>(null);

  // Commuter slides state
  const [currentSlideIdx, setCurrentSlideIdx] = useState<number>(0);
  const [isSlideSpeaking, setIsSlideSpeaking] = useState<boolean>(false);

  // Quiz state
  const [currentQuizIdx, setCurrentQuizIdx] = useState<number>(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<number, number>>({});
  const [quizScore, setQuizScore] = useState<number>(0);
  const [quizCompleted, setQuizCompleted] = useState<boolean>(false);

  // Upload simulator state
  const [uploadedDoc, setUploadedDoc] = useState<string>("Gray's Anatomy: Systems Integration Excerpt");
  const [isProcessingDoc, setIsProcessingDoc] = useState<boolean>(false);
  const [ingestionComplete, setIngestionComplete] = useState<boolean>(true);
  const [moduleVoiceGender, setModuleVoiceGender] = useState<'female' | 'male'>('female');

  const speechEngine = React.useMemo(() => createSpeechEngine(), []);

  const handleReadTermAloud = (term: AnatomyTerm) => {
    if (!voiceEnabled) return;
    audioFx.playChime();
    speechEngine.speak(
      `${term.term}. ${term.definition}. Mnemonic: ${term.mnemonic}`,
      0.85,
      undefined,
      moduleVoiceGender,
    );
  };

  const handleSlideAudioToggle = () => {
    const slide = COMMUTE_SLIDES[currentSlideIdx];
    if (isSlideSpeaking) {
      speechEngine.stop();
      setIsSlideSpeaking(false);
    } else {
      setIsSlideSpeaking(true);
      speechEngine.speak(
        `${slide.title}. ${slide.subtitle}. ${slide.content.join(' ')}. Key concept: ${slide.keyConcept}`,
        0.88,
        () => setIsSlideSpeaking(false),
        moduleVoiceGender,
      );
    }
  };

  const handleAnswerQuiz = (qIdx: number, optIdx: number) => {
    if (selectedOptions[qIdx] !== undefined) return;
    setSelectedOptions((prev) => ({ ...prev, [qIdx]: optIdx }));
    const question = QUIZ_QUESTIONS[qIdx];
    if (optIdx === question.correctIndex) {
      audioFx.playSuccess();
      setQuizScore((prev) => prev + 1);
    } else {
      audioFx.playChime();
    }
  };

  const handleSampleDocSelect = (title: string) => {
    setIsProcessingDoc(true);
    setIngestionComplete(false);
    audioFx.playTransition();
    setTimeout(() => {
      setUploadedDoc(title);
      setIsProcessingDoc(false);
      setIngestionComplete(true);
      setActiveTab('text');
    }, 1200);
  };

  return (
    <div className="w-full min-h-screen bg-[#090d16] text-slate-100 flex flex-col">
      {/* Sub-header navigation bar for the Live Module */}
      <div className="bg-slate-900/90 border-b border-slate-800 px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToVideo}
            className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-750 px-2.5 py-1.5 rounded-lg border border-slate-700 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to 60s Video</span>
          </button>
          <div className="h-4 w-px bg-slate-700 hidden sm:block" />
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-white">Interactive Module:</span>
            <span className="text-xs text-blue-400 font-medium truncate max-w-[200px] sm:max-w-none">
              Overview of Anatomy & Physiology
            </span>
          </div>
        </div>

        {/* Tab Controls (Functional Buttons) */}
        <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs overflow-x-auto">
          <button
            onClick={() => setActiveTab('text')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'text'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Immersive Text</span>
          </button>

          <button
            onClick={() => setActiveTab('mindmap')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'mindmap'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Network className="w-3.5 h-3.5" />
            <span>Interactive Mindmap</span>
          </button>

          <button
            onClick={() => setActiveTab('audio')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'audio'
                ? 'bg-sky-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Headphones className="w-3.5 h-3.5" />
            <span>Commuter Audio & Slides</span>
          </button>

          <button
            onClick={() => setActiveTab('quiz')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'quiz'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Knowledge Check</span>
          </button>

          <button
            onClick={() => setActiveTab('gemini')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'gemini'
                ? 'bg-purple-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-300" />
            <span>Gemini for Education</span>
          </button>

          <button
            onClick={() => setActiveTab('infographic')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 whitespace-nowrap ${
              activeTab === 'infographic'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Framework Infographic</span>
          </button>
        </div>
      </div>

      {/* Active Material Bar */}
      <div className="px-6 py-2 bg-slate-950/60 border-b border-slate-800/60 flex items-center justify-between text-xs text-slate-400">
        <div className="flex items-center gap-2 truncate">
          <span className="text-slate-500">Curriculum:</span>
          <span className="text-slate-300 font-medium">{uploadedDoc}</span>
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 inline-block" />
          <span className="text-blue-400 text-[11px] font-medium">Gemini Trained for Education</span>
        </div>
        <span className="text-[11px] text-slate-400 hidden md:inline">
          Made possible with Gemini trained for education
        </span>
      </div>

      {/* Main Content Area with subtle fade-in transition between tabs */}
      <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
        <div key={activeTab} className="tab-transition-enter">
          {/* TAB 1: IMMERSIVE TEXT */}
          {activeTab === 'text' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Textbook passage (7 cols) */}
            <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-5">
                <div>
                  <span className="text-xs font-semibold text-blue-400 uppercase tracking-wide">
                    Unit 1 · Systems Integration
                  </span>
                  <h2 className="text-xl font-bold text-white mt-1">
                    The Cardiovascular & Musculoskeletal Axis
                  </h2>
                </div>
                <span className="text-xs text-slate-400 bg-slate-800 px-2.5 py-1 rounded-md">
                  Click any highlighted term
                </span>
              </div>

              <div className="prose prose-invert max-w-none text-slate-300 text-sm leading-relaxed space-y-4">
                <p>
                  In the human organism, biological function is governed by{' '}
                  <button
                    onClick={() => {
                      setSelectedTerm(ANATOMY_TERMS['homeostasis']);
                      audioFx.playChime();
                    }}
                    className={`font-semibold px-1.5 py-0.5 rounded cursor-pointer transition-all ${
                      selectedTerm?.id === 'homeostasis'
                        ? 'bg-blue-500/30 text-blue-200 border-b-2 border-blue-400'
                        : 'bg-slate-800 text-blue-300 hover:bg-slate-700'
                    }`}
                  >
                    Homeostasis
                  </button>
                  —the precise coordination of multiple physiological systems to maintain a stable internal state.
                </p>

                <p>
                  Movement begins when the{' '}
                  <button
                    onClick={() => {
                      setSelectedTerm(ANATOMY_TERMS['nervous']);
                      audioFx.playChime();
                    }}
                    className={`font-semibold px-1.5 py-0.5 rounded cursor-pointer transition-all ${
                      selectedTerm?.id === 'nervous'
                        ? 'bg-indigo-500/30 text-indigo-200 border-b-2 border-indigo-400'
                        : 'bg-slate-800 text-indigo-300 hover:bg-slate-700'
                    }`}
                  >
                    Central Nervous System
                  </button>{' '}
                  generates motor action potentials. These electrical commands travel down the spinal cord to somatic motor neurons, discharging acetylcholine across the neuromuscular junction to activate the{' '}
                  <button
                    onClick={() => {
                      setSelectedTerm(ANATOMY_TERMS['muscular']);
                      audioFx.playChime();
                    }}
                    className={`font-semibold px-1.5 py-0.5 rounded cursor-pointer transition-all ${
                      selectedTerm?.id === 'muscular'
                        ? 'bg-pink-500/30 text-pink-200 border-b-2 border-pink-400'
                        : 'bg-slate-800 text-pink-300 hover:bg-slate-700'
                    }`}
                  >
                    Muscular System
                  </button>
                  .
                </p>

                <p>
                  Inside microscopic muscle fibers, cylindrical{' '}
                  <button
                    onClick={() => {
                      setSelectedTerm(ANATOMY_TERMS['myofibrils']);
                      audioFx.playChime();
                    }}
                    className={`font-semibold px-1.5 py-0.5 rounded cursor-pointer transition-all ${
                      selectedTerm?.id === 'myofibrils'
                        ? 'bg-purple-500/30 text-purple-200 border-b-2 border-purple-400'
                        : 'bg-slate-800 text-purple-300 hover:bg-slate-700'
                    }`}
                  >
                    Myofibrils & Sarcomeres
                  </button>{' '}
                  slide actin over myosin filaments using ATP hydrolysis. This contraction pulls directly on the{' '}
                  <button
                    onClick={() => {
                      setSelectedTerm(ANATOMY_TERMS['skeletal']);
                      audioFx.playChime();
                    }}
                    className={`font-semibold px-1.5 py-0.5 rounded cursor-pointer transition-all ${
                      selectedTerm?.id === 'skeletal'
                        ? 'bg-amber-500/30 text-amber-200 border-b-2 border-amber-400'
                        : 'bg-slate-800 text-amber-300 hover:bg-slate-700'
                    }`}
                  >
                    Skeletal System
                  </button>
                  , producing joint rotation and physical locomotion.
                </p>

                <p>
                  Sustained mechanical work requires high oxygen delivery and waste clearance, a vital role fulfilled by the{' '}
                  <button
                    onClick={() => {
                      setSelectedTerm(ANATOMY_TERMS['cardiovascular']);
                      audioFx.playChime();
                    }}
                    className={`font-semibold px-1.5 py-0.5 rounded cursor-pointer transition-all ${
                      selectedTerm?.id === 'cardiovascular'
                        ? 'bg-red-500/30 text-red-200 border-b-2 border-red-400'
                        : 'bg-slate-800 text-red-300 hover:bg-slate-700'
                    }`}
                  >
                    Cardiovascular System
                  </button>
                  . The heart modulates cardiac output to perfuse active muscle beds, completing the functional trifecta.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span>6 Key terms indexed by Learn Your Way AI</span>
                <button
                  onClick={() => setActiveTab('mindmap')}
                  className="text-blue-400 hover:text-blue-300 font-medium flex items-center gap-1"
                >
                  <span>View in Mindmap</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* AI Breakdown Pop-up / Inspector Drawer (5 cols) */}
            <div className="lg:col-span-5 bg-slate-900 border border-slate-700/80 rounded-2xl p-6 shadow-2xl sticky top-20">
              {selectedTerm ? (
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-blue-400" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        {selectedTerm.system} System
                      </span>
                    </div>
                    <button
                      onClick={() => handleReadTermAloud(selectedTerm)}
                      className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-blue-400 transition-colors flex items-center gap-1.5 text-xs font-medium cursor-pointer"
                      title="Pronounce & Read definition aloud (Woman's Voice)"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span className="text-[11px] text-slate-300">Read Aloud</span>
                    </button>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2">{selectedTerm.term}</h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                    {selectedTerm.definition}
                  </p>

                  <div className="space-y-3 bg-slate-950/80 p-3.5 rounded-xl border border-slate-800/80 text-xs">
                    <div>
                      <span className="text-amber-400 font-semibold block mb-0.5">Mnemonic Aid:</span>
                      <span className="text-slate-300">{selectedTerm.mnemonic}</span>
                    </div>
                    <div>
                      <span className="text-sky-400 font-semibold block mb-0.5">Anatomical Topography:</span>
                      <span className="text-slate-300">{selectedTerm.location}</span>
                    </div>
                    <div>
                      <span className="text-emerald-400 font-semibold block mb-0.5">Clinical High-Yield Fact:</span>
                      <span className="text-slate-300">{selectedTerm.keyFact}</span>
                    </div>
                  </div>

                  <div className="mt-4">
                    <span className="text-xs font-semibold text-slate-400 block mb-2">
                      Systemic Connections:
                    </span>
                    <ul className="space-y-1.5">
                      {selectedTerm.connections.map((conn, idx) => (
                        <li key={idx} className="text-xs text-slate-300 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                          <span>{conn}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-800 flex items-center justify-between">
                    <button
                      onClick={() => setActiveTab('quiz')}
                      className="w-full py-2 bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30 rounded-lg text-xs font-medium transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Test yourself on this term</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-slate-500 text-xs">
                  Click any highlighted term in the text to view the AI breakdown.
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: INTERACTIVE MINDMAP */}
        {activeTab === 'mindmap' && (
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <div className="flex flex-wrap items-center justify-between pb-4 border-b border-slate-800 mb-6 gap-3">
              <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Network className="w-5 h-5 text-indigo-400" />
                  Systems Connectivity Mindmap
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Visualizing how the skeletal, muscular, cardiovascular, and nervous systems interconnect.
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="text-slate-400">Click any system node to inspect:</span>
              </div>
            </div>

            {/* Mindmap Interactive Canvas */}
            <div className="relative w-full h-[460px] bg-slate-950 rounded-xl border border-slate-800 overflow-hidden">
              <svg className="w-full h-full absolute inset-0">
                {/* SVG Connections */}
                {/* Skeletal to Muscular */}
                <line
                  x1="22%"
                  y1="28%"
                  x2="78%"
                  y2="28%"
                  stroke="#f59e0b"
                  strokeWidth="2.5"
                  strokeDasharray="5 3"
                  className="cursor-pointer hover:stroke-amber-300 transition-colors"
                  onClick={() =>
                    setActiveEdge(
                      'Skeletal ⇄ Muscular: Tendons anchor muscle to bone, acting as levers for movement.',
                    )
                  }
                />
                {/* Cardiovascular to Muscular */}
                <line
                  x1="22%"
                  y1="72%"
                  x2="78%"
                  y2="28%"
                  stroke="#ef4444"
                  strokeWidth="2.5"
                  strokeDasharray="5 3"
                  className="cursor-pointer hover:stroke-red-300 transition-colors"
                  onClick={() =>
                    setActiveEdge(
                      'Cardiovascular ➔ Muscular: Microvascular capillaries deliver oxygen and ATP substrates.',
                    )
                  }
                />
                {/* Nervous to Muscular */}
                <line
                  x1="78%"
                  y1="72%"
                  x2="78%"
                  y2="28%"
                  stroke="#818cf8"
                  strokeWidth="2.5"
                  strokeDasharray="5 3"
                  className="cursor-pointer hover:stroke-indigo-300 transition-colors"
                  onClick={() =>
                    setActiveEdge(
                      'Nervous ➔ Muscular: Somatic motor neurons release ACh at neuromuscular junctions.',
                    )
                  }
                />
                {/* Skeletal to Cardiovascular */}
                <line
                  x1="22%"
                  y1="28%"
                  x2="22%"
                  y2="72%"
                  stroke="#0ea5e9"
                  strokeWidth="2.5"
                  strokeDasharray="5 3"
                  className="cursor-pointer hover:stroke-sky-300 transition-colors"
                  onClick={() =>
                    setActiveEdge(
                      'Skeletal ➔ Cardiovascular: Red bone marrow synthesizes red blood cells (hematopoiesis).',
                    )
                  }
                />
              </svg>

              {/* Node 1: Skeletal System */}
              <div
                onClick={() => {
                  setActiveNodeId('skeletal');
                  audioFx.playChime();
                }}
                style={{ left: '22%', top: '28%' }}
                className={`absolute transform -translate-x-1/2 -translate-y-1/2 p-4 rounded-2xl border transition-all cursor-pointer w-48 ${
                  activeNodeId === 'skeletal'
                    ? 'bg-amber-500/20 border-amber-400 shadow-xl shadow-amber-500/20 scale-105'
                    : 'bg-slate-900 border-slate-700 hover:border-slate-500'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="text-xs font-bold text-amber-300">Skeletal System</span>
                </div>
                <p className="text-[11px] text-slate-300 leading-snug">
                  206 Bones · Framework & Calcium Storage
                </p>
              </div>

              {/* Node 2: Muscular System */}
              <div
                onClick={() => {
                  setActiveNodeId('muscular');
                  audioFx.playChime();
                }}
                style={{ left: '78%', top: '28%' }}
                className={`absolute transform -translate-x-1/2 -translate-y-1/2 p-4 rounded-2xl border transition-all cursor-pointer w-48 ${
                  activeNodeId === 'muscular'
                    ? 'bg-pink-500/20 border-pink-400 shadow-xl shadow-pink-500/20 scale-105'
                    : 'bg-slate-900 border-slate-700 hover:border-slate-500'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-pink-400" />
                  <span className="text-xs font-bold text-pink-300">Muscular System</span>
                </div>
                <p className="text-[11px] text-slate-300 leading-snug">
                  600+ Muscles · Sarcomeres & Force Generation
                </p>
              </div>

              {/* Node 3: Cardiovascular System */}
              <div
                onClick={() => {
                  setActiveNodeId('cardiovascular');
                  audioFx.playChime();
                }}
                style={{ left: '22%', top: '72%' }}
                className={`absolute transform -translate-x-1/2 -translate-y-1/2 p-4 rounded-2xl border transition-all cursor-pointer w-48 ${
                  activeNodeId === 'cardiovascular'
                    ? 'bg-red-500/20 border-red-400 shadow-xl shadow-red-500/20 scale-105'
                    : 'bg-slate-900 border-slate-700 hover:border-slate-500'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <span className="text-xs font-bold text-red-300">Cardiovascular System</span>
                </div>
                <p className="text-[11px] text-slate-300 leading-snug">
                  Heart & Vessels · Perfusion & Hemoglobin
                </p>
              </div>

              {/* Node 4: Nervous System */}
              <div
                onClick={() => {
                  setActiveNodeId('nervous');
                  audioFx.playChime();
                }}
                style={{ left: '78%', top: '72%' }}
                className={`absolute transform -translate-x-1/2 -translate-y-1/2 p-4 rounded-2xl border transition-all cursor-pointer w-48 ${
                  activeNodeId === 'nervous'
                    ? 'bg-indigo-500/20 border-indigo-400 shadow-xl shadow-indigo-500/20 scale-105'
                    : 'bg-slate-900 border-slate-700 hover:border-slate-500'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-400" />
                  <span className="text-xs font-bold text-indigo-300">Central Nervous System</span>
                </div>
                <p className="text-[11px] text-slate-300 leading-snug">
                  Brain & Cord · Synaptic Action Potentials
                </p>
              </div>

              {/* Center Connection Insight Badge */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 max-w-sm bg-slate-900/95 border border-slate-700 rounded-xl p-3 shadow-2xl text-center">
                <span className="text-xs font-semibold text-blue-400 block mb-1">
                  {activeEdge ? 'Link Detail' : 'Interactive System Axis'}
                </span>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {activeEdge ||
                    'Click any connector or node to reveal how physiological systems work together.'}
                </p>
              </div>
            </div>

            {/* Explanatory Node Card */}
            <div className="mt-4 p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs">
              <span className="text-slate-400 font-semibold block mb-1">Selected System Details:</span>
              <p className="text-slate-200">
                {activeNodeId === 'skeletal' &&
                  'The Skeletal System acts as a mineral bank (99% of body calcium) and mechanical anchor for striated muscles.'}
                {activeNodeId === 'muscular' &&
                  'The Muscular System converts chemical energy (ATP) directly into mechanical kinetic force, regulated by intracellular calcium influx.'}
                {activeNodeId === 'cardiovascular' &&
                  'The Cardiovascular System ensures that aerobic muscles receive continuous glucose and oxygen while flushing lactic acid.'}
                {activeNodeId === 'nervous' &&
                  'The Central Nervous System integrates sensory proprioception from muscles and commands precise coordinated motor unit firing.'}
              </p>
            </div>
          </div>
        )}

        {/* TAB 3: COMMUTER AUDIO & SLIDES */}
        {activeTab === 'audio' && (
          <div className="max-w-3xl mx-auto bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center">
                  <Headphones className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">Transit Commute Audio & Slides</h2>
                  <p className="text-xs text-slate-400">
                    High-yield audio lesson designed for busy commutes and active listening
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={moduleVoiceGender}
                  onChange={(e) => {
                    const next = e.target.value as 'female' | 'male';
                    setModuleVoiceGender(next);
                    speechEngine.setGender(next);
                    if (isSlideSpeaking) {
                      speechEngine.stop();
                      setIsSlideSpeaking(false);
                    }
                  }}
                  className="bg-slate-950 border border-slate-700 text-slate-200 text-xs rounded-xl px-2.5 py-2 focus:outline-none focus:border-sky-500 cursor-pointer"
                  title="Narrator Voice"
                >
                  <option value="female">🎙️ Woman's Voice (Academic)</option>
                  <option value="male">🎙️ Man's Voice (Academic)</option>
                </select>

                <button
                  onClick={handleSlideAudioToggle}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                    isSlideSpeaking
                      ? 'bg-red-500/20 text-red-300 border border-red-500/40 animate-pulse'
                      : 'bg-sky-600 hover:bg-sky-500 text-white'
                  }`}
                >
                  <Volume2 className="w-4 h-4" />
                  <span>{isSlideSpeaking ? 'Pause Audio' : 'Play Slide Narration'}</span>
                </button>
              </div>
            </div>

            {/* Current Slide Display */}
            {(() => {
              const slide = COMMUTE_SLIDES[currentSlideIdx];
              return (
                <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 mb-6">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-4 text-xs">
                    <span className="text-sky-400 font-semibold font-mono">
                      Slide {slide.id} of {COMMUTE_SLIDES.length}
                    </span>
                    <span className="text-slate-400">Unit: Central Nervous System</span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-1">{slide.title}</h3>
                  <p className="text-xs text-slate-400 mb-4">{slide.subtitle}</p>

                  <ul className="space-y-3 mb-6">
                    {slide.content.map((point, i) => (
                      <li key={i} className="text-xs sm:text-sm text-slate-300 flex items-start gap-2.5">
                        <span className="w-2 h-2 rounded-full bg-sky-400 mt-1.5 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="p-3.5 rounded-xl bg-sky-950/40 border border-sky-800/40 text-xs">
                    <span className="text-sky-300 font-bold block mb-1 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-sky-400" />
                      Key Concept for Commute Review:
                    </span>
                    <p className="text-slate-300">{slide.keyConcept}</p>
                  </div>
                </div>
              );
            })()}

            {/* Slide Navigation and Playback Controls */}
            <div className="flex items-center justify-between">
              <button
                disabled={currentSlideIdx === 0}
                onClick={() => {
                  setCurrentSlideIdx((prev) => Math.max(0, prev - 1));
                  speechEngine.stop();
                  setIsSlideSpeaking(false);
                  audioFx.playChime();
                }}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-750 disabled:opacity-40 disabled:cursor-not-allowed text-xs font-medium text-slate-300 flex items-center gap-1.5 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous Slide</span>
              </button>

              <div className="flex items-center gap-1.5">
                {COMMUTE_SLIDES.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setCurrentSlideIdx(i);
                      speechEngine.stop();
                      setIsSlideSpeaking(false);
                    }}
                    className={`w-2.5 h-2.5 rounded-full transition-all ${
                      currentSlideIdx === i ? 'w-6 bg-sky-400' : 'bg-slate-700 hover:bg-slate-600'
                    }`}
                  />
                ))}
              </div>

              <button
                disabled={currentSlideIdx === COMMUTE_SLIDES.length - 1}
                onClick={() => {
                  setCurrentSlideIdx((prev) => Math.min(COMMUTE_SLIDES.length - 1, prev + 1));
                  speechEngine.stop();
                  setIsSlideSpeaking(false);
                  audioFx.playChime();
                }}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-750 disabled:opacity-40 disabled:cursor-not-allowed text-xs font-medium text-slate-300 flex items-center gap-1.5 transition-colors"
              >
                <span>Next Slide</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* TAB 4: KNOWLEDGE CHECK */}
        {activeTab === 'quiz' && (
          <div className="max-w-2xl mx-auto bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
              <div>
                <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wide">
                  Active Retrieval Mastery
                </span>
                <h2 className="text-xl font-bold text-white mt-1">Anatomy Knowledge Check</h2>
              </div>
              <div className="text-right">
                <span className="text-xs font-mono text-slate-400">Score</span>
                <div className="text-base font-bold text-emerald-400">
                  {quizScore} / {QUIZ_QUESTIONS.length}
                </div>
              </div>
            </div>

            {/* Quiz Question */}
            {(() => {
              const question = QUIZ_QUESTIONS[currentQuizIdx];
              const answeredOption = selectedOptions[currentQuizIdx];
              const isAnswered = answeredOption !== undefined;

              return (
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-3">
                    <span>Question {currentQuizIdx + 1} of {QUIZ_QUESTIONS.length}</span>
                    <span className="bg-slate-800 px-2 py-0.5 rounded">{question.relatedSystem}</span>
                  </div>

                  <h3 className="text-base sm:text-lg font-semibold text-white mb-5 leading-snug">
                    {question.question}
                  </h3>

                  <div className="space-y-3 mb-6">
                    {question.options.map((opt, optIdx) => {
                      const isSelected = answeredOption === optIdx;
                      const isCorrect = optIdx === question.correctIndex;

                      let btnStyle = 'bg-slate-800/80 border-slate-700 text-slate-200 hover:bg-slate-750';
                      if (isAnswered) {
                        if (isCorrect) {
                          btnStyle = 'bg-emerald-950/80 border-emerald-500 text-white font-semibold';
                        } else if (isSelected) {
                          btnStyle = 'bg-red-950/80 border-red-500 text-red-200';
                        } else {
                          btnStyle = 'bg-slate-800/40 border-slate-800 text-slate-500';
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          disabled={isAnswered}
                          onClick={() => handleAnswerQuiz(currentQuizIdx, optIdx)}
                          className={`w-full p-3.5 rounded-xl border text-left text-xs sm:text-sm transition-all flex items-center justify-between ${btnStyle}`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="w-6 h-6 rounded-md bg-slate-900 border border-slate-700 flex items-center justify-center text-xs font-bold text-slate-400">
                              {String.fromCharCode(65 + optIdx)}
                            </span>
                            <span>{opt}</span>
                          </div>
                          {isAnswered && isCorrect && (
                            <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Feedback Explanation */}
                  {isAnswered && (
                    <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 mb-6 animate-in fade-in duration-300">
                      <div className="flex items-center gap-2 mb-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        <span className="text-xs font-bold text-emerald-300">
                          {answeredOption === question.correctIndex ? 'Correct Mastery!' : 'Review Concept'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {question.explanation}
                      </p>
                    </div>
                  )}

                  {/* Navigation */}
                  <div className="flex items-center justify-between pt-2">
                    <button
                      disabled={currentQuizIdx === 0}
                      onClick={() => setCurrentQuizIdx((prev) => Math.max(0, prev - 1))}
                      className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-750 disabled:opacity-40 text-xs font-medium text-slate-300 transition-colors"
                    >
                      Previous
                    </button>

                    {currentQuizIdx < QUIZ_QUESTIONS.length - 1 ? (
                      <button
                        disabled={!isAnswered}
                        onClick={() => {
                          setCurrentQuizIdx((prev) => prev + 1);
                          audioFx.playChime();
                        }}
                        className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-xs font-semibold text-white transition-colors"
                      >
                        Next Question
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setQuizCompleted(true);
                          audioFx.playSuccess();
                        }}
                        className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white transition-colors"
                      >
                        Complete Assessment
                      </button>
                    )}
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* TAB 5: GEMINI TRAINED FOR EDUCATION */}
        {activeTab === 'gemini' && (
          <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in">
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
              {/* Header */}
              <div className="pb-5 border-b border-slate-800 mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-purple-400 inline-block animate-pulse" />
                  <span className="text-xs font-semibold text-purple-400 uppercase tracking-widest">
                    Google AI & Learning Science Foundation
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  How &ldquo;Gemini Trained for Education&rdquo; Powers Learn Your Way
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed max-w-2xl">
                  Learn Your Way is made possible with <strong className="text-white font-semibold">Gemini trained for education</strong>. Rather than forcing passive memorization from dense medical textbooks, this specialized educational AI decomposes complex anatomical systems into personalized, dual-coded modalities.
                </p>
              </div>

              {/* 4 Core Educational Superpowers */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/80">
                  <div className="flex items-center gap-2.5 mb-2">
                    <div className="w-7 h-7 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-xs">
                      1
                    </div>
                    <h4 className="text-sm font-semibold text-white">Pedagogical Scaffolding</h4>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Gemini trained for education identifies high-cognitive-load medical terms in real time—generating instant in-context definitions, Latin etymology, and memorable clinical mnemonics.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/80">
                  <div className="flex items-center gap-2.5 mb-2">
                    <div className="w-7 h-7 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-xs">
                      2
                    </div>
                    <h4 className="text-sm font-semibold text-white">Relational Ontological Graphs</h4>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Models systemic interconnectivity across organ systems, mapping how skeletal bone levers, muscular sarcomeres, and cardiovascular capillary perfusion function harmoniously.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/80">
                  <div className="flex items-center gap-2.5 mb-2">
                    <div className="w-7 h-7 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold text-xs">
                      3
                    </div>
                    <h4 className="text-sm font-semibold text-white">Transit-Optimized Audio Lectures</h4>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Translates static anatomical chapters into conversational, lecture-grade speech paired with synchronized visual slides, designed specifically for student commutes.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/80">
                  <div className="flex items-center gap-2.5 mb-2">
                    <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs">
                      4
                    </div>
                    <h4 className="text-sm font-semibold text-white">Socratic Active Retrieval</h4>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Generates Bloom’s taxonomy-aligned knowledge checks, diagnosing student misconceptions (e.g. differentiating tendons vs. ligaments) with immediate clinical rationales.
                  </p>
                </div>
              </div>

              {/* Preloaded Sample Curriculum Modules */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                    Select an Anatomy Curriculum Transformed by Gemini:
                  </h3>
                  <span className="text-[11px] text-purple-400 font-medium">Click to Load & Explore</span>
                </div>

                <div className="space-y-3">
                  {SAMPLE_DOCUMENTS.map((curriculum) => (
                    <div
                      key={curriculum.id}
                      onClick={() => handleSampleDocSelect(curriculum.title)}
                      className="p-4 rounded-xl bg-slate-950/90 border border-slate-800 hover:border-purple-500/60 cursor-pointer transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-lg bg-purple-500/15 border border-purple-500/30 text-purple-400 flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                          <Sparkles className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="text-sm font-semibold text-white group-hover:text-purple-300 transition-colors">
                              {curriculum.title}
                            </h4>
                            <span className="text-[10px] bg-purple-950 text-purple-300 border border-purple-800/60 px-2 py-0.5 rounded-full font-mono">
                              {curriculum.badge || 'Gemini Education Ready'}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400">{curriculum.summary}</p>
                          <p className="text-[11px] text-slate-500 mt-1">
                            <span className="text-slate-400 font-medium">Pedagogy: </span>
                            {curriculum.pedagogy || curriculum.focus}
                          </p>
                        </div>
                      </div>
                      <div className="shrink-0 sm:text-right">
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-purple-400 group-hover:text-purple-300">
                          <span>Load Curriculum</span>
                          <span>→</span>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cognitive Science Grounding */}
              <div className="mt-6 p-4 rounded-xl bg-indigo-950/20 border border-indigo-900/40 flex items-start gap-3 text-xs text-indigo-200">
                <Info className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  <strong>Why Gemini Trained for Education matters:</strong> Standard LLMs generate conversational summaries, but Gemini trained for education adheres strictly to learning science principles (Sweller’s Cognitive Load Theory & Paivio’s Dual Coding), structuring anatomical content into visual-spatial graphs and auditory lectures simultaneously.
                </p>
              </div>
            </div>

            {/* Curriculum Ingestion Indicator Modal */}
            {isProcessingDoc && (
              <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
                <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 max-w-sm w-full text-center shadow-2xl">
                  <div className="w-10 h-10 border-3 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                  <h4 className="text-sm font-bold text-white">Gemini Transforming Curriculum...</h4>
                  <p className="text-xs text-slate-400 mt-1">
                    Generating pedagogical scaffolding, semantic mindmaps, and commute audio.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 6: ACADEMIC INFOGRAPHIC VIEW */}
        {activeTab === 'infographic' && (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-5">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-indigo-400 uppercase tracking-widest">
                      Google Learning Science
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-white mt-1">
                    Learn Your Way Multimodal Transformation Infographic
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    How AI converts dense anatomical volumes into dual-coded, adaptive learning modalities
                  </p>
                </div>
                <span className="text-xs font-mono bg-indigo-950 text-indigo-300 border border-indigo-800/60 px-2.5 py-1 rounded-md">
                  Paivio Dual-Coding
                </span>
              </div>

              {/* High-Resolution Infographic Graphic */}
              <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950 shadow-2xl mb-6">
                <img
                  src="/src/assets/images/learn_your_way_infographic_1790144099399.jpg"
                  alt="Learn Your Way Multimodal Anatomy Framework Infographic"
                  className="w-full object-cover"
                />
              </div>

              {/* Explanatory Academic Pillars */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800">
                  <span className="font-bold text-blue-400 block mb-1">Pillar 1 · Immersive Text</span>
                  <p className="text-slate-300 leading-relaxed">
                    Embedded AI micro-definitions, mnemonics, and etymological roots directly within textbook chapters to reduce contextual switching.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800">
                  <span className="font-bold text-indigo-400 block mb-1">Pillar 2 · Relational Mindmap</span>
                  <p className="text-slate-300 leading-relaxed">
                    Interactive systemic graph modeling physiological interconnectivity (e.g. skeletal bone levers, muscular sarcomeres, cardiovascular perfusion).
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800">
                  <span className="font-bold text-sky-400 block mb-1">Pillar 3 · Commuter Audio</span>
                  <p className="text-slate-300 leading-relaxed">
                    Natural AI speech lectures synchronized with high-yield visual slides, engineered for transit learning on student commutes.
                  </p>
                </div>
              </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
