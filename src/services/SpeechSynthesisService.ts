import { Language } from '@/types';
import { getSpeechLangCode } from '@/utils/helpers';

export interface SpeechPlaybackCallbacks {
  onStart?: () => void;
  onEnd?: () => void;
  onPause?: () => void;
  onResume?: () => void;
  onError?: (msg: string) => void;
}

function splitIntoChunks(text: string, maxLen = 160): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];
  if (cleaned.length <= maxLen) return [cleaned];

  const sentences = cleaned.split(/(?<=[.!?।])\s+/);
  const chunks: string[] = [];
  let current = '';

  for (const s of sentences) {
    if ((current + ' ' + s).trim().length <= maxLen) {
      current = (current + ' ' + s).trim();
    } else {
      if (current) chunks.push(current);
      if (s.length <= maxLen) {
        current = s;
      } else {
        for (let i = 0; i < s.length; i += maxLen) {
          chunks.push(s.slice(i, i + maxLen));
        }
        current = '';
      }
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

class SpeechSynthesisServiceImpl {
  private sequenceCancelled = false;
  private currentAudio: HTMLAudioElement | null = null;

  isSupported(): boolean {
    return typeof window !== 'undefined' && ('speechSynthesis' in window || typeof Audio !== 'undefined');
  }

  getVoicesForLanguage(lang: Language): SpeechSynthesisVoice[] {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
    const targetCode = getSpeechLangCode(lang).toLowerCase();
    const shortCode = lang.toLowerCase();
    const voices = window.speechSynthesis.getVoices();

    const exact = voices.filter((v) => v.lang.toLowerCase() === targetCode);
    if (exact.length > 0) return exact;

    return voices.filter((v) => v.lang.toLowerCase().startsWith(shortCode));
  }

  hasVoiceForLanguage(lang: Language): boolean {
    return this.getVoicesForLanguage(lang).length > 0;
  }

  private playServerAudioSegment(text: string, lang: Language): Promise<void> {
    return new Promise((resolve, reject) => {
      const chunks = splitIntoChunks(text, 160);
      if (chunks.length === 0) {
        resolve();
        return;
      }

      let idx = 0;
      const playNextChunk = () => {
        if (this.sequenceCancelled || idx >= chunks.length) {
          this.currentAudio = null;
          resolve();
          return;
        }

        const chunk = chunks[idx++];
        const audio = new Audio(
          `/api/tts?lang=${encodeURIComponent(lang)}&text=${encodeURIComponent(chunk)}`
        );
        this.currentAudio = audio;

        audio.onended = () => {
          playNextChunk();
        };
        audio.onerror = () => {
          this.currentAudio = null;
          reject(new Error('Cloud TTS audio unavailable.'));
        };

        void audio.play().catch((err) => {
          this.currentAudio = null;
          reject(err);
        });
      };

      playNextChunk();
    });
  }

  private playBrowserSpeechSegment(text: string, lang: Language): Promise<void> {
    return new Promise((resolve, reject) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        reject(new Error('SpeechSynthesis unsupported'));
        return;
      }

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = getSpeechLangCode(lang);
      utterance.rate = lang === 'en' ? 0.95 : 0.9;
      utterance.pitch = 1.0;

      const voices = this.getVoicesForLanguage(lang);
      if (voices.length > 0) {
        utterance.voice = voices[0];
      }

      utterance.onend = () => resolve();
      utterance.onerror = () => reject(new Error('Browser speech error'));
      window.speechSynthesis.speak(utterance);
    });
  }

  private async playSegment(text: string, lang: Language): Promise<void> {
    if (!text.trim() || this.sequenceCancelled) return;

    // For Indic languages (te, ta, hi), prefer native OS voice only if actually installed;
    // otherwise use /api/tts so Telugu/Tamil/Hindi ALWAYS speak aloud on Windows/desktop too.
    const hasNative = this.hasVoiceForLanguage(lang);
    if (hasNative && lang === 'en') {
      await this.playBrowserSpeechSegment(text, lang);
      return;
    }

    if (lang !== 'en' && !hasNative) {
      await this.playServerAudioSegment(text, lang);
      return;
    }

    try {
      await this.playBrowserSpeechSegment(text, lang);
    } catch {
      await this.playServerAudioSegment(text, lang);
    }
  }

  speak(text: string, lang: Language, callbacks?: SpeechPlaybackCallbacks): boolean {
    if (!text.trim()) {
      callbacks?.onError?.('Nothing to read aloud.');
      return false;
    }

    this.stop();
    this.sequenceCancelled = false;
    callbacks?.onStart?.();

    void this.playSegment(text, lang)
      .then(() => {
        if (!this.sequenceCancelled) callbacks?.onEnd?.();
      })
      .catch(() => {
        if (!this.sequenceCancelled) {
          callbacks?.onError?.(
            'Voice playback unavailable for this language on your device. Please read the text.'
          );
        }
      });

    return true;
  }

  speakSequence(
    segments: Array<{ text: string; lang: Language }>,
    callbacks?: SpeechPlaybackCallbacks
  ): boolean {
    const validSegments = segments.filter((s) => s.text.trim().length > 0);
    if (validSegments.length === 0) {
      callbacks?.onError?.('Nothing to read aloud.');
      return false;
    }

    this.stop();
    this.sequenceCancelled = false;
    callbacks?.onStart?.();

    void (async () => {
      try {
        for (const seg of validSegments) {
          if (this.sequenceCancelled) break;
          await this.playSegment(seg.text, seg.lang);
        }
        if (!this.sequenceCancelled) callbacks?.onEnd?.();
      } catch {
        if (!this.sequenceCancelled) {
          callbacks?.onError?.('Voice playback interrupted.');
        }
      }
    })();

    return true;
  }

  speakIndianEnglish(text: string, callbacks?: SpeechPlaybackCallbacks): boolean {
    return this.speak(text, 'en', callbacks);
  }

  pause(): void {
    if (this.currentAudio && !this.currentAudio.paused) {
      this.currentAudio.pause();
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window && window.speechSynthesis.speaking) {
      window.speechSynthesis.pause();
    }
  }

  resume(): void {
    if (this.currentAudio && this.currentAudio.paused) {
      void this.currentAudio.play();
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window && window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
  }

  stop(): void {
    this.sequenceCancelled = true;
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio.currentTime = 0;
      this.currentAudio = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }
}

export const SpeechSynthesisService = new SpeechSynthesisServiceImpl();
