// Couple Goals: API de dados (Cloudflare Worker + D1). Tudo o resto é servido como ficheiros estáticos.
// Cada pessoa tem uma palavra-passe de perfil. Só quem a sabe entra nesse perfil.
// Os dados pessoais só abrem com a sessão da própria pessoa; os partilhados e o chat pedem uma sessão válida.
const PESSOAS = ['João', 'Daniela'];
const PARTILHADOS = ['compras', 'agenda', 'despesas'];
const ITERACOES = 20000; // PBKDF2; valor moderado para caber no tempo de CPU do Worker

let pronto = false;
async function prepararBase(env) {
  if (pronto) return;
  await env.DB.exec('CREATE TABLE IF NOT EXISTS docs (nome TEXT PRIMARY KEY, dados TEXT NOT NULL, atualizado TEXT NOT NULL)');
  await env.DB.exec('CREATE TABLE IF NOT EXISTS chat (id INTEGER PRIMARY KEY AUTOINCREMENT, de TEXT NOT NULL, texto TEXT NOT NULL, criado TEXT NOT NULL)');
  await env.DB.exec('CREATE TABLE IF NOT EXISTS perfis (nome TEXT PRIMARY KEY, sal TEXT NOT NULL, hash TEXT NOT NULL, nome_visivel TEXT, foto TEXT, falhas INTEGER NOT NULL DEFAULT 0, bloqueado_ate INTEGER NOT NULL DEFAULT 0, atualizado TEXT NOT NULL)');
  await env.DB.exec('CREATE TABLE IF NOT EXISTS sessoes (token_hash TEXT PRIMARY KEY, nome TEXT NOT NULL, criado TEXT NOT NULL)');
  pronto = true;
}

const json = (dados, status = 200) => new Response(JSON.stringify(dados), {
  status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
});
const erro = (msg, status) => json({ erro: msg }, status);

