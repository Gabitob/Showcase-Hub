# Handoff: Corporativo Tech — MOTTA Labs

## Context

Continue the refinement requested for the **Corporativo Tech** template in Showcase Hub. The active baseline when this work began was commit `6a30a9d` (`Reimaginacao Corporativo Tech`) on `main`. Do not commit, push, merge, or modify other templates without authorization.

The implementation changes are limited to these three source files:

- `src/config/templates.ts` — restore only Corporativo Tech's four palettes to their pre-`6a30a9d` values.
- `src/templates/corporativo-tech/CorporativoTechTemplate.tsx`
- `src/templates/corporativo-tech/CorporativoTechTemplate.css`

This handoff is saved as `HANDOFF-CORPORATIVO-TECH-MOTTA-LABS.md`. `git diff --check` passes. No shared component or other template was modified.

## Work already done

- Restored all eight color tokens in each of the four original palettes; palette IDs, names, template associations, and theme-selection logic are unchanged.
- Refined the existing dark hero and integrated dashboard composition. The palette's `secondary`/`onSecondary` values drive the dark hero and dashboard; `bg`, `surface`, `text`, `border`, and `primary` continue to drive the surrounding light sections and accents.
- Removed fictitious values (`+24,8%`, `96%`, `12/12`, `99,98%`) and replaced them with abstract, explicitly illustrative visuals and neutral labels.
- Replaced the indicators section's operational metric names with three technology pillars and descriptions.
- Added distinct CSS/SVG-style illustrations for integration, automation, and data. Refined the platform into an illustrative architecture diagram and the three use cases into separate visual scenarios. Each case still says it is illustrative and has no real client associated.
- Preserved MOTTA Labs, route `/modelos/corporativo-tech`, navigation anchors, calls to action, WhatsApp integration, `TemplateFrame`, toolbar, palette selection, and reduced-motion handling.
- No photos or external images were added; all illustrations are native CSS/SVG/HTML, so there are no image references to centralize.
- Searches found no `Nexora` or the removed fictitious metrics in the template.

## Exact original palette values

| Palette | primary | secondary | bg | surface | text | border | onPrimary | onSecondary |
|---|---|---|---|---|---|---|---|---|
| `tech-azul-plataforma` — Azul Plataforma | `#1E40AF` | `#0F172A` | `#F8FAFC` | `#FFFFFF` | `#0F172A` | `#1E40AF` | `#FFFFFF` | `#FFFFFF` |
| `tech-grafite-ciano` — Grafite/Ciano | `#155E75` | `#164E63` | `#F0F9FF` | `#FFFFFF` | `#083344` | `#155E75` | `#FFFFFF` | `#FFFFFF` |
| `tech-violeta-software` — Violeta Software | `#5B21B6` | `#4C1D95` | `#F5F3FF` | `#FFFFFF` | `#2E1065` | `#5B21B6` | `#FFFFFF` | `#FFFFFF` |
| `tech-verde-seguranca` — Verde Segurança | `#14532D` | `#166534` | `#F0FDF4` | `#FFFFFF` | `#052E16` | `#14532D` | `#FFFFFF` | `#FFFFFF` |

These were read from `git show 6a30a9d^:src/config/templates.ts`; do not change them.

## Validation already completed

- `npm run build` — passed after the latest code changes.
- `npm run lint` — passed after the latest code changes.
- `git diff --check` — passed.
- Browser checks at desktop (1440), notebook (1280), tablet (768), large phone (430), and small phone (320): no horizontal overflow inside the template; dashboard stayed within the template; all in-template hash links resolved; primary actions had 48px height.
- Runtime checks confirmed all four palette values, expected route, MOTTA Labs text, WhatsApp URL, three solution cards, three pillars, three use cases, and the per-scenario disclaimer.
- Keyboard Tab reached an in-template link with a visible 2px focus outline. `prefers-reduced-motion: reduce` matched and reduced link transition duration to `0.00001s`.
- Desktop and mobile screenshots were captured, visually inspected, and removed from the original machine's temporary directory; no screenshot assets are part of the change.

## Remaining before calling this fully complete

1. Recheck `git status` and review the current diffs before editing; preserve the three existing changes.
2. Finish visual review of the lower page (especially all pillars, use-case scenarios, and contact) and, if practical, inspect the four palette appearances. A later lower-page screenshot capture stalled; do not treat that capture as successful.
3. If any visual edits are made, rerun `npm run build`, `npm run lint`, and `git diff --check`.
4. Reconfirm the implementation scope remains limited to the three source files above (plus this requested handoff document) and that no `Nexora` or fictitious metric values remain.

An existing Vite server was available at `http://localhost:5173/Showcase-Hub/` during validation. An attempt to start another instance failed because that project server already held Vite's lock. The task-owned headless Chrome process and temporary profile were cleaned up.
