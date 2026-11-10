# Design system

The visual identity combines AWS-derived white and charcoal surfaces, precise rules, blue links, and soft gradient accents. The palette was applied on 9 November 2026 (Asia/Karachi), using the dated [AWS color reference](aws-color-reference.html). Product workflows provide the visual substance. Manrope’s open shapes and moderate weights make both editorial headings and interface text feel considered.

## Color tokens

Defined in `src/app/globals.css` using Tailwind v4 `@theme inline`.

| Token            | Value     | Use                                      |
| ---------------- | --------- | ---------------------------------------- |
| `paper`          | `#FFFFFF` | Main canvas and navigation               |
| `ink`            | `#161D26` | Headings and primary button backgrounds   |
| `body`           | `#232B37` | Body copy and navigation labels           |
| `object`         | `#F3F3F7` | Neutral cards and supporting surfaces     |
| `object-hover`   | `#EBEBF0` | Neutral hover surfaces                    |
| `object-active`  | `#DEDEE3` | Neutral active surfaces                   |
| `muted`          | `#72747E` | Secondary supporting text                 |
| `line`           | `#CCCCD1` | Neutral rules and boundaries              |
| `brand` / `blue` | `#006CE0` | Links, focus, and workforce accents        |
| `blue-soft`      | `#D1F1FF` | Workforce/blue supporting surfaces        |
| `green`          | `#00802F` | Practice operations and completion        |
| `green-soft`     | `#D9FFD6` | Practice supporting surfaces              |
| `amber`          | `#D14600` | Readiness and contextual dependency notes |
| `amber-soft`     | `#FFE8BD` | Amber supporting surfaces                 |
| `coral`          | `#6842FF` | Existing AI/automation accent alias, now violet |
| `coral-soft`     | `#D2CCFF` | AI supporting surfaces                    |

The closing CTA and footer use dark `#0F141A`, with white headings. Footer body text uses `#F9F9FB`; supporting CTA copy uses white at 75% opacity. Footer supporting text and column links use `#A4A4AD`, links become white on hover, and dividers use `#424650`. Primary buttons are charcoal with white text; light buttons invert these colors on dark sections. Secondary buttons use white with a dark `#0F141A` border. Text actions use blue and darken to `#003B8F` on hover.

The homepage hero uses `--gradient-hero`: `linear-gradient(96deg, #FFC0AD 0%, #F8C7FF 37.79%, #D2CCFF 75.81%, #C2D1FF 100%)`. A radial overlay fades from transparent at the top to white at 75%: `radial-gradient(100% 140% at 60% -10%, transparent 0%, #FFFFFF 75%)`. Primary button hover glows use `--gradient-glow`: `linear-gradient(96deg, #AD5CFF 0%, #0099FF 48.96%, #99F7FF 100%)`, with a 0.3-second transition.

Supporting colors distinguish domains; status always has text, so color is never the only signal. Miniature product illustrations use additional researched palette tints. These illustrations have text alternatives and synthetic data. The reference HTML preserves the dated research evidence and includes a local implementation status note. Small text on tinted surfaces uses body ink; links on object surfaces use #003B8F for contrast.

## Type and space

Manrope is self-hosted through `next/font/local`, weight range 200–800, `display: swap`. Main headings use moderate 550–600 weights and controlled negative tracking. `page-title`, `section-title`, `lead`, and `eyebrow` provide shared hierarchy. Mobile customer-facing copy and controls stay readable independently of miniature interface illustrations.

The content container is capped at 1200px. Gutters decrease from 56px to 36px to 20px. Primary section spacing is 104px on desktop and 62px on mobile. Interfaces and sections use simple 6–16px radii, neutral borders, restrained shadows, and product-colored surfaces. Action buttons use a 40px pill radius. Typography, layout, and content retain their existing structure.

## Components

- `ButtonLink`: consistent primary, secondary, and light action variants. Explicit external state adds new-tab semantics.
- `Eyebrow`, `SectionHeading`, `FinalCTA`: shared editorial and conversion patterns.
- `SiteHeader`: Radix product dropdown and mobile dialog with keyboard/focus support.
- `HeroBackground`: decorative animated gradient with hidden-tab suspension and reduced-motion handling; content remains a separate layer.
- `CpmsDashboard`, `WorkforcePreview`, `AutomationPreview`: static, accessible HTML/CSS conceptual illustrations.
- `ProductDemo`: tabbed sample workflows, CPMS completion, reset, play/pause/replay, and a contained scripted pointer. Pointer never affects the real cursor.
- `WorkflowComparison`: keyboard-operable before/after buttons with text equivalents.
- `ContactForm`: React Hook Form and shared Zod validation, configured delivery status, CPMS-dependent fields, failure preservation, acknowledged success.

## Motion

The homepage background uses the verified AWS shared gradient treatment: a 96-degree gradient at `background-size: 400% 400%`, panning over a 12-second `ease` loop. `hero-gradient-pan` moves from `background-position: 0% 50%` at 0%, to `100% 50%` at 50%, and back to `0% 50%` at 100%. It moves the gradient rather than cycling fixed page colors. This behavior was verified on linked AWS pages and in shared component source; the research did not verify the personalized AWS homepage hero itself.

`HeroBackground` supplies Persevere Precision additions: automatic suspension while the document is hidden and live reduced-motion preference handling. Under `prefers-reduced-motion: reduce`, the background has no animation and rests at `50% 50%`. The decorative layer is excluded from the accessibility tree.

Other scripted motion remains in client components. Headline words reveal without changing layout; the full semantic heading is stable. Count-ups use established product counts. Reveals stay server-visible and never gate access to content. Tours start only by request; reduced motion removes the moving pointer. CSS respects `prefers-reduced-motion` globally. The product demo does not autoplay.

## Logo assets

`pp-monogram.svg` and `pp-monogram-white.svg` preserve the interlocking PP idea of the supplied logo. The standard monogram uses the current `#006CE0` blue; the white version supports the dark footer. Transparent vector paths remove the large black raster background and stay sharp at any display density. The web lockup pairs the compact monogram with a live-text wordmark. The tagline is retained where it is readable, rather than embedded into a small image. Both SVGs are under 1 KB.
