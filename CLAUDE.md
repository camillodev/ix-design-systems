# ix-design-systems — Claude Instructions

## Projeto
Extrator de design systems de SaaS via Playwright + preview Storybook com shadcn/Tailwind.

## Regras
- Sem Co-Authored-By em commits
- Branch sempre `feature/`, `fix/`, `chore/` a partir de main
- Sem ferramentas pagas — tudo npm open source
- Output de temas sempre em CSS vars HSL (formato shadcn)
- Componentes shadcn sao copias locais em `components/ui/`

## Abordagem de Extracao
A maioria dos SaaS NAO usa CSS custom properties. O extrator deve:
1. Usar computed styles (getComputedStyle) de elementos semanticos
2. Clusterizar cores por frequencia para inferir roles (primary, muted, etc.)
3. Mapear por contraste (foreground escuro = tema claro, foreground claro = tema escuro)
4. Extrair typography, shadows, border-radius, spacing de elementos reais

## Storybook
- Stories em `src/stories/`
- Paginas em `src/stories/pages/` — layouts completos (Dashboard, Menu, Tables, Login)
- Primitivas em `src/stories/primitives/` — tokens isolados
- ThemeSwitcher carrega CSS do tema via import dinamico

## Comandos
```bash
npm run extract -- <url> --name <nome>   # extrair tema
npm run storybook                         # preview
```
