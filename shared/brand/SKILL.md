---
name: ibsolution-design-system
description: IBSOLUTION (아이비솔루션) — premium 압구정 IB academy design system. Warm beige + gold palette, quiet medium-weight Pretendard type, Korean-first copy with English program names. Use when designing anything for IBSOLUTION — marketing pages, SNS cards, brochures, emails, student-facing tools.
---

# IBSOLUTION — how to design for this brand

IBSOLUTION is a premium Korean IB (International Baccalaureate) academy in Apgujeong focused on Math and Science. The brand is **warm, quiet, confident, and beige** — never corporate blue, never maximalist, never loud.

## Always do

1. **Start from `colors_and_type.css`** — it has every token. Import it in your `<head>`:
   ```html
   <link rel="stylesheet" href="/colors_and_type.css">
   ```
2. **Use Pretendard** for Korean (already imported by the CSS). Pair with the system sans for English.
3. **Medium weight (500), not bold**, for all headings and buttons. 700 only for the wordmark.
4. **Page backgrounds** should use `var(--gradient-page)` (cream → warm-gray → beige-light, 135°) or plain `--cream-white`.
5. **Accent color is gold only** — `--accent-gold` (`#C9A876`). One accent; no second color.
6. **Section pattern**: title (h2) → `<span class="gold-rule"/>` → optional lead → content. Center-aligned for section heads.
7. **Cards** — solid white (`.ds-card`) or translucent white (`.ds-card-translucent` with backdrop blur) on gradient backgrounds.
8. **Buttons** — primary is `bg-beige-primary` filled; outline is `border-beige-primary` that fills on hover. Color only transitions — no press-scale.
9. **Copy** — Korean body, English program names (`IB Math AA`, `26 Summer`). No ending punctuation on section headings. Use Hanja prefixes (`現)` / `前)` / `賞)` / `學)`) for credentials.
10. **Icons** — lucide-react only, 2px stroke, `currentColor`.

## Never do

- Never use cool tones (blue, purple, teal) — even as accents.
- Never use bold (700+) for body copy or section headings.
- Never add decorative emoji — the only emoji allowed are 🔒 (locked-menu indicator) and ✓ (success checkmark), both functional.
- Never use hard drop shadows. Shadows are warm-tinted and soft (`var(--shadow-md)` default).
- Never invent a second accent color. Gold is the only accent.
- Never set a heading with ending punctuation in Korean.
- Never use a raw photograph without a softening overlay (`var(--gradient-overlay-bottom)` or a translucent card).

## File map

| File | What's in it |
|---|---|
| `README.md` | Brand context, content fundamentals, visual foundations, index |
| `colors_and_type.css` | All tokens + base element styles. One import. |
| `assets/` | Logo (svg + png), four marketing cards (summer/teachers/interior/plan) |
| `preview/` | Design-system tab cards — look here for canonical component examples |
| `ui_kits/website/` | Working React recreation of the marketing homepage |

## When in doubt

- If a visual choice isn't listed here, default to the quietest option that uses existing tokens.
- If copy tone is unclear, read `ui_kits/website/Reviews.jsx` and `Teachers.jsx` — they capture the two extremes (casual student voice vs. formal credentialed voice).
- If you need a component that isn't in `preview/`, ask the user — the brand prefers absence over improvisation.
