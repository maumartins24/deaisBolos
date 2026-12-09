# Design System

<!-- impeccable:design-schema 1 -->

## Mode

Persuade — the visitor decides and acts. Landing page + catalog + checkout-by-WhatsApp.

## Color Strategy

Committed — rosa pastel carries 30-60% of the surface as the committed color, with creme ground and neutral text. One saturated color carries the surface; fields own whole regions, not accents scattered over neutral ground.

## Palette

| Role | Token | Value | Usage |
|------|-------|-------|-------|
| Background | creme-100 | #fff0f5 | Page ground |
| Surface | white | #ffffff | Cards, panels |
| Primary | rosa-200 | #f8d5e1 | Buttons, badges, regions |
| Primary Hover | rosa-300 | #f0b8c9 | Button hover |
| Accent | rosa-500 | #d4a5b8 | Links, secondary actions, outlines |
| Text | rosa-900 | #6e414f | Headings, body |
| Muted | rosa-600 | #c17a8f | Secondary text, captions |
| Border | rosa-100 | #fce7ed | Borders, dividers |
| Shadow | shadow-soft | 0 4px 20px rgba(212,165,184,0.12) | Cards, elevated surfaces |

No gray text on colored surfaces. Secondary text is tinted from the foreground hue.

## Typography

- **Display/títulos:** DM Sans (variable), weight 500-700, tracking -0.04em, max 6rem
- **Corpo/UI:** Inter (variable), weight 400-600, body measure 65-75ch
- **Logotipo/assinatura:** Great Vibes, cursive, display only

## Components

- **Buttons:** rounded-2xl, font-medium, shadow-soft, active:scale-95, transition-all duration-300
  - rosa variant: bg-rosa-500 text-white hover:bg-rosa-600 shadow-soft shadow-rosa-500/30
  - outline variant: border border-rosa-200 bg-white hover:bg-rosa-50 text-rosa-900
- **Cards:** rounded-[2rem], border border-rosa-100, bg-white, shadow-soft, hover:shadow-medium
  - Cards are containers only; never nested cards; never icon+heading+text as page structure
- **Inputs:** rounded-2xl, border border-rosa-200, bg-white, focus:ring-2 focus:ring-rosa-400
- **No kicker/eyebrow above headings.** The heading carries its own weight.
- **No gradient text.** Emphasis from weight or size.
- **No emoji as icon system.** Icons from lucide-react, consistent stroke and weight.
- **No gradient text, glass as decoration, one-sided borders, hard offset shadows, sparklines, monospace-as-costume.**

## Motion

One authored moment per page, exponential ease-out from an already-visible default. Not scattered effects, not one identical entrance on every section.

## States

hover, disabled, loading, error, empty. Real content, working controls, responsive composition, keyboard focus.

## Browser Surfaces

Text selection, caret, focus rings, underline offset, tabular numerals — themed from the palette.

## Copy

Product's own language (pt-BR). Controls name their action. Errors name the problem and recovery.

## Constraints

- Preserve all product truth from PRODUCT.md
- WhatsApp number: 5511994246819 (example from brief, to confirm)
- Default lead time: 7 dias úteis
- No commercial claims invented; prices and customers are real or labeled synthetic