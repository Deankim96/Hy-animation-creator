# Website UI kit

Interactive recreation of the IBSOLUTION marketing website — single-page React + Babel prototype that mirrors the structure of `Deankim96/Ibsolution_Website_2`.

## Files

- `index.html` — entry. Loads React 18, Babel, Pretendard, and the component files.
- `Buttons.jsx` — button primitives (primary, outline, gold, ghost).
- `Header.jsx` — sticky top nav with dropdown for learning tools.
- `Hero.jsx` — full-bleed hero with rotating tagline + floating stat card.
- `About.jsx` — two-column "IB SOLUTION 소개" with stats row.
- `Teachers.jsx` — four-up teacher roster cards.
- `Reviews.jsx` — student testimonial grid with star rating.
- `Footer.jsx` — dark beige footer with three columns + contact line.

## How to use

Fork the HTML and swap the section composition inside the `<App>` component. All tokens are in `../../colors_and_type.css`; the kit uses those directly — no inline colors.

## Notes

- This kit covers the marketing surface only. Management-console screens aren't recreated.
- Stats and names/schools in Reviews/Teachers are plausible but invented — replace before shipping anywhere real.
