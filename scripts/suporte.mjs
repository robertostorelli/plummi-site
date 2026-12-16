// Gera a central de suporte (pública), no formato: central → assunto → tópico.
//   suporte/index.html, suporte/<assunto>/index.html, suporte/<assunto>/<tópico>/index.html   (português)
//   support/...                                                                                (inglês)
//   entrar/index.html (pt) e login/index.html (en): a pessoa digita o endereço do sistema dela
//   ajuda/ e help/: só redirecionam para a central (endereços antigos)
//
//   node scripts/suporte.mjs
//
// Textos: i18n/ajuda.pt.json e i18n/ajuda.en.json (os artigos, por grupo). Prints: suporte/img e
// support/img (um por tópico, com o id do tópico). Não edite os .html gerados à mão.
import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const SUPORTE = 'support@plummi.io';

const ICONES = {
  inicio: '<path d="M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1h-4v-5h-6v5H5a1 1 0 0 1-1-1z"/>',
  dia: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
  projetos: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  equipe: '<circle cx="9" cy="9" r="3"/><circle cx="17" cy="10" r="2.5"/><path d="M3.5 19c.8-3 3-4.5 5.5-4.5s4.7 1.5 5.5 4.5M15 15c2.3 0 4.2 1.2 5 4"/>',
  modulos: '<path d="M12 3 4 7.5v9L12 21l8-4.5v-9z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/>',
  admin: '<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"/>',
  busca: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
  seta: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  voltar: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  play: '<circle cx="12" cy="12" r="9"/><path d="m10 8.5 5.5 3.5-5.5 3.5z"/>',
  login: '<path d="M14 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 8l4 4-4 4M14 12H4"/>',
};
const icone = (nome, tam = 20) => `<svg width="${tam}" height="${tam}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONES[nome]}</svg>`;

