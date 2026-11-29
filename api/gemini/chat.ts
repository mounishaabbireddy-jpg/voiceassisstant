const MISSING_KEY_MSG =
  'Gemini API key is not configured. Please add GEMINI_API_KEY to your environment variables.';

const LANG_NAMES: Record<string, string> = {
  te: 'Telugu',
  ta: 'Tamil',
  hi: 'Hindi',
  en: 'English',
};

async function callGeminiREST(apiKey: string, model: string, contents: any, generationConfig?: any) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
    apiKey
  )}`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 9000);

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents, generationConfig }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errText = await response.text();
      const err: any = new Error(`Gemini API ${response.status}: ${errText}`);
      err.status = response.status;
      throw err;
    }

    return response.json();
  } catch (err: any) {
    clearTimeout(timeoutId);
    if (err.name === 'AbortError') {
      throw new Error('Gemini API request timed out. Please try a shorter recording.');
    }
    throw err;
  }
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return res.status(503).json({ error: MISSING_KEY_MSG, code: 'MISSING_API_KEY' });
  }

  try {
    const { audioBase64, mimeType, message, language = 'te' } = req.body || {};
    const model = 'gemini-3.8-flash';

    // Mode 1: Audio transcription with Gemini 2.5 Flash multimodal REST API
    if (audioBase64 && typeof audioBase64 === 'string') {
      const safeMime =
        typeof mimeType === 'string' && mimeType
          ? mimeType.split(';')[0].trim()
          : 'audio/webm';
      const langName = LANG_NAMES[language] || 'Telugu';

      const result = await callGeminiREST(
        apiKey,
        model,
        [
          {
            role: 'user',
            parts: [
              {
                inlineData: {
                  mimeType: safeMime,
                  data: audioBase64,
                },
              },
              {
                text: `Transcribe the spoken audio accurately in ${langName} (${language}). Return ONLY valid JSON: { "transcript": string }. Preserve the speaker's exact words and language. Do not invent words.`,
              },
            ],
          },
        ],
        {
          responseMimeType: 'application/json',
          temperature: 0.1,
        }
      );

      const rawText = result.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
      const parsed = JSON.parse(rawText);
      return res.status(200).json({
        transcript: (parsed.transcript || '').trim(),
        source: 'gemini',
      });
    }

    // Mode 2: Text communication / symptom check
    if (message && typeof message === 'string') {
      const result = await callGeminiREST(
        apiKey,
        model,
        [
          {
            role: 'user',
            parts: [
              {
                text: `You are Aarogya Mesa's clinical communication assistant. Never diagnose or prescribe. Acknowledge the patient's message empathetically in ${
                  LANG_NAMES[language] || 'Telugu'
                } and ask only what is needed to clarify symptoms. Patient said: "${message}"`,
              },
            ],
          },
        ],
        { temperature: 0.2 }
      );

      const text = result.candidates?.[0]?.content?.parts?.[0]?.text || '';
      return res.status(200).json({
        reply: text.trim(),
        source: 'gemini',
      });
    }

    return res.status(400).json({ error: 'Provide either audioBase64 or message.' });
  } catch (err: any) {
    const status = err?.status === 429 ? 429 : 500;
    return res.status(status).json({
      error:
        status === 429
          ? 'Gemini API rate limit reached. Please wait a moment and try again.'
          : err?.message || 'Unable to process voice/chat request with Gemini.',
    });
  }
}
