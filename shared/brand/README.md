# IBSOLUTION Design System

**IBSOLUTION (아이비솔루션)** is a premium IB (International Baccalaureate) academy located in Apgujeong, Seoul. The academy specializes in Math and Science (이과/이공계) for IB DP1 and DP2 students — Math AA, Physics, Chemistry, and Biology. Instruction is led by 대표원장 김도엽 (Imperial College London Theoretical Physics) and other top-credentialed 대표강사.

The brand sits in the "premium Korean boutique education" category: warm beige, cream, and gold tones; quiet minimal type; polished photography of a small, clean 압구정 learning space; and copy that mixes confident Korean academic vocabulary with crisp English program names (26 Summer, IB Math AA, IB Chemistry HL).

## Sources

This design system was extracted from these user-provided materials:

1. **GitHub repo** — `Deankim96/Ibsolution_Website_2` (private, main branch). Vite + React + Tailwind v4 + shadcn/ui + Radix + Framer Motion + lucide-react. The entire color palette, hero/about/teachers/reviews/footer sections, and semantic color classes (`beige-primary`, `accent-gold`, etc.) come from this codebase.
   - Original Figma: https://www.figma.com/design/nQhGWjiOwWiNQmOB6ogmTX/IBSOLUTION-웹사이트
2. **Uploaded marketing assets** — four square marketing cards (`111.png` 26 Summer cover, `222.png` teacher roster, `444.png` interior photography, `555.png` plan flow) + the academy logo (학원 로고). These were produced for the academy's SNS/blog/KakaoTalk channel.
3. **333.pdf** — a brochure-style PDF (not used directly for visual tokens).

> Note: `333.pdf` was included in the upload bundle but was not used to derive visual foundations — the website codebase provides an authoritative color/type system, and the four PNG marketing cards provide all brand imagery cues we need.

## Products represented

The academy's digital surfaces are a single product, split into several user-facing surface areas inside one React app:

- **Marketing website** — home, academy intro, teachers / teacher portfolio, reviews, blog, enrollment, footer. Public-facing.
- **IB study tools** — IB Subject Selector, IB Grade Management, IA/EE Management, Question Bank, Detailed IB Diagnosis. Gated tools for prospective/current students.
- **Management console** — dashboard, student management, classes, attendance, assignments, consulting framework, reports. For staff (separate Vercel app at `ib-solution-manager.vercel.app`).

This design system covers the **marketing website** surface in depth. The management console shares tokens but has not been recreated here — flag this if you need staff-console UI.

## Content fundamentals

IBSOLUTION's copy is **bilingual by design** — Korean body with English program/technical terms inlined. The voice is warm-confident, not salesy. No emoji except for occasional 🔒 lock indicators in gated-menu states; icons come from lucide-react.

### Casing & punctuation

- Section headings in Korean use no ending punctuation: `IB SOLUTION 소개`, `전문 강사진`, `IB SOLUTION 특강 수강생들의 수업 만족 후기`.
- Program names are uppercase English with a space: `IB SOLUTION`, `26 Summer`, `IB DP 1 / DP2`, `Math AA / Physics / Chemistry / Biology`.
- Korean subject names are written naturally: `수학·물리`, `화학`, `생물` (middle-dot `·` separates paired subjects).
- Schedules use Korean date format: `6/15 - 7/11`, `8월 24일 ~ 10월 9일`, `1차 기간 / 2차 기간`.
- Credentials are bracketed with subject: `(Imperial College London 이론물리학과)`, `(University College London 생화학과)`.

### Voice examples (pulled from site copy)

- Hero tagline rotation: `월드 탑 클래스 강사진` / `Imperial College London, Princeton, UCL 출신 강사진` / `품격있는 프리미엄 교육과 완벽한 학습 환경`
- About promise: `"모든 학생이 자신의 목표를 달성할 수 있도록 최선을 다해 지원하겠습니다."` — quoted "our promise"
- Review tone (casual Korean student voice with `ㅎㅎ`, `~`, `!`): `진짜 IB 수학이 어려웠는데 선생님이 개념부터 차근차근 설명해주셔서 이해가 쏙쏙 들어요! AA 7점 목표로 열심히 하고 있어요 ㅎㅎ`
- Teacher intros: `압구정 IB 원탑 강사, 시작부터 끝까지 수학·물리는 김도엽 대표원장`
- Credentials pattern: `現) IBSOLUTION 수학·물리 대표강사` / `前) 얼라이언스/로얄/아이비랩 수학·물리 대표강사` / `賞) 멘사 국제 회원 (전세계 상위 1%)` — Hanja markers (`現`/`前`/`賞`/`學`) prefix each role.

