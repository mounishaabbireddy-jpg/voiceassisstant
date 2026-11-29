const ALLOWED_LANGS = new Set(['te', 'ta', 'hi', 'en']);

export default async function handler(req: any, res: any) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const rawText = typeof req.query?.text === 'string' ? req.query.text.trim() : '';
  const rawLang = typeof req.query?.lang === 'string' ? req.query.lang.trim().toLowerCase() : 'te';
  const lang = ALLOWED_LANGS.has(rawLang) ? rawLang : 'te';

  if (!rawText) {
    return res.status(400).json({ error: 'text query parameter is required.' });
  }

  // Keep each TTS request concise for reliable audio generation
  const text = rawText.slice(0, 180);
  const tl = lang === 'en' ? 'en-IN' : lang;
  const ttsUrl = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(
    tl
  )}&q=${encodeURIComponent(text)}`;

  try {
    const upstream = await fetch(ttsUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0',
      },
    });

    if (!upstream.ok) {
      return res.status(502).json({ error: 'TTS audio upstream unavailable.' });
    }

    const arrayBuffer = await upstream.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    return res.status(200).send(buffer);
  } catch (err: any) {
    return res.status(500).json({ error: err?.message || 'Failed to generate TTS audio.' });
  }
}
