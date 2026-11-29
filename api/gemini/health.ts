export default async function handler(req: any, res: any) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const configured = Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim());
  return res.status(200).json({
    status: 'ok',
    provider: 'google-gemini',
    configured,
    message: configured
      ? 'Google Gemini API is configured.'
      : 'Gemini API key is not configured. Please add GEMINI_API_KEY to your environment variables.',
  });
}
