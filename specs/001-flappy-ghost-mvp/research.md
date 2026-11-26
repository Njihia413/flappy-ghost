# Research: Flappy Ghost MVP

## Runtime and Modules

**Decision**: Use the requested browser-native ES modules, Canvas, HTML, and CSS; run pure
logic tests with Node.js 20+ and `node --test`.

**Rationale**: Browser and Node built-ins satisfy the project constraints without dependencies
or a build step. A local static server avoids browser restrictions on module loading from files.

**Alternatives considered**: A framework, game engine, bundler, or external test runner adds
dependencies and conflicts with the explicit requirements.

## Game Loop and Physics

**Decision**: Drive a fixed 1/60-second simulation step from `requestAnimationFrame`, with
bounded catch-up and explicit state/configuration; use constant downward acceleration and a
fixed upward velocity on each flap.

**Rationale**: Fixed steps and supplied inputs make motion reproducible in Node tests and
independent of rendering cadence. Bounding catch-up avoids runaway work after a long stall.

**Alternatives considered**: Variable frame steps are simpler but make edge cases and
determinism harder to reason about. A physics engine violates the dependency constraint.

## Collision and Scoring

**Decision**: Propose rectangle-based contact detection, with collision processed before
scoring and a per-pass scoring flag; ensure no tunneling at configured speeds.

**Rationale**: Rectangles match pipe geometry and enable deterministic boundary tests; the
ordering directly implements FR-011 and its collision precedence scenario.

**Alternatives considered**: Pixel-accurate emoji collision is more complex and depends on
platform glyph rendering; swept detection is appropriate when discrete steps cannot prevent
tunneling.

**Unresolved product decision**: The user has not selected a ghost collision boundary. The
rectangle choice is a proposal, not an accepted clarification, and collision implementation
and acceptance tests remain blocked until the specification is clarified and approved.

## Input and Browser Validation

**Decision**: Track fresh keyboard and mouse presses in the browser entry point, retaining held
state across transitions until release; pass semantic actions into pure logic.

**Rationale**: This preserves FR-018 while avoiding browser dependencies in game logic.

**Alternatives considered**: Handling DOM events inside logic prevents independent Node tests;
relying on repeating key events would violate the held-input requirement.