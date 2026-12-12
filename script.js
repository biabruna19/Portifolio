// =========================================
// ÍCONES (SVG próprios, sem biblioteca externa)
// =========================================
const ICONES = {
  pino: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
  maleta: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
  capelo: '<path d="m2 9 10-5 10 5-10 5L2 9Z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6"/>',
  livro: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14ZM20 17v4H6.5A2.5 2.5 0 0 1 4 18.5"/>',
  seta: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  baixar: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
  raio: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>',
  codigo: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16"/>',
  celular: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',
  banco: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  ferramenta: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6Z"/>',
  email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z"/>',
  github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3.1-.4 6.4-1.5 6.4-7A5.4 5.4 0 0 0 20 4.8 5 5 0 0 0 19.9 1S18.7.7 16 2.5a13.4 13.4 0 0 0-7 0C6.3.7 5.1 1 5.1 1A5 5 0 0 0 5 4.8a5.4 5.4 0 0 0-1.5 3.8c0 5.4 3.3 6.6 6.4 7a3.4 3.4 0 0 0-.9 2.6V22"/>',
  whats: '<path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.4A8.4 8.4 0 1 1 21 11.5Z"/>',
  externo: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/>',
  fechar: '<path d="M18 6 6 18M6 6l12 12"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  lua: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',
  sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  olho: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
};
const icone = (nome) => `<svg class="icone" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES[nome] || ''}</svg>`;
const desenharIcones = (raiz = document) => raiz.querySelectorAll('i[data-icone]').forEach((i) => { i.outerHTML = icone(i.dataset.icone); });

