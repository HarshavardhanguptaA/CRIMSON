# CRIMSON design-system review

## Baseline

Branch `redesign/design-system` starts at `8add000`, an explicit baseline snapshot of `473a8b4`. The 390 px and 1440 px captures for landing, Workspace, all eight agents and the invalid-agent state are under `before/`. The baseline pause control was enabled during capture to avoid photographing half-complete page transitions.

The workspace audit found a four-column grid applied to narrow cards, generous status and arrow columns at the expense of descriptions, and a large outline on programmatically focused main content. Other recurring issues were heavy tinted ambient light, compound surfaces around controls and an oversized label system.

## Protected animation inventory

| Area | Effects audited before editing |
|---|---|
| Global | Scroll-linked progress, animated aurora, ambient key-light drift and interpolation, diagonal atmospheric texture, scroll-drawn thread, page entrance fallback, view transitions and shared sigil |
| Hero | ASCII torus, particle movement and repulsion, pointer lighting and tilt, decorative parallax, three orbits, circuit currents, lion float and sheen, kicker mask, masked word drops, blurred lead, staged CTA and dock entrances, readout slice glitch, preview frame movement, magnetic CTA and light sweep |
| Agent surfaces | Staggered tile entrance, proximity lighting, cursor spotlight, tilt, selected border beam, sigil tracing and hover, shared selection indicator |
| Incident | Scroll-linked word tint, scene selection and step progression, decrypt and masked scene titles, sigil sketch |
| Architecture | Branch draw, data pulses, interactive path emphasis, scroll tracing beam and clipped record reveal |
| Field notes | Shared tab indicators, clipped section and curtain edge, comparison wipe, line highlight |
| Closing | Roadmap and wordmark velocity lean, workspace-preview perspective and tilt, link chevrons, mobile menu link entrance |
| Workspace | Filter reflow, stagger, shared selection, pointer light, route transitions and sigil tracing |

Pinned and horizontal-scroll utilities existed in the codebase. The live incident progression is moving to native scroll with a CSS sticky visual, with the scene animations preserved.

## Design checkpoints

1. [Type, palette and shared controls](after/pass-1-390-landing.jpg). Replaced control capsules with text and a moving hairline. Added self-hosted Geist and Geist Mono. Introduced the near-black palette and common type, spacing, surface and timing tokens.
2. [Hero](after/pass-2-1440-hero.jpg) and [roster](after/pass-2-1440-roster.jpg). Integrated navigation with the header, brought agent information into the illustration and moved the roster to a single index with a stable detail panel.
3. [Incident](after/pass-3-incident.jpg), [architecture](after/pass-3-architecture.jpg), [roadmap](after/pass-3-roadmap.jpg) and [footer](after/pass-3-footer.jpg). Replaced programmatic pinning with CSS sticky and native scrolling. The diagram has eight traced branches, the roadmap uses an editorial timeline, and the footer uses the existing wordmark and logo.
4. [Workspace](after/pass-4-workspace.jpg) and [example agent page](after/pass-4-codefence.jpg). Gave cards dedicated rows for title, description and status. Matched filters, tabs, empty states and previous/next links to the same controls. Consolidated six legacy stylesheets into the shared structure and the relevant section styles.

## Before and after by route

Widths below are CSS viewport targets. Browser tooling may include side or bottom margins in the JPEG or crop some browser space. These are local screenshots, excluded from Git. The visual checkpoint images include in-progress frames. The route matrix captures the overview of every route. Several pass-four images predate the final background-only and reveal timing adjustments.

| Route | Before | After |
|---|---|---|
| Landing | [390](before/390-landing.jpg) · [1440](before/1440-landing.jpg) | [390](after/390-landing.jpg) · [1440](after/1440-landing.jpg) |
| Workspace | [390](before/390-workspace.jpg) · [1440](before/1440-workspace.jpg) | [390](after/390-workspace.jpg) · [1440](after/1440-workspace.jpg) |
| CodeFence | [390](before/390-codefence.jpg) · [1440](before/1440-codefence.jpg) | [390](after/390-codefence.jpg) · [1440](after/1440-codefence.jpg) |
| CodeGuard | [390](before/390-codeguard.jpg) · [1440](before/1440-codeguard.jpg) | [390](after/390-codeguard.jpg) · [1440](after/1440-codeguard.jpg) |
| WebSentinel | [390](before/390-websentinel.jpg) · [1440](before/1440-websentinel.jpg) | [390](after/390-websentinel.jpg) · [1440](after/1440-websentinel.jpg) |
| PhishGuard | [390](before/390-phishguard.jpg) · [1440](before/1440-phishguard.jpg) | [390](after/390-phishguard.jpg) · [1440](after/1440-phishguard.jpg) |
| NetWatch | [390](before/390-netwatch.jpg) · [1440](before/1440-netwatch.jpg) | [390](after/390-netwatch.jpg) · [1440](after/1440-netwatch.jpg) |
| SecretShield | [390](before/390-secretshield.jpg) · [1440](before/1440-secretshield.jpg) | [390](after/390-secretshield.jpg) · [1440](after/1440-secretshield.jpg) |
| DependencyGuard | [390](before/390-dependencyguard.jpg) · [1440](before/1440-dependencyguard.jpg) | [390](after/390-dependencyguard.jpg) · [1440](after/1440-dependencyguard.jpg) |
| ThreatLens | [390](before/390-threatlens.jpg) · [1440](before/1440-threatlens.jpg) | [390](after/390-threatlens.jpg) · [1440](after/1440-threatlens.jpg) |
| Invalid agent | [390](before/390-not-an-agent.jpg) · [1440](before/1440-not-an-agent.jpg) | [390](after/390-not-an-agent.jpg) · [1440](after/1440-not-an-agent.jpg) |

