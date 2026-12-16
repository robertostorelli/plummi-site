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

## Páginas legais
`terms.html`, `privacy.html` e `acceptable-use.html` (inglês) e `termos.html`, `privacidade.html` e `uso-aceitavel.html`
(português) são geradas por `node scripts/legais.mjs`. **Não edite os .html à mão:** mude o texto no script e rode de novo.
Os dados da empresa (I-LAND GLOBAL DIGITAL SERVICES LTD, company number 14230978, endereço em Londres e lei da
Inglaterra e do País de Gales) ficam no objeto `EMPRESA` do script; um campo vazio aparece entre colchetes. O rodapé do site liga para elas e para
support@plummi.io.

## Central de suporte e login
`suporte/` (plummi.io/suporte) e `support/` (plummi.io/support), com uma página por assunto e por tópico, e as páginas
de login `entrar/` e `login/` (a pessoa digita o endereço do sistema dela) são geradas por `node scripts/suporte.mjs`
a partir de `i18n/ajuda.pt.json` e `i18n/ajuda.en.json`, com os prints em `suporte/img/` e `support/img/` (um por
tópico, com o id dele). **Não edite os .html gerados à mão.** Os prints são de um sistema de demonstração
("Studio Norte", dados fictícios). `ajuda/` e `help/` só redirecionam para a central. O menu "Ajuda" do sistema de cada
cliente abre a central; o topo do site tem "Suporte" e "Login".