// =========================================
// PROJETOS
// =========================================
const PROJETOS = [
  {
    id: 'lume', nome: 'LUME · Assistente pessoal', tipo: 'web', rotulo: 'Web · PWA', ano: '2026',
    resumo: 'App para organizar finanças, agenda, tarefas, hábitos e metas num lugar só.',
    descricao: 'Assistente pessoal instalável no celular e no computador (PWA). Junta finanças, agenda e planejamento: lançamento rápido em texto ("Mercado 80 reais"), contas fixas que entram sozinhas, orçamento por categoria, dívidas com lembrete, plano do salário, tarefas, hábitos, rotinas, lista de compras e metas. Funciona sem internet e sincroniza com a nuvem quando tem conexão.',
    destaques: ['Funciona offline e sincroniza com o Supabase', 'Banco PostgreSQL com segurança por linha (RLS) testada', 'Bloqueio com PIN ou Face ID/digital (WebAuthn)', 'Avisos no celular (Web Push) e listas compartilhadas', 'Dinheiro sempre em centavos inteiros, sem erro de arredondamento', 'Testes unitários (Vitest) e de ponta a ponta com acessibilidade (Playwright + axe)'],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Supabase', 'PostgreSQL', 'PWA'],
    site: 'https://lume-planner.vercel.app', codigo: 'https://github.com/biabruna19/Lume',
  },
  {
    id: 'eclat', nome: 'Éclat Joias', tipo: 'web', rotulo: 'Full stack', ano: '2026',
    resumo: 'Loja de joias full stack: site, API REST e banco PostgreSQL no ar.',
    descricao: 'E-commerce completo: vitrine com busca, produto com tamanho do anel e gravação, sacola, checkout, área do cliente e painel administrativo. Por trás, uma API REST em Node.js e TypeScript com PostgreSQL, que calcula preços e baixa o estoque em transação, publicada no Render com Docker.',
    destaques: ['API REST em Node.js, TypeScript e Express', 'PostgreSQL com Prisma e migrations', 'Login com JWT e senhas com bcrypt', 'Estoque baixado em transação (sem venda dupla)', '40 testes da API + testes de ponta a ponta', 'Docker, CI no GitHub Actions e deploy no Render'],
    stack: ['Node.js', 'TypeScript', 'Express', 'PostgreSQL', 'Prisma', 'Docker', 'JavaScript'],
    site: 'https://biabruna19.github.io/Eclat/', codigo: 'https://github.com/biabruna19/Eclat', api: 'https://eclat-api-zlqb.onrender.com/docs',
  },
  {
    id: 'orelinhas', nome: 'Orelinhas', tipo: 'flutter', rotulo: 'Flutter · TCC', ano: '2026',
    resumo: 'App para reencontrar pets perdidos, com IA que reconhece a raça.',
    descricao: 'Meu TCC. Mural de pets perdidos e encontrados com mapa, cadastro com foto e uma IA que sugere a raça pela imagem e avisa o dono quando alguém cadastra um pet parecido.',
    destaques: ['Identificação de raça pela foto', 'Aviso automático para o dono', 'Mapa com o último local visto', 'Login e perfil do usuário'],
    stack: ['Flutter', 'Dart', 'Riverpod', 'Supabase'],
    site: 'https://biabruna19.github.io/orelinhas/', codigo: 'https://github.com/biabruna19/orelinhas',
  },
  {
    id: 'conexion', nome: 'Conexión Migratoria', tipo: 'web', rotulo: 'Web', ano: '2025',
    resumo: 'Portal de acolhimento a imigrantes recém-chegados ao Brasil.',
    descricao: 'Guia para imigrantes com mapa interativo dos estados, leis e documentos, vagas de emprego, cursos e contatos úteis, com saudações e conteúdo em vários idiomas.',
    destaques: ['Mapa interativo dos 27 estados', 'Conteúdo em vários idiomas', 'Área de documentos e leis', 'Vagas e cursos organizados'],
    stack: ['HTML', 'CSS', 'JavaScript', 'JSON'],
    site: 'https://biabruna19.github.io/Conexion-Migratoria/', codigo: 'https://github.com/biabruna19/Conexion-Migratoria',
  },
  {
    id: 'painel', nome: 'Painel de Atendimento', tipo: 'web', rotulo: 'Web', ano: '2025',
    resumo: 'Sistema de senhas para hospital, com chamada por voz.',
    descricao: 'Retirada de senha, fila ao vivo, modo TV para a sala de espera com chamada por voz, agendamento de consultas e opções de acessibilidade como alto contraste e tamanho da letra.',
    destaques: ['Fila de atendimento em tempo real', 'Modo TV com chamada por voz', 'Agendamento de consultas', 'Acessibilidade e idiomas'],
    stack: ['HTML', 'CSS', 'JavaScript', 'Web Speech API'],
    site: 'https://biabruna19.github.io/Painel-de-atendimento/', codigo: 'https://github.com/biabruna19/Painel-de-atendimento',
  },
  {
    id: 'clima', nome: 'Clima Brasil', tipo: 'flutter', rotulo: 'Flutter', ano: '2026',
    resumo: 'Previsão do tempo com localização, 24 horas e 7 dias.',
    descricao: 'App de clima que usa a localização atual, mostra a previsão das próximas 24 horas e dos próximos 7 dias e guarda cidades favoritas e o histórico no próprio aparelho.',
    destaques: ['Localização atual do usuário', 'Gráfico das próximas 24 horas', 'Favoritos e histórico salvos', 'Testes de widgets e de lógica'],
    stack: ['Flutter', 'Dart', 'API REST', 'Testes'],
    site: 'https://biabruna19.github.io/App-Metereologico/', codigo: 'https://github.com/biabruna19/App-Metereologico',
  },
  {
    id: 'cardapio', nome: 'Alexia Vitória · Confeitaria', tipo: 'web', rotulo: 'Freelance · Web', ano: '2026',
    resumo: 'Feito para a confeiteira Alexia Vitória: cardápio, pedidos pelo WhatsApp e painel.',
    descricao: 'Projeto feito sob encomenda para a confeiteira Alexia Vitória. O cliente monta o pedido em etapas (tipo de pedido, massa e tamanho, recheios, decoração e docinhos), vê o total na hora e envia pronto pelo WhatsApp. A dona tem uma área com login para cuidar do cardápio, dos preços e das regras sem mexer em código.',
    destaques: ['Pedido em etapas com validação e total em tempo real', 'Envio formatado para o WhatsApp da loja', 'Painel com CRUD de categorias, itens e tipos de pedido', 'Regras personalizadas: taxas, descontos, mínimo e avisos', 'Login e banco no Firebase, com regras de segurança', 'Deploy automático na Vercel'],
    stack: ['HTML', 'CSS', 'JavaScript', 'Firebase', 'Firestore', 'Vercel'],
    site: 'https://alexia-confeitaria.vercel.app', codigo: 'https://github.com/biabruna19/Cardapio-de-Doces',
  },
];