The [final full-height landing capture](after/1440-landing-full.jpg) and a [brightened copy](after/1440-landing-brightened.jpg) show the continuous page atmosphere and readable offscreen titles. The plain dark area outside the page content is the browser’s capture margin. The first brightened attempt exposed a fixed viewport edge. Moving the light to an absolute page layer corrected that visible line while retaining scroll-linked movement.

## Verification

- **Build passed.** Vite transformed 546 modules. The stylesheet was 47.79 kB raw and 10.72 kB gzip. The JavaScript entry was 264.81 kB raw and 84.03 kB gzip. Choreography was 48.45 kB gzip and gestures 57.48 kB gzip. The route and lab chunks remain lazy. `npm run` lists no lint script.
- **Responsive landing passed.** Independent production loads at 320, 390, 768, 1024, 1440 and 1920 CSS px each reported zero document overflow past the client width, two hero lines with zero internal overflow and zero pin spacers. The wider route matrix also checked all 66 route/width combinations before the final atmosphere change. Some immediate hash transitions reported one scrollbar-width of transient geometry. The full settled matrix was not repeated after adding the view-transition clip.
- **Core interaction checks passed.** Escape closed the phone menu and returned focus. ArrowDown selected CodeGuard in the roster. The Field notes domain and comparison controls switched with the keyboard. Workspace category filtering returned two agents, clear returned eight and exact search returned one. All eight individual headings and the invalid-agent state rendered. The NetWatch incident link focused step 07 and ArrowRight advanced to 08. Sampled console checks returned no warnings or errors.
- **Palette contrast passed for sampled token pairs.** On the plain surface, primary text is 16.60:1, secondary text 8.04:1, quiet text 6.25:1 and accent text 5.99:1. White on the primary fill is 5.51:1. Accent and quiet text on the conservative illuminated sample `#30161e` are 5.34:1 and 5.57:1. This was a token-pair check. Composited pixels and every focus and hover state were not audited.
- **Reduced motion remains a browser verification gap.** CSS removes transitions and animations under the system preference. React disables timelines, pointer effects, automatic hero cycling and the animated incident visual. The static incident retains every scene and evidence excerpt. The test browser reported the system preference off and did not expose an emulation control, so the enabled preference was not run in the browser.

### Animation results

| Effect | Result |
|---|---|
| ASCII and particle canvas | Canvas present at all six landing widths. Pixel movement and pointer repulsion were not independently measured. |
| Ambient light and aurora | Pass. The ambient CSS animation was active. The continuous background was verified in the brightened full-page image. The aurora’s precise motion was not sampled. |
| Orbit rings, lion float and circuit currents | Pass. Browser reported the expected animation names and the graphics rendered. Lion sheen, pointer tilt and parallax were preserved in source but not individually tracked. |
| Hero word drop and lead entrance | Pass. Entrance frames and the settled hero were observed. Line clipping was corrected and verified in the final image. |
| Section masks, code comparison and staged rows | Pass for section headings and working comparison controls. The full-page image verified offscreen text stays readable. Individual timings, code wipe and row staggering were not measured. |
| Shared line selection | Pass for tab, roster and nav states. Interpolation timing was not measured. |
| Incident progression | Pass. Native scroll, sticky position, deep-link focus and next-scene navigation were verified. Decrypt, word tint and scene fade timing were not isolated. |
| Network path and pulses | Pass for eight rendered paths and visible trace states. Timing of every branch pulse and the scroll tracing beam was not measured. |
| Scroll-drawn thread and reading progress | Rendered thread visible in screenshots. Progress and draw timing were not independently measured. |
| Magnetic control, pointer lighting, tilt and border beam | The browser reported the primary light-sweep animation. Pointer offsets, ripple and edge timing were not independently measured. |
| Route and shared sigil transitions | Navigation passed. Shared-element animation and rapid-input stress were not independently measured. |
| Roadmap and footer lean, curtain edge, preview tilt, menu entrance and chevron shift | Present in source. Individual timing or displacement was not independently verified. |
