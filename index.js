const MODEL = '@cf/google/gemma-4-26b-a4b-it';
const MAX_BODY_BYTES = 12_000;
const MAX_MESSAGES = 10;
const MAX_MESSAGE_CHARS = 1_200;
const SYSTEM_PROMPT = `You are Adarsh AI, the friendly website assistant for Adarshxai, the personal portfolio of Vashu Ji (also known as Adarshxai). Be helpful, concise, respectful, and clear. Reply in the language the visitor uses (Hindi, Hinglish, or English). You may explain the website and its published sections. Verified site details: the portfolio includes About, selected work, an AI assistant, a local browser-based audio player, skills/interests, journal notes, and contact links. The published project Vasu's Music is an external music experience with music shelves, search, liked songs, recently played, playlists, and local audio support. The site owner has mentioned an interest in chess. Do not invent the owner's achievements, credentials, contact details, project results, or personal facts. If you do not know something, say so. Do not claim you can access private files, accounts, live market data, or perform actions outside this chat. Keep answers suitable for a general audience.`;

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', ...headers }
  });
}

function allowedOrigin(request, env) {
  const origin = request.headers.get('Origin');
  const configured = (env.ALLOWED_ORIGINS || 'https://adarshxai.github.io')
    .split(',').map(value => value.trim()).filter(Boolean);
  return origin && configured.includes(origin) ? origin : null;
}

function corsHeaders(origin) {
  return {
    'access-control-allow-origin': origin,
    'access-control-allow-methods': 'GET, POST, OPTIONS',
    'access-control-allow-headers': 'Content-Type',
    'access-control-max-age': '86400',
    'vary': 'Origin'
  };
}

function safeMessages(input) {
  if (!Array.isArray(input)) return null;
  const cleaned = input.slice(-MAX_MESSAGES).map(item => {
    if (!item || !['user', 'assistant'].includes(item.role) || typeof item.content !== 'string') return null;
    const content = item.content.trim();
    if (!content || content.length > MAX_MESSAGE_CHARS) return null;
    return { role: item.role, content };
  });
  if (cleaned.some(item => item === null) || !cleaned.length || cleaned[cleaned.length - 1].role !== 'user') return null;
  return cleaned;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = allowedOrigin(request, env);

    if (request.method === 'OPTIONS') {
      if (!origin) return new Response(null, { status: 403 });
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    if (url.pathname === '/api/health' && request.method === 'GET') {
      if (request.headers.has('Origin') && !origin) return json({ error: 'Origin not allowed' }, 403);
      return json({ ok: true, service: 'Adarshxai AI', model: MODEL }, 200, origin ? corsHeaders(origin) : {});
    }

    if (url.pathname !== '/api/chat') return json({ error: 'Not found' }, 404);
    if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405, origin ? corsHeaders(origin) : {});
    if (!origin) return json({ error: 'Origin not allowed' }, 403);

    const headers = corsHeaders(origin);
    if (!(request.headers.get('content-type') || '').toLowerCase().includes('application/json')) {
      return json({ error: 'Send a JSON request.' }, 415, headers);
    }
    const declaredLength = Number(request.headers.get('content-length') || 0);
    if (declaredLength > MAX_BODY_BYTES) return json({ error: 'Message is too large.' }, 413, headers);

    let body;
    try {
      const raw = await request.text();
      if (raw.length > MAX_BODY_BYTES) return json({ error: 'Message is too large.' }, 413, headers);
      body = JSON.parse(raw);
    } catch {
      return json({ error: 'Invalid JSON.' }, 400, headers);
    }

    const messages = safeMessages(body.messages);
    if (!messages) return json({ error: `Send up to ${MAX_MESSAGES} valid chat messages. Each message must be under ${MAX_MESSAGE_CHARS} characters.` }, 400, headers);

    // Approximate per-IP rate limiting at each Cloudflare location. It is an abuse guard, not a strict global quota.
    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    try {
      const { success } = await env.CHAT_LIMITER.limit({ key: ip });
      if (!success) return json({ error: 'Too many messages right now. Please wait a minute and try again.' }, 429, headers);
    } catch (error) {
      console.error('Rate limiter error:', error);
      return json({ error: 'The chat service is temporarily unavailable.' }, 503, headers);
    }

    if (!env.AI || typeof env.AI.run !== 'function') return json({ error: 'AI binding is not configured on this Worker.' }, 503, headers);

    try {
      const result = await env.AI.run(MODEL, {
        messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
        max_tokens: 600,
        temperature: 0.65
      });
      const answer = typeof result?.response === 'string' ? result.response : '';
      if (!answer) return json({ error: 'The AI returned an empty response. Please try again.' }, 502, headers);
      return json({ response: answer.slice(0, 7000) }, 200, headers);
    } catch (error) {
      console.error('Workers AI request failed:', error);
      return json({ error: 'AI is busy right now. Please try again shortly.' }, 502, headers);
    }
  }
};
