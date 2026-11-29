import { Language } from '@/types';
import { getSpeechLangCode } from '@/utils/helpers';

export interface SpeechRecognitionCallbacks {
  onResult: (transcript: string, isFinal: boolean) => void;
  onError: (errorMessage: string) => void;
  onEnd: () => void;
  onStart?: () => void;
}

class SpeechRecognitionServiceImpl {
  private recognition: InstanceType<NonNullable<typeof window.SpeechRecognition>> | null = null;
  private isListening = false;

  isSupported(): boolean {
    return typeof window !== 'undefined' && Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  start(lang: Language, callbacks: SpeechRecognitionCallbacks): boolean {
    if (!this.isSupported()) {
      callbacks.onError('Speech recognition is not supported in this browser. Please use manual typing.');
      return false;
    }

    this.stop();

    const RecognitionCtor = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!RecognitionCtor) return false;

    try {
      const recognition = new RecognitionCtor();
      recognition.lang = getSpeechLangCode(lang);
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      let finalTranscript = '';

      recognition.onstart = () => {
        this.isListening = true;
        callbacks.onStart?.();
      };

      recognition.onresult = (event) => {
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const result = event.results[i];
          if (result.isFinal) {
            finalTranscript += result[0].transcript + ' ';
          } else {
            interim += result[0].transcript;
          }
        }
        const combined = (finalTranscript + interim).trim();
        callbacks.onResult(combined, interim.length === 0);
      };

      recognition.onerror = (event) => {
        this.isListening = false;
        let msg = 'Voice recognition error occurred. Please type instead.';
        if (event.error === 'not-allowed' || event.error === 'permission-denied') {
          msg = 'Microphone permission denied. Please allow microphone access or type your symptoms.';
        } else if (event.error === 'no-speech') {
          msg = 'No speech was detected. Please try again or type instead.';
        } else if (event.error === 'language-not-supported') {
          msg = `Selected language (${recognition.lang}) is not supported by your browser's speech engine. Please type instead.`;
        }
        callbacks.onError(msg);
      };

      recognition.onend = () => {
        this.isListening = false;
        callbacks.onEnd();
      };

      this.recognition = recognition;
      recognition.start();
      return true;
    } catch {
      this.isListening = false;
      callbacks.onError('Could not start microphone. Please use manual text input.');
      return false;
    }
  }

  stop(): void {
    if (this.recognition) {
      try {
        this.recognition.stop();
      } catch {
        // Ignore stop errors
      }
      this.recognition = null;
    }
    this.isListening = false;
  }

  getIsListening(): boolean {
    return this.isListening;
  }
}

export const SpeechRecognitionService = new SpeechRecognitionServiceImpl();
