---
name: Khai Ning (Mr KN) Portfolio Design System
description: Executive Engineering design system with slate-teal light/dark surfaces, Inter + JetBrains Mono typography, structured desktop top navbar, labeled mobile bottom dock, and high-contrast accessible components.
colors:
  bg-light: '#F8FAFC'
  bg-subtle-light: '#F1F5F9'
  surface-light: '#FFFFFF'
  surface-muted-light: '#F1F5F9'
  ink-light: '#0F172A'
  ink-soft-light: '#475569'
  ink-mute-light: '#64748B'
  border-light: '#E2E8F0'
  bg-dark: '#0B0F17'
  bg-subtle-dark: '#111827'
  surface-dark: '#111827'
  surface-muted-dark: '#1E293B'
  ink-dark: '#F8FAFC'
  ink-soft-dark: '#94A3B8'
  ink-mute-dark: '#94A3B8'
  border-dark: '#1F2937'
  accent-light: '#0891B2'
  accent-deep-light: '#0E7490'
  accent-dark: '#38BDF8'
  accent-deep-dark: '#7DD3FC'
  brand-mark-bg: '#0E7490'
  brand-mark-ink: '#FFFFFF'
  pastel-cyan-bg: '#ECFEFF'
  pastel-cyan-border: '#A5F3FC'
  pastel-cyan-ink: '#0E7490'
  pastel-green-bg: '#F0FDF4'
  pastel-green-border: '#BBF7D0'
  pastel-green-ink: '#15803D'
  pastel-orange-bg: '#FFF7ED'
  pastel-orange-border: '#FED7AA'
  pastel-orange-ink: '#C2410C'
  pastel-purple-bg: '#F5F3FF'
  pastel-purple-border: '#DDD6FE'
  pastel-purple-ink: '#6D28D9'
  pastel-pink-bg: '#FFF1F2'
  pastel-pink-border: '#FECDD3'
  pastel-pink-ink: '#BE123C'
typography:
  display:
    fontFamily: "'Inter', system-ui, -apple-system, sans-serif"
    fontSize: 'clamp(32px, 4vw, 48px)'
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: '-0.03em'
  page-title:
    fontFamily: "'Inter', system-ui, -apple-system, sans-serif"
    fontSize: 'clamp(34px, 5vw, 52px)'
    fontWeight: '700'
    lineHeight: '1.08'
    letterSpacing: '-0.03em'
  card-title:
    fontFamily: "'Inter', system-ui, -apple-system, sans-serif"
    fontSize: 'clamp(20px, 2.5vw, 24px)'
    fontWeight: '700'
    lineHeight: '1.25'
    letterSpacing: '-0.02em'
  body:
    fontFamily: "'Inter', system-ui, -apple-system, sans-serif"
    fontSize: '16px'
    fontWeight: '400'
    lineHeight: '1.6'
  mono-label:
    fontFamily: "'JetBrains Mono', monospace"
    fontSize: '11px'
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: '0.14em'
rounded:
  tag: '6px'
  control: '8px'
  badge: '10px'
  card: '14px'
spacing:
  '1': '4px'
  '2': '8px'
  '3': '12px'
  '4': '16px'
  '5': '24px'
  '6': '28px'
  '8': '48px'
  container-max: '1120px'
  gutter: '24px'
  mobile-gutter: '18px'
  mobile-bottom-clearance: '96px'
components:
  top-navbar:
    surface: '{colors.bg-light} / rgba(248, 250, 252, 0.9)'
    border-bottom: '{colors.border-light}'
    brand-mark-bg: '{colors.brand-mark-bg}'
    brand-mark-ink: '{colors.brand-mark-ink}'
  mobile-bottom-bar:
    breakpoint: '<= 860px'
    radius: '{rounded.badge}'
    active-bg: '{colors.pastel-cyan-bg}'
    active-ink: '{colors.pastel-cyan-ink}'
  architectural-card:
    radius: '{rounded.card}'
    padding: '{spacing.6}'
    surface: '{colors.surface-light}'
    border: '{colors.border-light}'
  icon-badge:
    radius: '{rounded.badge}'
    border-style: 'solid'
    border-width: '1px'
  tech-tag:
    radius: '{rounded.tag}'
    border-color: '{colors.border-light}'
---

# Khai Ning (Mr KN) Portfolio Design System

## Brand & Style

**Executive Engineering**: crisp architectural surfaces built around disciplined slate neutrals, deep teal/cyan brand accents, `Inter` editorial sans-serif, and `JetBrains Mono` technical metadata. Designed to communicate 10+ years of senior full-stack, trading-floor, and Kubernetes delivery clarity without ornamental noise.

