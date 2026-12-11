// Web Audio API cheerful garden music & SFX + Web Speech API pronunciation & optional mic recognition

class GardenAudioEngine {
  private ctx: AudioContext | null = null;
  private musicEnabled = true;
  private sfxEnabled = true;
  private isMusicPlaying = false;
  private musicTimer: number | null = null;
  private stepIndex = 0;

  // Lighthearted C-major pentatonic garden melody (MIDI note numbers)
  // Warm, bouncy, non-fatiguing classroom background loop
  private readonly melodyNotes: (number | null)[] = [
    72, null, 76, 79, 81, null, 79, 76, // C5 - E5 G5 A5 - G5 E5
    74, null, 76, 72, 69, null, 72, null, // D5 - E5 C5 A4 - C5 -
    77, null, 81, 79, 76, null, 74, 72, // F5 - A5 G5 E5 - D5 C5
    74, 76, 79, null, 72, null, null, null, // D5 E5 G5 - C5 - - -
  ];

  private readonly bassNotes: (number | null)[] = [
    48, null, null, null, 55, null, null, null, // C3 / G3
    50, null, null, null, 45, null, null, null, // D3 / A2
    53, null, null, null, 48, null, null, null, // F3 / C3
    55, null, null, null, 48, null, null, null, // G3 / C3
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private midiToFreq(midi: number): number {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  private playKalimbaNote(midi: number, duration: number, volume: number, type: OscillatorType = 'triangle') {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(this.midiToFreq(midi), now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public startMusic() {
    if (!this.musicEnabled || this.isMusicPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.isMusicPlaying = true;
    const stepMs = 260; // ~115 BPM eighth-notes

    const tick = () => {
      if (!this.isMusicPlaying || !this.musicEnabled) return;
      const mel = this.melodyNotes[this.stepIndex % this.melodyNotes.length];
      const bass = this.bassNotes[this.stepIndex % this.bassNotes.length];

      if (mel !== null) {
        this.playKalimbaNote(mel, 0.36, 0.045, 'sine');
      }
      if (bass !== null) {
        this.playKalimbaNote(bass, 0.55, 0.032, 'triangle');
      }

      this.stepIndex = (this.stepIndex + 1) % this.melodyNotes.length;
    };

    tick();
    this.musicTimer = window.setInterval(tick, stepMs);
  }

  public stopMusic() {
    this.isMusicPlaying = false;
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  public setMusicEnabled(enabled: boolean) {
    this.musicEnabled = enabled;
    if (enabled) {
      this.startMusic();
    } else {
      this.stopMusic();
    }
  }

  public setSfxEnabled(enabled: boolean) {
    this.sfxEnabled = enabled;
  }

  public getMusicEnabled(): boolean {
    return this.musicEnabled;
  }

  public getSfxEnabled(): boolean {
    return this.sfxEnabled;
  }

  public playCatchSfx(itemType: string) {
    if (!this.sfxEnabled) return;
    if (itemType === 'water') {
      this.playKalimbaNote(76, 0.14, 0.09, 'sine');
      window.setTimeout(() => this.playKalimbaNote(83, 0.2, 0.08, 'sine'), 65);
    } else if (itemType === 'sunshine') {
      this.playKalimbaNote(72, 0.2, 0.08, 'triangle');
      window.setTimeout(() => this.playKalimbaNote(79, 0.25, 0.08, 'sine'), 70);
      window.setTimeout(() => this.playKalimbaNote(84, 0.35, 0.08, 'sine'), 140);
    } else {
      this.playKalimbaNote(74, 0.15, 0.09, 'triangle');
      window.setTimeout(() => this.playKalimbaNote(79, 0.22, 0.08, 'sine'), 60);
    }
  }

  public playSoftBounceSfx() {
    if (!this.sfxEnabled) return;
    this.playKalimbaNote(60, 0.12, 0.06, 'sine');
  }

  public playCorrectReadSfx() {
    if (!this.sfxEnabled) return;
    this.playKalimbaNote(72, 0.16, 0.1, 'sine');
    window.setTimeout(() => this.playKalimbaNote(76, 0.16, 0.1, 'sine'), 70);
    window.setTimeout(() => this.playKalimbaNote(79, 0.3, 0.1, 'sine'), 140);
  }

  public playWaterPourSfx() {
    if (!this.sfxEnabled) return;
    [74, 78, 81, 86].forEach((n, idx) => {
      window.setTimeout(() => this.playKalimbaNote(n, 0.18, 0.075, 'sine'), idx * 75);
    });
  }

  public playSunshineWarmSfx() {
    if (!this.sfxEnabled) return;
    [67, 71, 74, 79, 83].forEach((n, idx) => {
      window.setTimeout(() => this.playKalimbaNote(n, 0.35, 0.07, 'triangle'), idx * 65);
    });
  }

  public playSproutTapSfx(tapCount: number) {
    if (!this.sfxEnabled) return;
    const scale = [72, 74, 76, 79, 84];
    const note = scale[Math.min(Math.max(tapCount - 1, 0), scale.length - 1)];
    this.playKalimbaNote(note, 0.28, 0.1, 'sine');
    window.setTimeout(() => this.playKalimbaNote(note + 4, 0.25, 0.07, 'triangle'), 70);
  }

  public playGrowIntoSfx() {
    if (!this.sfxEnabled) return;
    const notes = [60, 64, 67, 72, 76, 79, 84];
    notes.forEach((n, idx) => {
      window.setTimeout(() => this.playKalimbaNote(n, 0.32, 0.08, 'sine'), idx * 70);
    });
  }

  public playBloomFanfareSfx() {
    if (!this.sfxEnabled) return;
    const fanfare = [
      { n: 72, t: 0, d: 0.2 },
      { n: 76, t: 110, d: 0.2 },
      { n: 79, t: 220, d: 0.2 },
      { n: 84, t: 350, d: 0.65 },
      { n: 79, t: 350, d: 0.65 },
      { n: 76, t: 350, d: 0.65 },
    ];
    fanfare.forEach(({ n, t, d }) => {
      window.setTimeout(() => this.playKalimbaNote(n, d, 0.095, 'sine'), t);
    });
  }
}

export const audioEngine = new GardenAudioEngine();

export function speakEnglish(text: string, rate = 0.88): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      resolve();
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = rate;
      utterance.pitch = 1.04;

      const voices = window.speechSynthesis.getVoices();
      const preferred =
        voices.find(
          (v) =>
            v.lang.startsWith('en') &&
            (v.name.includes('Natural') ||
              v.name.includes('Google US English') ||
              v.name.includes('Samantha') ||
              v.name.includes('Daniel'))
        ) || voices.find((v) => v.lang.startsWith('en'));

      if (preferred) {
        utterance.voice = preferred;
      }

      utterance.onend = () => resolve();
      utterance.onerror = () => resolve();

      window.speechSynthesis.speak(utterance);
      // Safety fallback timeout in case browser speechSynthesis doesn't fire onend
      window.setTimeout(resolve, 3000);
    } catch {
      resolve();
    }
  });
}

export interface SpeechCheckSupport {
  supported: boolean;
}

export function isSpeechRecognitionSupported(): boolean {
  if (typeof window === 'undefined') return false;
  const win = window as unknown as {
    SpeechRecognition?: unknown;
    webkitSpeechRecognition?: unknown;
  };
  return Boolean(win.SpeechRecognition || win.webkitSpeechRecognition);
}

export function listenAndVerifyEnglish(
  expectedKeywords: string[],
  onStatus: (status: 'listening' | 'matched' | 'try_again' | 'error', heardText?: string) => void
): () => void {
  const win = window as unknown as {
    SpeechRecognition?: new () => SpeechRecognitionInstance;
    webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
  };
  const RecognitionCtor = win.SpeechRecognition || win.webkitSpeechRecognition;

  if (!RecognitionCtor) {
    onStatus('error', 'Microphone voice check is unavailable in this browser.');
    return () => {};
  }

  const recognition = new RecognitionCtor();
  recognition.lang = 'en-US';
  recognition.interimResults = false;
  recognition.maxAlternatives = 3;

  let finished = false;
  onStatus('listening');

  recognition.onresult = (event: SpeechRecognitionEventLike) => {
    if (finished) return;
    finished = true;
    const transcripts: string[] = [];
    for (let i = 0; i < event.results.length; i++) {
      const res = event.results[i];
      for (let j = 0; j < res.length; j++) {
        transcripts.push(res[j].transcript.toLowerCase().trim());
      }
    }
    const combined = transcripts.join(' ');
    const matched = expectedKeywords.some((kw) =>
      combined.includes(kw.toLowerCase().trim())
    );
    if (matched) {
      onStatus('matched', transcripts[0]);
    } else {
      onStatus('try_again', transcripts[0] || '');
    }
  };

  recognition.onerror = () => {
    if (finished) return;
    finished = true;
    onStatus('error', 'Could not hear clearly — tap "I Read It!" to continue.');
  };

  recognition.onend = () => {
    if (!finished) {
      finished = true;
      onStatus('try_again', '');
    }
  };

  try {
    recognition.start();
  } catch {
    onStatus('error');
  }

  return () => {
    finished = true;
    try {
      recognition.abort();
    } catch {
      // ignore
    }
  };
}

interface SpeechRecognitionEventLike {
  results: {
    length: number;
    [idx: number]: {
      length: number;
      [altIdx: number]: { transcript: string };
    };
  };
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((e: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  abort: () => void;
}
