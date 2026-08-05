import confetti from 'canvas-confetti';

// Synthesizes Happy Birthday tune using Web Audio API (no external MP3 asset required)
class BirthdayAudioSynthesizer {
  private audioCtx: AudioContext | null = null;
  private isPlaying = false;
  private timeoutIds: number[] = [];

  private initCtx() {
    if (!this.audioCtx) {
      const AudioCtxClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.audioCtx = new AudioCtxClass();
    }
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  // Happy Birthday melody notes (frequency, duration in ms)
  // Notes C4=261.63, D4=293.66, E4=329.63, F4=349.23, G4=392.00, A4=440.00, B4=493.88, C5=523.25
  private notes = [
    { freq: 261.63, dur: 350 }, { freq: 261.63, dur: 250 }, { freq: 293.66, dur: 600 },
    { freq: 261.63, dur: 600 }, { freq: 349.23, dur: 600 }, { freq: 329.63, dur: 1000 },

    { freq: 261.63, dur: 350 }, { freq: 261.63, dur: 250 }, { freq: 293.66, dur: 600 },
    { freq: 261.63, dur: 600 }, { freq: 392.00, dur: 600 }, { freq: 349.23, dur: 1000 },

    { freq: 261.63, dur: 350 }, { freq: 261.63, dur: 250 }, { freq: 523.25, dur: 600 },
    { freq: 440.00, dur: 600 }, { freq: 349.23, dur: 600 }, { freq: 329.63, dur: 600 }, { freq: 293.66, dur: 800 },

    { freq: 466.16, dur: 350 }, { freq: 466.16, dur: 250 }, { freq: 440.00, dur: 600 },
    { freq: 349.23, dur: 600 }, { freq: 392.00, dur: 600 }, { freq: 349.23, dur: 1200 }
  ];

  public playMelody(onEnd?: () => void): boolean {
    this.initCtx();
    if (!this.audioCtx) return false;

    if (this.isPlaying) {
      this.stop();
      return false;
    }

    this.isPlaying = true;
    let currentTime = this.audioCtx.currentTime;

    this.notes.forEach((note, index) => {
      const osc = this.audioCtx!.createOscillator();
      const gain = this.audioCtx!.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(note.freq, currentTime);

      // Envelope
      gain.gain.setValueAtTime(0, currentTime);
      gain.gain.linearRampToValueAtTime(0.2, currentTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, currentTime + (note.dur / 1000) - 0.05);

      osc.connect(gain);
      gain.connect(this.audioCtx!.destination);

      osc.start(currentTime);
      osc.stop(currentTime + (note.dur / 1000));

      const timeoutId = window.setTimeout(() => {
        if (index === this.notes.length - 1) {
          this.isPlaying = false;
          if (onEnd) onEnd();
        }
      }, (currentTime - this.audioCtx!.currentTime + (note.dur / 1000)) * 1000);

      this.timeoutIds.push(timeoutId);

      currentTime += (note.dur / 1000) + 0.08;
    });

    return true;
  }

  public stop() {
    this.timeoutIds.forEach(id => clearTimeout(id));
    this.timeoutIds = [];
    this.isPlaying = false;
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public playSuccessChime() {
    this.initCtx();
    if (!this.audioCtx) return;
    const now = this.audioCtx.currentTime;
    [523.25, 659.25, 783.99, 1046.50].forEach((freq, idx) => {
      const osc = this.audioCtx!.createOscillator();
      const gain = this.audioCtx!.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.1);
      gain.gain.setValueAtTime(0.15, now + idx * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.1 + 0.3);
      osc.connect(gain);
      gain.connect(this.audioCtx!.destination);
      osc.start(now + idx * 0.1);
      osc.stop(now + idx * 0.1 + 0.3);
    });
  }

  public playSZASnippet(freqs: number[], onEnd?: () => void) {
    this.stop();
    this.initCtx();
    if (!this.audioCtx) return;

    this.isPlaying = true;
    let currentTime = this.audioCtx.currentTime;

    // Play a smooth chord sequence
    freqs.forEach((freq, idx) => {
      const osc = this.audioCtx!.createOscillator();
      const gain = this.audioCtx!.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, currentTime);

      gain.gain.setValueAtTime(0, currentTime);
      gain.gain.linearRampToValueAtTime(0.15, currentTime + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, currentTime + 0.6);

      osc.connect(gain);
      gain.connect(this.audioCtx!.destination);

      osc.start(currentTime);
      osc.stop(currentTime + 0.6);

      currentTime += 0.5;

      if (idx === freqs.length - 1) {
        const timeoutId = window.setTimeout(() => {
          this.isPlaying = false;
          if (onEnd) onEnd();
        }, (currentTime - this.audioCtx!.currentTime) * 1000);
        this.timeoutIds.push(timeoutId);
      }
    });
  }
}


export const birthdayAudio = new BirthdayAudioSynthesizer();

export function triggerPartyConfetti() {
  const duration = 3 * 1000;
  const animationEnd = Date.now() + duration;
  const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

  function randomInRange(min: number, max: number) {
    return Math.random() * (max - min) + min;
  }

  const interval: ReturnType<typeof setInterval> = setInterval(() => {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    const particleCount = 50 * (timeLeft / duration);
    confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
    confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
  }, 250);
}

export function triggerSingleBurst() {
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { y: 0.6 },
    colors: ['#f43f5e', '#fbbf24', '#818cf8', '#34d399', '#ec4899']
  });
}