const IDIOMAS = {
  pt: {
    html: 'pt-BR', pasta: 'suporte', par: 'support', site: '../pt/', login: 'entrar', loginPar: 'login',
    titulo: 'Central de suporte', sub: 'Manuais e guias, com prints de cada tela, para você aproveitar o seu sistema Plummi ao máximo.',
    busca: 'Buscar em toda a central de suporte', nada: 'Nada encontrado. Tente outra palavra.', resultados: 'Resultados',
    idioma: 'English', voltarSite: 'Voltar ao site', artigos: (n) => `${n} ${n === 1 ? 'artigo' : 'artigos'}`, verArtigos: 'Ver artigos',
    rotuloManual: 'Manual', soAdmin: 'Só administradores', exemplo: 'Print de um sistema de demonstração, com dados fictícios.',
    todos: 'Todos os tópicos', ajudaTitulo: 'Precisa de ajuda?', ajudaTexto: 'A equipe da Plummi responde por e-mail, em português ou inglês.',
    falar: 'Falar com o suporte', comecarTitulo: 'Primeiros passos', comecarTexto: 'Como o sistema está organizado, como entrar e como deixar a sua conta segura.',
    comecarCta: 'Começar por aqui', entrarSistema: 'Entrar no meu sistema',
    legais: [['../termos', 'Termos de Uso'], ['../privacidade', 'Política de Privacidade'], ['../uso-aceitavel', 'Uso Aceitável']],
    grupos: {
      'Primeiros passos': { slug: 'primeiros-passos', icone: 'inicio', desc: 'Entrar, primeiro acesso, senha e verificação em duas etapas.' },
      'Dia a dia': { slug: 'dia-a-dia', icone: 'dia', desc: 'Marcar as horas, acompanhar a Visão Geral e perguntar ao Assistente IA.' },
      Projetos: { slug: 'projetos', icone: 'projetos', desc: 'Criar projetos, atualizar o progresso, compartilhar com o cliente e arquivos.' },
      'Equipe e agenda': { slug: 'equipe-e-agenda', icone: 'equipe', desc: 'Convidar pessoas, perfis, calendário de entregas, horas e WhatsApp.' },
      Módulos: { slug: 'modulos', icone: 'modulos', desc: 'CRM, Financeiro, Orçamentos, Transcrição e os módulos da sua empresa.' },
      Administração: { slug: 'administracao', icone: 'admin', desc: 'Assinatura, configurações, integrações e a Personalização Plummi AI.' },
    },
    loginPg: {
      titulo: 'Entrar no seu sistema', sub: 'Cada empresa tem o próprio endereço. Digite o do seu sistema para entrar.',
      rotulo: 'Endereço do seu sistema', placeholder: 'suaempresa', botao: 'Entrar', erro: 'Digite o endereço do seu sistema (só letras, números e hífen).',
      lembrar: 'Da próxima vez, ele já aparece aqui.', naoSabe: 'Não sabe o endereço? Ele está no e-mail de convite, ou peça a quem administra o sistema.',
      conta: 'Você é dono da conta? Gerencie sistemas e assinatura no', contaLink: 'portal da Plummi', criar: 'Ainda não tem um sistema?', criarLink: 'Comece o teste grátis',
    },
  },
  en: {
    html: 'en', pasta: 'support', par: 'suporte', site: '../', login: 'login', loginPar: 'entrar',
    titulo: 'Support center', sub: 'Manuals and guides, with screenshots of every screen, to help you get the most out of your Plummi system.',
    busca: 'Search the whole support center', nada: 'Nothing found. Try another word.', resultados: 'Results',
    idioma: 'Português', voltarSite: 'Back to the site', artigos: (n) => `${n} ${n === 1 ? 'article' : 'articles'}`, verArtigos: 'See articles',
    rotuloManual: 'Manual', soAdmin: 'Administrators only', exemplo: 'Screenshot of a demo system, with sample data.',
    todos: 'All topics', ajudaTitulo: 'Need help?', ajudaTexto: 'The Plummi team answers by email, in English or Portuguese.',
    falar: 'Talk to support', comecarTitulo: 'Getting started', comecarTexto: 'How the system is organized, how to sign in and how to keep your account secure.',
    comecarCta: 'Start here', entrarSistema: 'Sign in to my system',
    legais: [['../terms', 'Terms of Service'], ['../privacy', 'Privacy Policy'], ['../acceptable-use', 'Acceptable Use']],
    grupos: {
      'Getting started': { slug: 'getting-started', icone: 'inicio', desc: 'Signing in, first access, password and two-step verification.' },
      Everyday: { slug: 'everyday', icone: 'dia', desc: 'Logging hours, following the Overview and asking the AI Assistant.' },
      Projects: { slug: 'projects', icone: 'projetos', desc: 'Creating projects, updating progress, sharing with the client and files.' },
      'Team and calendar': { slug: 'team-and-calendar', icone: 'equipe', desc: 'Inviting people, roles, delivery calendar, hours and WhatsApp.' },
      Modules: { slug: 'modules', icone: 'modulos', desc: 'CRM, Finance, Quotes, Transcription and your company\'s own modules.' },
      Administration: { slug: 'administration', icone: 'admin', desc: 'Subscription, settings, integrations and Plummi AI Customization.' },
    },
    loginPg: {
      titulo: 'Sign in to your system', sub: 'Each company has its own address. Type yours to sign in.',
      rotulo: 'Your system address', placeholder: 'yourcompany', botao: 'Sign in', erro: 'Type your system address (letters, numbers and hyphens only).',
      lembrar: 'Next time, it will already be here.', naoSabe: "Don't know the address? It is in your invitation email, or ask whoever manages the system.",
      conta: 'Own the account? Manage systems and billing in the', contaLink: 'Plummi portal', criar: "Don't have a system yet?", criarLink: 'Start the free trial',
    },
  },
};

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const semTags = (h) => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const resumo = (h) => {
  const t = semTags(h);
  const frase = t.match(/^.{20,170}?[.:!?](\s|$)/)?.[0] ?? t.slice(0, 150);
  return frase.replace(/\s+([.,:;!?])/g, '$1').replace(/:\s*$/, '.').trim();
};

