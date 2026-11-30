(() => {
  'use strict';

  // ---------- Configuração ----------
  const ESPACOS = ['João', 'Daniela'];
  const DIAS = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];
  const REFEICOES = ['Pequeno-almoço', 'Almoço', 'Lanche', 'Jantar'];
  const LOJAS = ['Continente', 'Pingo Doce', 'Lidl', 'Minipreço', 'Aldi', 'Outra'];
  // Valores aproximados por 100 g. Confirma sempre no rótulo.
  const ALIMENTOS_BASE = [
    { id: 'arroz', nome: 'Arroz cozido', kcal: 130, p: 2.7, h: 28, g: 0.3 },
    { id: 'frango', nome: 'Peito de frango grelhado', kcal: 165, p: 31, h: 0, g: 3.6 },
    { id: 'ovo', nome: 'Ovo inteiro', kcal: 143, p: 12.6, h: 0.7, g: 9.5 },
    { id: 'aveia', nome: 'Aveia', kcal: 389, p: 16.9, h: 66, g: 6.9 },
    { id: 'batata', nome: 'Batata cozida', kcal: 86, p: 1.7, h: 20, g: 0.1 },
    { id: 'iogurte', nome: 'Iogurte grego 0%', kcal: 59, p: 10, h: 3.6, g: 0.4 },
    { id: 'banana', nome: 'Banana', kcal: 89, p: 1.1, h: 22.8, g: 0.3 },
    { id: 'atum', nome: 'Atum em água (escorrido)', kcal: 116, p: 26, h: 0, g: 1 }
  ];

  // ---------- Utilitários ----------
  const $ = (s) => document.querySelector(s);
  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const num = (v) => { const n = parseFloat(String(v ?? '').replace(',', '.')); return isNaN(n) ? 0 : n; };
  const hoje = () => new Date().toLocaleDateString('en-CA'); // AAAA-MM-DD, hora local
  const diaIdx = (iso) => (new Date(iso + 'T12:00:00').getDay() + 6) % 7; // 0 = segunda
  const vazio = () => ({
    plano: {}, feitos: {}, refeicoes: {}, alimentos: [], compras: [],
    objetivos: { kcal: 2200, p: 150, h: 250, g: 70, pesoAtual: '', pesoAlvo: '', objetivo: '' }
  });
  const todosAlimentos = () => [...ALIMENTOS_BASE, ...dados.alimentos];

  // Ícones de linha (herdam a cor do botão)
  const svg = (corpo) => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${corpo}</svg>`;
  const ICONES = {
    treino: svg('<path d="M6 6v12M18 6v12M3 9v6M21 9v6M6 12h12"/>'),
    refeicoes: svg('<path d="M5 3v7a3 3 0 0 0 6 0V3M8 3v18M17 21V3c-2 1-3 4-3 7s1 4 3 4"/>'),
    objetivos: svg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>'),
    compras: svg('<path d="M6 7h12l-1 13H7L6 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>'),
    perfil: svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>')
  };

  // Semana (segunda a domingo) à volta da data escolhida
  function semana() {
    const base = new Date(dataSel + 'T12:00:00');
    const seg = new Date(base);
    seg.setDate(base.getDate() - diaIdx(dataSel));
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(seg);
      d.setDate(seg.getDate() + i);
      return d.toLocaleDateString('en-CA');
    });
  }

  function faixaSemana() {
    return `<div class="faixa">${semana().map((iso, i) => `
      <button class="dia-pill ${iso === dataSel ? 'on' : ''} ${iso === hoje() ? 'hoje' : ''}" data-semana="${iso}" aria-label="${DIAS[i]} ${iso}">
        <small>${DIAS[i].slice(0, 3)}</small><b>${Number(iso.slice(8))}</b>
        ${dados.feitos[iso] ? '<i class="ponto"></i>' : ''}
      </button>`).join('')}</div>`;
  }

  function saudacao() {
    const h = new Date().getHours();
    if (h < 12) return 'Bom dia';
    if (h < 19) return 'Boa tarde';
    return 'Boa noite';
  }

  // ---------- Estado ----------
  let db = null;
  let unsub = null;
  let dados = vazio();
  let dataSel = hoje();
  let tab = 'treino';
  let espaco = localStorage.getItem('espaco');

  // ---------- Entrada: PIN e impressão digital (por dispositivo) ----------
  let desbloqueado = false;
  let oferecerBio = false;
  let bioDisponivel = false;
  let pinDigitos = '';
  let pinTemp = null;
  let erroPin = '';

  const temPin = () => !!localStorage.getItem('pin');
  const b64 = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf)));
  const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

  async function hashPin(pin, saltB64) {
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits(
      { name: 'PBKDF2', salt: unb64(saltB64), iterations: 200000, hash: 'SHA-256' }, base, 256
    );
    return b64(bits);
  }

  async function criarPin(pin) {
    const salt = b64(crypto.getRandomValues(new Uint8Array(16)));
    localStorage.setItem('pin', JSON.stringify({ salt, hash: await hashPin(pin, salt) }));
    localStorage.removeItem('tentativas');
    localStorage.removeItem('bloqueio_ate');
  }

  async function verificarPin(pin) {
    const p = JSON.parse(localStorage.getItem('pin') || 'null');
    if (!p) return false;
    return (await hashPin(pin, p.salt)) === p.hash;
  }

  async function registarBiometria() {
    if (!bioDisponivel || !window.PublicKeyCredential) return toast('Impressão digital não disponível neste dispositivo.');
    try {
      const cred = await navigator.credentials.create({
        publicKey: {
          challenge: crypto.getRandomValues(new Uint8Array(32)),
          rp: { name: 'Treino e Alimentação', id: location.hostname },
          user: { id: crypto.getRandomValues(new Uint8Array(16)), name: 'treino-local', displayName: 'Treino e Alimentação' },
          pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }],
          authenticatorSelection: { authenticatorAttachment: 'platform', userVerification: 'required', residentKey: 'discouraged' },
          timeout: 60000
        }
      });
      localStorage.setItem('bio', b64(cred.rawId));
      toast('Impressão digital ativada.');
    } catch (err) {
      toast('Não foi possível ativar a impressão digital.');
    }
  }

  async function desbloquearBiometria() {
    const id = localStorage.getItem('bio');
    if (!id) return false;
    try {
      await navigator.credentials.get({
        publicKey: {
          challenge: crypto.getRandomValues(new Uint8Array(32)),
          rpId: location.hostname,
          allowCredentials: [{ type: 'public-key', id: unb64(id) }],
          userVerification: 'required',
          timeout: 60000
        }
      });
      return true;
    } catch (err) {
      return false;
    }
  }

  function entrar() {
    desbloqueado = true;
    pinDigitos = '';
    erroPin = '';
    render();
    if (espaco) abrirEspaco(espaco);
  }

  function bloquear() {
    if (unsub) { unsub(); unsub = null; }
    dados = vazio();
    desbloqueado = false;
    pinDigitos = '';
    erroPin = '';
    render();
  }

  async function processarPin() {
    const pin = pinDigitos;
    pinDigitos = '';

    if (!temPin()) {
      if (!pinTemp) { pinTemp = pin; erroPin = ''; return render(); }
      if (pin !== pinTemp) { pinTemp = null; erroPin = 'Os PINs não coincidem. Começa de novo.'; return render(); }
      await criarPin(pin);
      pinTemp = null;
      desbloqueado = true;
      oferecerBio = bioDisponivel;
      if (!oferecerBio) return entrar();
      return render();
    }

    const espera = Number(localStorage.getItem('bloqueio_ate') || 0) - Date.now();
    if (espera > 0) { erroPin = `Demasiadas tentativas. Espera ${Math.ceil(espera / 1000)} segundos.`; return render(); }

    if (await verificarPin(pin)) {
      localStorage.removeItem('tentativas');
      return entrar();
    }
    const n = Number(localStorage.getItem('tentativas') || 0) + 1;
    if (n >= 5) {
      localStorage.setItem('bloqueio_ate', String(Date.now() + 60000));
      localStorage.setItem('tentativas', '0');
      erroPin = 'Demasiadas tentativas. Espera 1 minuto.';
    } else {
      localStorage.setItem('tentativas', String(n));
      erroPin = `PIN errado. Restam ${5 - n} tentativas.`;
    }
    render();
  }

  function onVisibilidade() {
    if (document.hidden) { localStorage.setItem('oculta_em', String(Date.now())); return; }
    const t = Number(localStorage.getItem('oculta_em') || 0);
    if (temPin() && desbloqueado && t && Date.now() - t > 60000) bloquear();
  }

  function pontos() {
    return `<div class="pontos">${[0, 1, 2, 3, 4, 5].map((i) => `<i class="${i < pinDigitos.length ? 'on' : ''}"></i>`).join('')}</div>`;
  }

  function teclado() {
    const teclas = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'];
    return `<div class="teclado">${teclas.map((t) => {
      if (t === '') return '<span></span>';
      if (t === '⌫') return '<button class="tecla ghost" data-action="apagar" aria-label="Apagar">⌫</button>';
      return `<button class="tecla" data-action="tecla" data-v="${t}">${t}</button>`;
    }).join('')}</div>`;
  }

  function telaPin() {
    const titulo = pinTemp ? 'Confirma o PIN' : 'Cria um PIN de 6 dígitos';
    return `<section class="gate"><h1>${titulo}</h1>
      <p class="muted">Protege a app neste dispositivo. Cada vez que abrires a app, pedimos o PIN ou a impressão digital.</p>
      ${pontos()}${erroPin ? `<p class="erro">${esc(erroPin)}</p>` : ''}${teclado()}</section>`;
  }

  function telaBloqueio() {
    const bio = localStorage.getItem('bio');
    return `<section class="gate"><h1>Desbloquear</h1>
      ${bio ? '<button class="big" data-action="bio">Usar impressão digital</button><p class="muted centro">ou introduz o PIN</p>' : '<p class="muted">Introduz o PIN.</p>'}
      ${pontos()}${erroPin ? `<p class="erro">${esc(erroPin)}</p>` : ''}${teclado()}</section>`;
  }

  function telaOfertaBio() {
    return `<section class="gate"><h1>Impressão digital</h1>
      <p class="muted">Queres usar a impressão digital neste dispositivo para entrar mais depressa? O PIN continua a funcionar.</p>
      <button class="big" data-action="ativar-bio">Ativar impressão digital</button>
      <button class="big ghost" data-action="sem-bio">Agora não</button></section>`;
  }

  // ---------- Instalação: botão no Samsung/Android e instruções no iPhone ----------
  let instalar = null; // evento "beforeinstallprompt" guardado
  const emModoApp = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const ehIphone = () => /iPhone|iPad|iPod/.test(navigator.userAgent);

  function cardInstalar() {
    if (emModoApp()) return '';
    if (instalar) {
      return `<section class="card"><h2>Instalar a app</h2>
        <p class="muted">Usa a Couple Goals no ecrã inicial, em ecrã inteiro e também sem internet.</p>
        <button data-action="instalar">Instalar app</button></section>`;
    }
    if (ehIphone()) {
      return `<section class="card"><h2>Instalar a app</h2>
        <p class="muted">No iPhone, abre este link no Safari, toca em <b>Partilhar</b> e escolhe <b>Adicionar ao ecrã principal</b>.</p></section>`;
    }
    return `<section class="card"><h2>Instalar a app</h2>
      <p class="muted">No Samsung, abre o menu ⋮ do Chrome e escolhe <b>Instalar app</b> ou <b>Adicionar ao ecrã principal</b>.</p></section>`;
  }

  function cardSeguranca() {
    const bio = !!localStorage.getItem('bio');
    return `<section class="card"><h2>Segurança neste dispositivo</h2>
      <p class="muted">PIN ativo. Impressão digital: ${bio ? 'ativa' : 'não ativa'}.</p>
      <div class="row">
        ${bio
          ? '<button class="ghost" data-action="desativar-bio">Desativar impressão digital</button>'
          : (bioDisponivel
            ? '<button data-action="ativar-bio">Ativar impressão digital</button>'
            : '<span class="muted">Este dispositivo não tem impressão digital disponível.</span>')}
        <button class="ghost" data-action="bloquear">Bloquear agora</button>
      </div></section>`;
  }

  // ---------- Dados (Firestore ou browser) ----------
  function abrirEspaco(nome) {
    espaco = nome;
    localStorage.setItem('espaco', nome);
    if (unsub) { unsub(); unsub = null; }
    if (db) {
      unsub = db.collection('espacos').doc(nome).onSnapshot(
        (doc) => { dados = { ...vazio(), ...(doc.exists ? doc.data() : {}) }; render(); },
        () => toast('Sem ligação à base de dados.')
      );
    } else {
      dados = { ...vazio(), ...JSON.parse(localStorage.getItem('dados:' + nome) || '{}') };
      render();
    }
  }

  function guardar() {
    if (db) {
      db.collection('espacos').doc(espaco).set(dados).catch(() => toast('Não consegui guardar. Verifica a ligação.'));
    } else {
      localStorage.setItem('dados:' + espaco, JSON.stringify(dados));
    }
  }

  function mudar() { guardar(); render(); }

  // ---------- Compras partilhadas (lista e promoções, iguais nos dois perfis) ----------
  const DOC_PARTILHADO = 'compras';
  const vazioPartilhado = () => ({ compras: [], promocoes: [] });
  let partilhado = vazioPartilhado();

  function ligarPartilhado() {
    if (db) {
      db.collection('partilhado').doc(DOC_PARTILHADO).onSnapshot(
        (doc) => { partilhado = { ...vazioPartilhado(), ...(doc.exists ? doc.data() : {}) }; render(); },
        () => toast('Sem ligação às compras partilhadas.')
      );
    } else {
      partilhado = { ...vazioPartilhado(), ...JSON.parse(localStorage.getItem('partilhado') || '{}') };
    }
  }

  function mudarPartilhado() {
    if (db) {
      db.collection('partilhado').doc(DOC_PARTILHADO).set(partilhado).catch(() => toast('Não consegui guardar. Verifica a ligação.'));
    } else {
      localStorage.setItem('partilhado', JSON.stringify(partilhado));
    }
    render();
  }

  // ---------- Cálculos ----------
  function totaisDia(dia) {
    const t = { kcal: 0, p: 0, h: 0, g: 0 };
    const lista = todosAlimentos();
    Object.values(dia || {}).forEach((itens) => (itens || []).forEach((it) => {
      const f = lista.find((a) => a.id === it.id);
      if (!f) return;
      const k = it.g / 100;
      t.kcal += f.kcal * k; t.p += f.p * k; t.h += f.h * k; t.g += f.g * k;
    }));
    return t;
  }

  // ---------- Vistas ----------
  function telaCodigo() {
    return `<section class="gate"><h1>Entrar</h1>
      <form data-form="codigo" class="stack">
        <input type="password" name="codigo" placeholder="Código da app" autocomplete="off" required>
        <button>Entrar</button>
      </form></section>`;
  }

  function telaEspaco() {
    return `<section class="gate"><h1>Quem és?</h1>
      ${ESPACOS.map((s) => `<button class="big" data-action="escolher" data-nome="${esc(s)}">${esc(s)}</button>`).join('')}
    </section>`;
  }

  function barra(nome, valor, meta, un) {
    const pct = meta > 0 ? Math.min(100, Math.round((valor / meta) * 100)) : 0;
    return `<div class="barra"><div><span>${nome}</span><span>${Math.round(valor)} / ${meta} ${un}</span></div>
      <div class="trilho"><i style="width:${pct}%"></i></div></div>`;
  }

  function vTreino() {
    const idx = diaIdx(dataSel);
    const exercicios = dados.plano[idx] || [];
    const feito = dados.feitos[dataSel];
    const recentes = Object.keys(dados.feitos).sort().reverse().slice(0, 7);
    return `
      ${faixaSemana()}
      <div class="row"><label>Data <input type="date" data-date value="${dataSel}"></label>
        <span class="pill">${DIAS[idx]}</span></div>
      <section class="card">
        <h2>Treino de ${DIAS[idx].toLowerCase()}</h2>
        ${exercicios.length
          ? `<ul class="lista">${exercicios.map((e) => `<li><b>${esc(e.nome)}</b>
              <span>${esc(e.series)}×${esc(e.reps)}${e.carga ? ' · ' + esc(e.carga) : ''}</span></li>`).join('')}</ul>`
          : '<p class="muted">Sem treino planeado para este dia. Edita o plano abaixo.</p>'}
        ${feito
          ? `<p class="ok">✓ Treino feito${feito.notas ? ' · ' + esc(feito.notas) : ''}</p>
             <button class="ghost" data-action="desmarcar-treino">Desmarcar</button>`
          : `<form data-form="feito" class="row"><input name="notas" placeholder="Notas (opcional)">
             <button>Marcar treino feito</button></form>`}
      </section>
      ${recentes.length ? `<section class="card"><h2>Últimos treinos feitos</h2>
        <ul class="lista">${recentes.map((d) => `<li><span>${d}</span><span>✓</span></li>`).join('')}</ul></section>` : ''}
      <details class="card"><summary><b>Editar plano semanal</b></summary>
        <form data-form="plano">
          ${DIAS.map((d, i) => `<label class="dia">${d}
            <textarea name="d${i}" rows="3" placeholder="Exercício; séries; reps; carga">${esc((dados.plano[i] || [])
              .map((e) => [e.nome, e.series, e.reps, e.carga].join('; ')).join('\n'))}</textarea></label>`).join('')}
          <button>Guardar plano</button>
        </form>
      </details>`;
  }

  function vRefeicoes() {
    const dia = dados.refeicoes[dataSel] || {};
    const tot = totaisDia(dia);
    const o = dados.objetivos;
    const lista = todosAlimentos();
    return `
      <div class="row"><label>Data <input type="date" data-date value="${dataSel}"></label></div>
      <section class="card"><h2>Totais do dia</h2>
        ${barra('Calorias', tot.kcal, o.kcal, 'kcal')}
        ${barra('Proteína', tot.p, o.p, 'g')}
        ${barra('Hidratos', tot.h, o.h, 'g')}
        ${barra('Gordura', tot.g, o.g, 'g')}
      </section>
      ${REFEICOES.map((r) => `
        <section class="card"><h2>${esc(r)}</h2>
          <ul class="lista">${(dia[r] || []).map((it, i) => {
            const f = lista.find((a) => a.id === it.id);
            const kcal = f ? Math.round((f.kcal * it.g) / 100) : 0;
            return `<li><span>${esc(f ? f.nome : it.id)} · ${it.g} g · ${kcal} kcal</span>
              <button class="x" data-action="rem-comida" data-refeicao="${esc(r)}" data-i="${i}" aria-label="Remover">×</button></li>`;
          }).join('') || '<li class="muted">Vazio</li>'}</ul>
          <form data-form="comida" data-refeicao="${esc(r)}" class="row">
            <select name="alimento">${lista.map((a) => `<option value="${esc(a.id)}">${esc(a.nome)}</option>`).join('')}</select>
            <input name="g" inputmode="decimal" placeholder="gramas" value="100">
            <button>Adicionar</button>
          </form>
        </section>`).join('')}
      <details class="card"><summary><b>Novo alimento (valores por 100 g)</b></summary>
        <form data-form="alimento" class="stack">
          <input name="nome" placeholder="Nome" required>
          <div class="grid4">
            <input name="kcal" placeholder="kcal" inputmode="decimal">
            <input name="p" placeholder="Prot" inputmode="decimal">
            <input name="h" placeholder="Hidr" inputmode="decimal">
            <input name="g" placeholder="Gord" inputmode="decimal">
          </div>
          <button>Guardar alimento</button>
        </form>
      </details>`;
  }

  function vObjetivos() {
    const o = dados.objetivos;
    return `<section class="card"><h2>Objetivos diários</h2>
      <form data-form="objetivos" class="stack">
        <label>Calorias (kcal)<input name="kcal" inputmode="decimal" value="${esc(o.kcal)}"></label>
        <label>Proteína (g)<input name="p" inputmode="decimal" value="${esc(o.p)}"></label>
        <label>Hidratos (g)<input name="h" inputmode="decimal" value="${esc(o.h)}"></label>
        <label>Gordura (g)<input name="g" inputmode="decimal" value="${esc(o.g)}"></label>
        <button>Guardar objetivos</button>
      </form></section>`;
  }

  function vCompras() {
    const hojeIso = hoje();
    const promos = partilhado.promocoes
      .map((p, i) => ({ ...p, i }))
      .filter((p) => !p.validade || p.validade >= hojeIso);
    return `<section class="card"><h2>Lojas online</h2>
      <div class="stack">
        <a class="botao-link" href="https://www.continente.pt" target="_blank" rel="noopener">Continente</a>
        <a class="botao-link" href="https://www.pingodoce.pt" target="_blank" rel="noopener">Pingo Doce</a>
        <a class="botao-link" href="https://www.auchan.pt" target="_blank" rel="noopener">Auchan</a>
      </div>
    </section>
    <section class="card"><h2>Promoções</h2>
      <form data-form="promocao" class="stack">
        <select name="loja">${LOJAS.map((l) => `<option>${esc(l)}</option>`).join('')}</select>
        <input name="produto" placeholder="Produto" required>
        <div class="row">
          <input name="preco" inputmode="decimal" placeholder="Preço (€)">
          <input name="validade" type="date" aria-label="Válido até">
        </div>
        <button>Adicionar promoção</button>
      </form>
      <ul class="lista">${promos.map((p) => `<li>
        <span><b>${esc(p.produto)}</b> · ${esc(p.loja)}${p.preco ? ' · ' + esc(p.preco) + ' €' : ''}${p.validade ? ' · até ' + esc(p.validade) : ''}</span>
        <button class="x" data-action="rem-promo" data-i="${p.i}" aria-label="Remover">×</button></li>`).join('')
        || '<li class="muted">Sem promoções registadas</li>'}</ul>
    </section>
    <section class="card"><h2>Lista de compras</h2>
      <form data-form="compra" class="row"><input name="item" placeholder="Ex.: frango, aveia, banana" required>
        <button>Adicionar</button></form>
      <ul class="lista">${partilhado.compras.map((c, i) => `<li>
        <label class="check"><input type="checkbox" data-check="${i}" ${c.feito ? 'checked' : ''}>
        <span class="${c.feito ? 'riscado' : ''}">${esc(c.nome)}</span></label>
        <button class="x" data-action="rem-compra" data-i="${i}" aria-label="Remover">×</button></li>`).join('')
        || '<li class="muted">Lista vazia</li>'}</ul>
      ${partilhado.compras.some((c) => c.feito) ? '<button class="ghost" data-action="limpar-compras">Limpar comprados</button>' : ''}
    </section>`;
  }

  function vPerfil() {
    const o = dados.objetivos;
    const escuro = document.documentElement.dataset.tema === 'escuro';
    return `${cardInstalar()}
      <section class="card perfil-topo">
        <img class="avatar" src="icons/icon-192.png" alt="">
        <h2>${esc(espaco)}</h2>
        <p class="muted">Esta é a tua conta neste telemóvel.</p>
        <button class="ghost" data-action="trocar">Trocar de pessoa</button>
      </section>
      <section class="card"><h2>Aparência</h2>
        <p class="muted">Modo atual: ${escuro ? 'escuro' : 'claro'}.</p>
        <button data-action="tema">${escuro ? 'Mudar para modo claro' : 'Mudar para modo escuro'}</button>
      </section>
      <section class="card"><h2>Corpo e objetivo</h2>
        <form data-form="perfil" class="stack">
          <label>Peso atual (kg)<input name="pesoAtual" inputmode="decimal" value="${esc(o.pesoAtual)}"></label>
          <label>Peso-alvo (kg)<input name="pesoAlvo" inputmode="decimal" value="${esc(o.pesoAlvo)}"></label>
          <label>Objetivo<textarea name="objetivo" rows="3">${esc(o.objetivo)}</textarea></label>
          <button>Guardar perfil</button>
        </form>
      </section>
      ${cardSeguranca()}`;
  }

  function conteudo() {
    if (tab === 'treino') return vTreino();
    if (tab === 'refeicoes') return vRefeicoes();
    if (tab === 'objetivos') return vObjetivos();
    if (tab === 'perfil') return vPerfil();
    return vCompras();
  }

  function render() {
    const root = $('#root');
    if (!temPin()) { root.innerHTML = localStorage.getItem('acesso') !== '1' ? telaCodigo() : telaPin(); return; }
    if (!desbloqueado) { root.innerHTML = telaBloqueio(); return; }
    if (oferecerBio) { root.innerHTML = telaOfertaBio(); return; }
    if (!espaco) { root.innerHTML = telaEspaco(); return; }
    const abas = [['treino', 'Treino'], ['refeicoes', 'Refeições'], ['objetivos', 'Objetivos'], ['compras', 'Compras'], ['perfil', 'Perfil']];
    root.innerHTML = `
      <header class="top"><div class="marca"><img class="avatar" src="icons/icon-192.png" alt=""><small>${saudacao()}, ${esc(espaco)} 👋</small><strong>Couple Goals</strong></div>
      </header>
      <main>${conteudo()}</main>
      <nav class="tabs">${abas.map(([k, l]) => `<button data-tab="${k}" class="${tab === k ? 'on' : ''}" aria-label="${l}">${ICONES[k]}<span>${l}</span></button>`).join('')}</nav>`;
  }

  // ---------- Eventos ----------
  async function onClick(e) {
    const t = e.target.closest('[data-tab]');
    if (t) { tab = t.dataset.tab; return render(); }
    const s = e.target.closest('[data-semana]');
    if (s) { dataSel = s.dataset.semana; return render(); }
    const b = e.target.closest('[data-action]');
    if (!b) return;
    const a = b.dataset.action;
    if (a === 'escolher') return abrirEspaco(b.dataset.nome);
    if (a === 'tecla') {
      if (pinDigitos.length < 6) pinDigitos += b.dataset.v;
      if (pinDigitos.length === 6) return processarPin();
      return render();
    }
    if (a === 'apagar') { pinDigitos = pinDigitos.slice(0, -1); return render(); }
    if (a === 'bio') {
      if (await desbloquearBiometria()) return entrar();
      return toast('Não foi possível confirmar a impressão digital.');
    }
    if (a === 'ativar-bio') { await registarBiometria(); oferecerBio = false; return render(); }
    if (a === 'sem-bio') { oferecerBio = false; return entrar(); }
    if (a === 'desativar-bio') { localStorage.removeItem('bio'); return render(); }
    if (a === 'bloquear') return bloquear();
    if (a === 'instalar' && instalar) {
      instalar.prompt();
      instalar = null;
      return render();
    }
    if (a === 'tema') {
      const novo = document.documentElement.dataset.tema === 'escuro' ? 'claro' : 'escuro';
      document.documentElement.dataset.tema = novo;
      localStorage.setItem('tema', novo);
      return render();
    }
    if (a === 'trocar') {
      if (unsub) { unsub(); unsub = null; }
      espaco = null; localStorage.removeItem('espaco');
      return render();
    }
    if (a === 'desmarcar-treino') { delete dados.feitos[dataSel]; return mudar(); }
    if (a === 'rem-comida') {
      const lista = dados.refeicoes[dataSel] && dados.refeicoes[dataSel][b.dataset.refeicao];
      if (lista) lista.splice(Number(b.dataset.i), 1);
      return mudar();
    }
    if (a === 'rem-compra') { partilhado.compras.splice(Number(b.dataset.i), 1); return mudarPartilhado(); }
    if (a === 'limpar-compras') { partilhado.compras = partilhado.compras.filter((c) => !c.feito); return mudarPartilhado(); }
    if (a === 'rem-promo') { partilhado.promocoes.splice(Number(b.dataset.i), 1); return mudarPartilhado(); }
  }

  function onChange(e) {
    const t = e.target;
    if (t.matches('[data-date]')) { dataSel = t.value || hoje(); return render(); }
    if (t.matches('[data-check]')) {
      const c = partilhado.compras[Number(t.dataset.check)];
      if (c) { c.feito = t.checked; mudarPartilhado(); }
    }
  }

  function onSubmit(e) {
    const form = e.target;
    const tipo = form.dataset.form;
    if (!tipo) return;
    e.preventDefault();
    const fd = new FormData(form);

    if (tipo === 'codigo') {
      if (String(fd.get('codigo') || '').trim() === (window.APP_CODE || '')) {
        localStorage.setItem('acesso', '1');
        return render();
      }
      return toast('Código errado.');
    }

    if (tipo === 'plano') {
      const plano = {};
      for (let i = 0; i < 7; i++) {
        plano[i] = String(fd.get('d' + i) || '').split('\n').map((l) => l.trim()).filter(Boolean)
          .map((l) => {
            const [nome = '', series = '', reps = '', carga = ''] = l.split(';').map((s) => s.trim());
            return { nome, series, reps, carga };
          }).filter((x) => x.nome);
      }
      dados.plano = plano;
      mudar();
      return toast('Plano guardado.');
    }

    if (tipo === 'feito') {
      dados.feitos[dataSel] = { notas: String(fd.get('notas') || '').trim(), feitoEm: new Date().toISOString() };
      mudar();
      return toast('🔥 Treino feito! Boa.');
    }

    if (tipo === 'comida') {
      const g = num(fd.get('g'));
      if (!g) return toast('Indica as gramas.');
      const r = form.dataset.refeicao;
      dados.refeicoes[dataSel] = dados.refeicoes[dataSel] || {};
      dados.refeicoes[dataSel][r] = dados.refeicoes[dataSel][r] || [];
      dados.refeicoes[dataSel][r].push({ id: String(fd.get('alimento')), g });
      return mudar();
    }

    if (tipo === 'alimento') {
      const nome = String(fd.get('nome') || '').trim();
      if (!nome) return;
      dados.alimentos.push({
        id: 'c' + Date.now(), nome,
        kcal: num(fd.get('kcal')), p: num(fd.get('p')), h: num(fd.get('h')), g: num(fd.get('g'))
      });
      mudar();
      return toast('Alimento guardado.');
    }

    if (tipo === 'objetivos') {
      dados.objetivos = {
        ...dados.objetivos,
        kcal: num(fd.get('kcal')), p: num(fd.get('p')), h: num(fd.get('h')), g: num(fd.get('g'))
      };
      mudar();
      return toast('Objetivos guardados.');
    }

    if (tipo === 'perfil') {
      dados.objetivos = {
        ...dados.objetivos,
        pesoAtual: String(fd.get('pesoAtual') || ''),
        pesoAlvo: String(fd.get('pesoAlvo') || ''),
        objetivo: String(fd.get('objetivo') || '')
      };
      mudar();
      return toast('Perfil guardado.');
    }

    if (tipo === 'promocao') {
      const produto = String(fd.get('produto') || '').trim();
      if (!produto) return;
      partilhado.promocoes.push({
        loja: String(fd.get('loja') || ''),
        produto,
        preco: String(fd.get('preco') || '').trim(),
        validade: String(fd.get('validade') || '')
      });
      mudarPartilhado();
      return toast('Promoção guardada.');
    }

    if (tipo === 'compra') {
      const nome = String(fd.get('item') || '').trim();
      if (!nome) return;
      partilhado.compras.push({ nome, feito: false });
      return mudarPartilhado();
    }
  }

  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('on'), 2200);
  }

  // ---------- Arranque ----------
  function init() {
    document.documentElement.dataset.tema = localStorage.getItem('tema') === 'escuro' ? 'escuro' : 'claro';
    if (window.FIREBASE_CONFIG && window.firebase) {
      firebase.initializeApp(window.FIREBASE_CONFIG);
      db = firebase.firestore();
      // Dados disponíveis offline: a app lê e escreve na cache local e sincroniza quando houver ligação
      db.enablePersistence({ synchronizeTabs: true }).catch(() => {});
    }
    ligarPartilhado();
    document.addEventListener('click', onClick);
    document.addEventListener('change', onChange);
    document.addEventListener('submit', onSubmit);

    document.addEventListener('visibilitychange', onVisibilidade);
    window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); instalar = e; render(); });
    window.addEventListener('appinstalled', () => { instalar = null; render(); });
    Promise.resolve(window.PublicKeyCredential?.isUserVerifyingPlatformAuthenticatorAvailable?.())
      .then((v) => { bioDisponivel = !!v; render(); })
      .catch(() => {});
    render();
  }

  // Toast fica fora de #root para não ser apagado pelo render.
  const toastEl = document.createElement('div');
  toastEl.id = 'toast';
  toastEl.className = 'toast';
  toastEl.setAttribute('role', 'status');
  document.body.appendChild(toastEl);

  init();
})();
