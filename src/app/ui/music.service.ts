
import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MusicService {

  private audio = new Audio(
    new URL('sounds/background.mp3', document.baseURI).href
  );

  private readonly startTime = 3;

  private initialized = false;

  playing = signal(false);

  constructor() {

    this.audio.volume = 0.25;

    this.audio.preload = 'auto';

    this.audio.loop = false;

    // Start at 00:03
    this.audio.addEventListener('loadedmetadata', () => {
      this.audio.currentTime =
        this.audio.duration > this.startTime
          ? this.startTime
          : 0;
    });

    // Restart the music at 00:03
    this.audio.addEventListener('ended', () => {
      this.audio.currentTime =
        this.audio.duration > this.startTime
          ? this.startTime
          : 0;

      void this.play();
    });

    this.audio.addEventListener('play', () => {
      this.playing.set(true);
    });

    this.audio.addEventListener('pause', () => {
      this.playing.set(false);
    });

  }

  // Initialize background music
  init(): void {

    if (this.initialized) return;

    this.initialized = true;

    void this.audio.play().catch(() => {

      // Browser autoplay protection
      const unlock = () => {

        this.removeUnlockListeners(unlock);

        void this.play();

      };

      document.addEventListener('click', unlock);
      document.addEventListener('keydown', unlock);

    });

  }

  private removeUnlockListeners(
    unlock: () => void
  ): void {

    document.removeEventListener('click', unlock);
    document.removeEventListener('keydown', unlock);

  }

  // Play music
  async play(): Promise<void> {

    try {

      await this.audio.play();

      this.playing.set(true);

    } catch {

      this.playing.set(false);

    }

  }

  // Pause music
  pause(): void {

    this.audio.pause();

    this.playing.set(false);

  }

  // Music ON / OFF
  toggle(): void {

    if (this.playing()) {

      this.pause();

    } else {

      void this.play();

    }

  }

}
