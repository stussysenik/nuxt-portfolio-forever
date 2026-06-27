# Change 001: Nuxt + Convex + Lit Complete Rewrite

**Goal**: Execute the transition from SvelteKit to Nuxt 3, introducing Convex for centralized data, utilizing Lit custom elements for the design system, and implementing set-theory mathematical abstractions for ultra-fast canvas interactions.

## Phase 1: Nuxt & Shell Foundation (DONE)
- [x] Scaffold Nuxt 3 minimal project without interactive prompts.
- [x] Configure `unocss` with tachyons preset, `cva`, and typography preset.
- [x] Migrate `app.css` and `uno.config.ts` from SvelteKit to preserve the exact design token architecture.
- [x] Create strict layout CSS variables.
- [x] Build the proof-of-concept Set-Theory `DraggableDonut.vue` using HTML5 Canvas for 120fps. (Verified 120fps and fixed GC spikes via Chrome DevTools trace).

## Phase 2: State Machinery & Temporal
- [x] Implement `XState 5` machine for Theme Switcher (Light / Dark / Terminal).
- [x] Implement `XState 5` machine for Command Palette (Idle / Open / Navigating).
- [x] Setup `Temporal` API for precise date math inside the `/cv` components.

## Phase 3: The Lit Design System Injection
- [ ] Initialize/link the Lit components package.
- [ ] Ensure `<x-theme-switcher>` safely dispatches to the XState theme machine.
- [ ] Implement `<x-command-palette>` and define Nuxt routing actions.
- [ ] Audit `compilerOptions.isCustomElement` to ensure Vue entirely bypasses rendering logic for `<x-*>`.

## Phase 4: Convex Setup & Data Layer
- [ ] Run `npx convex dev` to initialize the real-time database.
- [ ] Define the schemas (`works`, `experiments`, `blog`, `cv`).
- [ ] Create `useConvexQuery` wrappers for Vue components to stream real-time CV and Works data to the Feed layout.

## Phase 5: Routing & Component Porting
- [x] **Data & Styling Layer**: Port `src/lib/data` and `src/lib/styles` to Nuxt `utils/`.
- [x] **Home (`/`)**: Port the SvelteKit `+page.svelte` (Hero section, snap scrolling feed, heat-map chips) to Nuxt `pages/index.vue`.
- [x] **Components**: Port UI components (`InstitutionCard`, `ProcessCycle`, `PhotoGrid`, `AsciiDonut`) to Vue 3.
- [x] **Works (`/works`)**: Build iframe embed components and `<x-card>` grids.
- [x] **CV (`/cv`)**: Implement `<InstitutionCard>` popovers and Temporal exact-duration strings.
- [x] **Process (`/process`)**: Polish the `DraggableDonut` on a dedicated interactive Cartesian plane page.
- [x] **Blog (`/blog`)**: Ported markdown parsing and note lists with backlinks logic.
- [x] **Labs (`/labs`)**: Ported experiment list and layout.
- [x] **OS (`/os`)**: Ported interactive terminal/window management overlay.

## Phase 6: Final Polish
- [ ] Micro-animations tuning using GSAP and native CSS `transform3d`.
- [ ] Accessibility pass (ARIA, focus-traps in Command Palette).
- [ ] Lighthouse audit (Targeting 4x 100).
