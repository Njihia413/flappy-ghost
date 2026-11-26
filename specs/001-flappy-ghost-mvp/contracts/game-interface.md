# Interface Contract: Flappy Ghost MVP

## Player-Facing Contract

- On opening, show the ready screen, current score zero, and instructions to press Space or
  click the play area to start (FR-001 through FR-005).
- During play, each fresh Space press or play-area click flaps; gravity and the pipe pair move
  without further input (FR-006 through FR-010, FR-018).
- Award exactly one point per collision-free pipe pass, never on a simultaneous collision;
  keep the current score visible (FR-011, FR-012).
- A collision ends play, stops motion and scoring, and shows the final score and restart
  instructions. A fresh Space press or play-area click starts a reset run without a flap
  (FR-013 through FR-016, FR-018).
- Display the ghost emoji, light blue background, green pipe pair, and dark floor (FR-002,
  FR-008, FR-017). Collision geometry awaits clarification.

## Logic-to-Browser Contract

`src/game-logic.mjs` exposes named pure operations to create a ready state, apply one semantic
action, and advance active state by a fixed elapsed interval. Each operation receives explicit
state/configuration and returns the resulting state; it accesses no DOM, Canvas, timers,
browser events, or implicit randomness. Initial/reset values are deterministic.

`src/main.mjs` owns key and mouse press/release tracking, event-to-action translation,
animation timing, rendering, and displayed text. It must not synthesize repeat actions while
an input is held, including across a game-over transition. Logic is usable by Node directly.

The exact exported operation names and signatures may be selected during implementation, while
preserving these responsibilities and the state invariants in [data-model.md](../data-model.md).