### Pronouns & address

- Korean honorific `여러분의 꿈을 현실로 만들어 드립니다` — addresses students/parents respectfully, never casually.
- English UI uses neutral labels: `Premium IB Education`, `로그인`, `대시보드`, `수강 신청하기`.

### Emoji & icon policy

- **No decorative emoji** in the marketing site. A single 🔒 is used functionally to mark login-gated menu items. A single ✓ appears in hero "success" badges. The occasional `ㅎㅎ` in reviews is student voice, not brand voice.
- **lucide-react** icons everywhere: `Menu`, `X`, `ChevronDown`, `BookOpen`, `Calculator`, `PenTool`, `Users`, `MessageSquare`, `LogOut`, `User`, `BarChart3`, `GraduationCap`, `ClipboardCheck`, `FileText`, `TrendingUp`, `UserCheck`, `LayoutDashboard`, `Award`, `Star`, `MapPin`, `Phone`, `Mail`, `Clock`, `CheckCircle`.

## Visual foundations

### Colors

A single warm beige palette — one primary, one accent (gold), and ~5 neutrals. No cool tones. No purple/blue gradients.

| Token | Hex | Role |
|---|---|---|
| `--cream-white` | `#FDF8F3` | Page background, cards |
| `--warm-gray` | `#F5F2ED` | Mid-tone band (gradients) |
| `--beige-light` | `#E8DCC6` | Borders, chips, soft fills |
| `--beige-secondary` | `#B8A082` | Footer accents |
| `--beige-primary` | `#8A7968` | Primary buttons, muted titles |
| `--beige-dark` | `#6B5B4F` | Headings, body text, dark footer bg |
| `--accent-gold` | `#C9A876` | The one accent — stat numbers, gold rule, active state |

The page's signature background is `linear-gradient(135deg, cream-white, warm-gray, beige-light)`. Almost every major section uses it.

### Type

- **Family:** There are no custom webfonts in the repo — it uses the browser/system stack. For Korean we fall back to **Pretendard** (via jsDelivr CDN), which is the de-facto modern Korean sans. *Flag: if the brand has a preferred Korean webfont, please provide `.woff2` files to drop into `fonts/`.*
- **Weight:** Headings are **medium (500)**, not bold. Buttons and labels are also medium. Body is normal (400). This "quiet" weight is a strong brand cue — avoid 700/800 for headings.
- **Base size:** `14px` (shadcn default — pulled from `globals.css`).
- **Scale:** Tailwind's scale, used conservatively. Hero H1 is `4xl`/`5xl`, section H2 is `3xl`/`4xl`, body is `base`/`lg`.
- **Letter spacing:** small display tweaks — headings `-0.01em` to `-0.005em`; English eyebrows get `tracking-wider uppercase` (`Premium IB Education`).

### Spacing & layout

- Section vertical rhythm: `py-20` (5rem) is the default. Mobile: `py-16`.
- Page max-width: `max-w-7xl` (1280px) centered with `px-4 sm:px-6 lg:px-8`.
- Gap defaults: `gap-6` for card grids, `gap-8` to `gap-12` for two-column hero/about layouts.

### Backgrounds & imagery

- **Full-bleed hero** with a translucent image layer (`opacity-30` image + two gradient overlays). Never a raw photograph on its own — always wrapped and softened.
- **Photography style:** warm, neutral, natural light, white + light wood interiors. Headshots are front-lit neutral backgrounds. Marketing composites use a soft cream paper texture with subtle dashed-circle Islamic-style motifs on dark bands.
- **No illustrations, no hand-drawn imagery, no stock gradients.** Just photography + type.
- **Backdrops** use `backdrop-blur-sm` with `bg-white/30` → `bg-white/70` for floating cards on hero/image sections.

### Corner radii

- Inputs / small buttons: `rounded-md` (~10px).
- Chips / pills / avatars: `rounded-full`.
- Cards, dropdowns, modals: `rounded-xl` (16px).
- Hero imagery / oversized panels: `rounded-2xl` (20px).

### Shadows

Soft, warm-tinted, never blue-gray. `shadow-md` is default for cards; `shadow-lg` for hero image frame; `shadow-xl` on hover. Interactive hover adds `0 20px 40px rgba(138, 121, 104, 0.15)` — beige-tinted.

### Animations

