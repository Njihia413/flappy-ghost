# Implementation Plan: Flappy Ghost MVP

**Branch**: `main` | **Date**: 2026-11-26 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/001-flappy-ghost-mvp/spec.md`

## Summary

Create a single-player browser game with a ghost, one moving pipe pair, scoring, collision,
and restart. Use a pure, deterministic game-logic module and a browser entry point for canvas
rendering, input, and animation. This is a planning document only; no application is built here.

## Technical Context

**Language/Version**: Vanilla JavaScript ES modules (`.mjs`); HTML and CSS; Node.js 20+ for tests.

**Primary Dependencies**: Browser Canvas and animation APIs; Node.js built-in `node:test` and
`node:assert/strict`. No external runtime dependencies, frameworks, engines, or build tools.

**Storage**: In-memory current run only; no persistence.

**Testing**: `node --test` for pure logic; manual browser acceptance and performance checks.

**Target Platform**: Current desktop browsers with Canvas and ES module support; keyboard and mouse.

**Project Type**: Static browser application.

**Performance Goals**: Meet NFR-002: 95% of successive displayed frames within 50 ms during
a 60-second active-play observation.

**Constraints**: Responsive checks and contrast as specified in NFR-001 and NFR-003; no
bundling, no external services, and no implementation outside the approved MVP.

**Scale/Scope**: One player, one reusable pipe pair, one score, and three game states.

**Pending Product Decision**: The ghost collision boundary was raised during clarification
but was not answered. Rectangular bounds are proposed for design only; approval is required
before collision implementation and acceptance tests. Movement constants require play testing.

## Constitution Check

*GATE: Must pass before implementation. Re-check after Phase 1 design.*

| Principle | Design assessment |
|-----------|-------------------|
| TDD | Each behavior starts with an observed failing Node test, minimum implementation, then refactor with passing tests. Never weaken a test merely to pass. |
| Separate logic and rendering | `game-logic.mjs` has no browser APIs; `main.mjs` handles rendering, input, and timing. |
| Maintainable modules | The requested two modules have distinct responsibilities and named operations. |
| Independently testable logic | State, elapsed time, configuration, and input are explicit; logic runs in Node without the DOM. |
| Built-in testing | Use `node:test`, `node:assert/strict`, and `node --test`. |
| Minimal dependencies | No third-party or runtime packages, frameworks, engines, or bundlers. |
| Traceability | Tests and future tasks must cite the associated FR/NFR and acceptance scenario. |
| Approved MVP | **BLOCKED**: specification remains Draft; approval and collision-boundary clarification are required before implementation. |

**Post-design recheck**: The proposed boundaries and artifacts preserve the first seven
principles; the approval and collision decision remain open gates, not exceptions.

## Project Structure

### Documentation (this feature)

```text
specs/001-flappy-ghost-mvp/
  spec.md
  plan.md
  research.md
  data-model.md
  quickstart.md
  contracts/game-interface.md
  tasks.md                  # Later /speckit-tasks output, not created here
```

### Source Code (repository root)

```text
index.html                  # Canvas, score, ready/game-over instructions
styles.css                  # Page, canvas, and responsive presentation
src/
  game-logic.mjs            # Pure state, movement, collision, score, restart
  main.mjs                  # Canvas rendering, input, animation loop
tests/
  game-logic.test.mjs       # node:test logic and flap coverage
```

**Structure Decision**: Use exactly the requested application files. The browser imports the
logic module directly; Node imports the same module for tests. See [contract](contracts/game-interface.md).

## Component Responsibilities

- `index.html` defines the canvas and readable score and state instructions.
- `styles.css` supplies the light blue background, dark floor treatment, and responsive layout.
- `src/game-logic.mjs` creates and transitions game state and computes motion, pipe recycling,
  collision, score, and restart using only supplied state and inputs.
- `src/main.mjs` renders the state on Canvas, presents score and instructions, converts fresh
  keyboard and mouse presses to actions, and runs `requestAnimationFrame`.
- `tests/game-logic.test.mjs` exercises the exported logic, beginning with flap behavior.

## State and Physics

Use the ready, active, and game-over state machine in [data-model.md](data-model.md). A fresh
Space press or play-area click starts or restarts directly into active play without flapping;
the next fresh input flaps. A held input remains held across state changes until release.

Use a fixed 1/60-second simulation step with a bounded catch-up budget driven by animation
timestamps. Ignore excess elapsed time after long stalls instead of taking unbounded steps.
During active play, with positive y downward, add `gravity * dt` to vertical velocity and then
add `velocity * dt` to ghost y. A flap sets vertical velocity to a configured negative value.
Move pipe x left by `pipeSpeed * dt`. Tune constants for playable gaps after approval; do not
hard-code unapproved product behavior as an acceptance requirement.

## Collision, Scoring, and Rendering

Propose axis-aligned ghost and pipe rectangles, with edge contact counting, pending the product
decision above. Detect ceiling and floor contact against their play-area boundaries. Fixed
steps must be small enough for the chosen speeds and dimensions to prevent tunneling; tests
must exercise boundary crossings, and swept detection is required if the configured motion can
cross an obstacle between steps. Check collision before scoring. A surviving pipe pass scores
once when the pipe's right edge moves past the ghost's left edge; reset eligibility only after
the pair has fully exited left and has been repositioned on the right.

Render the ghost emoji, green rectangular pipes, light blue background, and dark floor strip
from state. Keep score and instructions legible and non-overlapping at the specified sizes.
Handle fresh Space and play-area mouse presses in `main.mjs`; prevent repeated held inputs and
the browser's default Space scrolling while the game is being controlled.

## Testing Strategy

Follow the constitution's Red-Green-Refactor cycle for each behavior, starting with the
requested flap test (FR-007). Extend the same test file with requirement-referenced tests for
initial state and fresh inputs (FR-001 through FR-005, FR-018), gravity and movement (FR-006,
FR-007, FR-009), pipe reuse and scoring (FR-010 through FR-012), collision precedence and
game over (FR-013 through FR-015), and complete restart resets (FR-016). Test fixed time steps,
touching boundaries, scoring once per pass, and simultaneous pass/collision. Validate browser
input, visual layout, accessibility contrast, performance, and user-facing outcomes with
[quickstart.md](quickstart.md). Collision acceptance tests wait for the unresolved decision.

## Complexity Tracking

No architectural exception is proposed. The draft-specification and collision-clarification
gates remain blocking rather than being justified away.