const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
const aleatorio = (n) => hex(crypto.getRandomValues(new Uint8Array(n)));
const sha256 = async (t) => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)));
async function derivar(senha, sal) {
  const chave = await crypto.subtle.importKey('raw', new TextEncoder().encode(senha), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(sal), iterations: ITERACOES }, chave, 256);
  return hex(bits);
}
// Comparação em tempo constante, para não revelar quantos caracteres batem certo.
function iguais(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

async function sessao(request, env) {
  const m = /^Bearer ([0-9a-f]{64})$/.exec(request.headers.get('Authorization') || '');
  if (!m) return null;
  const linha = await env.DB.prepare('SELECT nome FROM sessoes WHERE token_hash = ?').bind(await sha256(m[1])).first();
  return linha ? linha.nome : null;
}

async function novaSessao(env, nome) {
  const token = aleatorio(32);
  await env.DB.prepare('INSERT INTO sessoes (token_hash, nome, criado) VALUES (?, ?, ?)').bind(await sha256(token), nome, new Date().toISOString()).run();
  return token;
}

async function lerCorpo(request) {
  try { return await request.json(); } catch { return null; }
}

async function apiPerfil(request, env, caminho) {
  // Lista dos perfis: sem sessão só diz quais já têm palavra-passe; com sessão traz também nome e foto.
  if (caminho === '/api/perfis' && request.method === 'GET') {
    const quem = await sessao(request, env);
    const r = await env.DB.prepare('SELECT nome, nome_visivel, foto FROM perfis').all();
    const porNome = Object.fromEntries((r.results || []).map((p) => [p.nome, p]));
    return json(PESSOAS.map((n) => {
      const p = porNome[n];
      return quem
        ? { nome: n, registado: !!p, nomeVisivel: (p && p.nome_visivel) || '', foto: (p && p.foto) || '' }
        : { nome: n, registado: !!p };
    }));
  }

  if (caminho === '/api/perfil/registar' && request.method === 'POST') {
    const c = await lerCorpo(request);
    const nome = String(c && c.nome || '');
    const senha = String(c && c.senha || '');
    if (!PESSOAS.includes(nome)) return erro('Perfil inválido.', 400);
    if (senha.length < 6) return erro('A palavra-passe precisa de pelo menos 6 caracteres.', 400);
    const existe = await env.DB.prepare('SELECT 1 FROM perfis WHERE nome = ?').bind(nome).first();
    if (existe) return erro('Este perfil já tem dono. Entra com a palavra-passe.', 409);
    const sal = aleatorio(16);
    await env.DB.prepare('INSERT INTO perfis (nome, sal, hash, atualizado) VALUES (?, ?, ?, ?)')
      .bind(nome, sal, await derivar(senha, sal), new Date().toISOString()).run();
    return json({ token: await novaSessao(env, nome), nome });
  }

  if (caminho === '/api/perfil/entrar' && request.method === 'POST') {
    const c = await lerCorpo(request);
    const nome = String(c && c.nome || '');
    const senha = String(c && c.senha || '');
    const p = await env.DB.prepare('SELECT sal, hash, falhas, bloqueado_ate FROM perfis WHERE nome = ?').bind(nome).first();
    if (!p) return erro('Este perfil ainda não foi criado.', 404);
    if (p.bloqueado_ate > Date.now()) return erro('Demasiadas tentativas. Tenta daqui a 15 minutos.', 429);
    if (!iguais(await derivar(senha, p.sal), p.hash)) {
      const falhas = p.falhas + 1;
      const bloqueio = falhas >= 5 ? Date.now() + 15 * 60 * 1000 : 0;
      await env.DB.prepare('UPDATE perfis SET falhas = ?, bloqueado_ate = ? WHERE nome = ?').bind(falhas >= 5 ? 0 : falhas, bloqueio, nome).run();
      return erro('Palavra-passe errada.', 401);
    }
    await env.DB.prepare('UPDATE perfis SET falhas = 0, bloqueado_ate = 0 WHERE nome = ?').bind(nome).run();
    return json({ token: await novaSessao(env, nome), nome });
  }

  const quem = await sessao(request, env);
  if (!quem) return erro('Sessão inválida.', 401);

  if (caminho === '/api/perfil/sair' && request.method === 'POST') {
    const m = /^Bearer ([0-9a-f]{64})$/.exec(request.headers.get('Authorization') || '');
    await env.DB.prepare('DELETE FROM sessoes WHERE token_hash = ?').bind(await sha256(m[1])).run();
    return json({ ok: true });
  }

  // Editar o próprio perfil: nome a mostrar, foto e palavra-passe.
  if (caminho === '/api/perfil' && request.method === 'PUT') {
    const c = await lerCorpo(request) || {};
    if (typeof c.nomeVisivel === 'string') {
      const n = c.nomeVisivel.trim().slice(0, 40);
      await env.DB.prepare('UPDATE perfis SET nome_visivel = ?, atualizado = ? WHERE nome = ?').bind(n, new Date().toISOString(), quem).run();
    }
    if (typeof c.foto === 'string') {
      if (c.foto && (!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(c.foto) || c.foto.length > 200000)) return erro('Foto inválida ou demasiado grande.', 400);
      await env.DB.prepare('UPDATE perfis SET foto = ?, atualizado = ? WHERE nome = ?').bind(c.foto, new Date().toISOString(), quem).run();
    }
    if (c.senhaNova !== undefined) {
      const p = await env.DB.prepare('SELECT sal, hash FROM perfis WHERE nome = ?').bind(quem).first();
      if (!iguais(await derivar(String(c.senhaAtual || ''), p.sal), p.hash)) return erro('A palavra-passe atual está errada.', 401);
      const nova = String(c.senhaNova);
      if (nova.length < 6) return erro('A nova palavra-passe precisa de pelo menos 6 caracteres.', 400);
      const sal = aleatorio(16);
      await env.DB.prepare('UPDATE perfis SET sal = ?, hash = ?, atualizado = ? WHERE nome = ?').bind(sal, await derivar(nova, sal), new Date().toISOString(), quem).run();
    }
    return json({ ok: true });
  }

  return erro('Não encontrado.', 404);
}

async function apiChat(request, env, url) {
  const quem = await sessao(request, env);
  if (!quem) return erro('Sessão inválida.', 401);
  if (request.method === 'GET') {
    const depois = Math.max(0, parseInt(url.searchParams.get('depois') || '0', 10) || 0);
    const r = depois
      ? await env.DB.prepare('SELECT id, de, texto, criado FROM chat WHERE id > ? ORDER BY id ASC LIMIT 200').bind(depois).all()
      : await env.DB.prepare('SELECT id, de, texto, criado FROM (SELECT * FROM chat ORDER BY id DESC LIMIT 200) ORDER BY id ASC').all();
    return json(r.results || []);
  }
  if (request.method === 'POST') {
    const c = await lerCorpo(request);
    const texto = String(c && c.texto || '').trim();
    if (!texto || texto.length > 2000) return erro('Mensagem inválida.', 400);
    const criado = new Date().toISOString();
    // Quem envia é sempre a pessoa da sessão: não dá para escrever em nome do outro.
    const r = await env.DB.prepare('INSERT INTO chat (de, texto, criado) VALUES (?, ?, ?)').bind(quem, texto, criado).run();
    return json({ id: r.meta && r.meta.last_row_id, de: quem, texto, criado });
  }
  return erro('Método não permitido.', 405);
}

async function apiDados(request, env, nome) {
  const pessoal = /^espaco:(João|Daniela)$/.exec(nome);
  if (!pessoal && !PARTILHADOS.includes(nome)) return erro('Não encontrado.', 404);
  const quem = await sessao(request, env);
  if (!quem) return erro('Sessão inválida.', 401);
  if (pessoal && pessoal[1] !== quem) return erro('Este perfil não é teu.', 403);

  if (request.method === 'GET') {
    const linha = await env.DB.prepare('SELECT dados FROM docs WHERE nome = ?').bind(nome).first();
    return new Response(linha ? linha.dados : 'null', {
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
    });
  }
  if (request.method === 'PUT') {
    const corpo = await request.text();
    if (corpo.length > 900000) return erro('Demasiado grande.', 413);
    try { JSON.parse(corpo); } catch { return erro('JSON inválido.', 400); }
    await env.DB.prepare(
      'INSERT INTO docs (nome, dados, atualizado) VALUES (?, ?, ?) ON CONFLICT(nome) DO UPDATE SET dados = excluded.dados, atualizado = excluded.atualizado'
    ).bind(nome, corpo, new Date().toISOString()).run();
    return new Response('ok');
  }
  return erro('Método não permitido.', 405);
}

// Cores de cada tema para o manifesto (ecrã de arranque e barra do sistema)
const TEMAS = { 'azul-claro': '#D4BFA7', 'azul-escuro': '#0D1B2A', 'bordo-claro': '#EACED8', 'bordo-escuro': '#2F0909' };
function manifesto(request) {
  // O tema vem no endereço do manifesto (?tema=...), com o cookie como reserva.
  const pedido = new URL(request.url).searchParams.get('tema');
  const m = /(?:^|;\s*)tema=([a-z-]+)/.exec(request.headers.get('Cookie') || '');
  const tema = TEMAS[pedido] ? pedido : (m && TEMAS[m[1]] ? m[1] : 'azul-claro');
  const cor = TEMAS[tema];
  return new Response(JSON.stringify({
    id: './', name: 'Couple Goals', short_name: 'Couple Goals',
    description: 'Planos de treino, refeições, macros, objetivos e lista de compras.',
    lang: 'pt-PT', start_url: './', scope: './', display: 'standalone',
    background_color: cor, theme_color: cor,
    icons: [
      { src: `icons/${tema}/icon-192.png`, sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: `icons/${tema}/icon-512.png`, sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: `icons/${tema}/icon-512-maskable.png`, sizes: '512x512', type: 'image/png', purpose: 'maskable' }
    ]
  }), { headers: { 'Content-Type': 'application/manifest+json', 'Cache-Control': 'no-store', 'Vary': 'Cookie' } });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const caminho = url.pathname;
    if (caminho === '/manifest.json') return manifesto(request);
    if (!caminho.startsWith('/api/')) return env.ASSETS.fetch(request);
    await prepararBase(env);
    if (caminho === '/api/chat') return apiChat(request, env, url);
    if (caminho === '/api/perfis' || caminho.startsWith('/api/perfil')) return apiPerfil(request, env, caminho);
    if (caminho.startsWith('/api/dados/')) return apiDados(request, env, decodeURIComponent(caminho.slice('/api/dados/'.length)));
    return erro('Não encontrado.', 404);
  }
};