const CSS = `
:root{--bg:#F7FBFF;--bg2:#fff;--line:rgba(11,27,43,.09);--txt:#0B1B2B;--mut:#5B6B7C;--a:#1E9BF0;--b:#5DD6F5}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--txt);font-family:'Geist',system-ui,sans-serif;font-size:16px;line-height:1.65;-webkit-font-smoothing:antialiased}
a{color:var(--a)}
.bgfx{position:fixed;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(800px 420px at 50% -8%,rgba(93,214,245,.35),transparent 65%)}
.w{max-width:1104px;margin:0 auto;padding:0 24px}
nav{display:flex;align-items:center;justify-content:space-between;padding:22px 0;gap:16px}
nav img{height:38px;display:block}
nav .r{display:flex;gap:18px;align-items:center;font-size:14px}
nav .r a{color:var(--txt);text-decoration:none}
nav .r a.b{background:var(--txt);color:#fff;padding:8px 16px;border-radius:99px}
.crumbs{font-size:14px;color:var(--mut);margin:26px 0 0;display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.crumbs a{color:var(--mut);text-decoration:none}.crumbs a:hover{color:var(--a)}
.hero{text-align:center;padding:48px 0 8px}
.hero h1,.topo h1{font-size:44px;font-weight:500;letter-spacing:-.02em;margin:0;line-height:1.1}
.hero p{color:var(--mut);max-width:640px;margin:14px auto 0;font-size:18px}
.rot{font-size:12px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--a);margin:0 0 8px}
.busca{position:relative;max-width:680px;margin:32px auto 0}
.busca svg{position:absolute;left:18px;top:50%;transform:translateY(-50%);color:var(--mut)}
.busca input{width:100%;font:inherit;font-size:17px;padding:16px 18px 16px 50px;border:1px solid var(--line);border-radius:14px;background:var(--bg2);box-shadow:0 8px 30px rgba(11,27,43,.06);outline:none}
.busca input:focus{border-color:var(--a)}
.card{background:var(--bg2);border:1px solid var(--line);border-radius:16px;padding:24px;text-decoration:none;color:var(--txt);display:flex;flex-direction:column;transition:border-color .15s,box-shadow .15s,transform .15s}
a.card:hover{border-color:rgba(30,155,240,.5);box-shadow:0 12px 30px rgba(11,27,43,.08);transform:translateY(-1px)}
.ic{display:inline-flex;width:40px;height:40px;align-items:center;justify-content:center;border-radius:10px;background:rgba(30,155,240,.1);color:var(--a)}
.card h2,.card h3{font-size:20px;font-weight:500;margin:14px 0 6px;line-height:1.3}
.card p{color:var(--mut);margin:0;flex:1}
.cta{display:inline-flex;align-items:center;gap:6px;margin-top:16px;font-weight:500;color:var(--a)}
.destaque{margin-top:40px;flex-direction:row;align-items:center;gap:22px;background:linear-gradient(120deg,#0B1B2B,#123a5e);color:#fff;border:0}
.destaque p{color:rgba(255,255,255,.75)}.destaque .ic{background:rgba(255,255,255,.12);color:#fff}.destaque .cta{color:var(--b);margin:0;white-space:nowrap}
.destaque h2{margin-top:0}
.grade{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:18px}
.grade2{grid-template-columns:repeat(2,1fr)}
.cont{font-size:13px;color:var(--mut);margin-top:12px}
.tag{font-size:12px;font-weight:500;background:rgba(30,155,240,.1);color:var(--a);padding:2px 9px;border-radius:99px;vertical-align:middle;margin-left:6px}
.res h3{font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:var(--mut);font-weight:500;margin:34px 0 0}
.res .card .grupo{font-size:12px;color:var(--mut)}
.nada{display:none;text-align:center;color:var(--mut);margin-top:30px}
.ajuda{margin-top:48px;background:var(--bg2);border:1px solid var(--line);border-radius:16px;padding:22px 26px;display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap}
.ajuda h2{font-size:20px;font-weight:500;margin:0}.ajuda p{color:var(--mut);margin:4px 0 0}
.btn{display:inline-flex;align-items:center;gap:8px;padding:10px 20px;border-radius:99px;border:1px solid var(--txt);color:var(--txt);text-decoration:none;font-weight:500;font-size:15px;background:none;cursor:pointer;font-family:inherit}
.btn:hover,.btn.p{background:var(--txt);color:#fff}
.topo{display:flex;gap:18px;align-items:flex-start;margin-top:22px}
.topo .ic{width:52px;height:52px;flex:none;margin-top:4px}
.topo h1{font-size:38px}
.topo p{color:var(--mut);margin:10px 0 0;font-size:17px}
article{margin-top:30px;background:var(--bg2);border:1px solid var(--line);border-radius:16px;padding:30px 34px}
article p,article li{color:#22313f}
article ol,article ul{padding-left:22px}
article li{margin:6px 0}
figure{margin:26px 0 0}
figure img{width:100%;height:auto;border-radius:12px;border:1px solid var(--line);box-shadow:0 8px 24px rgba(11,27,43,.07);display:block}
figcaption{font-size:12px;color:var(--mut);margin-top:6px}
.pn{display:grid;grid-template-columns:1fr auto 1fr;gap:16px;align-items:center;margin-top:28px;font-size:15px}
.pn a{text-decoration:none;color:var(--txt);display:inline-flex;gap:8px;align-items:center}.pn a:hover{color:var(--a)}
.pn .meio{color:var(--a);font-weight:500}.pn .dir{justify-self:end;text-align:right}
footer{border-top:1px solid var(--line);margin-top:56px;padding:26px 0 40px;color:var(--mut);font-size:14px;display:flex;flex-wrap:wrap;gap:10px 22px;justify-content:space-between}
footer a{color:var(--mut)}
.login{max-width:520px;margin:60px auto 0}
.login form{margin-top:26px}
.login label{font-size:14px;color:var(--mut);display:block;margin-bottom:8px}
.endereco{display:flex;align-items:center;border:1px solid var(--line);border-radius:14px;background:var(--bg2);overflow:hidden;box-shadow:0 8px 30px rgba(11,27,43,.06)}
.endereco:focus-within{border-color:var(--a)}
.endereco span{padding:0 16px;color:var(--mut);font-size:17px;white-space:nowrap}
.endereco span.pre{padding-right:0}
.endereco input{flex:1;min-width:0;border:0;outline:none;font:inherit;font-size:17px;padding:15px 2px}
.login .btn{margin-top:16px;width:100%;justify-content:center;padding:13px}
.login .err{color:#C0392B;font-size:14px;min-height:20px;margin-top:8px}
.login .nota{color:var(--mut);font-size:14px;margin-top:22px}
@media (max-width:900px){.grade{grid-template-columns:1fr 1fr}}
@media (max-width:640px){.grade,.grade2{grid-template-columns:1fr}.hero h1{font-size:34px}.topo h1{font-size:30px}article{padding:22px 20px}.destaque{flex-direction:column;align-items:flex-start}.pn{grid-template-columns:1fr}.pn .dir{justify-self:start;text-align:left}nav .r .esconde{display:none}}
`;

