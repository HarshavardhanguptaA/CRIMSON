# CRIMSON redesign verification

## Scope and commits

The starting point was `7fb0f8c`. The working branch is `redesign/pride`, local to the Git checkout.

- Stage 0 built the baseline and inspected its landing page. The two supplied defect images served as the detailed baseline for typography, hero wrapping, lion lighting and phone cards.
- Stage 1 committed the initial typography, motion preference and anchor fixes in `f1e5717`.
- Stages 2–8 landed together in `e06437d`. The shell, tokens, landing sections, animation modules and lazy routes changed together. Intermediate builds and browser checks were performed, but there is no separate commit or screenshot set for each of these stages.
- Stages 9–10 refined the production anchor timing, compacted the roster, optimized the lion artwork and verified the build and targeted browser flows. Remaining acceptance gaps are below.

The main changes are in `src/App.jsx`, `src/routing.jsx`, `src/pages/`, `src/sections/`, `src/components/`, `src/data/`, `src/crimson/CodeFenceLab.jsx`, `src/styles/{tokens,pride}.css`, selected `src/animations/` modules, and the two lion WebP assets in `public/`. Existing animation styles remain alongside the redesign styles. Some older literal CSS values and overlapping selectors remain.

Field notes describes unsafe patterns with annotated excerpts and shows defensive changes. The examples and incident record are illustrative. CodeFence is in development and the other seven agents are planned.

## Production checks

- `npm run build` passed with 544 modules transformed.
- Vite preview served the production build under `/review/`. The lion selected the relative 512 px WebP and the transparent navbar icon loaded. The emitted stylesheet references its fonts and transparent mask relative to the assets directory.
- The landing page loaded independently at 320, 390, 768, 1024, 1440 and 1920 CSS pixels. The rendered headline had two lines of one line-height each and zero internal overflow at each width. The document fit inside the viewport in those independent loads. Consecutive live viewport changes can briefly leave the old pin geometry before ScrollTrigger remeasures it.
- At 1440 px, the settled production Architecture deep link placed the section at 88 px, equal to its scroll margin. The header remained sticky and the roster rows measured 58 px. The eight branch paths were present. A full per-width anchor-offset matrix was not run.
- Keyboard checks covered the mobile menu (Escape closes and returns focus), mobile roster selection (Enter and ArrowRight), incident step selection, and Field notes comparisons. All four domains were switched. The CodeFence Examples tab opened. A keyboard-only pass across every control remains outstanding.
- Workspace search returned one NetWatch result and opened the matching agent. Workspace, CodeFence, NetWatch and the invalid-agent view rendered under the production subpath with no warnings or errors in the captured console. Five route cycles on the development preview each returned to one hero canvas. ScrollTrigger and ticker counts were not instrumented.
- The production pause state persisted across a reload, paused the lion and aurora, and displayed all eight static incident steps without a pin. The separate OS reduced-motion state was not emulated.
- Visual captures of the baseline, desktop hero, phone hero and roster were inspected in the browser session. The full before/after screenshot matrix, local image files, brightened seam scan and timed entrance frame sequence were not captured.

### Bundle and contrast

| Item | Raw kB | Gzip kB |
|---|---:|---:|
| Initial JavaScript entry | 266.52 | 84.71 |
| Choreography chunk | 143.83 | 54.33 |
| Gesture chunk | 166.23 | 57.45 |
| CSS | 59.86 | 14.71 |
| Lazy workspace | 1.69 | 0.80 |
| Lazy agent page | 2.60 | 1.16 |
| Lazy Field notes lab | 6.17 | 2.35 |

The initial JavaScript entry plus both animation chunks total 196.49 kB gzip. The derived 512 px and 1024 px transparent WebPs are 46,704 and 118,996 bytes respectively. The original transparent PNG remains the fallback.

Calculated contrast against solid token surfaces ranges from 5.20:1 for white on the raised crimson button to 14.27:1 for primary text on deep crimson. Secondary text on deep crimson measures 8.79:1, accent text 5.66:1, and muted text on the ink surface 6.38:1. These are token-pair calculations. The variable backgrounds and composited glass were not audited for WCAG conformance.

