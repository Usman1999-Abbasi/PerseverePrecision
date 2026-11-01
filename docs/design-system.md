# Design system

The visual identity combines warm paper, precise rules, charcoal typography, and a clear blue. Product workflows provide the visual substance. Manrope’s open shapes and moderate weights make both editorial headings and interface text feel considered.

## Color tokens

Defined in `src/app/globals.css` using Tailwind v4 `@theme inline`.

| Token            | Value     | Use                                      |
| ---------------- | --------- | ---------------------------------------- |
| `paper`          | `#FAFAF7` | Main canvas                              |
| `ink`            | `#202724` | Primary text                             |
| `muted`          | `#626963` | Supporting readable text                 |
| `line`           | `#E1E5DF` | Neutral rules, boundaries                |
| `brand` / `blue` | `#2458E8` | Primary actions, focus, workforce accent |
| `blue-soft`      | `#EDF2FF` | Workforce/blue supporting surfaces       |
| `green`          | `#287252` | Practice operations and completion       |
| `green-soft`     | `#E9F3E9` | Practice supporting surfaces             |
| `amber`          | `#8A6418` | Readiness, contextual dependency notes   |
| `amber-soft`     | `#FFF3D7` | Amber supporting surfaces                |
| `coral`          | `#AF4F3B` | AI and automation                        |
| `coral-soft`     | `#FBECE5` | AI supporting surfaces                   |

Dark forest `#244D3D` anchors the closing CTA. Supporting colors distinguish domains; status always has text, so color is never the only signal. Miniature product illustrations use additional subdued tints. These illustrations have text alternatives and synthetic data.

## Type and space

Manrope is self-hosted through `next/font/local`, weight range 200–800, `display: swap`. Main headings use moderate 550–600 weights and controlled negative tracking. `page-title`, `section-title`, `lead`, and `eyebrow` provide shared hierarchy. Mobile customer-facing copy and controls stay readable independently of miniature interface illustrations.

The content container is capped at 1200px. Gutters decrease from 56px to 36px to 20px. Primary section spacing is 104px on desktop and 62px on mobile. Interfaces and sections use simple 6–16px radii, neutral borders, restrained shadows, and flat product-colored surfaces.

## Components

- `ButtonLink`: consistent primary, secondary, and light action variants. Explicit external state adds new-tab semantics.
- `Eyebrow`, `SectionHeading`, `FinalCTA`: shared editorial and conversion patterns.
- `SiteHeader`: Radix product dropdown and mobile dialog with keyboard/focus support.
- `CpmsDashboard`, `WorkforcePreview`, `AutomationPreview`: static, accessible HTML/CSS conceptual illustrations.
- `ProductDemo`: tabbed sample workflows, CPMS completion, reset, play/pause/replay, and a contained scripted pointer. Pointer never affects the real cursor.
- `WorkflowComparison`: keyboard-operable before/after buttons with text equivalents.
- `ContactForm`: React Hook Form and shared Zod validation, configured delivery status, CPMS-dependent fields, failure preservation, acknowledged success.

## Motion

Motion is confined to client components. Headline words reveal without changing layout; the full semantic heading is stable. Rotating supporting text reserves space, has pause controls, skips hidden-tab updates, and stops with reduced motion. Count-ups use established product counts. Reveals stay server-visible and never gate access to content. Tours start only by request; reduced motion removes the moving pointer. CSS respects `prefers-reduced-motion` globally. The product demo does not autoplay.

## Logo assets

`pp-monogram.svg` and `pp-monogram-white.svg` preserve the interlocking PP idea of the supplied logo. Transparent vector paths remove the large black raster background and stay sharp at any display density. The web lockup pairs the compact monogram with a live-text wordmark. The tagline is retained where it is readable, rather than embedded into a small image. Both SVGs are under 1 KB.