function moldura(L, { titulo, descricao, canonico, alternativo, profundidade, corpo, script = '' }) {
  const sobe = '../'.repeat(profundidade);
  return `<!doctype html>
<!-- Gerado por scripts/suporte.mjs. Não edite à mão. -->
<html lang="${L.html}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo)} · Plummi</title>
<meta name="description" content="${esc(descricao)}">
<link rel="canonical" href="https://plummi.io/${canonico}">
${alternativo ? `<link rel="alternate" hreflang="${L === IDIOMAS.pt ? 'en' : 'pt-BR'}" href="https://plummi.io/${alternativo}">` : ''}
<link rel="icon" href="${sobe}icone-plummi.svg">
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600&display=swap" rel="stylesheet">
<style>${CSS}</style>
</head>
<body><div class="bgfx"></div><div class="w">
<nav><a href="${sobe}${L.site.replace('../', '')}"><img src="${sobe}logo-plummi.svg" alt="Plummi"></a><div class="r"><a class="esconde" href="${sobe}${alternativo ?? `${L.par}/`}" hreflang="${L === IDIOMAS.pt ? 'en' : 'pt-BR'}">${L.idioma}</a><a href="${sobe}${L.pasta}/">${L === IDIOMAS.pt ? 'Suporte' : 'Support'}</a><a class="b" href="${sobe}${L.login}/">Login</a></div></nav>
${corpo}
<div class="ajuda"><div><h2>${L.ajudaTitulo}</h2><p>${L.ajudaTexto}</p></div><a class="btn" href="mailto:${SUPORTE}">${L.falar}</a></div>
<footer><span>${L.legais.map(([h, t]) => `<a href="${sobe}${h.replace('../', '')}">${t}</a>`).join(' · ')}</span><span><a href="mailto:${SUPORTE}">${SUPORTE}</a></span><span>© 2026 Plummi</span></footer>
</div>${script}
</body>
</html>
`;
}

