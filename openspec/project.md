# OpenSpec: Nuxt + Convex + Lit Portfolio (Forever)

## 1. Executive Summary & Vision
This is the central architecture specification for `nuxt-portfolio-forever`. The overarching mandate is to transition the previous SvelteKit/Sanity application into a strictly centralized, uncompromisingly fast web application.

We aim for the **Staff Engineer UI Standard** (Google, Anthropic, Linear). This means:
- Unyielding 60-120fps performance on all devices.
- No layout shifts (CLS).
- Mathematical precision in layout and interaction logic.
- A decoupled, framework-agnostic design system.

---

## 2. Core Stack Matrix
| Subsystem | Technology | Responsibility |
|-----------|------------|----------------|
| **Workspace** | Turborepo + pnpm | Strict monorepo package isolation and aggressive build caching. |
| **Frontend Shell** | Nuxt 3 (Vue 3, SSR) | Routing, hydration, global provider tree, meta/SEO. (Lives in `apps/web`) |
| **Data & Backend** | Convex | Centralized real-time state, replacing Sanity CMS. |
| **Design System** | Lit Custom Elements | Framework-free UI components. (Will live in `packages/ui-lit`). |
| **Styling** | UnoCSS + CVA | Tachyons preset, spatial grid variables, CSS properties. |
| **State Machinery**| XState 5 | Deterministic UI states (Theme, Fonts, Command Palette). |
| **Time Math** | Temporal Polyfill | Safe, timezone-aware duration math for CV and logs. |
| **Interaction** | Native Canvas / GSAP| By-passing Vue reactivity for sub-millisecond draw loops. |
| **Toolchain** | Oxc | Oxidized JS toolchain (`oxlint` default) for lightning-fast analysis. |

---

## 3. Mathematical Interaction Model (Set-Theory approach)
To achieve true 120fps for complex interactive components (such as the `DraggableDonut`), we treat the DOM conceptually as a set-theory map, separating the view from the reactivity overhead.

- **The Universe ($U$)**: The 2D Cartesian plane represented by the screen. $U = \{ (x,y) \mid x,y \in \mathbb{R} \}$.
- **Subsets ($P$)**: Draggable elements are defined by a singular origin vector $P \in U$. 
- **Transformations**: Instead of calculating offsets via Vue's virtual DOM on every pixel of movement, the delta ($\Delta$) is applied directly to a hardware-accelerated 3D transform vector.
- **Rendering Isolation**: The ASCII donut uses `ctx.fillText()` on an HTML5 `<canvas>`, removing the heavy string-manipulation DOM updates. $P_x$ and $P_y$ handle the translation, while the Canvas handles the content at the display's native refresh rate (`requestAnimationFrame`).

---

## 4. Aesthetics & Grid Architecture
Aesthetics mirror high-end engineering interfaces: subtle, precise, and highly legible.

### The Spatial Grid (Tachyons 8pt System)
We retain the strict Tachyons spatial scale `[0, 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192, 256]` mapping to spacing utilities (`pa3`, `mt5`, etc.).
- Global Backgrounds feature dot-grids (`radial-gradient`) to visually represent the mathematical plane $U$.
- Rulers and guides snap cleanly to sub-pixel variants.

### Theming System
Driven by CSS Custom Properties on `:root`:
- **Light (`default`)**: Industrial grey, stark contrast.
- **Dark (`terminal`)**: True black `#000000`, luxury deep blues.
- **Theme Machine**: Managed by XState, persisted in `localStorage`. 

---

## 5. Convex Data Architecture (Migration from Sanity)
All CMS data is localized to a real-time Convex DB.

### Proposed Schema
- `works`: 
  - `title` (string)
  - `slug` (string)
  - `highlight` (number - drives the heat-map rendering)
  - `iframeEmbed` (string - desktop only)
- `experiences`:
  - `role`, `company` (string)
  - `startDate`, `endDate` (string / temporal ISO string)
- `posts`:
  - `content` (markdown payload)
  - `tags` (array of strings)

---

## 6. Route Topology
- `/`: The Feed. Unified snapshot of now. Works + CV + Photos + Current listening state (Real-time Convex subscription).
- `/works`: Complete matrix grid of portfolio pieces.
- `/cv`: Data-driven CV, using `Temporal` for calculating exact durations.
- `/blog`: Long-form essays.
- `/process`: The mathematical/engineering process emblem (hosts the Draggable Donut).
- `/labs`: Micro-interactions and experiments.
- `/os`: The root terminal overlay interface.

---

## 7. Next Actions & Milestones
Refer to the active changes document for the phased rollout of Phase 1 (Nuxt/Shell), Phase 2 (Convex/State), and Phase 3 (Lit/Polish).
