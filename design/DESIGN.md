---
name: Synthetic Vanguard
colors:
  surface: '#131318'
  surface-dim: '#131318'
  surface-bright: '#39383e'
  surface-container-lowest: '#0e0e13'
  surface-container-low: '#1b1b20'
  surface-container: '#1f1f25'
  surface-container-high: '#2a292f'
  surface-container-highest: '#35343a'
  on-surface: '#e4e1e9'
  on-surface-variant: '#cbc3d7'
  inverse-surface: '#e4e1e9'
  inverse-on-surface: '#303036'
  outline: '#958ea0'
  outline-variant: '#494454'
  surface-tint: '#d0bcff'
  primary: '#d0bcff'
  on-primary: '#3c0091'
  primary-container: '#a078ff'
  on-primary-container: '#340080'
  inverse-primary: '#6d3bd7'
  secondary: '#4cd7f6'
  on-secondary: '#003640'
  secondary-container: '#03b5d3'
  on-secondary-container: '#00424e'
  tertiary: '#4edea3'
  on-tertiary: '#003824'
  tertiary-container: '#00a572'
  on-tertiary-container: '#00311f'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e9ddff'
  primary-fixed-dim: '#d0bcff'
  on-primary-fixed: '#23005c'
  on-primary-fixed-variant: '#5516be'
  secondary-fixed: '#acedff'
  secondary-fixed-dim: '#4cd7f6'
  on-secondary-fixed: '#001f26'
  on-secondary-fixed-variant: '#004e5c'
  tertiary-fixed: '#6ffbbe'
  tertiary-fixed-dim: '#4edea3'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#005236'
  background: '#131318'
  on-background: '#e4e1e9'
  surface-variant: '#35343a'
typography:
  display-hero:
    fontFamily: Space Grotesk
    fontSize: 64px
    fontWeight: '700'
    lineHeight: 72px
    letterSpacing: -0.03em
  display-hero-mobile:
    fontFamily: Space Grotesk
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Space Grotesk
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: 0em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: -0.01em
  body-md:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0em
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-code-lg:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: -0.01em
  label-code-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.08em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-sm: 1rem
  margin: 3rem
  margin-mobile: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system defines the personal brand and portfolio presence of a Full Stack Developer specializing in AI automation. The visual language balances precision engineering with forward-leaning technological optimism. It communicates high technical capability, deep systems thinking, and cutting-edge software architecture.

The design movement combines **Technical Glassmorphism** with **Developer Minimal Dark**. The interface evokes a modern developer console fused with an ambient spatial computing aesthetic:
- Deep abyss backgrounds establishing infinite canvas depth.
- Tactile floating cards with edge-lit specular boundaries.
- Intentional, high-energy gradient vectors that signal active intelligence and computing power.
- Utilitarian data visualization structures juxtaposed against soft ambient backlights.

## Colors

The palette relies on absolute darkness punctured by concentrated electromagnetic hues.

### Primary Spectrum & Surfaces
- **Canvas Base (`#0A0A0F`)**: Core canvas background representing deep void.
- **Surface Elevation 1 (`#13131A`)**: Baseline container tier for structural sections, sidebars, and base cards.
- **Surface Elevation 2 (`#181824`)**: Elevated interactive elements, modals, popovers, and hovered state cards.
- **Surface Elevation 3 (`#222233`)**: High-priority interactive triggers and floating telemetry modules.

### Accents & Signatures
- **Primary Electric Violet (`#8B5CF6`)**: Anchors visual focus, primary interactive states, and brand marks.
- **Secondary Cyan Glow (`#06B6D4`)**: Denotes real-time intelligence, active status, and terminal links.
- **AI Core Gradient (`linear-gradient(135deg, #8B5CF6 0%, #06B6D4 100%)`)**: Reserved for primary CTAs, active status rings, hero headline fills, and key metric emphasis.
- **Tertiary Matrix Mint (`#10B981`)**: Dedicated to uptime indicators, deployment success states, and live API endpoints.

### Borders & Translucency
- **Subtle Outline**: `rgba(255, 255, 255, 0.05)` for passive structural boundaries.
- **Specular Edge**: `rgba(255, 255, 255, 0.08)` to `rgba(255, 255, 255, 0.16)` on hover for glass refraction.
- **Accent Glow**: `rgba(139, 92, 246, 0.15)` for ambient backdrops behind critical cards.

## Typography

The typographic hierarchy enforces a tripartite duty:
1. **Space Grotesk** commands the display and heading levels with sharp, geometric structure that conveys structural competence.
2. **Inter** manages long-form context, project descriptions, and case studies with uncompromised clarity and neutral legibility against dark surfaces.
3. **JetBrains Mono** surfaces metadata, automated pipeline statuses, architecture metrics, code excerpts, and interactive tags.

Header styling utilizes tight negative tracking to maintain density. High-contrast gradient text masks should be restricted strictly to `display-hero` and selected key phrases within `headline-lg`.

## Layout & Spacing

