// Web Audio & Web Speech API utility for synchronized video voiceover and UI audio

class AudioManager {
  private ctx: AudioContext | null = null;
  private ambientGain: GainNode | null = null;
  private ambientOsc1: OscillatorNode | null = null;
  private ambientOsc2: OscillatorNode | null = null;
  private isAmbientPlaying = false;

  private initContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioContextClass) {
        this.ctx = new AudioContextClass();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Play a soft high-tech chime
  public playChime() {
    try {
      this.initContext();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, now); // D5
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.12); // A5

      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.5);
    } catch {
      // Audio context may be restricted before user gesture
    }
  }

  // Play a scene transition swoosh
  public playTransition() {
    try {
      this.initContext();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(440, now + 0.25);

      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.3);
    } catch {
      // Audio context restricted
    }
  }

  // Play a success triumph sound for quiz
  public playSuccess() {
    try {
      this.initContext();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;

      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.08);

        gain.gain.setValueAtTime(0.12, now + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.35);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 0.35);
      });
    } catch {
      // Audio context restricted
    }
  }

  // Toggle ambient educational background chord
  public toggleAmbientMusic(enable: boolean) {
    try {
      this.initContext();
      if (!this.ctx) return;

      if (!enable) {
        if (this.ambientGain) {
          this.ambientGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.5);
          setTimeout(() => {
            try {
              this.ambientOsc1?.stop();
              this.ambientOsc2?.stop();
              this.ambientOsc1?.disconnect();
              this.ambientOsc2?.disconnect();
              this.ambientGain?.disconnect();
            } catch {
              // ignore
            }
            this.ambientOsc1 = null;
            this.ambientOsc2 = null;
            this.ambientGain = null;
            this.isAmbientPlaying = false;
          }, 600);
        }
        return;
      }

      if (this.isAmbientPlaying) return;

      const now = this.ctx.currentTime;
      this.ambientGain = this.ctx.createGain();
      this.ambientGain.gain.setValueAtTime(0.001, now);
      this.ambientGain.gain.linearRampToValueAtTime(0.04, now + 1.5);

      this.ambientOsc1 = this.ctx.createOscillator();
      this.ambientOsc1.type = 'sine';
      this.ambientOsc1.frequency.setValueAtTime(130.81, now); // C3

      this.ambientOsc2 = this.ctx.createOscillator();
      this.ambientOsc2.type = 'triangle';
      this.ambientOsc2.frequency.setValueAtTime(196.0, now); // G3

      this.ambientOsc1.connect(this.ambientGain);
      this.ambientOsc2.connect(this.ambientGain);
      this.ambientGain.connect(this.ctx.destination);

      this.ambientOsc1.start(now);
      this.ambientOsc2.start(now);
      this.isAmbientPlaying = true;
    } catch {
      // ignore
    }
  }
}

export const audioFx = new AudioManager();

export type VoiceGender = 'female' | 'male';

// Speech Synthesizer wrapper with women's voice support and academic pacing
export interface SpeechController {
  speak: (text: string, rate?: number, onEnd?: () => void, genderOverride?: VoiceGender) => void;
  stop: () => void;
  getVoices: () => SpeechSynthesisVoice[];
  getGender: () => VoiceGender;
  setGender: (gender: VoiceGender) => void;
  getVoiceName: () => string;
}

const FEMALE_VOICE_NAMES = [
  'google uk english female',
  'google us english female',
  'google us english',
  'natural (female)',
  'jenny',
  'aria',
  'samantha',
  'victoria',
  'karen',
  'serena',
  'sonia',
  'libby',
  'zira',
  'eva',
  'fiona',
  'moira',
  'tessa',
  'allison',
  'kate',
  'susan',
  'stephanie',
  'hazel',
  'ava',
  'female',
  'woman',
];

const MALE_VOICE_NAMES = [
  'google uk english male',
  'natural (male)',
  'daniel',
  'george',
  'guy',
  'david',
  'oliver',
  'james',
  'tom',
  'alex',
  'fred',
  'male',
  'man',
];

