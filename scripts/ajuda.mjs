// Gera a central de ajuda (pública) a partir dos textos e dos prints:
//   ajuda/index.html  (plummi.io/ajuda/)  ← i18n/ajuda.pt.json + ajuda/img/<artigo>.jpg
//   help/index.html   (plummi.io/help/)   ← i18n/ajuda.en.json + help/img/<artigo>.jpg
//
//   node scripts/ajuda.mjs
//
// Não edite os index.html à mão: mude o texto no JSON (ou o print) e rode de novo.
// Os prints vêm de um sistema de demonstração ("Studio Norte", dados fictícios).
// O sistema de cada cliente tem só um link para cá (menu "Ajuda").
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const SUPORTE = 'support@plummi.io';

const IDIOMAS = {
  pt: {
    pasta: 'ajuda', par: 'help', html: 'pt-BR', titulo: 'Central de ajuda', inicio: '../pt/',
    sub: 'Como usar cada tela do seu sistema Plummi, com o passo a passo e um print de cada uma.',
    busca: 'Buscar na ajuda', nada: 'Nada encontrado. Tente outra palavra.', idioma: 'English', voltar: 'Voltar ao site',
    soAdmin: 'Só administradores', naoAchou: 'Não achou o que procurava?', escreva: 'Escreva para', topo: 'Voltar ao topo',
    exemplo: 'Print de um sistema de demonstração, com dados fictícios.',
    legais: [['../termos', 'Termos de Uso'], ['../privacidade', 'Política de Privacidade'], ['../uso-aceitavel', 'Uso Aceitável']],
  },
  en: {
    pasta: 'help', par: 'ajuda', html: 'en', titulo: 'Help center', inicio: '../',
    sub: 'How to use each screen of your Plummi system, step by step, with a screenshot of each one.',
    busca: 'Search help', nada: 'Nothing found. Try another word.', idioma: 'Português', voltar: 'Back to the site',
    soAdmin: 'Administrators only', naoAchou: "Can't find what you need?", escreva: 'Write to', topo: 'Back to top',
    exemplo: 'Screenshot of a demo system, with sample data.',
    legais: [['../terms', 'Terms of Service'], ['../privacy', 'Privacy Policy'], ['../acceptable-use', 'Acceptable Use']],
  },
};

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const semTags = (h) => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