const grade = document.getElementById('gradeProjetos');
grade.innerHTML = PROJETOS.map((p) => `
  <article class="projeto revelar spot ${p.destaque ? 'destaque' : ''} ${p.cheio ? 'cheio' : ''}" data-tipo="${p.tipo}" data-id="${p.id}" tabindex="0" role="button" aria-label="Ver detalhes de ${p.nome}">
    <div class="projeto-foto">
      <img src="imagens/${p.id}.webp" alt="Tela do projeto ${p.nome}" loading="lazy">
      <span class="tipo">${p.rotulo}</span>
      <span class="abrir">${icone('olho')} Ver detalhes</span>
    </div>
    <div class="projeto-info">
      <h3>${p.nome} <small>${p.ano}</small></h3>
      <p>${p.resumo}</p>
      <ul class="stack">${p.stack.map((s) => `<li>${s}</li>`).join('')}</ul>
    </div>
  </article>`).join('');

// mantém a grade sem buracos: a última linha de cards comuns se ajusta
const ajustarGrade = () => {
  const vis = [...grade.querySelectorAll('.projeto:not(.escondido)')];
  vis.forEach((c) => c.classList.remove('meio', 'largo'));
  const comuns = vis.filter((c) => !c.classList.contains('destaque'));
  const sobra = comuns.length % 3;
  if (sobra === 1 && comuns.length >= 4) comuns.slice(-4).forEach((c) => c.classList.add('meio'));
  else if (sobra === 1) comuns.at(-1).classList.add('largo');
  if (sobra === 2) comuns.slice(-2).forEach((c) => c.classList.add('meio'));
};
ajustarGrade();

// filtros + "ver mais": mostra só os 3 primeiros até a pessoa pedir o resto
const LIMITE = 3;
let filtro = 'todos';
let tudo = false;
const verMais = document.getElementById('verMais');
const aplicar = (animar) => {
  let n = 0;
  grade.querySelectorAll('.projeto').forEach((card) => {
    const doTipo = filtro === 'todos' || card.dataset.tipo === filtro;
    const mostra = doTipo && (tudo || n < LIMITE);
    if (doTipo) n++;
    const estava = !card.classList.contains('escondido');
    card.classList.toggle('escondido', !mostra);
    if (mostra && (animar || !estava)) { card.classList.remove('visivel'); card.style.setProperty('--atraso', `${(n - 1) % LIMITE * 0.06}s`); requestAnimationFrame(() => requestAnimationFrame(() => card.classList.add('visivel'))); }
    card.classList.toggle('destaque', filtro === 'todos' && !!PROJETOS.find((p) => p.id === card.dataset.id).destaque);
  });
  verMais.hidden = n <= LIMITE;
  verMais.querySelector('span').textContent = tudo ? 'Ver menos' : `Ver mais projetos (${n - LIMITE})`;
  verMais.setAttribute('aria-expanded', String(tudo));
  ajustarGrade();
};
document.querySelectorAll('.filtros button').forEach((b) => b.addEventListener('click', () => {
  document.querySelectorAll('.filtros button').forEach((x) => x.classList.toggle('ativo', x === b));
  filtro = b.dataset.filtro;
  tudo = false;
  aplicar(true);
}));
verMais.addEventListener('click', () => {
  tudo = !tudo;
  aplicar(false);
  if (!tudo) document.getElementById('projetos').scrollIntoView({ behavior: 'smooth' });
});
aplicar(false);

