// Gera as páginas legais do site (inglês e português) a partir deste arquivo:
//   terms.html, privacy.html, acceptable-use.html          (plummi.io/terms, /privacy, /acceptable-use)
//   termos.html, privacidade.html, uso-aceitavel.html     (plummi.io/termos, /privacidade, /uso-aceitavel)
//
//   node scripts/legais.mjs
//
// Os dados da empresa ainda estão pendentes com o Roberto: ficam marcados entre colchetes
// e NÃO devem ser inventados. Quando chegarem, preencha EMPRESA e rode de novo.
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');

// Dados confirmados pelo Roberto em 15/12/2026 (empresa inglesa; não tem CNPJ).
const EMPRESA = {
  nome: 'I-LAND GLOBAL DIGITAL SERVICES LTD',
  registro: { en: 'company number 14230978 (England and Wales)', pt: 'company number 14230978 (Inglaterra e País de Gales)' },
  endereco: { en: '71–75 Shelton Street, Covent Garden, London WC2H 9JQ, United Kingdom', pt: '71–75 Shelton Street, Covent Garden, Londres WC2H 9JQ, Reino Unido' },
  lei: {
    en: 'the laws of England and Wales, and the courts of London, England, have jurisdiction. If you are a consumer, you may also bring a claim in the courts of your place of residence, and the mandatory consumer protection and data protection laws of your country continue to apply (in Brazil, including the Consumer Defense Code and the LGPD)',
    pt: 'as leis da Inglaterra e do País de Gales, com foro em Londres, Inglaterra. Se você for consumidor, também pode acionar a empresa no foro do seu domicílio, e as leis de proteção ao consumidor e de proteção de dados do seu país continuam valendo (no Brasil, inclusive o Código de Defesa do Consumidor e a LGPD)',
  },
};
const SUPORTE = 'support@plummi.io';
const ATUALIZADO = { en: 'December 15, 2026', pt: '15 de dezembro de 2026' };

const pendente = { en: (o) => `[${o} — pending]`, pt: (o) => `[${o} — a definir]` };
const campo = (lang, valor, rotuloEn, rotuloPt) => (valor && typeof valor === 'object' ? valor[lang] : valor) ?? pendente[lang](lang === 'en' ? rotuloEn : rotuloPt);
const empresa = (lang) => campo(lang, EMPRESA.nome, 'I-LAND legal name', 'razão social da I-LAND');
const registro = (lang) => campo(lang, EMPRESA.registro, 'company registration number', 'número de registro');
const endereco = (lang) => campo(lang, EMPRESA.endereco, 'registered address', 'endereço da sede');
const lei = (lang) => campo(lang, EMPRESA.lei, 'governing law and courts', 'lei aplicável e foro');
const email = `<a href="mailto:${SUPORTE}">${SUPORTE}</a>`;

const PAGINAS = {
  terms: { lang: 'en', par: 'termos', titulo: 'Terms of Service' },
  privacy: { lang: 'en', par: 'privacidade', titulo: 'Privacy Policy' },
  'acceptable-use': { lang: 'en', par: 'uso-aceitavel', titulo: 'Acceptable Use Policy' },
  termos: { lang: 'pt', par: 'terms', titulo: 'Termos de Uso' },
  privacidade: { lang: 'pt', par: 'privacy', titulo: 'Política de Privacidade' },
  'uso-aceitavel': { lang: 'pt', par: 'acceptable-use', titulo: 'Política de Uso Aceitável' },
};

