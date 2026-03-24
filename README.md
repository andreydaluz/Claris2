# Claris Casa & Clube — Landing Page

Landing page premium e responsiva para venda do empreendimento imobiliário **Claris Casa & Clube**, da CH Barra, localizado no Parque das Rosas, Barra da Tijuca, Rio de Janeiro.

## Stack

- **Next.js 16** (App Router, Static Export)
- **React 19**
- **TypeScript**
- **Tailwind CSS v4**

## Como rodar

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Build para produção

```bash
npm run build
```

Os arquivos estáticos serão gerados na pasta `out/`.

## Estrutura de componentes

```
src/
├── app/
│   ├── globals.css          # Estilos globais + tema Tailwind
│   ├── layout.tsx           # Layout root (fonts, meta)
│   └── page.tsx             # Página principal
├── components/
│   ├── HeroSection.tsx      # Hero full viewport com camadas visuais
│   ├── IntroSection.tsx     # Seção introdutória com cards
│   ├── ConceptSection.tsx   # Casa / Praia / Clube
│   ├── ProductSection.tsx   # Especificações do empreendimento
│   ├── FloorPlansSection.tsx # Plantas interativas com tabs
│   ├── LocationSection.tsx  # Localização + escassez
│   ├── FinalCTASection.tsx  # CTA final com formulário
│   ├── FloatingForm.tsx     # Formulário flutuante (lateral/bottom bar)
│   ├── WhatsAppFloat.tsx    # Botão flutuante de WhatsApp
│   ├── WhatsAppIcon.tsx     # Ícone SVG do WhatsApp
│   └── Footer.tsx           # Rodapé
└── hooks/
    └── useIntersectionObserver.ts  # Hook para animações on-scroll
```

## Placeholders de imagem

As imagens usam SVGs placeholder. Para substituir por imagens reais:

| Placeholder | Localização | Descrição |
|---|---|---|
| `hero-bg.svg` | `/public/images/` | Imagem de fundo da hero (1920x1080) |
| `hero-house.svg` | `/public/images/` | Render da casa em destaque (PNG transparente, ~1400x600) |
| `smoke-overlay.svg` | `/public/images/` | Efeito de fumaça/névoa (PNG transparente, ~1920x400) |
| `concept-casa.svg` | `/public/images/` | Foto para card "Casa" (600x800) |
| `concept-praia.svg` | `/public/images/` | Foto para card "Praia" (600x800) |
| `concept-clube.svg` | `/public/images/` | Foto para card "Clube" (600x800) |
| `product-detail.svg` | `/public/images/` | Foto do empreendimento (800x1000) |
| `planta-3suites.svg` | `/public/images/` | Planta 3 suítes (1000x750) |
| `planta-4suites.svg` | `/public/images/` | Planta 4 suítes (1000x750) |
| `planta-implantacao.svg` | `/public/images/` | Implantação do condomínio (1000x750) |

## Personalização

- **WhatsApp**: Busque `5521999999999` nos componentes e substitua pelo número real
- **Cores**: Edite as variáveis em `globals.css` sob `@theme`
- **Textos**: Todos os textos estão inline nos componentes, fáceis de editar
- **Fontes**: Playfair Display (headings) + Inter (body) via Google Fonts