function gerar(lang) {
  const L = IDIOMAS[lang];
  const P = IDIOMAS[lang === 'pt' ? 'en' : 'pt'];
  const { grupos, artigos } = JSON.parse(readFileSync(join(raiz, `i18n/ajuda.${lang}.json`), 'utf8'));
  const { grupos: gruposPar, artigos: artigosPar } = JSON.parse(readFileSync(join(raiz, `i18n/ajuda.${lang === 'pt' ? 'en' : 'pt'}.json`), 'utf8'));
  const faltam = artigos.filter((a) => !existsSync(join(raiz, L.pasta, 'img', `${a.id}.jpg`))).map((a) => a.id);
  if (faltam.length) throw new Error(`prints faltando em ${L.pasta}/img: ${faltam.join(', ')}`);
  const G = (nome) => { const g = L.grupos[nome]; if (!g) throw new Error(`grupo sem cadastro: ${nome}`); return g; };
  const gPar = (nome) => P.grupos[gruposPar[grupos.indexOf(nome)]];
  const urlTopico = (a) => `${L.pasta}/${G(a.grupo).slug}/${a.id}/`;
  const urlTopicoPar = (a) => { const b = artigosPar.find((x) => x.id === a.id); return b ? `${P.pasta}/${P.grupos[b.grupo].slug}/${b.id}/` : `${P.pasta}/`; };
  const escreve = (url, html) => { mkdirSync(join(raiz, url), { recursive: true }); writeFileSync(join(raiz, url, 'index.html'), html); };
  const busca = artigos.map((a) => ({ t: a.titulo, g: a.grupo, r: resumo(a.texto), u: G(a.grupo).slug + '/' + a.id + '/', b: `${a.titulo} ${a.grupo} ${semTags(a.texto)}` }));

  // Central.
  const inicio = artigos.find((a) => a.grupo === grupos[0]);
  escreve(L.pasta, moldura(L, {
    titulo: L.titulo, descricao: L.sub, canonico: `${L.pasta}/`, alternativo: `${P.pasta}/`, profundidade: 1,
    corpo: `<div class="hero"><h1>${L.titulo}</h1><p>${L.sub}</p>
<div class="busca">${icone('busca')}<input type="search" id="q" placeholder="${L.busca}" aria-label="${L.busca}" autocomplete="off"></div></div>
<div id="res" class="res" hidden><h3>${L.resultados}</h3><div class="grade grade2" id="lista"></div><p class="nada" id="nada">${L.nada}</p></div>
<div id="central">
<a class="card destaque" href="${G(grupos[0]).slug}/"><span class="ic">${icone('play', 22)}</span><div style="flex:1"><h2>${L.comecarTitulo}</h2><p>${L.comecarTexto}</p></div><span class="cta">${L.comecarCta} ${icone('seta', 16)}</span></a>
<div class="grade">${grupos.map((g) => { const n = artigos.filter((a) => a.grupo === g).length; return `<a class="card" href="${G(g).slug}/"><span class="ic">${icone(G(g).icone)}</span><h2>${esc(g)}</h2><p>${esc(G(g).desc)}</p><span class="cont">${L.artigos(n)}</span><span class="cta">${L.verArtigos} ${icone('seta', 16)}</span></a>`; }).join('')}</div>
</div>`,
    script: `<script id="dados" type="application/json">${JSON.stringify(busca).replace(/</g, '\\u003c')}</script>
<script>
(function () {
  var dados = JSON.parse(document.getElementById('dados').textContent);
  var q = document.getElementById('q'), res = document.getElementById('res'), central = document.getElementById('central'), lista = document.getElementById('lista'), nada = document.getElementById('nada');
  var tira = function (s) { return s.normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').toLowerCase(); };
  var esc = function (s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  q.addEventListener('input', function () {
    var t = tira(q.value.trim());
    res.hidden = !t; central.hidden = !!t;
    if (!t) return;
    var achados = dados.filter(function (d) { return t.split(/\\s+/).every(function (p) { return tira(d.b).indexOf(p) >= 0; }); });
    lista.innerHTML = achados.map(function (d) { return '<a class="card" href="' + d.u + '"><span class="grupo">' + esc(d.g) + '</span><h3>' + esc(d.t) + '</h3><p>' + esc(d.r) + '</p></a>'; }).join('');
    nada.style.display = achados.length ? 'none' : 'block';
  });
})();
</script>`,
  }));

  // Assuntos e tópicos.
  for (const g of grupos) {
    const lista = artigos.filter((a) => a.grupo === g);
    escreve(`${L.pasta}/${G(g).slug}`, moldura(L, {
      titulo: g, descricao: G(g).desc, canonico: `${L.pasta}/${G(g).slug}/`, alternativo: gPar(g) ? `${P.pasta}/${gPar(g).slug}/` : null, profundidade: 2,
      corpo: `<div class="crumbs"><a href="../">${L.titulo}</a> <span>›</span> <span>${esc(g)}</span></div>
<div class="topo"><span class="ic">${icone(G(g).icone, 26)}</span><div><p class="rot">${L.rotuloManual}</p><h1>${esc(g)}</h1><p>${esc(G(g).desc)}</p></div></div>
<div class="grade grade2" style="margin-top:30px">${lista.map((a) => `<a class="card" href="${a.id}/"><h3 style="margin-top:0">${esc(a.titulo)}${a.admin ? `<span class="tag">${L.soAdmin}</span>` : ''}</h3><p>${esc(resumo(a.texto))}</p><span class="cta">${icone('seta', 16)}</span></a>`).join('')}</div>`,
    }));
    lista.forEach((a, i) => {
      const ant = lista[i - 1], prox = lista[i + 1];
      escreve(urlTopico(a), moldura(L, {
        titulo: a.titulo, descricao: resumo(a.texto), canonico: urlTopico(a), alternativo: urlTopicoPar(a), profundidade: 3,
        corpo: `<div class="crumbs"><a href="../../">${L.titulo}</a> <span>›</span> <a href="../">${esc(g)}</a></div>
<div class="topo"><span class="ic">${icone(G(g).icone, 26)}</span><div><h1>${esc(a.titulo)}${a.admin ? `<span class="tag">${L.soAdmin}</span>` : ''}</h1><p>${esc(resumo(a.texto))}</p></div></div>
<article>${a.texto}
<figure><img src="../../img/${a.id}.jpg" alt="${esc(a.titulo)}" width="1360" height="820"><figcaption>${L.exemplo}</figcaption></figure></article>
<div class="pn"><div>${ant ? `<a href="../${ant.id}/">${icone('voltar', 16)} ${esc(ant.titulo)}</a>` : ''}</div><a class="meio" href="../">${L.todos}</a><div class="dir">${prox ? `<a href="../${prox.id}/">${esc(prox.titulo)} ${icone('seta', 16)}</a>` : ''}</div></div>`,
      }));
    });
  }
}

