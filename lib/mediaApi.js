const API_BASE = 'https://apis.nyxtechs.net';

function mediaApiKey() {
  return process.env.AMON_MEDIA_API_KEY || '';
}

async function mediaGetJson(path, params, timeout) {
  const key = mediaApiKey();
  if (!key) throw new Error('Media API key not set');
  const qs = new URLSearchParams({ apikey: key, ...params }).toString();
  const res = await fetch(`${API_BASE}${path}?${qs}`, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(timeout)
  });
  const text = await res.text();
  let data = null;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error(`Media API invalid JSON (HTTP ${res.status})`);
  }
  if (!res.ok || data?.success === false) {
    throw new Error(data?.error || `Media API HTTP ${res.status}`);
  }
  return data;
}

export async function mediaPlay(query, { timeout = 45000 } = {}) {
  const data = await mediaGetJson('/api/play', { q: String(query || '').trim() }, timeout);
  const link = data?.audio_url;
  if (!link || !/^https?:\/\//i.test(link)) {
    throw new Error('Media play: no audio link');
  }
  return {
    link,
    title: data.title || String(query || '').trim() || 'YouTube Audio',
    channel: data.channel || '',
    duration: data.duration ?? '',
    thumbnail: data.thumbnail || '',
    videoUrl: data.youtube_url || '',
    provider: 'media'
  };
}

export async function mediaWormgpt(prompt, { timeout = 60000 } = {}) {
  const data = await mediaGetJson('/api/ai/wormgpt', { prompt: String(prompt || '').trim() }, timeout);
  const reply = data?.response?.trim();
  if (!reply) {
    throw new Error('Media wormgpt: empty response');
  }
  return reply;
}
