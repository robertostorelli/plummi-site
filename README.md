# Site do Plummi (plummi.io)

Site público, servido pelo GitHub Pages. Aqui fica **só o site**: nada de backend, custos ou segredos.

## Idiomas
- **Inglês é a base:** `index.html`, em `plummi.io/`.
- **Português:** `pt/index.html`, em `plummi.io/pt/`. **Não edite à mão:** ele é gerado a partir do
  inglês e das traduções em `i18n/pt.json`.
- Quem tem o navegador em português vai direto para `/pt/`. O seletor **EN | PT** no topo grava
  a escolha no navegador, e ela passa a valer sobre o idioma do navegador.

## Como mudar um texto
1. Edite o `index.html` (inglês).
2. Em `i18n/pt.json`, ajuste o par correspondente: `[texto em inglês, tradução]`.
3. Rode `node scripts/traduzir.mjs`. Ele gera o `pt/index.html` e para com erro se algum texto
   em inglês do `pt.json` não existir mais, ou se sobrar texto sem tradução.
4. Antes de enviar, `node scripts/traduzir.mjs --verificar` confere se o `pt/index.html` está em dia.
