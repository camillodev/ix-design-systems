# ix-design-systems — Agent Context

## Objetivo
Extrair design systems completos de SaaS (Spotify, Linear, Vercel, Stripe, etc.) via Playwright headless, converter em temas shadcn/Tailwind, e navegar entre eles via Storybook.

## Problema Atual
O extrator v1 depende de CSS custom properties (`:root { --var }`) mas a maioria dos SaaS nao usa isso — Spotify tem apenas 1 CSS var. As cores, tipografia, shadows e radius estao em computed styles aplicados diretamente nos elementos.

## Arquitetura

```
URL do SaaS
    |
    v
Playwright (headless) → navega na pagina
    |
    v
Semantic Extractor (JS injetado no DOM)
    |-- mapeia elementos por role semantico (nav, hero, cards, buttons, inputs)
    |-- extrai computed styles de cada role
    |-- agrupa cores por frequencia e contraste
    |-- identifica paleta primary/secondary/accent/muted/destructive
    v
Token Generator
    |-- tokens.json (dados brutos)
    |-- globals.css (CSS vars formato shadcn)
    |-- tailwind.extend.json (extensoes de tema)
    |-- metadata.json (proveniencia)
    v
Storybook (preview)
    |-- ThemeSwitcher (dropdown troca tema)
    |-- Pages: Dashboard, Sidebar/Menu, Content+Tables, Login
    |-- Primitives: Colors, Typography, Shadows, Radius
```

## Estrutura de Arquivos

```
scripts/
  extract-design-system.js   # script principal Playwright
src/
  themes/{nome}/              # temas extraidos (spotify/, linear/, etc.)
    tokens.json
    globals.css
    metadata.json
  stories/
    pages/                    # stories de paginas completas
      Dashboard.stories.tsx
      SidebarMenu.stories.tsx
      ContentTables.stories.tsx
      Login.stories.tsx
    primitives/               # stories de tokens
      ColorPalette.stories.tsx
      Typography.stories.tsx
      Shadows.stories.tsx
      BorderRadius.stories.tsx
    ThemeSwitcher.stories.tsx  # troca tema ao vivo
components/
  ui/                         # shadcn components (button, card, input, badge, table, etc.)
lib/
  utils.ts                    # cn() helper
```

## Stack (100% free)
- Playwright (npm) — navegacao headless
- Storybook 8 — preview
- shadcn/ui — componentes base
- Tailwind CSS 3 — styling
- Vite — build

## Fases

### Fase 1: Extrator Semantico (ATUAL)
Reescrever `extract-design-system.js` com abordagem semantica:
1. Mapear elementos por role (nav, button, input, heading, card, link)
2. Extrair computed styles completos (bg, color, font, border, shadow, radius)
3. Clusterizar cores por frequencia → inferir primary, secondary, accent, muted, destructive
4. Gerar CSS vars no formato shadcn HSL

### Fase 2: Pages Stories
Criar 4 stories de paginas completas que usam os temas:
- Dashboard (stats cards, sidebar, charts area)
- Sidebar/Menu (nav items, icons, active state)
- Content + Tables (data table, filters, pagination)
- Login (form, branding, CTA)

### Fase 3: Primitives Stories
Stories individuais para cada token:
- Paleta de cores com swatches
- Escala tipografica
- Catálogo de shadows
- Catálogo de border-radius

### Fase 4: Multi-page Extraction
Navegar em multiplas paginas do mesmo SaaS para capturar mais tokens.

## Constraints
- Zero ferramentas pagas
- Extrair apenas paginas publicas
- Nao extrair assets (logos, icons) — apenas tokens de estilo
- Output sempre compativel com shadcn CSS vars (formato HSL)
