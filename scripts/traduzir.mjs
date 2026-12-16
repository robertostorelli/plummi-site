// Gera pt/index.html a partir de index.html (inglês, a base) e i18n/pt.json.
//
//   node scripts/traduzir.mjs             gera pt/index.html
//   node scripts/traduzir.mjs --verificar só confere se pt/index.html está em dia
//
// Para quando:
//  - um texto em inglês do pt.json não existe mais no index.html (o inglês mudou);
//  - sobrou na versão em português algum texto do inglês sem tradução.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const ingles = readFileSync(join(raiz, 'index.html'), 'utf8');
const { pares } = JSON.parse(readFileSync(join(raiz, 'i18n/pt.json'), 'utf8'));
const destino = join(raiz, 'pt/index.html');

// Nomes, números e termos iguais nos dois idiomas.
const IGUAIS = new Set([
  'Plummi', 'Plummi + AI', 'Login', 'acme', '.', 'WhatsApp', 'FAQ', 'US$149', 'US$199', '~2 min', '12', '164h', '3', '68%',
  '45%', '82%', '20%', '100%', 'Marina', 'Lucas', 'Rafael', 'Julia', 'Pedro', 'Riverside House',
  'Lima Group', 'Nordic Coffee', 'Atlas Law', 'Vela Tech', 'M. Costa', 'Studio Norte', '01:24:36',
  '38h', '33h', '29h', '26h', '3h 10m', '2h 45m', 'Teaser 15s.mp4', 'EN', 'PT', 'HTTPS', '© 2026 Plummi', '© 2026 Plummi · I-LAND GLOBAL DIGITAL SERVICES LTD', 'support@plummi.io',
]);

const erros = [];
let pt = ingles;
for (const [en, traducao] of pares) {
  if (!pt.includes(en)) {
    erros.push(`texto em inglês não encontrado (o index.html mudou?): ${en.slice(0, 90)}`);
    continue;
  }
  pt = pt.split(en).join(traducao);
}
pt = pt.replace('<!doctype html>\n',
  '<!doctype html>\n<!-- Gerado por scripts/traduzir.mjs a partir de index.html e i18n/pt.json. Não edite à mão. -->\n');

// Textos visíveis: entre tags, fora de <style>; dentro do <script>, só o HTML dos modelos.
function textos(html) {
  const semEstilo = html.replace(/<style>[\s\S]*?<\/style>/g, '');
  const encontrados = new Set();
  for (const m of semEstilo.matchAll(/>([^<>]+)</g)) {
    const t = m[1].replace(/\$\{[^}]*\}/g, ' ').replace(/\s+/g, ' ').trim();
    // Ignora pedaços de código JavaScript (crases, chaves, ponto e vírgula).
    if (/[A-Za-z]{2}/.test(t) && !/[`{};]|=>|function\(/.test(t)) encontrados.add(t);
  }
  return encontrados;
}
const textosPt = textos(pt);
for (const t of textos(ingles)) {
  if (!IGUAIS.has(t) && !/^(Render|Video) · [\d.]+ MB$/.test(t) && textosPt.has(t)) {
    erros.push(`sem tradução: "${t}"`);
  }
}

if (erros.length) {
  console.error(erros.join('\n'));
  process.exit(1);
}

if (process.argv.includes('--verificar')) {
  let atual = '';
  try { atual = readFileSync(destino, 'utf8'); } catch { /* ainda não existe */ }
  if (atual !== pt) {
    console.error('pt/index.html está desatualizado: rode node scripts/traduzir.mjs');
    process.exit(1);
  }
  console.log('pt/index.html em dia.');
} else {
  mkdirSync(dirname(destino), { recursive: true });
  writeFileSync(destino, pt);
  console.log(`pt/index.html gerado (${pares.length} traduções).`);
}
