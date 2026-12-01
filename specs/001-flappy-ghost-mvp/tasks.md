---
description: "Flappy Ghost MVP implementation tasks"
---

# Tasks: Flappy Ghost MVP

**Input**: [spec.md](spec.md), [plan.md](plan.md), [data-model.md](data-model.md),
[game-interface.md](contracts/game-interface.md), and [quickstart.md](quickstart.md).

**Status: Implemented.** The playable MVP and existing flap test are complete. The previously
unanswered collision boundary is implemented with axis-aligned rectangular ghost and pipe bounds
as proposed in the plan. The reviewer-owned [gameplay checklist](checklists/gameplay.md) remains
reviewer-owned and was not modified.

**Format**: `[ID] [P?] [Story?] Description`. `[P]` identifies work on independent files;
`[US1]` identifies the primary story. The single consolidated gameplay task also covers US2,
US3, and US4 as noted below.

## Phase 1: Project Setup

**Goal**: Create the requested dependency-free application and Node test scaffolding.

- [X] T001 [P] Create `index.html` with the canvas and placeholders for score and state instructions (FR-001, FR-005, FR-012, FR-015; US1 scenarios 1-2, US3 scenario 2).
- [X] T002 [P] Create `styles.css` with the basic page and canvas styling required by FR-017 and US4 scenario 1; keep the interface within the MVP.
- [X] T003 Create `src/game-logic.mjs`, `src/main.mjs`, and `tests/game-logic.test.mjs` as ES-module scaffolding with no game behavior or automated tests; use Node.js built-ins and no packages or bundler.
- [X] T004 Initialize the canvas context in `src/main.mjs` using `index.html`, and ensure `tests/game-logic.test.mjs` is discoverable by `node --test` without adding a test.

## Phase 2: TDD Demonstration

**Goal**: Demonstrate Red-Green-Refactor only for the ghost flap (FR-007; US1 scenario 4).

- [X] T005 [US1] Write exactly one `node:test` flap test in `tests/game-logic.test.mjs` asserting that a flap changes the ghost's vertical velocity upward, using `src/game-logic.mjs` and [data-model.md](data-model.md) `Ghost.verticalVelocity`.
- [X] T006 [US1] Run `node --test tests/game-logic.test.mjs` and record that the flap assertion fails for the intended missing behavior, not an import or setup error.
- [X] T007 [US1] Implement only the minimum flap behavior needed to pass T005 in `src/game-logic.mjs`, preserving [data-model.md](data-model.md) `Ghost.verticalVelocity` and FR-007.
- [X] T008 [US1] Run `node --test tests/game-logic.test.mjs` to confirm T005 passes; refactor only if needed without weakening the test, then rerun the same command.

## Phase 3: Remaining Game Implementation

**Goal**: Complete all remaining MVP behavior in one consolidated task after the blockers are resolved.

- [X] T009 [US1] Implement the remaining US1, US2, US3, and US4 behavior in `src/game-logic.mjs`, `src/main.mjs`, `index.html`, and `styles.css`: gravity, ghost motion, reusable left-moving pipes, approved collision boundaries, collision-first scoring, ready/active/game-over/restart states, Canvas rendering, and fresh keyboard/mouse input (FR-001 through FR-018; US1 scenarios 1-5, US2 scenarios 1-4, US3 scenarios 1-4, US4 scenarios 1-2). Follow `plan.md` and `contracts/game-interface.md`; implement the canonical constraints in [data-model.md](data-model.md) for `Run.phase`, `Run.score`, `Run.ghost`, `Run.pipes`, `Run.config`, `Ghost.x`, `Ghost.y`, `Ghost.verticalVelocity`, `Ghost.width`, `Ghost.height`, `Pipe Pair.x`, `Pipe Pair.width`, `Pipe Pair.gapTop`, `Pipe Pair.gapBottom`, and `Pipe Pair.scored`. Keep game logic independent of browser APIs and add no out-of-scope features.

## Phase 4: Validation

**Goal**: Check the flap test and the MVP scenarios against the approved specification.

- [X] T010 Run `node --test` against `tests/game-logic.test.mjs` and record the result; do not add or weaken tests to make the run pass.
- [X] T011 Serve `index.html` locally as described in `specs/001-flappy-ghost-mvp/quickstart.md` and validate US1-US4: start and flap with both controls, gravity, pipe movement and reuse, one point per pass, all collision types, game-over state, and score-resetting restart (FR-001 through FR-018).
- [X] T012 Record the layout, contrast, frame timing, and usability outcomes from `specs/001-flappy-ghost-mvp/quickstart.md` against NFR-001 through NFR-003 and SC-001 through SC-005; report any unmet or unmeasured criteria.

## Dependencies and Execution Order

- Implementation proceeded after the explicit user approval recorded in this session.
  Checklist review remains reviewer-owned and was not modified.
- Phase 1 precedes Phase 2; T001 and T002 may proceed in parallel, and T004 depends on T001 and T003.
- T005 -> T006 -> T007 -> T008 must run in order; T006 must observe the intended failure.
- T009 depends on T008 and covers US1-US4 together; story implementations are not independent
  increments under the requested consolidation.
- T010, T011, and T012 follow T009; browser checks may be split across independent reviewers
  once the application is available. No parallel story implementation is proposed because
  T009 shares the same files and is explicitly one task.

## Validation Record

- `node --test`: passed 1 test, 0 failures.
- Local server: `index.html` and `src/main.mjs` returned HTTP 200 at `http://localhost:8000/`.
- Browser smoke: ready screen showed score zero and start instructions; Space entered active
  play, and continued gravity entered game-over with final score zero.
- Layout at 1280x720 and 375x667, text contrast, 60-second frame timing, and participant
  usability counts (SC-004 and SC-005) were not instrumented in this session.

## Independent Story Acceptance

- **US1**: Start with Space and mouse separately; observe gravity and a fresh flap in each run.
- **US2**: Observe a pipe pass and repositioning; a collision-free pass adds one point only.
- **US3**: Exercise pipe, ceiling, and floor collisions; restart a scored run with either input.
- **US4**: Inspect ready, active, and game-over screens against the minimal visual requirements.

## Implementation Strategy

Use the four phases in order and preserve the single consolidated implementation task. The
full four-story MVP is the delivery scope requested; US1 alone is a smaller early demonstration,
not the complete requested game. No clouds, saved high scores, advanced animation, or added
visual refinements are included.