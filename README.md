# BrightPath Cleaning Co. — Site demonstrativo

> **Projeto fictício.** A BrightPath Cleaning Co. não existe. Este site foi criado pela **LaunchWeb Studio** como peça de portfólio. Ele não tem avaliações, certificações nem prêmios inventados, e todos os contatos são placeholders identificados como demonstração.

Site institucional estático, responsivo e otimizado para uma empresa de limpeza residencial e comercial nos EUA. Feito com **Astro 7**, CSS moderno sem framework e componentes reutilizáveis. Pronto para o **Cloudflare Pages**.

---

## Stack

| Item | Escolha |
| --- | --- |
| Framework | [Astro 7](https://astro.build), saída 100% estática |
| Estilos | CSS puro com design tokens (`src/styles/global.css`) e estilos com escopo por componente |
| Fontes | Fraunces + Inter, hospedadas no próprio site via `@fontsource-variable` (sem Google Fonts) |
| Imagens | Fotos do Unsplash servidas pelo CDN deles, com `srcset`, WebP/AVIF automático, `width`/`height` explícitos e lazy-loading |
| JavaScript | Mínimo: menu mobile, animações ao rolar, filtro e lightbox da galeria, validação do formulário |
| Hospedagem | Cloudflare Pages (`_headers` incluso) |

## Páginas

| Rota | Conteúdo |
| --- | --- |
| `/` | Hero com CTA "Get a Free Quote", apresentação da empresa, serviços, diferenciais, processo, prévia da galeria |
| `/services/` | Residential, Deep, Move-in / Move-out e Commercial Cleaning, com o que está incluído em cada um |
| `/about/` | História fictícia, valores, diferenciais, processo de atendimento |
| `/gallery/` | Galeria com filtros por categoria e lightbox acessível (teclado, swipe e Esc) |
| `/contact/` | Formulário de orçamento (Name, Email, Phone, Service) e contatos fictícios identificados |
| `/404` | Página de erro personalizada |

Também são gerados `sitemap.xml`, `robots.txt`, `site.webmanifest`, favicons e a imagem Open Graph (`og-image.png`, 1200×630).

## Estrutura

```
brightpath-cleaning/
├── public/                 # Arquivos estáticos copiados como estão
│   ├── _headers            # Headers de segurança e cache (Cloudflare Pages)
│   ├── favicon.svg, *.png  # Ícones e imagem Open Graph
│   └── site.webmanifest
├── scripts/
│   ├── generate-assets.mjs # Gera og-image.png e os ícones PNG a partir de SVG
│   └── check-links.mjs     # Verifica links internos e âncoras no build
├── src/
│   ├── components/         # Header, Footer, Logo, Icon, Photo, ServiceCard, QuoteForm, CtaBand…
│   ├── data/               # Conteúdo centralizado: site.ts, services.ts, images.ts, content.ts
│   ├── layouts/BaseLayout.astro  # <head> com SEO, Open Graph, Twitter Card e JSON-LD
│   ├── pages/              # Uma página por rota + sitemap.xml.ts e robots.txt.ts
│   └── styles/global.css   # Design tokens e estilos compartilhados
├── astro.config.mjs
└── .env.example
```

Para trocar textos, serviços, fotos ou contatos, edite os arquivos em `src/data/`. As páginas leem tudo dali.

## Rodando localmente

Requer **Node.js 22.23.4 ou mais recente** (exigência do Astro 7). O build no Cloudflare usa a versão fixada em `.node-version` (22.23.5).

```powershell
npm install
npm run dev          # http://localhost:4321
```

Outros comandos:

```powershell
npm run build        # gera o site em dist/
npm run preview      # serve o dist/ localmente
npm run check:links  # verifica links internos (rode depois do build)
npm run verify       # build + verificação de links
npm run assets       # regenera og-image.png e ícones
```

## Formulário de orçamento

O formulário **não tem backend simulado**. Ele funciona em dois modos:

- **Modo demonstração (padrão):** valida os campos no navegador e mostra uma confirmação que diz claramente que **nada foi enviado nem armazenado**. Nenhuma requisição de rede é feita.
- **Modo real:** defina a variável `PUBLIC_FORM_ENDPOINT` com o endpoint de um serviço de formulários (Formspree, Getform, Basin etc.). O formulário passa a enviar os campos via `POST` (`FormData`, `Accept: application/json`) e mostra mensagens de sucesso ou erro.

```env
# .env (local) ou variável de ambiente no Cloudflare Pages
PUBLIC_FORM_ENDPOINT=https://formspree.io/f/SEU_ID
```

Como a variável é lida no build, refaça o deploy depois de alterá-la. O formulário já inclui um campo honeypot (`_gotcha`) contra spam.

Os botões "Get a Free Quote" da página Services abrem o formulário com o serviço já selecionado (`/contact/?service=deep-cleaning#quote`).

## Deploy no Cloudflare Pages

O site é 100% estático (`output: 'static'`), então **não precisa de adapter** do Cloudflare. O Pages só executa o build e publica a pasta `dist/`. Não é preciso comprar domínio: o Cloudflare fornece um endereço gratuito `*.pages.dev`.

### Configuração do projeto (já incluída)

| Arquivo | Função |
| --- | --- |
| `astro.config.mjs` | Saída estática. A URL do site vem da variável `SITE_URL` |
| `.node-version` | Fixa o Node 22.23.5 no build do Cloudflare (o Astro 7 exige 22.23.4 ou mais recente) |
| `public/_headers` | Headers de segurança e cache longo para `/_astro/*` |
| `src/pages/404.astro` | Gera o `404.html`, que o Pages usa automaticamente |
| `.gitignore` | Exclui `node_modules/`, `dist/`, `.astro/`, `.env*` (exceto `.env.example`) e `.wrangler/` |

### Passo 1: verificar localmente

```powershell
npm ci
npm run verify   # build de produção + verificação de links internos
```

### Passo 2: primeiro commit

Se o Git ainda não tiver seu nome e e-mail configurados:

```powershell
git config --global user.name "Seu Nome"
git config --global user.email "voce@exemplo.com"
```

Depois, dentro da pasta `brightpath-cleaning`:

```powershell
git add .
git status
git commit -m "Initial commit: BrightPath Cleaning Co. demo site"
```

Confira no `git status` que `node_modules/`, `dist/` e `.env` **não** aparecem na lista.

### Passo 3: enviar para o GitHub

1. Crie um repositório **vazio** no GitHub (sem README, sem .gitignore), por exemplo `brightpath-cleaning`. Pode ser privado.
2. Conecte e envie:

```powershell
git remote add origin https://github.com/SEU-USUARIO/brightpath-cleaning.git
git push -u origin main
```

### Passo 4: criar o projeto no Cloudflare Pages

1. No painel do Cloudflare: **Workers & Pages → Create application → Pages → Connect to Git**.
2. Autorize o GitHub e selecione o repositório `brightpath-cleaning`.
3. Preencha:

| Campo | Valor |
| --- | --- |
| Project name | `brightpath-cleaning` (define o endereço `brightpath-cleaning.pages.dev`) |
| Production branch | `main` |
| Framework preset | `Astro` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | *(deixe vazio: o repositório já é a pasta do projeto)* |

4. Em **Environment variables (advanced)**, adicione:

| Variável | Valor | Obrigatória? |
| --- | --- | --- |
| `SITE_URL` | `https://brightpath-cleaning.pages.dev` | Sim (use o endereço real do projeto) |
| `PUBLIC_FORM_ENDPOINT` | *(não adicione)* | Não. Sem ela, o formulário fica em **modo demonstração** |

5. Clique em **Save and Deploy**.

> Se o nome `brightpath-cleaning` já estiver em uso, o Cloudflare gera um endereço com sufixo (ex.: `brightpath-cleaning-abc.pages.dev`). Nesse caso, atualize `SITE_URL` em **Settings → Variables and Secrets** e faça um novo deploy em **Deployments → Retry deployment**.

### Passo 5: conferir o site publicado

- Abra as 5 páginas e o menu mobile.
- Na página Contact, envie o formulário e confirme a mensagem de modo demonstração ("not sent or stored").
- Confira se `/sitemap.xml` e `/robots.txt` usam o endereço correto.
- Rode o Lighthouse (Chrome DevTools) para medir desempenho real.

A partir daí, cada `git push` na branch `main` publica uma nova versão, e outras branches geram URLs de pré-visualização.

### Alternativa: upload direto com Wrangler (sem GitHub)

```powershell
$env:SITE_URL = "https://brightpath-cleaning.pages.dev"
npm run build
npx wrangler login
npx wrangler pages deploy dist --project-name brightpath-cleaning
```

### Domínio próprio (opcional, depois)

Para usar um domínio, vá em **Custom domains** no projeto do Pages e atualize `SITE_URL` para o novo endereço.

## SEO, acessibilidade e desempenho

- `<title>` e meta description únicos por página, URL canônica, Open Graph, Twitter Card, sitemap e robots.
- JSON-LD do tipo `WebSite`. Não foi usado `LocalBusiness` de propósito, para não apresentar uma empresa fictícia como real aos mecanismos de busca.
- HTML semântico, link "Skip to main content", foco visível, `aria-current` na navegação, `aria-expanded` no menu, mensagens de erro ligadas aos campos via `aria-describedby`, regiões `aria-live` e contraste adequado.
- O conteúdo continua visível sem JavaScript. As animações respeitam `prefers-reduced-motion`.
- A imagem principal do hero é pré-carregada com `fetchpriority="high"`. As demais usam lazy-loading com `srcset`. As fontes são self-hosted e todos os assets têm hash para cache imutável.

## Créditos

- Fotografias: [Unsplash](https://unsplash.com/license), usadas como imagens de demonstração. Elas não mostram trabalhos reais.
- Design e desenvolvimento: LaunchWeb Studio.