// Página de login: a pessoa digita o endereço do sistema dela.
function login(lang) {
  const L = IDIOMAS[lang];
  const T = L.loginPg;
  mkdirSync(join(raiz, L.login), { recursive: true });
  writeFileSync(join(raiz, L.login, 'index.html'), moldura(L, {
    titulo: T.titulo, descricao: T.sub, canonico: `${L.login}/`, alternativo: `${L.loginPar}/`, profundidade: 1,
    corpo: `<div class="login"><span class="ic">${icone('login', 22)}</span><h1 style="font-size:38px;font-weight:500;letter-spacing:-.02em;margin:16px 0 0;line-height:1.1">${T.titulo}</h1><p style="color:var(--mut);margin:10px 0 0">${T.sub}</p>
<form id="f" novalidate><label for="s">${T.rotulo}</label>
<div class="endereco"><span class="pre">https://</span><input id="s" name="s" placeholder="${T.placeholder}" autocomplete="off" autocapitalize="none" spellcheck="false" inputmode="url" required><span>.plummi.io</span></div>
<div class="err" id="e" role="alert"></div><button class="btn p">${T.botao}</button><p class="nota" style="margin-top:10px">${T.lembrar}</p></form>
<p class="nota">${T.naoSabe}</p>
<p class="nota">${T.conta} <a href="https://app.plummi.io/cadastro?lang=${lang}#entrar">${T.contaLink}</a>.<br>${T.criar} <a href="https://app.plummi.io/cadastro?lang=${lang}">${T.criarLink}</a>.</p></div>`,
    script: `<script>
(function () {
  var f = document.getElementById('f'), s = document.getElementById('s'), e = document.getElementById('e');
  try { var v = localStorage.getItem('plummi-sistema'); if (v) s.value = v; } catch (x) {}
  f.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var slug = s.value.trim().toLowerCase().replace(/^https?:\\/\\//, '').replace(/\\.plummi\\.io.*$/, '').replace(/\\/.*$/, '');
    if (!/^[a-z0-9](?:[a-z0-9-]{0,48}[a-z0-9])?$/.test(slug)) { e.textContent = ${JSON.stringify(T.erro)}; return; }
    try { localStorage.setItem('plummi-sistema', slug); } catch (x) {}
    location.href = 'https://' + slug + '.plummi.io/';
  });
})();
</script>`,
  }));
}

