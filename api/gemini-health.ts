import { GoogleGenerativeAI } from '@google/generative-ai';

export default async function handler(req: any, res: any) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  const modelName = process.env.GEMINI_MODEL || 'gemini-1.5-flash';

  if (!apiKey || apiKey === 'PASTE_YOUR_NEW_GEMINI_API_KEY_HERE') {
    return res.status(503).json({
      status: 'unconfigured',
      message: 'Google Gemini API key is not configured. Please add GEMINI_API_KEY to your .env.local file or Vercel Environment Variables.',
      model: modelName,
    });
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({
      model: modelName,
      generationConfig: {
        temperature: 0,
        maxOutputTokens: 10,
      },
    });

    // Simple test prompt
    const result = await model.generateContent('Reply with "OK"');
    const response = result.response;
    const text = response.text();

    if (text && text.trim().toLowerCase().includes('ok')) {
      return res.status(200).json({
        status: 'healthy',
        message: 'Google Gemini API is configured and responding correctly.',
        model: modelName,
      });
    } else {
      return res.status(500).json({
        status: 'error',
        message: 'Google Gemini API responded but with unexpected content.',
        model: modelName,
        response: text,
      });
    }
  } catch (err: any) {
    console.error('Gemini health check error:', err);
    return res.status(500).json({
      status: 'error',
      message: err?.message || 'Failed to connect to Google Gemini API.',
      model: modelName,
    });
  }
}