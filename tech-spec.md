# TerraCore Analytics — Technical Specification

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| react | ^18.2.0 | UI framework |
| react-dom | ^18.2.0 | React DOM renderer |
| gsap | ^3.12.0 | Animation engine (ScrollTrigger, timelines) |
| lenis | ^1.1.0 | Smooth scroll with inertia |
| typescript | ^5.3.0 | Type safety |
| vite | ^5.0.0 | Build tool |
| tailwindcss | ^3.4.0 | Utility-first CSS |
| @tailwindcss/typography | ^0.5.0 | Prose typography |

**Fonts (Google Fonts, loaded via `<link>` in index.html):**
- DM Serif Display (weight 400) — display headings
- Geologica (weights 300, 400, 500) — body, UI, labels

**External scripts (loaded via `<script>` in index.html):**
- `scroll-timeline.js` polyfill (CDN) — CSS scroll-driven animation support for Safari/Firefox
- `carousel-spin.css` — base CSS for rock carousel ring behavior

No shadcn/ui components needed — this design is entirely bespoke with no standard UI patterns (forms are hand-styled, no dialogs, tables, or complex interactive patterns).

---

## Component Inventory

### Layout

| Component | Source | Notes |
|-----------|--------|-------|
| Navigation | Custom | Fixed top bar with dual-color scroll state (light → transparent). Two CSS state classes toggled by scroll listener. |
| Footer | Custom | 4-column grid, dark background `#3d3832`. |
| TerrainCanvas | Custom | The core persistent mineral terrain effect. Two overlaid canvas elements, `requestAnimationFrame` loop, imperative DOM manipulation. Lives outside React render tree as a fixed background. |

### Sections

| Component | Source | Notes |
|-----------|--------|-------|
| HeroSection | Custom | CSS grid overlay on fixed terrain canvas. Left: text + CTA. Right: translucent control panel with 3 range sliders. |
| ClientLogos | Custom | Single row of 6 SVG placeholder logos. Grayscale, hover opacity change. |
| ServicesSection | Custom | 2-column grid (sticky left + stacked service cards on right). |
| AnalysisCarousel | Custom | 400vh scroll container with sticky 3D ring. CSS Houdini `scroll-timeline` drives `rotateY`. Fallback to horizontal scroll snap on unsupported browsers/mobile. |
| EquipmentSection | Custom | 2x3 grid of deep-offset panel wells (equipment cards). Top slab header. |
| MineralMap | Custom | SVG map of Cambodia with interactive deposit markers + stat grid. |
| ProcessSection | Custom | 4-step horizontal process flow with connecting step numbers. |
| ContactSection | Custom | 2-column grid (text left, form right). Staggered block-slide entrance animation. |

### Reusable Components

| Component | Source | Used By |
|-----------|--------|---------|
| DeepOffsetWell | Custom | Equipment cards, report carousel cards |
| SectionLabel | Custom | All sections (Geologica 11px uppercase pattern) |
| SlideInBlock | Custom (CSS class + IntersectionObserver) | Contact section, optionally Equipment cards |

---

## Animation Implementation

| Animation | Library / Approach | Implementation | Complexity |
|-----------|-------------------|----------------|------------|
| Persistent Mineral Terrain (core effect) | Vanilla Canvas 2D API | Two overlaid canvases (`ca` growth state, `cb` display). `requestAnimationFrame` loop with ImageData pixel manipulation. Noise-based growth simulation. Click-to-seed via radial brush. **Non-React — direct DOM/Canvas API** | **🔒 High** |
| Rock Carousel 3D ring rotation | CSS `@scroll-timeline` + Houdini | `@property --rotate-y` animated by scroll timeline from 0 to -360deg. Per-item `--offset` distributed at 45deg increments. `translateZ(350px)` for ring depth. Fallback: horizontal scroll snap row. **Non-React — CSS-driven** | **🔒 High** |
| Staggered Block-Slide Entrance | CSS `@keyframes` + IntersectionObserver | `slideInRight` keyframe (translateX 60px → 0, opacity 0 → 1). `is-visible` class triggers animation with nth-child stagger delays (0s, 0.12s, 0.24s, 0.36s, 0.48s). | Low |
| Navigation scroll color transition | CSS class toggle + scroll listener | `.scrolled` class toggled at `scrollY > 200`. CSS transitions handle all property changes (background, border-color, text color) over 0.4s. | Low |
| Client logo hover | CSS transition only | `opacity: 0.45 → 0.8` on `:hover`, 0.3s ease. No JS needed. | Low |
| Mineral map marker hover | CSS transition + tooltip | Marker circle `scale(1) → scale(1.5)` on hover. Simple tooltip with location name. | Low |
| Form focus states | CSS only | `border-bottom-color` transition on `:focus`. | Low |

---

## State & Logic Plan

### Terrain Simulation State (imperative, outside React)

The terrain effect is a high-frequency pixel simulation (60fps, ImageData manipulation) that **must not** go through React's render cycle. State is held in module-level `let` variables:

- `DENSITY: number`, `VEIN_SCALE: number`, `GROWTH_SPEED: number` — mutated by slider `onInput`
- `activePalette: string[]` — mutated by hotkey handler
- `ca: HTMLCanvasElement`, `cb: HTMLCanvasElement` — refs to DOM elements
- `animationId: number` — stored `requestAnimationFrame` id for cleanup

The `TerrainCanvas` component creates the canvases via refs, initializes the simulation in `useEffect`, and wires event listeners. All simulation logic lives in a separate module (`terrainEngine.ts`) to keep the React component thin.

### Carousel Scroll Timeline (CSS-driven, no JS state)

The 3D carousel uses CSS `@scroll-timeline` — the browser's scroll position drives the `rotateY` animation directly. No JavaScript state or GSAP ScrollTrigger involvement. The only JS needed is feature detection for the fallback (horizontal scroll row).

### Lenis ↔ GSAP ScrollTrigger Sync

Lenis must be initialized at app root, and its scroll events must feed into GSAP's ScrollTrigger for any scroll-triggered animations (block-slide entrances). Bridge: `lenis.on('scroll', ScrollTrigger.update)`.

---

## Other Key Decisions

### No React Three Fiber
The design explicitly uses Canvas 2D (not WebGL) for the terrain. No Three.js or R3F involvement. The carousel is CSS Houdini, not 3D rendered.

### Canvas Resolution Cap
On `devicePixelRatio > 2`, cap canvas internal resolution at 2x to prevent performance degradation. The visual difference is negligible.

### scroll-timeline Polyfill Required
The CSS Houdini `@scroll-timeline` API is Chrome-only. The polyfill must be loaded for Safari/Firefox support. If polyfill also unavailable, the fallback (horizontal scroll snap row) activates.

### Image Generation
4 images (aerial exploration, mineral thin-section, lab interior, terraced paddies) + 2 videos (rock crushing, crystallization). Images are decorative/atmospheric — not required for the core terrain effect.
