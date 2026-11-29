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
    const { statement, language = 'te', profile = {}, followUpAnswers = [] } = req.body || {};
    if (!statement || typeof statement !== 'string') {
      return res.status(400).json({ error: 'statement is required.' });
    }

    const model = 'gemini-3.8-flash';

    const systemInstruction = `You are a clinical communication assistant for Aarogya Mesa helping elderly rural Indian patients communicate with doctors.
STRICT RULES:
1. NEVER diagnose, prescribe, or invent missing symptoms, medications, allergies, or medical history.
2. Preserve the patient's exact meaning. For any missing information, use "Not provided" in English and "అందించలేదు" in Telugu.
3. Check for red-flag emergencies: chest pain, severe breathing difficulty, unconsciousness, heavy bleeding, stroke-like symptoms, severe injury, immediate suicidal intent.
4. Return ONLY valid JSON with this exact schema:
{
  "emergencyDetected": boolean,
  "emergencyKeywords": string[],
  "medicalEnglish": string,
  "duration": string,
  "severity": string,
  "location": string,
  "symptoms": [{ "nameEn": string, "nameLocalized": string }],
  "englishSummary": {
    "patientDetails": string,
    "chiefConcern": string,
    "symptomsReported": string,
    "durationOnset": string,
    "severity": string,
    "associatedSymptoms": string,
    "currentMedications": string,
    "knownAllergies": string,
    "medicalHistory": string,
    "additionalInfo": string,
    "questionsForDoctor": string
  },
  "teluguSummary": {
    "patientDetails": string,
    "chiefConcern": string,
    "symptomsReported": string,
    "durationOnset": string,
    "severity": string,
    "associatedSymptoms": string,
    "currentMedications": string,
    "knownAllergies": string,
    "medicalHistory": string,
    "additionalInfo": string,
    "questionsForDoctor": string
  }
}`;

    const userContent = JSON.stringify({
      patientLanguage: language,
      originalStatement: statement,
      patientProfile: profile,
      followUpAnswers,
      note: 'Patient-reported summary only, not a diagnosis.',
    });

    const prompt = `${systemInstruction}\n\nINPUT:\n${userContent}`;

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
          : 'Failed to generate structured summary with Gemini.',
      details: err?.message || String(err),
    });
  }
}