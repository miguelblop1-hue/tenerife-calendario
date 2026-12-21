const KEY = 'calendar-state-v1';

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'access-control-allow-origin': '*'
    }
  });
}

async function getState(env) {
  const raw = await env.EVENTS.get(KEY);
  if (!raw) return { events: [], deleted: [], edits: {} };
  try {
    const parsed = JSON.parse(raw);
    return {
      events: Array.isArray(parsed.events) ? parsed.events : [],
      deleted: Array.isArray(parsed.deleted) ? parsed.deleted : [],
      edits: parsed.edits && typeof parsed.edits === 'object' ? parsed.edits : {}
    };
  } catch {
    return { events: [], deleted: [], edits: {} };
  }
}

async function putState(env, state) {
  await env.EVENTS.put(KEY, JSON.stringify(state));
}

function cleanEvent(evt) {
  const e = evt && typeof evt === 'object' ? evt : {};
  return {
    id: typeof e.id === 'string' && e.id ? e.id : ('custom-' + Date.now() + '-' + Math.random().toString(36).slice(2,8)),
    dayId: String(e.dayId || ''),
    time: String(e.time || ''),
    end: String(e.end || ''),
    category: String(e.category || 'Plan'),
    type: String(e.type || 'visita'),
    title: String(e.title || 'Evento').slice(0, 120),
    location: String(e.location || 'Por confirmar').slice(0, 160),
    people: Array.isArray(e.people) ? e.people.slice(0,20).map(String) : ['Todos'],
    peopleLabel: String(e.peopleLabel || 'Todos').slice(0, 120),
    image: String(e.image || '').slice(0, 500),
    description: String(e.description || 'Sin descripción.').slice(0, 1000)
  };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const { pathname } = url;

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'GET,POST,OPTIONS', 'access-control-allow-headers': 'content-type' } });
    }

    if (pathname === '/api/state' && request.method === 'GET') {
      return json(await getState(env));
    }

    if (pathname === '/api/events' && request.method === 'POST') {
      const body = await request.json().catch(() => null);
      if (!body || typeof body !== 'object') return json({ error: 'bad json' }, 400);
      const evt = cleanEvent(body.event && typeof body.event === 'object' ? body.event : body);
      if (!evt.dayId || !evt.time || !evt.end || !evt.title) return json({ error: 'missing fields' }, 400);
      const state = await getState(env);
      // dedupe by id and also by same content (prevents double-submit duplicates)
      state.events = state.events.filter(e => e && e.id !== evt.id);
      state.events = state.events.filter(e => {
        if (!e) return false;
        const same = e.dayId === evt.dayId && e.time === evt.time && e.end === evt.end && (e.title||'').trim().toLowerCase() === (evt.title||'').trim().toLowerCase();
        return !same;
      });
      state.events.push(evt);
      // if it was deleted before, undelete
      state.deleted = state.deleted.filter(id => id !== evt.id);
      await putState(env, state);
      return json({ ok: true, state });
    }

    if (pathname === '/api/delete' && request.method === 'POST') {
      const body = await request.json().catch(() => null);
      if (!body || typeof body !== 'object') return json({ error: 'bad json' }, 400);
      const id = body.id;
      if (!id || typeof id !== 'string') return json({ error: 'missing id' }, 400);
      const state = await getState(env);
      if (!state.deleted.includes(id)) state.deleted.push(id);
      state.events = state.events.filter(e => e && e.id !== id);
      // keep edits? no need
      if (state.edits && state.edits[id]) delete state.edits[id];
      await putState(env, state);
      return json({ ok: true, state });
    }

    if (pathname === '/api/edit' && request.method === 'POST') {
      const body = await request.json().catch(() => null);
      if (!body || typeof body !== 'object') return json({ error: 'bad json' }, 400);
      const id = body.id;
      const patch = body.patch && typeof body.patch === 'object' ? body.patch : null;
      if (!id || typeof id !== 'string' || !patch) return json({ error: 'missing fields' }, 400);
      const state = await getState(env);
      // if it's a custom event, update it directly
      const idx = state.events.findIndex(e => e && e.id === id);
      if (idx >= 0) {
        state.events[idx] = cleanEvent({ ...state.events[idx], ...patch, id });
      } else {
        state.edits = state.edits && typeof state.edits === 'object' ? state.edits : {};
        state.edits[id] = { ...(state.edits[id] || {}), ...patch };
      }
      await putState(env, state);
      return json({ ok: true, state });
    }

    if (pathname.startsWith('/api/')) {
      return json({ error: 'not found' }, 404);
    }

    const res = await env.ASSETS.fetch(request);
    const p = pathname.toLowerCase();
    const isAppShell = p === '/' || p === '/index.html' || p.endsWith('.html') || p.endsWith('/app.js') || p.endsWith('/styles.css') || p.endsWith('/sw.js') || p.endsWith('.webmanifest') || p.endsWith('/manifest.json');
    if (isAppShell) {
      const h = new Headers(res.headers);
      h.set('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0');
      h.set('Pragma', 'no-cache');
      h.set('Expires', '0');
      return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
    }
    return res;
  }
};
