# PsiHub

Plataforma SaaS para psicólogos brasileiros — marketplace, agenda, prontuário SOAP, IA no WhatsApp, pagamentos, cursos, Instagram e website builder em um só lugar.

## Stack

- **Next.js 14** (App Router, JavaScript)
- **Tailwind CSS** com design system próprio (roxo `#6b46c1`, lilás, pêssego)
- **Material Symbols** + **Inter**
- Dados mockados em memória (`lib/mock.js`) — protótipo navegável

## Rodar localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Deploy

Deploy automático na Vercel a cada `git push` para `main`.

## Estrutura

- `app/` — páginas (App Router)
  - `(landing, login, signup, marketplace)` — públicas
  - `app/*` — painel do psicólogo (10 módulos)
- `components/` — `Sidebar`, `TopBar`, `Charts`, `Logo`, `Icon`
- `lib/mock.js` — dados de demo
