module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  const prompt = String((req.body && req.body.prompt) || '');
  if (!prompt.startsWith('You write language lessons for an English speaker learning ') || prompt.length > 2500)
    return res.status(400).json({ error: 'bad request' });
  try {
    const r = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + process.env.OPENROUTER_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: process.env.OPENROUTER_MODEL || 'openai/gpt-4o-mini',
        messages: [{ role: 'user', content: prompt }],
        response_format: { type: 'json_object' },
        max_tokens: 1200
      })
    });
    if (!r.ok) return res.status(502).json({ error: 'upstream' });
    const j = await r.json();
    const t = (j.choices && j.choices[0] && j.choices[0].message.content) || '';
    res.status(200).json(JSON.parse(t.replace(/```json|```/g, '').trim()));
  } catch (e) {
    res.status(502).json({ error: 'failed' });
  }
};