function corpo(pagina) {
  const L = PAGINAS[pagina].lang;
  const emp = empresa(L);
  if (pagina === 'terms') return `
<p>These Terms of Service ("Terms") govern your use of Plummi, including the website plummi.io, the account area at app.plummi.io and each business system we create for you at <i>yourname</i>.plummi.io (together, the "Service"). Plummi is operated by ${emp}, ${registro(L)}, registered at ${endereco(L)} ("we", "us"). By creating an account or using the Service you agree to these Terms.</p>
<h2>1. The Service</h2>
<p>Plummi creates and runs a dedicated business management system for each customer: projects with phases and deadlines, time tracking, calendar and deliveries, team management, client links and reports. Plans may include an AI assistant that answers questions about your own data; AI customization of screens and integrations is coming soon. Each system runs on its own subdomain with its own database.</p>
<h2>2. Accounts</h2>
<p>You must be at least 18 years old and use the Service for business purposes. Keep your account information accurate and your credentials secure. You are responsible for the people you invite to your system and for what they do there.</p>
<h2>3. Free trial</h2>
<p>New systems start with a 14-day free trial. If you do not subscribe before the trial ends, the system is suspended; it is not charged.</p>
<h2>4. Plans, prices and payment</h2>
<p>Prices are shown on plummi.io in US dollars per month: Plummi US$149 (bring your own AI key) and Plummi + AI US$199, each with 20 users and 100 GB included; extra users US$5 per month each and extra storage US$1 per month per 100 GB. AI add-on packs cost US$49 each and are valid until the end of the calendar month in which they are bought; they do not roll over.</p>
<p>Our order process is conducted by our online reseller Creem, which is the Merchant of Record for all our orders. Creem handles payment, billing, invoices and sales taxes, and its own terms apply to the purchase. We never receive or store your full card details. Subscriptions renew automatically each month until cancelled.</p>
<h2>5. Cancellation</h2>
<p>You can cancel at any time from the Administration area of your system or from the Creem customer portal. Cancellation takes effect at the end of the current billing period, and you keep access until then. Payments already made are not refunded, except where required by law or where Creem's refund policy applies. If you are a consumer in Brazil, you may withdraw within 7 days of your first subscription and receive a full refund (article 49 of the Brazilian Consumer Defense Code); write to ${email}.</p>
<h2>6. AI features</h2>
<p>The AI features work with text only. They use third-party AI models through our own interface; Plummi is an independent product and is not affiliated with or endorsed by the providers of those models. AI answers can be incomplete or wrong: check important information before relying on it. Plans have monthly AI usage limits shown in your Administration area. On the plan without AI, you may connect your own AI provider key, and your use of that provider is also subject to its terms.</p>
<h2>7. Your data</h2>
<p>You keep all rights to the data you and your team put into your system. You allow us to host, process and back it up only to provide the Service. We do not sell your data and do not use it to train AI models. Our <a href="privacy">Privacy Policy</a> explains how we handle personal data.</p>
<h2>8. Acceptable use</h2>
<p>You must follow our <a href="acceptable-use">Acceptable Use Policy</a>. It forbids, among other things, illegal content, abuse of the Service and using the AI features to create sexual, explicit or otherwise harmful content.</p>
<h2>9. Suspension and deletion</h2>
<p>We may suspend a system that breaks these Terms or that is unpaid. When a system is deleted at your request, it stays suspended for 30 days, during which you can ask us to restore it; after that, its data is permanently deleted.</p>
<h2>10. Availability and changes</h2>
<p>We work to keep the Service available and secure, but we do not guarantee uninterrupted operation. We may improve or change features; if a change significantly reduces what you pay for, we will tell you in advance.</p>
<h2>11. Liability</h2>
<p>The Service is provided "as is". To the extent permitted by law, we are not liable for indirect or consequential losses, and our total liability for any claim is limited to the amounts you paid us in the 12 months before the claim.</p>
<h2>12. Changes to these Terms</h2>
<p>We may update these Terms. We will publish the new version here with its date and, for material changes, notify account owners by email before they take effect.</p>
<h2>13. Governing law</h2>
<p>These Terms are governed by ${lei(L)}.</p>
<h2>14. Contact</h2>
<p>Questions about these Terms: ${email}.</p>`;

  if (pagina === 'termos') return `
<p>Estes Termos de Uso ("Termos") regem o uso do Plummi, incluindo o site plummi.io, a área da conta em app.plummi.io e cada sistema de gestão que criamos para você em <i>seunome</i>.plummi.io (juntos, o "Serviço"). O Plummi é operado por ${emp}, ${registro(L)}, com sede em ${endereco(L)} ("nós"). Ao criar uma conta ou usar o Serviço, você concorda com estes Termos.</p>
<h2>1. O Serviço</h2>
<p>O Plummi cria e opera um sistema de gestão próprio para cada cliente: projetos com etapas e prazos, registro de horas, calendário e entregas, equipe, links para clientes e relatórios. Os planos podem incluir um assistente de IA que responde perguntas sobre os seus próprios dados; a personalização de telas e integrações por IA chega em breve. Cada sistema roda no próprio subdomínio, com banco de dados próprio.</p>
<h2>2. Contas</h2>
<p>Você precisa ter pelo menos 18 anos e usar o Serviço para fins profissionais. Mantenha os dados da conta corretos e as credenciais em segurança. Você é responsável pelas pessoas que convida para o seu sistema e pelo que elas fazem nele.</p>
<h2>3. Teste grátis</h2>
<p>Todo sistema novo começa com 14 dias de teste grátis. Se você não assinar até o fim do teste, o sistema é suspenso; nada é cobrado.</p>
<h2>4. Planos, preços e pagamento</h2>
<p>Os preços estão em plummi.io, em dólares por mês: Plummi US$149 (com a sua própria chave de IA) e Plummi + AI US$199, cada um com 20 usuários e 100 GB incluídos; usuário extra US$5 por mês e armazenamento extra US$1 por mês a cada 100 GB. Pacotes extras de IA custam US$49 cada e valem até o fim do mês em que foram comprados; não acumulam.</p>
<p>As vendas são feitas pela nossa revendedora on-line Creem, que é a Merchant of Record de todos os pedidos. A Creem cuida do pagamento, da cobrança, das faturas e dos impostos sobre vendas, e os termos dela se aplicam à compra. Nós nunca recebemos nem guardamos os dados completos do seu cartão. As assinaturas renovam todo mês até serem canceladas.</p>
<h2>5. Cancelamento</h2>
<p>Você pode cancelar a qualquer momento na área de Administração do seu sistema ou no portal do cliente da Creem. O cancelamento vale no fim do período já pago, e o acesso continua até lá. Valores já pagos não são devolvidos, exceto quando a lei exigir ou quando a política de reembolso da Creem se aplicar. Se você for consumidor no Brasil, pode desistir em até 7 dias da primeira contratação e receber o valor integral de volta (art. 49 do Código de Defesa do Consumidor); escreva para ${email}.</p>
<h2>6. Recursos de IA</h2>
<p>Os recursos de IA trabalham só com texto. Eles usam modelos de IA de terceiros por meio da nossa própria interface; o Plummi é um produto independente, sem vínculo nem endosso dos fornecedores desses modelos. As respostas da IA podem estar incompletas ou erradas: confira informações importantes antes de usá-las. Os planos têm limites mensais de uso de IA, mostrados na Administração. No plano sem IA, você pode conectar a sua própria chave de um fornecedor de IA, e o uso dele também segue os termos desse fornecedor.</p>
<h2>7. Seus dados</h2>
<p>Você mantém todos os direitos sobre os dados que você e a sua equipe colocam no sistema. Você nos autoriza a hospedar, processar e copiar esses dados só para prestar o Serviço. Não vendemos os seus dados e não os usamos para treinar modelos de IA. A <a href="privacidade">Política de Privacidade</a> explica como tratamos dados pessoais.</p>
<h2>8. Uso aceitável</h2>
<p>Você deve seguir a nossa <a href="uso-aceitavel">Política de Uso Aceitável</a>. Ela proíbe, entre outras coisas, conteúdo ilegal, abuso do Serviço e usar a IA para criar conteúdo sexual, explícito ou prejudicial.</p>
<h2>9. Suspensão e exclusão</h2>
<p>Podemos suspender um sistema que descumpra estes Termos ou que esteja sem pagamento. Quando um sistema é apagado a seu pedido, ele fica suspenso por 30 dias, período em que você pode pedir a restauração; depois disso, os dados são apagados de forma definitiva.</p>
<h2>10. Disponibilidade e mudanças</h2>
<p>Trabalhamos para manter o Serviço disponível e seguro, mas não garantimos funcionamento sem interrupções. Podemos melhorar ou mudar funções; se uma mudança reduzir de forma relevante o que você paga, avisaremos antes.</p>
<h2>11. Responsabilidade</h2>
<p>O Serviço é fornecido "no estado em que se encontra". Na medida permitida pela lei, não respondemos por perdas indiretas, e a nossa responsabilidade total por qualquer reclamação fica limitada ao valor pago por você nos 12 meses anteriores.</p>
<h2>12. Mudanças nestes Termos</h2>
<p>Podemos atualizar estes Termos. A nova versão sai publicada aqui com a data e, em mudanças relevantes, avisamos os donos das contas por e-mail antes de valer.</p>
<h2>13. Lei aplicável</h2>
<p>Estes Termos seguem ${lei(L)}.</p>
<h2>14. Contato</h2>
<p>Dúvidas sobre estes Termos: ${email}.</p>`;

  if (pagina === 'privacy') return `
<p>This Privacy Policy explains how ${emp}, ${registro(L)}, ${endereco(L)} ("we"), handles personal data in Plummi (plummi.io, app.plummi.io and the customer systems at <i>name</i>.plummi.io). Contact: ${email}.</p>
<h2>1. Roles</h2>
<p>For account and billing data we are the controller. For the data our customers put into their own systems (for example their team, projects and clients), the customer is the controller and we process that data on their behalf, only to provide the Service. We process personal data under the UK GDPR and the Data Protection Act 2018 and, for people in Brazil, under the LGPD (Law 13,709/2018).</p>
<h2>2. Data we collect</h2>
<ul>
<li><b>Account:</b> name, email, password (stored only as a hash) or Google sign-in identifier, and the company details you give us (name, web address, website, colors and logo).</li>
<li><b>System data:</b> what you and your team enter: users, projects, time records, deliveries, client links and settings.</li>
<li><b>AI usage:</b> the questions sent to the AI assistant and a snapshot of the system data needed to answer them are sent to the AI provider to produce the answer; we keep a usage record (date, model, token counts and estimated cost), not the content.</li>
<li><b>Technical data:</b> IP address and request logs, used for security and troubleshooting.</li>
<li><b>Payments:</b> handled by Creem, our Merchant of Record. We receive the subscription status and purchase records, never full card details.</li>
</ul>
<h2>3. How we use it</h2>
<p>To create and run your system, sign you in, send service emails (access links, invitations, password resets), provide the AI features, bill through Creem, keep the Service secure and comply with the law. We do not sell personal data, do not use it for advertising and do not use it to train AI models.</p>
<h2>4. Service providers</h2>
<ul>
<li>Fly.io: application hosting (São Paulo region).</li>
<li>Neon: databases (AWS São Paulo region).</li>
<li>Postmark: sending service emails.</li>
<li>Cloudflare: DNS and routing of emails to our support address.</li>
<li>GitHub Pages: hosting of the public website.</li>
<li>Google: optional sign-in with Google; web fonts loaded by the pages.</li>
<li>Anthropic: AI models behind the AI features.</li>
<li>Creem: checkout, payments, invoices and taxes (Merchant of Record).</li>
</ul>
<p>Some of these providers process data outside your country. Where required, transfers rely on appropriate safeguards offered by the provider.</p>
<h2>5. Cookies</h2>
<p>We use only cookies that are needed for the Service to work: sign-in session cookies and short-lived security cookies during Google sign-in. We do not use advertising or tracking cookies.</p>
<h2>6. Retention</h2>
<p>Account data is kept while the account is active. When a system is deleted, it stays suspended for 30 days and its data is then permanently deleted. Usage and billing records are kept as long as needed for accounting and legal obligations.</p>
<h2>7. Your rights</h2>
<p>You can ask to access, correct, export or delete your personal data, or object to its use, by writing to ${email}. If your data is inside a customer's system, we will forward the request to that customer. You may also complain to the UK Information Commissioner's Office (ICO) or to the data protection authority of your country.</p>
<h2>8. Security</h2>
<p>Each customer system has its own database and credentials. Connections use HTTPS, passwords are stored as hashes and secrets such as API keys are encrypted.</p>
<h2>9. Children</h2>
<p>The Service is for businesses and is not intended for people under 18.</p>
<h2>10. Changes</h2>
<p>We will publish updates to this policy here with the date and notify account owners of material changes.</p>`;

  if (pagina === 'privacidade') return `
<p>Esta Política de Privacidade explica como ${emp}, ${registro(L)}, com sede em ${endereco(L)} ("nós"), trata dados pessoais no Plummi (plummi.io, app.plummi.io e os sistemas dos clientes em <i>nome</i>.plummi.io). Contato: ${email}.</p>
<h2>1. Papéis</h2>
<p>Para dados de conta e de cobrança, somos o controlador. Para os dados que os clientes colocam nos próprios sistemas (por exemplo, equipe, projetos e clientes deles), o cliente é o controlador e nós tratamos esses dados em nome dele (como operadores, nos termos da LGPD), só para prestar o Serviço. Tratamos dados pessoais conforme o UK GDPR e o Data Protection Act 2018 e, para pessoas no Brasil, conforme a LGPD (Lei 13.709/2018).</p>
<h2>2. Dados que coletamos</h2>
<ul>
<li><b>Conta:</b> nome, e-mail, senha (guardada só como hash) ou o identificador do login com Google, e os dados da empresa que você informa (nome, endereço web, site, cores e logo).</li>
<li><b>Dados do sistema:</b> o que você e a sua equipe registram: usuários, projetos, horas, entregas, links para clientes e configurações.</li>
<li><b>Uso da IA:</b> as perguntas feitas ao assistente e uma fotografia dos dados do sistema necessários para respondê-las são enviadas ao fornecedor de IA para gerar a resposta; guardamos um registro de uso (data, modelo, quantidade de tokens e custo estimado), não o conteúdo.</li>
<li><b>Dados técnicos:</b> endereço IP e registros de acesso, usados para segurança e para resolver problemas.</li>
<li><b>Pagamentos:</b> feitos pela Creem, nossa Merchant of Record. Recebemos a situação da assinatura e os registros de compra, nunca os dados completos do cartão.</li>
</ul>
<h2>3. Para que usamos</h2>
<p>Para criar e operar o seu sistema, fazer o login, enviar e-mails do serviço (links de acesso, convites, redefinição de senha), oferecer os recursos de IA, cobrar pela Creem, manter o Serviço seguro e cumprir a lei. Não vendemos dados pessoais, não os usamos para publicidade e não os usamos para treinar modelos de IA.</p>
<h2>4. Fornecedores</h2>
<ul>
<li>Fly.io: hospedagem das aplicações (região de São Paulo).</li>
<li>Neon: bancos de dados (AWS, região de São Paulo).</li>
<li>Postmark: envio dos e-mails do serviço.</li>
<li>Cloudflare: DNS e encaminhamento dos e-mails do suporte.</li>
<li>GitHub Pages: hospedagem do site público.</li>
<li>Google: login com Google (opcional) e fontes carregadas pelas páginas.</li>
<li>Anthropic: modelos de IA por trás dos recursos de IA.</li>
<li>Creem: checkout, pagamentos, faturas e impostos (Merchant of Record).</li>
</ul>
<p>Alguns desses fornecedores tratam dados fora do seu país. Quando exigido, as transferências seguem as salvaguardas oferecidas pelo fornecedor.</p>
<h2>5. Cookies</h2>
<p>Usamos só os cookies necessários para o Serviço funcionar: o da sessão de login e cookies de segurança de curta duração durante o login com Google. Não usamos cookies de publicidade nem de rastreamento.</p>
<h2>6. Por quanto tempo guardamos</h2>
<p>Os dados da conta ficam guardados enquanto ela estiver ativa. Quando um sistema é apagado, ele fica suspenso por 30 dias e depois os dados são apagados de forma definitiva. Registros de uso e de cobrança ficam o tempo necessário para obrigações contábeis e legais.</p>
<h2>7. Seus direitos</h2>
<p>Você pode pedir acesso, correção, exportação ou exclusão dos seus dados pessoais, ou se opor ao uso deles, escrevendo para ${email}. Se os seus dados estiverem no sistema de um cliente, encaminhamos o pedido a esse cliente. Você também pode reclamar ao Information Commissioner's Office (ICO), a autoridade britânica de proteção de dados, ou à autoridade do seu país (no Brasil, a ANPD).</p>
<h2>8. Segurança</h2>
<p>Cada sistema de cliente tem banco de dados e credenciais próprios. As conexões usam HTTPS, as senhas ficam guardadas como hash e segredos como chaves de API ficam cifrados.</p>
<h2>9. Menores de idade</h2>
<p>O Serviço é para empresas e não se destina a menores de 18 anos.</p>
<h2>10. Mudanças</h2>
<p>As atualizações desta política saem publicadas aqui com a data, e avisamos os donos das contas sobre mudanças relevantes.</p>`;

  if (pagina === 'acceptable-use') return `
<p>This policy applies to everyone who uses Plummi, including the people invited to a customer's system. Breaking it may lead to suspension of the account or system. Report abuse to ${email}.</p>
<h2>You may not use Plummi to:</h2>
<ul>
<li>store, share or process illegal content, or content that infringes others' intellectual property or privacy;</li>
<li>harass, threaten, defraud or discriminate against anyone;</li>
<li>send spam or unsolicited bulk messages;</li>
<li>upload malware or try to access systems, accounts or data that are not yours;</li>
<li>overload, probe or disrupt the Service, or bypass its usage limits, security or billing;</li>
<li>resell or share access to the Service without our written permission.</li>
</ul>
<h2>AI features</h2>
<p>The AI features are text-only business tools. You may not use them to generate, request or distribute sexual, sexually suggestive or explicit content, content involving minors, violent or extremist content, instructions for weapons or other illegal activities, or content designed to deceive or impersonate real people. We may limit or suspend AI access when we detect misuse.</p>`;

  if (pagina === 'uso-aceitavel') return `
<p>Esta política vale para todos que usam o Plummi, inclusive as pessoas convidadas para o sistema de um cliente. Descumpri-la pode levar à suspensão da conta ou do sistema. Denúncias de abuso: ${email}.</p>
<h2>É proibido usar o Plummi para:</h2>
<ul>
<li>guardar, compartilhar ou processar conteúdo ilegal, ou que viole propriedade intelectual ou privacidade de terceiros;</li>
<li>assediar, ameaçar, enganar ou discriminar qualquer pessoa;</li>
<li>enviar spam ou mensagens em massa não solicitadas;</li>
<li>enviar programas maliciosos ou tentar acessar sistemas, contas ou dados que não são seus;</li>
<li>sobrecarregar, sondar ou atrapalhar o Serviço, ou contornar limites de uso, segurança ou cobrança;</li>
<li>revender ou repassar o acesso ao Serviço sem a nossa autorização por escrito.</li>
</ul>
<h2>Recursos de IA</h2>
<p>Os recursos de IA são ferramentas de trabalho, só de texto. É proibido usá-los para gerar, pedir ou distribuir conteúdo sexual, sugestivo ou explícito, conteúdo envolvendo menores, conteúdo violento ou extremista, instruções para armas ou outras atividades ilegais, ou conteúdo feito para enganar ou se passar por pessoas reais. Podemos limitar ou suspender o acesso à IA quando detectarmos mau uso.</p>`;
}

