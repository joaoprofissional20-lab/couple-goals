// Couple Goals: API de dados (Cloudflare Worker + D1). Tudo o resto é servido como ficheiros estáticos.
const NOMES_VALIDOS = (n) => n === 'compras' || n === 'agenda' || n === 'despesas' || /^espaco:(João|Daniela)$/.test(n);

let pronto = false;
async function prepararBase(env) {
  if (pronto) return;
  await env.DB.exec('CREATE TABLE IF NOT EXISTS docs (nome TEXT PRIMARY KEY, dados TEXT NOT NULL, atualizado TEXT NOT NULL)');
  pronto = true;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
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