function pagina(lang) {
  const L = IDIOMAS[lang];
  const { grupos, artigos } = JSON.parse(readFileSync(join(raiz, `i18n/ajuda.${lang}.json`), 'utf8'));
  const faltam = artigos.filter((a) => !existsSync(join(raiz, L.pasta, 'img', `${a.id}.jpg`))).map((a) => a.id);
  if (faltam.length) throw new Error(`prints faltando em ${L.pasta}/img: ${faltam.join(', ')}`);
  const indice = grupos.map((g) => {
    const itens = artigos.filter((a) => a.grupo === g);
    return `<div class="g" data-grupo>${esc(g)}</div>${itens.map((a) => `<a href="#${a.id}" data-link="${a.id}">${esc(a.titulo)}</a>`).join('')}`;
  }).join('');
  const corpo = grupos.map((g) => `<h2 class="grupo">${esc(g)}</h2>\n${artigos.filter((a) => a.grupo === g).map((a) => `<section id="${a.id}" data-busca="${esc(`${a.titulo} ${semTags(a.texto)}`.toLowerCase())}">
<h3>${esc(a.titulo)}${a.admin ? ` <span class="tag">${L.soAdmin}</span>` : ''}</h3>
${a.texto}
<figure><img src="img/${a.id}.jpg" alt="${esc(a.titulo)}" loading="lazy" width="1360" height="820"><figcaption>${L.exemplo}</figcaption></figure>
<a class="topo" href="#topo">↑ ${L.topo}</a>
</section>`).join('\n')}`).join('\n');
  return `<!doctype html>
<!-- Gerado por scripts/ajuda.mjs a partir de i18n/ajuda.${lang}.json. Não edite à mão. -->
<html lang="${L.html}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${L.titulo} · Plummi</title>
<meta name="description" content="${esc(L.sub)}">
<link rel="canonical" href="https://plummi.io/${L.pasta}/">
<link rel="alternate" hreflang="${IDIOMAS[L.par === 'help' ? 'en' : 'pt'].html}" href="https://plummi.io/${L.par}/">
<link rel="icon" href="../icone-plummi.svg">
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600&display=swap" rel="stylesheet">
<style>
:root{--bg:#F7FBFF;--bg2:#fff;--line:rgba(11,27,43,.09);--txt:#0B1B2B;--mut:#5B6B7C;--a:#1E9BF0}
*{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:20px}
body{margin:0;background:var(--bg);color:var(--txt);font-family:'Geist',system-ui,sans-serif;font-size:16px;line-height:1.65;-webkit-font-smoothing:antialiased}
a{color:var(--a)}
.w{max-width:1180px;margin:0 auto;padding:0 24px}
nav{display:flex;align-items:center;justify-content:space-between;padding:22px 0;border-bottom:1px solid var(--line)}
nav img{height:38px;display:block}
nav .r{display:flex;gap:16px;font-size:14px}
header h1{font-size:40px;font-weight:500;letter-spacing:-.01em;margin:40px 0 6px}
header p{color:var(--mut);margin:0 0 28px;max-width:640px}
.layout{display:grid;grid-template-columns:270px minmax(0,1fr);gap:40px;align-items:start}
aside{position:sticky;top:16px;max-height:calc(100vh - 32px);overflow:auto;padding-bottom:20px}
aside input{width:100%;font:inherit;font-size:15px;padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:var(--bg2);margin-bottom:10px}
aside .g{font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:var(--mut);margin:16px 6px 4px}
aside a{display:block;padding:6px;border-radius:8px;color:var(--txt);text-decoration:none;font-size:14px;line-height:1.35}
aside a:hover,aside a.on{background:rgba(30,155,240,.09)}
aside .nada{display:none;color:var(--mut);font-size:14px;padding:6px}
main h2.grupo{font-size:13px;text-transform:uppercase;letter-spacing:.08em;color:var(--mut);font-weight:500;margin:8px 0 0}
section{background:var(--bg2);border:1px solid var(--line);border-radius:16px;padding:26px 28px;margin:14px 0 26px}
section h3{font-size:22px;font-weight:500;margin:0 0 10px}
section p,section li{color:#22313f}
section ol,section ul{padding-left:22px}
section li{margin:4px 0}
.tag{font-size:12px;font-weight:500;background:rgba(30,155,240,.1);color:var(--a);padding:2px 8px;border-radius:99px;vertical-align:middle}
figure{margin:18px 0 0}
figure img{width:100%;height:auto;border-radius:12px;border:1px solid var(--line);box-shadow:0 8px 24px rgba(11,27,43,.06);display:block}
figcaption{font-size:12px;color:var(--mut);margin-top:6px}
.topo{display:inline-block;font-size:13px;margin-top:12px;color:var(--mut);text-decoration:none}
.contato{background:var(--bg2);border:1px solid var(--line);border-radius:16px;padding:22px 28px;margin:0 0 40px}
footer{border-top:1px solid var(--line);padding:26px 0 40px;color:var(--mut);font-size:14px;display:flex;flex-wrap:wrap;gap:10px 22px;justify-content:space-between}
footer a{color:var(--mut)}
@media (max-width:860px){.layout{grid-template-columns:1fr}aside{position:static;max-height:none}header h1{font-size:32px}section{padding:20px 18px}}
</style>
</head>
<body><div class="w" id="topo">
<nav><a href="${L.inicio}"><img src="../logo-plummi.svg" alt="Plummi"></a><div class="r"><a href="../${L.par}/" hreflang="${IDIOMAS[L.par === 'help' ? 'en' : 'pt'].html}">${L.idioma}</a><a href="${L.inicio}">${L.voltar}</a></div></nav>
<header><h1>${L.titulo}</h1><p>${esc(L.sub)}</p></header>
<div class="layout">
<aside><input type="search" id="busca" placeholder="${L.busca}" aria-label="${L.busca}">${indice}<div class="nada" id="nada">${L.nada}</div></aside>
<main>
${corpo}
<div class="contato"><b>${L.naoAchou}</b> ${L.escreva} <a href="mailto:${SUPORTE}">${SUPORTE}</a>.</div>
</main>
</div>
<footer><span>${L.legais.map(([h, t]) => `<a href="${h}">${t}</a>`).join(' · ')}</span><span><a href="mailto:${SUPORTE}">${SUPORTE}</a></span><span>© 2026 Plummi</span></footer>
</div>
<script>
(function () {
  var busca = document.getElementById('busca'), nada = document.getElementById('nada');
  var secoes = [].slice.call(document.querySelectorAll('main section'));
  var links = [].slice.call(document.querySelectorAll('aside a[data-link]'));
  var tira = function (s) { return s.normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').toLowerCase(); };
  busca.addEventListener('input', function () {
    var q = tira(busca.value.trim()), algum = false;
    secoes.forEach(function (s, i) {
      var ok = !q || tira(s.getAttribute('data-busca')).indexOf(q) >= 0;
      s.style.display = ok ? '' : 'none'; links[i].style.display = ok ? '' : 'none'; if (ok) algum = true;
    });
    nada.style.display = algum ? 'none' : 'block';
  });
  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-link') === e.target.id); }); });
    }, { rootMargin: '-20% 0px -70% 0px' });
    secoes.forEach(function (s) { obs.observe(s); });
  }
})();
</script>
</body>
</html>
`;
}

for (const lang of Object.keys(IDIOMAS)) {
  const L = IDIOMAS[lang];
  writeFileSync(join(raiz, L.pasta, 'index.html'), pagina(lang));
  console.log(`${L.pasta}/index.html`);
}