Layouts follow a structured **12-column fluid grid** system bounded by a maximum content container of `1280px`. 

### Grid Configuration
- **Desktop (≥ 1024px)**: 12 columns, `1.5rem` gutter, `3rem` canvas margin.
- **Tablet (768px – 1023px)**: 8 columns, `1.25rem` gutter, `2rem` canvas margin.
- **Mobile (< 768px)**: 4 columns, `1rem` gutter, `1.25rem` canvas margin.

### Structural Rhythm
Sections enforce generous vertical separation (`space-xl` multiplied by 2 to 3) to allow dark surfaces to breathe and prevent dense visual clutter. Micro-spacing between labels, icons, and body text strictly relies on the base-4 token system (`space-xs` through `space-md`). Backgrounds utilize a fixed CSS radial dot matrix (`radial-gradient(rgba(255, 255, 255, 0.07) 1px, transparent 1px)` spaced at `24px` intervals) to provide continuous architectural alignment across sections.

## Elevation & Depth

Visual depth avoids generic drop shadows in favor of luminous backdrops and glass perimeter refraction.

### Layer Architecture
- **Layer 0 (Canvas)**: `#0A0A0F` with ambient SVG dotted grid pattern and muted radial blurs (`blur(120px)`) positioned at key anchor points using `rgba(139, 92, 246, 0.08)`.
- **Layer 1 (Static Surfaces)**: Background `#13131A` paired with a 1px border of `rgba(255, 255, 255, 0.08)`. No directional shadow.
- **Layer 2 (Interactive Floating Surfaces)**: Background `#181824` with `backdrop-filter: blur(12px)`, a 1px top/left edge highlight of `rgba(255, 255, 255, 0.12)`, and a low-opacity ambient drop shadow: `0 20px 40px -15px rgba(0, 0, 0, 0.7)`.
- **Layer 3 (Overlays, Modals, Terminal Panels)**: Background `rgba(24, 24, 36, 0.85)` with `backdrop-filter: blur(20px)`, top-border highlight of `linear-gradient(90deg, rgba(139, 92, 246, 0.5), rgba(6, 182, 212, 0.5))`, and shadow `0 24px 48px -12px rgba(0, 0, 0, 0.9)`.

## Shapes

The system implements balanced modern curves (`roundedness: 2`) to temper technical rigidity:
- Base cards, code sandboxes, and structural containers use **`0.75rem` (12px)** to **`1rem` (16px)** radii.
- Form inputs, interactive list cells, and modal sheets sit at **`0.5rem` (8px)**.
- Pills, system status beacons, tech stack badges, and primary action buttons utilize **full radius (`9999px`)** to establish clean interactive silhouettes against orthogonal card geometry.

## Components

### Buttons
- **Primary CTA**: Background is `linear-gradient(135deg, #8B5CF6 0%, #06B6D4 100%)`, text is `#FFFFFF` (`Space Grotesk`, medium weight), border-radius is full pill (`9999px`). Hover state increases brightness and applies an ambient drop glow: `0 0 24px rgba(139, 92, 246, 0.4)`.
- **Secondary / Ghost**: Background is `rgba(255, 255, 255, 0.03)` with a `1px` border of `rgba(255, 255, 255, 0.08)`. Hover state switches surface to `rgba(255, 255, 255, 0.07)` and border to `rgba(255, 255, 255, 0.18)`.

### Cards & Project Showcase
- Built with `#13131A` base fill and a 1px border of `rgba(255, 255, 255, 0.08)`.
- Hover triggers a smooth transformation: vertical lift of `-4px`, border color shifts to `rgba(139, 92, 246, 0.4)`, and a radial spotlight gradient reveals along the cursor position across the surface.

### Chips & Pill Badges
- Utilizes `JetBrains Mono` (`label-caps` or `label-code-sm`).
- Height set to `26px`, full pill radius (`9999px`), inline padding of `10px`.
- Inactive / Stack tags: Background `rgba(255, 255, 255, 0.04)`, text `#94A3B8`, border `rgba(255, 255, 255, 0.06)`.
- Active / Status tags: Include an active pulsing circular dot (`6px`) in `#10B981` or `#06B6D4` paired with matching tinted translucent background.

### Inputs & Terminal Console Fields
- Background is `#0A0A0F` inset into cards; text is `Inter` (`body-md`), colored `#F8FAFC`.
- Static border is `1px solid rgba(255, 255, 255, 0.08)`.
- Focus state switches border to `#8B5CF6` accompanied by a ring glow: `0 0 0 2px rgba(139, 92, 246, 0.2)`. Placeholder text sits at `#475569`.

### Interactive Code Blocks & Architecture Nodes
- Surface is `#0D0D14` with a dedicated header strip housing window controls (three muted dots) and active branch/file name in `JetBrains Mono`.
- Right-aligned copy trigger providing haptic text feedback ("COPIED").
- Syntax highlighting uses the brand spectrum: `#8B5CF6` (keywords), `#06B6D4` (functions/methods), `#10B981` (strings), `#64748B` (comments).