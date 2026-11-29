export interface RecordedAudio {
  audioBase64: string;
  mimeType: string;
}

class AudioRecorderServiceImpl {
  private mediaRecorder: MediaRecorder | null = null;
  private stream: MediaStream | null = null;
  private chunks: BlobPart[] = [];

  isSupported(): boolean {
    return (
      typeof window !== 'undefined' &&
      Boolean(navigator.mediaDevices && navigator.mediaDevices.getUserMedia) &&
      typeof MediaRecorder !== 'undefined'
    );
  }

  private getSupportedMimeType(): string {
    const candidates = [
      'audio/webm;codecs=opus',
      'audio/webm',
      'audio/mp4',
      'audio/ogg;codecs=opus',
    ];
    for (const mime of candidates) {
      if (typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(mime)) {
        return mime;
      }
    }
    return '';
  }

  async startRecording(): Promise<void> {
    if (!this.isSupported()) {
      throw new Error('Microphone audio recording is not supported in this browser.');
    }

    this.cleanup();

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.stream = stream;
      this.chunks = [];

      const mimeType = this.getSupportedMimeType();
      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          this.chunks.push(event.data);
        }
      };

      this.mediaRecorder = recorder;
      recorder.start(250);
    } catch (err: any) {
      this.cleanup();
      if (err?.name === 'NotAllowedError' || err?.name === 'PermissionDeniedError') {
        throw new Error(
          'Microphone permission denied. Please allow microphone access in your browser settings or use Type Instead.'
        );
      }
      if (err?.name === 'NotFoundError') {
        throw new Error('No microphone found on this device. Please use Type Instead.');
      }
      throw new Error(err?.message || 'Unable to access microphone.');
    }
  }

  stopRecording(): Promise<RecordedAudio> {
    return new Promise((resolve, reject) => {
      const recorder = this.mediaRecorder;
      if (!recorder || recorder.state === 'inactive') {
        this.cleanup();
        reject(new Error('No active recording.'));
        return;
      }

      recorder.onstop = () => {
        try {
          const mimeType = recorder.mimeType || 'audio/webm';
          const blob = new Blob(this.chunks, { type: mimeType });
          this.cleanup();

          if (blob.size === 0) {
            reject(new Error('Recorded audio is empty. Please speak again.'));
            return;
          }

          const reader = new FileReader();
          reader.onloadend = () => {
            const dataUrl = reader.result as string;
            const base64 = dataUrl.includes(',') ? dataUrl.split(',')[1] : '';
            if (!base64) {
              reject(new Error('Failed to process recorded audio.'));
              return;
            }
            resolve({ audioBase64: base64, mimeType });
          };
          reader.onerror = () => reject(new Error('Failed to read recorded audio.'));
          reader.readAsDataURL(blob);
        } catch (err: any) {
          this.cleanup();
          reject(new Error(err?.message || 'Recording stop error.'));
        }
      };

      recorder.stop();
    });
  }

  cancelRecording(): void {
    if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
      try {
        this.mediaRecorder.stop();
      } catch {
        // Ignore stop errors on cancel
      }
    }
    this.cleanup();
  }

  private cleanup(): void {
    if (this.stream) {
      this.stream.getTracks().forEach((track) => track.stop());
      this.stream = null;
    }
    this.mediaRecorder = null;
    this.chunks = [];
  }
}

export const AudioRecorderService = new AudioRecorderServiceImpl();