## Colors

- **Canvas & Surfaces**: Clean flat slate canvas (`{colors.bg-light}` `#F8FAFC` light / `{colors.bg-dark}` `#0B0F17` dark — no dot-grid background) paired with elevated card surfaces (`#FFFFFF` light / `#111827` dark) and subtle hairline borders (`#E2E8F0` / `#1F2937`).
- **Ink Hierarchy**: High-contrast primary ink (`#0F172A` / `#F8FAFC`), secondary prose (`#475569` / `#94A3B8`), and muted metadata (`#64748B` / `#94A3B8`) engineered to satisfy WCAG AA >= 4.5:1 contrast.
- **Teal / Sky Accent**: `{colors.accent-deep-light}` (`#0E7490`) anchors light-mode links and highlights, shifting to `#38BDF8`/`#7DD3FC` in dark mode. Solid monogram containers use dedicated `--brand-mark-bg` (`#0E7490`) + `--brand-mark-ink` (`#FFFFFF`) tokens so white text never sits on pale sky ink.
- **Semantic Icon Badges**: Subtle `1px solid` semantic icon containers (`cyan`, `green`, `orange`, `purple`, `pink`) pair soft backgrounds with dark ink in light mode and deep slate-tinted surfaces in dark mode (no dashed sticker borders).

## Typography

- **Display & Headings (`Inter`)**: Crisp 700-weight headlines with `-0.03em` display tracking and compact `1.08`–`1.1` line height.
- **Prose (`Inter`)**: 400–500 weight at `16px` (`60ch`–`72ch` max line width) for scannable technical storytelling.
- **Metadata & Tags (`JetBrains Mono`)**: Compact `11px`–`12px` uppercase labels for role kickers, years, stack tags, and status rows.

## Layout & Navigation

- Centered single-column container capped at `{spacing.container-max}` (`1120px`) with `{spacing.gutter}` (`24px`) desktop gutters (`18px` on mobile).
- **Desktop (`> 860px`)**: Full-width sticky top navigation bar housing the `KN` monogram mark, primary route links (`Overview`, `Experience`, `Projects`, `Capabilities`, `Resume`, `Contact`), GitHub/LinkedIn links, and theme toggle. Mobile bottom navigation stays hidden on desktop.
- **Mobile (`<= 860px`)**: Top navbar collapses primary links cleanly into a docked bottom bar (`Home`, `Story`, `Work`, `Stack`, `Contact`, `Top`) with visible `10px` labels, `<app-icon>` glyphs, and `env(safe-area-inset-bottom)` clearance.

## Components

- **Hero Split + Engineering Profile Card (`app-profile-card`)**: Replaces ornamental hero artwork with an architectural Engineering Profile Matrix (`CORE STACK`, `CLOUD & OPS`, `DOMAINS`, `CREDENTIALS`) alongside quick routes to Resume and Direct Inquiry.
- **Cards (`app-era-card`, `project-card`, `cert-card`, `resume-sheet`)**: Uniform `14px` corners, `1px solid` hairlines, subtle elevation lift on hover, and compact `6px` monospace skill tags.
- **Direct Inquiry Card (`/contact`)**: Structured form with topic filter chips, `kn.code.dev@gmail.com` clipboard copy, strict length validation, CR/LF-sanitized `mailto:` generation, and Material 3 inputs (no decorative color swatches).
- **Printable Resume View (`/resume`)**: Editorial CV sheet paired with `@media print` rules stripping navigation bars and toolbars.

## Do's and Don'ts

- **Do** keep exactly one `<h1>` per route, keyboard skip link, visible `:focus-visible` outlines, and `prefers-reduced-motion` support.
- **Do** manage light/dark tokens via `ThemeService` (`data-theme` + Material 3 `color-scheme`) without inline `<script>` tags (preserving strict CSP `script-src 'self'`).
- **Don't** re-introduce dot-grid textures, dashed sticker borders, pastel form tinting swatches, or fabricated metrics.

## Digivice 2D Telemetry Accents

- **Telemetry Bezel (`ProfileCardComponent`):** Uses a subtle `KN-LINK // READY` status bar, a teal status LED, an inset `.lcd-screen` header, and a crisp-pixel 16x16 SVG sprite (`shape-rendering="crispEdges"`).
- **Mode Switcher (`HomeComponent`):** Condenses `01 · ABOUT ME` and `02 · HOW I WORK` into a 2-tab hardware-inspired switcher to keep mobile scroll compact.
- **Tactile Controls:** Filter chips, topic chips, and `SYSTEM FLOW` packet nodes use stepped bottom borders, `:active` `1px` press feedback, and a `6px` active status dot.