- **Entrance:** fade-in + upward 20px translate, 0.6s, `ease-out`. Staggered `0.1–0.2s` child delays in Framer Motion `containerVariants`.
- **Hover:** cards lift (`y: -8`, `scale: 1.02`), with beige-tinted shadow. Badge chips scale `1.1`.
- **Icon entrance:** spring `rotate: -180 → 0` + `scale: 0 → 1`, stiffness 200. Used for checkmarks and Award/BookOpen icons.
- **Text rotation** in hero: 3-second interval, opacity cross-fade + 4px translate, `700ms ease-in-out`.
- **Buttons:** `transition-colors duration-200` only — no scale/shrink on press.

### Hover & press states

- **Link / nav text:** hover switches color to `accent-gold` (`text-beige-dark hover:text-accent-gold transition-colors duration-200`).
- **Primary button:** `bg-beige-primary hover:bg-beige-dark` (darken). Text stays white.
- **Outline button:** `border-beige-primary text-beige-primary hover:bg-beige-primary hover:text-white` (fill on hover).
- **Card:** opacity-up or translucent-up on hover (`bg-white/30 hover:bg-white/40`).
- **No press-down scale.** Buttons are static on active; only color changes.

### Borders

- Almost always `border-beige-light` or `border-beige-light/30`/`/50`. Rarely neutral gray.
- Dividers on the dark footer: `border-white/20`.

### Transparency & blur

- `bg-white/70 backdrop-blur-sm` is the "floating info card" pattern — used on the hero for the `1,000+ 수강생` callout and on Review cards.
- Header is `bg-cream-white/95 backdrop-blur-sm` — sticky, slightly translucent.
- Dropdowns and toasts are solid white with soft beige borders — no blur.

### Layout rules

- Header is `sticky top-0 z-50`.
- Hero is a two-column grid with text left, image right (stacked on mobile).
- Section headings are always left-aligned *inside* the grid, but *centered* as a section lead ("title + lead + gold rule").
- Stat triplets are centered with `text-2xl text-accent-gold` numbers over `text-sm text-beige-dark/70` labels.

## Iconography

See `## Iconography` note below — documented further inline here.

- **Library:** `lucide-react` (version 0.487.0). Stroke icons, 1.5–2px stroke, rounded caps. Always sized via Tailwind (`w-4 h-4` in nav, `w-5 h-5` inline with labels, `w-12 h-12` for hero stat icons).
- **Color:** icons inherit `text-*` — `text-beige-primary` for neutral, `text-accent-gold` for emphasis, `text-beige-secondary` for footer.
- **SVG assets:** the logo is an open-book icon with "I" and "B" letters on the spread pages and `SOLUTION` wordmark beneath. See `assets/ibsolution-logo.svg` (redrawn) and `assets/ibsolution-logo.png` (cropped from the original marketing image — *flag: a clean logo file would be better, please provide the original`.png` if possible*).
- **No icon font, no custom sprite, no decorative emoji.** If an icon isn't in lucide, don't add it — write a short Korean label instead.

## Index — what's in this folder

```
README.md                ← this file
SKILL.md                 ← Agent-Skills-compatible skill manifest
colors_and_type.css      ← all tokens + base element styles (single source of truth)

assets/
  ibsolution-logo.png      ← primary logo (cropped from brand photo; see flag above)
  ibsolution-logo.svg      ← redrawn SVG fallback
  marketing-summer.png     ← 26 Summer cover (from 111.png)
  marketing-teachers.png   ← teacher roster card (from 222.png)
  marketing-interior.png   ← academy interior quad (from 444.png)
  marketing-plan.png       ← membership plan flow (from 555.png)

preview/                 ← Design System tab cards
  colors-*.html
  type-*.html
  spacing-*.html
  components-*.html
  brand-*.html

ui_kits/
  website/
    README.md
    index.html             ← interactive homepage recreation
    Header.jsx
    Hero.jsx
    About.jsx
    Reviews.jsx
    Teachers.jsx
    Footer.jsx
    Buttons.jsx            ← primitive components

fonts/                   ← (empty — Pretendard is loaded via CDN)
```

## Caveats / things to verify

- **No logo source file** was accessible (the upload with a Korean filename was not readable by the tools). I cropped a version from the interior marketing image and redrew a clean SVG. Please provide the original logo PNG/SVG.
- **No custom webfonts** ship with the codebase. Pretendard is substituted for Korean. If the brand has an approved Korean face (e.g. SUIT, SUITE, 산돌 Pretty), drop the files in `fonts/` and swap the `@import` in `colors_and_type.css`.
- **Management console UI** is referenced in App.tsx but not recreated — happy to do so if needed.
- **Deck system** was not given, so `slides/` is not created.