const ROTULOS = {
  en: { voltar: 'Back to plummi.io', atualizado: 'Last updated', outros: 'Terms of Service · Privacy Policy · Acceptable Use', idioma: 'Português' },
  pt: { voltar: 'Voltar para plummi.io', atualizado: 'Atualizado em', outros: 'Termos de Uso · Política de Privacidade · Uso Aceitável', idioma: 'English' },
};

function pagina(nome) {
  const { lang, par, titulo } = PAGINAS[nome];
  const R = ROTULOS[lang];
  const links = lang === 'en'
    ? [['terms', 'Terms of Service'], ['privacy', 'Privacy Policy'], ['acceptable-use', 'Acceptable Use']]
    : [['termos', 'Termos de Uso'], ['privacidade', 'Política de Privacidade'], ['uso-aceitavel', 'Uso Aceitável']];
  const inicio = lang === 'en' ? './' : 'pt/';
  return `<!doctype html>
<html lang="${lang === 'en' ? 'en' : 'pt-BR'}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${titulo} · Plummi</title>
<link rel="canonical" href="https://plummi.io/${nome}">
<link rel="alternate" hreflang="${lang === 'en' ? 'pt-BR' : 'en'}" href="https://plummi.io/${par}">
<link rel="icon" href="icone-plummi.svg">
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600&display=swap" rel="stylesheet">
<style>
:root{--bg:#F7FBFF;--line:rgba(11,27,43,.09);--txt:#0B1B2B;--mut:#5B6B7C;--a:#1E9BF0}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--txt);font-family:'Geist',system-ui,sans-serif;font-size:16px;line-height:1.65;-webkit-font-smoothing:antialiased}
a{color:var(--a)}
.w{max-width:780px;margin:0 auto;padding:0 24px}
nav{display:flex;align-items:center;justify-content:space-between;padding:22px 0;border-bottom:1px solid var(--line)}
nav img{height:38px;display:block}
nav .r{display:flex;gap:16px;font-size:14px}
h1{font-size:34px;font-weight:500;letter-spacing:-.01em;margin:40px 0 6px}
.d{color:var(--mut);font-size:14px;margin:0 0 28px}
h2{font-size:19px;font-weight:600;margin:30px 0 8px}
p,li{color:#22313f}
ul{padding-left:20px}
footer{border-top:1px solid var(--line);margin-top:48px;padding:26px 0 40px;color:var(--mut);font-size:14px;display:flex;flex-wrap:wrap;gap:10px 22px;justify-content:space-between}
footer a{color:var(--mut)}
</style>
</head>
<body><div class="w">
<nav><a href="${inicio}"><img src="logo-plummi.svg" alt="Plummi"></a><div class="r"><a href="${par}" hreflang="${lang === 'en' ? 'pt-BR' : 'en'}">${R.idioma}</a><a href="${inicio}">${R.voltar}</a></div></nav>
<h1>${titulo}</h1>
<p class="d">${R.atualizado} ${ATUALIZADO[lang]}</p>
${corpo(nome).trim()}
<footer><span>${links.map(([h, t]) => `<a href="${h}">${t}</a>`).join(' · ')}</span><span>${email}</span><span>© 2026 Plummi · ${EMPRESA.nome}</span></footer>
</div></body>
</html>
`;
}

for (const nome of Object.keys(PAGINAS)) {
  writeFileSync(join(raiz, `${nome}.html`), pagina(nome));
  console.log(`gerado ${nome}.html`);
}