// janela de detalhes
const janela = document.getElementById('janelaProjeto');
const abrirProjeto = (id) => {
  const p = PROJETOS.find((x) => x.id === id);
  janela.innerHTML = `
    <button type="button" class="fechar-janela" aria-label="Fechar">${icone('fechar')}</button>
    <img src="imagens/${p.id}.webp" alt="Tela do projeto ${p.nome}">
    <div class="janela-corpo">
      <p class="sub">${p.rotulo} · ${p.ano}</p>
      <h3 id="janelaTitulo">${p.nome}</h3>
      <p>${p.descricao}</p>
      <ul class="destaques">${p.destaques.map((d) => `<li>${icone('check')}<span>${d}</span></li>`).join('')}</ul>
      <ul class="stack">${p.stack.map((s) => `<li>${s}</li>`).join('')}</ul>
      <div class="botoes">
        <a class="btn btn-cheio" href="${p.site}" target="_blank" rel="noopener">Abrir o projeto ${icone('externo')}</a>
        ${p.codigo ? `<a class="btn btn-vazado" href="${p.codigo}" target="_blank" rel="noopener">${icone('github')} Ver código</a>` : ''}
        ${p.api ? `<a class="btn btn-vazado" href="${p.api}" target="_blank" rel="noopener">${icone('banco')} Documentação da API</a>` : ''}
      </div>
    </div>`;
  janela.querySelector('.fechar-janela').addEventListener('click', () => janela.close());
  janela.showModal();
};
grade.addEventListener('click', (e) => { const c = e.target.closest('.projeto'); if (c) abrirProjeto(c.dataset.id); });
grade.addEventListener('keydown', (e) => { const c = e.target.closest('.projeto'); if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); abrirProjeto(c.dataset.id); } });
janela.addEventListener('click', (e) => { if (e.target === janela) janela.close(); });

// =========================================
// INTERAÇÕES GERAIS
// =========================================
desenharIcones();
// Com "reduzir animações" ligado no sistema, só os movimentos contínuos do fundo param (no CSS).
// As interações (cargo digitado, efeito 3D, números, abas) continuam funcionando.
const semMovimento = false;
// Efeitos de mouse: valem sempre que o movimento vem de um mouse (inclusive em notebook com tela de toque)
const toque = false;
const ehMouse = (e) => e.pointerType !== 'touch';

// tema claro/escuro, lembrado no navegador
const botaoTema = document.getElementById('tema');
const aplicarTema = (claro) => {
  document.body.classList.toggle('claro', claro);
  botaoTema.innerHTML = icone(claro ? 'sol' : 'lua');
  localStorage.setItem('tema', claro ? 'claro' : 'escuro');
};
aplicarTema(localStorage.getItem('tema') === 'claro');
botaoTema.addEventListener('click', () => aplicarTema(!document.body.classList.contains('claro')));

// menu do celular
const menu = document.getElementById('menu');
const botaoMenu = document.getElementById('abrirMenu');
botaoMenu.addEventListener('click', () => { const aberto = menu.classList.toggle('aberto'); botaoMenu.setAttribute('aria-expanded', aberto); });
menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => { menu.classList.remove('aberto'); botaoMenu.setAttribute('aria-expanded', 'false'); }));

// barra de progresso, topo com sombra e seção ativa no menu
const barra = document.getElementById('barraProgresso');
const topo = document.getElementById('topo');
const links = [...menu.querySelectorAll('a')];
const aoRolar = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  barra.style.width = `${(scrollY / max) * 100}%`;
  topo.classList.toggle('rolou', scrollY > 20);
  let atual = '';
  document.querySelectorAll('main section[id]').forEach((s) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) atual = s.id; });
  links.forEach((a) => a.classList.toggle('ativo', a.getAttribute('href') === `#${atual}`));
};
addEventListener('scroll', aoRolar, { passive: true });

