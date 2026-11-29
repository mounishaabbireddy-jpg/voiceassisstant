const MISSING_KEY_MSG =
  'Gemini API key is not configured. Please add GEMINI_API_KEY to your environment variables.';

// Direct REST API call with timeout to avoid Vercel 10s limit
async function callGeminiREST(apiKey: string, model: string, contents: any, config?: any) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000); // 8s timeout

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents, generationConfig: config }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Gemini API ${response.status}: ${errText}`);
    }

    return response.json();
  } catch (err: any) {
    clearTimeout(timeoutId);
    if (err.name === 'AbortError') {
      throw new Error('Gemini API request timed out (8s limit). Try shorter prompts or upgrade Vercel plan.');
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
    const {
      instructions = '',
      medicines = [],
      precautions = '',
      followUpDate = '',
      notes = '',
    } = req.body || {};

    if (!instructions.trim() && medicines.length === 0) {
      return res.status(400).json({ error: 'Doctor instructions or medicines are required.' });
    }

    const model = 'gemini-3.8-flash';

    const systemInstruction = `You are a medical communication translator for Aarogya Mesa.
Translate a doctor's English instructions into warm, simple, elderly-friendly language in Telugu (te), Tamil (ta), Hindi (hi), and simple patient-friendly English (en).
CRITICAL SAFETY RULES:
1. NEVER change, invent, or modify medicine names, dosages, units, frequency, timing, duration, warnings, or follow-up dates. Preserve them verbatim.
2. Explain the doctor's instructions in simple everyday words ("simpleExplanation") that an elderly rural patient can easily understand.
3. If any instruction or dosage is unclear or ambiguous, set "ambiguousFlag": true.
4. Return ONLY valid JSON with this exact schema:
{
  "translations": {
    "te": { "instructions": string, "simpleExplanation": string, "precautions": string, "notes": string, "isMockTranslation": false, "ambiguousFlag": boolean },
    "ta": { "instructions": string, "simpleExplanation": string, "precautions": string, "notes": string, "isMockTranslation": false, "ambiguousFlag": boolean },
    "hi": { "instructions": string, "simpleExplanation": string, "precautions": string, "notes": string, "isMockTranslation": false, "ambiguousFlag": boolean },
    "en": { "instructions": string, "simpleExplanation": string, "precautions": string, "notes": string, "isMockTranslation": false, "ambiguousFlag": boolean }
  }
}`;

    const userContent = JSON.stringify({
      instructions,
      medicines,
      precautions,
      followUpDate,
      notes,
    });

    const prompt = `${systemInstruction}\n\nDOCTOR_INPUT:\n${userContent}`;

    const result = await callGeminiREST(apiKey, model, [
      {
        role: 'user',
        parts: [{ text: prompt }],
      },
    ], {
      temperature: 0.15,
      responseMimeType: 'application/json',
    });

    const text = result.candidates?.[0]?.content?.parts?.[0]?.text || '';

    if (!text) {
      return res.status(502).json({ error: 'Empty response from Gemini.' });
    }

    const parsed = JSON.parse(text);
    return res.status(200).json({ ...parsed, source: 'gemini' });
  } catch (err: any) {
    const status = err?.status === 429 ? 429 : 500;
    return res.status(status).json({
      error:
        status === 429
          ? 'Gemini API rate limit reached. Please retry shortly.'
          : 'Failed to translate doctor instructions with Gemini.',
      details: err?.message || String(err),
    });
  }
}