No throttled CLS, LCP, long-task or pixel-level canvas measurements were obtained. The embedded browser's read-only inspection surface did not expose the Performance, canvas readback or Web Animations APIs.

## Animation ledger

“Browser” means the behavior or its live computed animation state was checked. “Source” means the preserved or updated effect has an implementation, but was not individually confirmed in the browser. Browser observations are from the interactive local preview and the production preview described above. Individual animation evidence files were not saved.

| ID | Effect | Result and evidence |
|---|---|---|
| M01 | Smooth scroll | Browser. Architecture section settled at its 88 px scroll margin. |
| M02 | Reading progress | Source. `ScrollProgress` remains on landing and agent pages. |
| M03 | Pointer-responsive ASCII torus | Source and visual presence. One hero canvas, enlarged torus and rasterized glyph atlas. Frame comparisons and pointer response remain unverified. |
| M04 | Particle repulsion | Source. Retained particle renderer and compact particle count. |
| M05 | Aurora drift and parallax | Browser for the CSS play state and pause. Parallax displacement not measured. |
| M06 | Section texture | Browser. Visible behind hero and roster. |
| M07 | Scroll-drawn thread | Source. Resized single SVG path with gutter anchors and footer endpoint. Continuous reveal not traced visually from end to end. |
| M08 | Ambient drift | Source. Global ambient positions blend from section metadata. |
| M09 | Orbit drift | Browser. Orbit animation name and visible layers checked. |
| M10 | Circuit currents | Source and visual presence. Traces surround the original shield. |
| M11 | Lion float, sheen, tilt and parallax | Browser for lion running, offscreen paused and user pause states. Individual sheen, tilt and parallax timings unmeasured. |
| M12 | Hero entrance | Browser. Initial and settled frames were observed. Timed sequence absent. |
| M13 | Masked word drop | Browser. Two lines rendered during and after the entrance. Full threshold reveal not sampled. |
| M14 | Headline pointer tilt | Source. `CursorGlow` retained. |
| M15 | Lead blur entrance | Browser. Phone capture showed the lead mid-reveal. |
| M16 | Masked title reveals | Browser and source. Resting title geometry verified. Individual character and line timing unmeasured. |
| M17 | Decrypt | Source. Incident changes activated by the step control. Decrypt timing not sampled. |
| M18 | Glitch | Source. Hero readout hover slice remains. |
| M19 | Velocity lean | Source. Applied to roadmap terms and the footer wordmark. |
| M20 | Clip and rise | Source. Scroll reveal clears inline clip and transform on completion. |
| M21 | Curtain edge | Source. Retained on Field notes and the workspace preview. |
| M22 | Staggered roster | Source. Agent timeline shared by roster and directory. |
| M23 | Proximity edge glow | Source. Rows use the reflection layer with cached geometry. |
| M24 | 3D tilt | Source. Roster lens and threshold use the tilt component. |
| M25 | Cursor reflection | Source. Lens and row reflection layers. |
| M26 | Border beam | Source. Selected roster lens has a visibility-gated beam. |
| M27 | Agent art hover | Source. Sigil path drawing and hover scale and rotation. |
| M28 | Magnet and sweep | Source. Existing magnetic and light-sweep controls retained. |
| M29 | Selection indicator | Browser for the navigation and Field notes selection controls. Indicator travel timing unmeasured. |
| M30 | Changed-line highlight | Browser. Domain changes produced the corresponding marked lines and before/after panes. |
| M31 | Network draw and flow | Browser. Eight paths present, signal flow paused offscreen and running in the Architecture section. Draw timing unmeasured. |
| M32 | Tracing beam | Source. Finding record retains the tracing-beam wrapper. |
| M33 | View transition and shared sigil | Browser for repeated route flows. Shared-element animation and internal instance counts not sampled. |
| M34 | Hover frame shift and chevron | Source. CSS hover and focus styles retained. |