// brilho que segue o mouse
const brilho = document.querySelector('.cursor-glow');
if (!toque) addEventListener('pointermove', (e) => { if (!ehMouse(e)) return; brilho.style.left = `${e.clientX}px`; brilho.style.top = `${e.clientY}px`; });
document.addEventListener('pointermove', (e) => {
  const el = e.target.closest('.spot');
  if (!el) return;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - r.left}px`);
  el.style.setProperty('--my', `${e.clientY - r.top}px`);
});

// cargo digitado
const PAPEIS = ['Analista de Automação', 'Desenvolvedora Web', 'Desenvolvedora Flutter', 'Criadora de soluções digitais'];
const alvo = document.getElementById('papel');
if (!semMovimento) {
  let i = 0, letra = PAPEIS[0].length, apagando = true;
  const passo = () => {
    const palavra = PAPEIS[i];
    letra += apagando ? -1 : 1;
    alvo.textContent = palavra.slice(0, letra);
    let espera = apagando ? 40 : 75;
    if (!apagando && letra === palavra.length) { apagando = true; espera = 2200; }
    else if (apagando && letra === 0) { apagando = false; i = (i + 1) % PAPEIS.length; espera = 350; }
    setTimeout(passo, espera);
  };
  setTimeout(passo, 2600);
}

// foto que inclina com o mouse
const foto = document.getElementById('fotoTilt');
if (!toque && !semMovimento) {
  const area = foto.parentElement;
  area.addEventListener('pointermove', (e) => {
    if (!ehMouse(e)) return;
    const r = area.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    foto.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
  });
  area.addEventListener('pointerleave', () => { foto.style.transform = ''; });
}

// cartões de projeto com efeito 3D
if (!toque && !semMovimento) {
  grade.addEventListener('pointermove', (e) => {
    if (!ehMouse(e)) return;
    const c = e.target.closest('.projeto'); if (!c) return;
    const r = c.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    c.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px)`;
  });
  grade.addEventListener('pointerout', (e) => { const c = e.target.closest('.projeto'); if (c && !c.contains(e.relatedTarget)) c.style.transform = ''; });
}

// elementos que aparecem ao rolar
const observador = new IntersectionObserver((itens) => itens.forEach((it) => {
  if (!it.isIntersecting) return;
  it.target.classList.add('visivel');
  observador.unobserve(it.target);
}), { threshold: 0.12 });
document.querySelectorAll('.revelar').forEach((el, i) => { el.style.setProperty('--atraso', `${(i % 4) * 0.08}s`); observador.observe(el); });

// números que contam
const contador = new IntersectionObserver((itens) => itens.forEach((it) => {
  if (!it.isIntersecting) return;
  const el = it.target, fim = +el.dataset.contar, suf = el.dataset.sufixo || '';
  const t0 = performance.now(), dur = semMovimento ? 0 : 1400;
  const quadro = (t) => {
    const p = dur ? Math.min(1, (t - t0) / dur) : 1;
    el.textContent = Math.round(fim * (1 - Math.pow(1 - p, 3))) + suf;
    if (p < 1) requestAnimationFrame(quadro);
  };
  requestAnimationFrame(quadro);
  contador.unobserve(el);
}), { threshold: 0.6 });
document.querySelectorAll('[data-contar]').forEach((el) => contador.observe(el));

// abas da trajetória
const abas = [...document.querySelectorAll('.abas [role="tab"]')];
const marcador = document.querySelector('.aba-marcador');
const moverMarcador = (b) => { marcador.style.left = `${b.offsetLeft}px`; marcador.style.width = `${b.offsetWidth}px`; };
abas.forEach((b) => b.addEventListener('click', () => {
  abas.forEach((x) => x.setAttribute('aria-selected', x === b));
  document.querySelectorAll('.painel-aba').forEach((pn) => {
    const ativo = pn.id === `aba-${b.dataset.aba}`;
    pn.hidden = !ativo;
    if (ativo) pn.querySelectorAll('.revelar').forEach((el, i) => { el.classList.remove('visivel'); el.style.setProperty('--atraso', `${i * 0.07}s`); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('visivel'))); });
  });
  moverMarcador(b);
}));
const ajustarMarcador = () => moverMarcador(abas.find((b) => b.getAttribute('aria-selected') === 'true'));
addEventListener('resize', ajustarMarcador);
document.fonts?.ready.then(ajustarMarcador);
ajustarMarcador();

// copiar e-mail
const aviso = document.getElementById('aviso');
const mostrarAviso = (txt) => { aviso.textContent = txt; aviso.classList.add('mostrar'); clearTimeout(mostrarAviso.t); mostrarAviso.t = setTimeout(() => aviso.classList.remove('mostrar'), 2200); };
document.getElementById('copiarEmail').addEventListener('click', async () => {
  const email = 'biabruna.1901@gmail.com';
  try { await navigator.clipboard.writeText(email); mostrarAviso('E-mail copiado!'); }
  catch { location.href = `mailto:${email}`; }
});

document.getElementById('ano').textContent = new Date().getFullYear();
aoRolar();
