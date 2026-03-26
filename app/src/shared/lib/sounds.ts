class SoundManager {
  private enabled: boolean = true;
  private volume: number = 0.5;
  private audioContext: AudioContext | null = null;

  constructor() {
    if (typeof window !== 'undefined') {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      this.enabled = localStorage.getItem('soundEnabled') !== 'false';
      const savedVolume = localStorage.getItem('soundVolume');
      if (savedVolume) {
        this.volume = parseFloat(savedVolume);
      }
    }
  }

  private playTone(frequency: number, duration: number, type: OscillatorType = 'sine') {
    if (!this.enabled || !this.audioContext) return;

    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.type = type;
    oscillator.frequency.value = frequency;
    gainNode.gain.value = this.volume;

    oscillator.start();
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);
    oscillator.stop(this.audioContext.currentTime + duration);
  }

  correct() {
    this.playTone(800, 0.15);
    setTimeout(() => this.playTone(1000, 0.2), 100);
  }

  incorrect() {
    this.playTone(200, 0.3);
  }

  buzzIn() {
    this.playTone(600, 0.1, 'square');
  }

  timerWarning() {
    this.playTone(440, 0.1);
  }

  timerExpired() {
    this.playTone(300, 0.2);
    setTimeout(() => this.playTone(250, 0.2), 150);
  }

  roundComplete() {
    this.playTone(500, 0.15);
    setTimeout(() => this.playTone(600, 0.15), 100);
    setTimeout(() => this.playTone(700, 0.2), 200);
  }

  specialQuestion() {
    this.playTone(880, 0.1);
    setTimeout(() => this.playTone(1100, 0.1), 100);
    setTimeout(() => this.playTone(1320, 0.15), 200);
  }

  gameOver() {
    this.playTone(523, 0.2);
    setTimeout(() => this.playTone(659, 0.2), 200);
    setTimeout(() => this.playTone(784, 0.2), 400);
    setTimeout(() => this.playTone(1047, 0.3), 600);
  }

  setEnabled(enabled: boolean) {
    this.enabled = enabled;
    localStorage.setItem('soundEnabled', String(enabled));
  }

  setVolume(volume: number) {
    this.volume = Math.max(0, Math.min(1, volume));
    localStorage.setItem('soundVolume', String(this.volume));
  }

  getEnabled() {
    return this.enabled;
  }

  getVolume() {
    return this.volume;
  }
}

export const soundManager = new SoundManager();