// Endereços antigos da ajuda: redirecionam para a central.
function redireciona(pasta, destino) {
  mkdirSync(join(raiz, pasta), { recursive: true });
  for (const sobra of ['img']) rmSync(join(raiz, pasta, sobra), { recursive: true, force: true });
  writeFileSync(join(raiz, pasta, 'index.html'), `<!doctype html><meta charset="utf-8"><title>Plummi</title><meta http-equiv="refresh" content="0; url=../${destino}/"><link rel="canonical" href="https://plummi.io/${destino}/"><a href="../${destino}/">plummi.io/${destino}</a>\n`);
}

// Os prints ficam em suporte/img e support/img; a geração refaz as pastas, então guarda e devolve.
const prints = {};
for (const lang of ['pt', 'en']) {
  const L = IDIOMAS[lang];
  for (const origem of [join(raiz, L.pasta, 'img'), join(raiz, lang === 'pt' ? 'ajuda' : 'help', 'img')]) {
    if (!existsSync(origem)) continue;
    prints[lang] ??= {};
    for (const a of JSON.parse(readFileSync(join(raiz, `i18n/ajuda.${lang}.json`), 'utf8')).artigos) {
      const arq = join(origem, `${a.id}.jpg`);
      if (existsSync(arq) && !prints[lang][a.id]) prints[lang][a.id] = readFileSync(arq);
    }
  }
}
for (const lang of ['pt', 'en']) {
  const L = IDIOMAS[lang];
  rmSync(join(raiz, L.pasta), { recursive: true, force: true });
  mkdirSync(join(raiz, L.pasta, 'img'), { recursive: true });
  for (const [id, buf] of Object.entries(prints[lang] ?? {})) writeFileSync(join(raiz, L.pasta, 'img', `${id}.jpg`), buf);
}
for (const lang of ['pt', 'en']) {
  const L = IDIOMAS[lang];
  gerar(lang);
  login(lang);
  console.log(`${L.pasta}/ e ${L.login}/`);
}
redireciona('ajuda', 'suporte');
redireciona('help', 'support');