export const createSpeechEngine = (): SpeechController => {
  // Global reference preventing browser garbage collection of active speech
  if (typeof window !== 'undefined' && !(window as unknown as { __activeUtterance?: SpeechSynthesisUtterance }).__activeUtterance) {
    (window as unknown as { __activeUtterance?: SpeechSynthesisUtterance | null }).__activeUtterance = null;
  }

  let heartbeatInterval: number | null = null;
  // Default to woman's voice as requested
  let activeGender: VoiceGender = 'female';
  let lastSelectedVoiceName = '';

  const clearHeartbeat = () => {
    if (heartbeatInterval !== null) {
      clearInterval(heartbeatInterval);
      heartbeatInterval = null;
    }
  };

  const findBestVoice = (gender: VoiceGender, voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null => {
    if (!voices.length) return null;
    const enVoices = voices.filter((v) => v.lang.startsWith('en'));
    const candidateList = enVoices.length ? enVoices : voices;

    if (gender === 'female') {
      // 1. High quality / natural female voices
      const naturalFemale = candidateList.find((v) => {
        const name = v.name.toLowerCase();
        const matchesFemale = FEMALE_VOICE_NAMES.some((k) => name.includes(k));
        const isHighQuality = name.includes('google') || name.includes('natural') || name.includes('online') || name.includes('enhanced');
        return matchesFemale && isHighQuality;
      });
      if (naturalFemale) return naturalFemale;

      // 2. Any female English voice by name
      const anyFemale = candidateList.find((v) => {
        const name = v.name.toLowerCase();
        return FEMALE_VOICE_NAMES.some((k) => name.includes(k));
      });
      if (anyFemale) return anyFemale;

      // 3. Any voice containing female in URI
      const uriFemale = candidateList.find((v) => v.voiceURI.toLowerCase().includes('female'));
      if (uriFemale) return uriFemale;

      // 4. Default English fallback
      return candidateList[0] || null;
    } else {
      // Male voice search
      const maleVoice = candidateList.find((v) => {
        const name = v.name.toLowerCase();
        return MALE_VOICE_NAMES.some((k) => name.includes(k));
      });
      if (maleVoice) return maleVoice;
      return candidateList[0] || null;
    }
  };

  return {
    speak: (text: string, rate: number = 0.85, onEnd?: () => void, genderOverride?: VoiceGender) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        if (onEnd) onEnd();
        return;
      }

      window.speechSynthesis.cancel();
      clearHeartbeat();

      // Clean punctuation for smooth cadenced academic flow
      const cleanedText = text
        .replace(/—/g, ', ')
        .replace(/\s+/g, ' ')
        .trim();

      const utterance = new SpeechSynthesisUtterance(cleanedText);
      const gender = genderOverride || activeGender;

      // Measured academic delivery: default 0.85x
      utterance.rate = Math.max(0.7, Math.min(rate, 1.2));
      // Woman's voice pitch calibration for clear, professorial tone
      utterance.pitch = gender === 'female' ? 1.06 : 0.96;

      const voices = window.speechSynthesis.getVoices();
      const voice = findBestVoice(gender, voices);

      if (voice) {
        utterance.voice = voice;
        lastSelectedVoiceName = `${voice.name} (${gender === "female" ? "Woman's Voice" : "Man's Voice"})`;
      } else {
        lastSelectedVoiceName = gender === 'female' ? "Woman's Voice (Academic Default)" : "Man's Voice (Academic Default)";
      }

      (window as unknown as { __activeUtterance?: SpeechSynthesisUtterance | null }).__activeUtterance = utterance;

      utterance.onend = () => {
        clearHeartbeat();
        (window as unknown as { __activeUtterance?: SpeechSynthesisUtterance | null }).__activeUtterance = null;
        if (onEnd) onEnd();
      };

      utterance.onerror = (e) => {
        clearHeartbeat();
        (window as unknown as { __activeUtterance?: SpeechSynthesisUtterance | null }).__activeUtterance = null;
        if (e.error !== 'canceled' && onEnd) {
          onEnd();
        }
      };

      // Anti-stall heartbeat for Chromium long speech
      heartbeatInterval = window.setInterval(() => {
        if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
          window.speechSynthesis.pause();
          window.speechSynthesis.resume();
        }
      }, 5000);

      window.speechSynthesis.speak(utterance);
    },
    stop: () => {
      clearHeartbeat();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      if (typeof window !== 'undefined') {
        (window as unknown as { __activeUtterance?: SpeechSynthesisUtterance | null }).__activeUtterance = null;
      }
    },
    getVoices: () => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
      return window.speechSynthesis.getVoices();
    },
    getGender: () => activeGender,
    setGender: (gender: VoiceGender) => {
      activeGender = gender;
    },
    getVoiceName: () => lastSelectedVoiceName || "Woman's Voice (Academic)",
  };
};
