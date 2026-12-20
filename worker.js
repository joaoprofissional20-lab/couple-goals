// Couple Goals: API de dados (Cloudflare Worker + D1). Tudo o resto é servido como ficheiros estáticos.
const NOMES_VALIDOS = (n) => n === 'compras' || n === 'agenda' || n === 'despesas' || /^espaco:(João|Daniela)$/.test(n);
const PESSOAS = ['João', 'Daniela'];

let pronto = false;
async function prepararBase(env) {
  if (pronto) return;
  await env.DB.exec('CREATE TABLE IF NOT EXISTS docs (nome TEXT PRIMARY KEY, dados TEXT NOT NULL, atualizado TEXT NOT NULL)');
  // Chat: uma linha por mensagem, para que duas pessoas a escrever ao mesmo tempo nunca apaguem a mensagem uma da outra.
  await env.DB.exec('CREATE TABLE IF NOT EXISTS chat (id INTEGER PRIMARY KEY AUTOINCREMENT, de TEXT NOT NULL, texto TEXT NOT NULL, criado TEXT NOT NULL)');
  pronto = true;
}

const json = (dados, status = 200) => new Response(JSON.stringify(dados), {
  status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
});

async function apiChat(request, env, url) {
  if (request.method === 'GET') {
    // Só as mensagens depois do último id que o telemóvel já tem (no máximo 200).
    const depois = Math.max(0, parseInt(url.searchParams.get('depois') || '0', 10) || 0);
    const r = depois
      ? await env.DB.prepare('SELECT id, de, texto, criado FROM chat WHERE id > ? ORDER BY id ASC LIMIT 200').bind(depois).all()
      : await env.DB.prepare('SELECT id, de, texto, criado FROM (SELECT * FROM chat ORDER BY id DESC LIMIT 200) ORDER BY id ASC').all();
    return json(r.results || []);
  }
  if (request.method === 'POST') {
    let corpo;
    try { corpo = await request.json(); } catch { return new Response('JSON inválido', { status: 400 }); }
    const de = String(corpo && corpo.de || '');
    const texto = String(corpo && corpo.texto || '').trim();
    if (!PESSOAS.includes(de)) return new Response('Pessoa inválida', { status: 400 });
    if (!texto || texto.length > 2000) return new Response('Mensagem inválida', { status: 400 });
    const criado = new Date().toISOString();
    const r = await env.DB.prepare('INSERT INTO chat (de, texto, criado) VALUES (?, ?, ?)').bind(de, texto, criado).run();
    return json({ id: r.meta && r.meta.last_row_id, de, texto, criado });
  }
  return new Response('Método não permitido', { status: 405 });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/chat') {
      await prepararBase(env);
      return apiChat(request, env, url);
    }
    if (!url.pathname.startsWith('/api/dados/')) return env.ASSETS.fetch(request);

    const nome = decodeURIComponent(url.pathname.slice('/api/dados/'.length));
    if (!NOMES_VALIDOS(nome)) return new Response('Não encontrado', { status: 404 });

    await prepararBase(env);

    if (request.method === 'GET') {
      const linha = await env.DB.prepare('SELECT dados FROM docs WHERE nome = ?').bind(nome).first();
      return new Response(linha ? linha.dados : 'null', {
        headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
      });
    }

    if (request.method === 'PUT') {
      const corpo = await request.text();
      if (corpo.length > 900000) return new Response('Demasiado grande', { status: 413 });
      try { JSON.parse(corpo); } catch { return new Response('JSON inválido', { status: 400 }); }
      await env.DB.prepare(
        'INSERT INTO docs (nome, dados, atualizado) VALUES (?, ?, ?) ON CONFLICT(nome) DO UPDATE SET dados = excluded.dados, atualizado = excluded.atualizado'
      ).bind(nome, corpo, new Date().toISOString()).run();
      return new Response('ok');
    }

    return new Response('Método não permitido', { status: 405 });
  }
};
