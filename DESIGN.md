# Design Brief — Fine Dining Restaurant

**Purpose:** Showcase luxury Indian fine dining restaurant in Ahmedabad with menu, gallery, and reservations. **Tone:** Refined, editorial, warm opulence. **Differentiation:** Gold accents used sparingly on interactive elements; warm taupe palette evokes premium dining without chrome or neon.

## Color Palette

| Token | Light OKLCH | Dark OKLCH | Usage |
|-------|------------|-----------|-------|
| Background | 0.94 0.02 55 | 0.14 0.01 20 | Page base, neutral canvas |
| Foreground | 0.22 0.01 25 | 0.92 0.01 55 | Body text, primary content |
| Card | 0.97 0.01 60 | 0.18 0.01 22 | Elevated surfaces, menu items |
| Primary (Gold) | 0.62 0.18 50 | 0.72 0.16 52 | CTA buttons, highlights, accents |
| Secondary (Taupe) | 0.87 0.05 45 | 0.28 0.01 30 | Supporting elements |
| Accent (Gold) | 0.72 0.16 52 | 0.72 0.16 52 | Active states, special dishes |
| Muted | 0.88 0.03 50 | 0.28 0.01 30 | Dividers, secondary text |
| Destructive | 0.55 0.22 25 | 0.65 0.19 22 | Alerts, cancellations |

## Typography

| Role | Font | Weight | Usage |
|------|------|--------|-------|
| Display | Instrument Serif Italic | 400 | Dish names, hero tagline, section headers |
| Body | Lora | 400/500 | Menu descriptions, body copy, reservations |
| Mono | JetBrains Mono | 400 | Pricing, technical elements |

## Structural Zones

| Zone | Background | Border | Shadow | Special |
|------|-----------|--------|---------|---------|
| Header | bg-card (warm taupe) | border-bottom in accent | none | Sticky, navigation text in display font |
| Hero | Full-width image overlay | none | elevated shadow | Overlaid text with gold accent line |
| Menu Section | bg-muted/30 (subtle taupe) | none | none | Card-based grid layout |
| Menu Item | bg-card | border subtle | md shadow | Price in gold accent color |
| Gallery | bg-background | none | none | Grid with hover scale effect |
| Reservation | Modal/inline | border accent | elevated | Gold submit button, refined inputs |
| Footer | bg-card | border-top accent | none | Gold accent brand mark |

## Spacing & Rhythm

Mobile-first: 16px grid. Header 64px. Hero 200px mobile / 400px desktop. Sections 48px v-padding. Card grid 12px gap. Menu items 24px padding.

## Component Patterns

Buttons: Primary (gold bg, luxury border, no shadow). Menu cards: border-bottom accent line. Gallery: hover scale + fade-in animation. Forms: muted inputs, accent focus ring. Navigation: serif display font, gold active indicator.

## Motion & Animation

Fade-in-up: 0.5s ease-out on section load. Fade-in: 0.4s on gallery items. Hover scale: 1.02 on cards. Button hover: opacity 90%. Smooth transitions: 0.3s cubic-bezier(0.4, 0, 0.2, 1).

## Constraints

No chrome, no neon, no default shadows. Warm taupe dominates; gold accents reserved for CTAs and active states. Serif display font creates editorial luxury but limited to headers/dish names. Body copy uses Lora for readable warmth. All colors OKLCH-based, no hex literals or arbitrary values.

## Signature Detail

Gold accent line (2px, accent color) beneath hero title and menu item prices. Creates visual thread tying luxury elements together. Sparingly applied, never gratuitous.
