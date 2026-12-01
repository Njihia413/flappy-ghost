# Flappy Ghost

A small, dependency-free browser game built with HTML5 Canvas and vanilla JavaScript ES modules. Guide a ghost through a single pair of moving green pipes, earn points for successful passes, and restart after a collision.

## Features

- Ready, active, and game-over states
- Gravity-based ghost movement
- Keyboard and mouse flap controls
- One reusable pair of moving pipes
- Pipe, ceiling, and floor collision detection
- Collision-first scoring with once-per-pass eligibility
- Score and state instructions displayed outside the canvas
- Fixed-step game simulation for stable movement
- Responsive layout for desktop and narrow browser windows
- No packages, build tools, account, or persistent storage

## Controls

| Action | Space | Mouse |
|---|---|---|
| Start a run | Press Space | Click the canvas |
| Flap | Press Space during play | Click the canvas during play |
| Restart | Press Space after game over | Click the canvas after game over |

Held keys and mouse presses register only one action until released and pressed again.

## Requirements

- Node.js 20 or later
- A current desktop browser with HTML5 Canvas and JavaScript ES module support
- A local static-file server for development

Python is used only for the example server. It is not a runtime dependency of the game.

## Run Locally

From the repository root:

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000/> in a browser.

You can use another port if `8000` is already occupied:

```sh
python3 -m http.server 8080
```

Then open <http://localhost:8080/>.

## Run Tests

Run the Node.js built-in test runner:

```sh
node --test
```

The existing test suite is in `tests/game-logic.test.mjs`. It verifies that a flap in the active state gives the ghost a negative vertical velocity without mutating the original state.

## Project Structure

```text
.
├── index.html                    # Page structure, canvas, score, and instructions
├── styles.css                    # Layout and responsive visual styling
├── src/
│   ├── game-logic.mjs            # Pure state, physics, collisions, and scoring
│   └── main.mjs                  # Canvas rendering, input, and animation timing
├── tests/
│   └── game-logic.test.mjs       # Node.js built-in flap test
└── specs/001-flappy-ghost-mvp/
    ├── spec.md                   # Product requirements and acceptance scenarios
    ├── plan.md                   # Technical plan and implementation constraints
    ├── data-model.md             # Run, ghost, and pipe state definitions
    ├── quickstart.md             # Browser validation procedure
    └── tasks.md                  # Implementation and validation checklist
```

## Architecture

### Game Logic

`src/game-logic.mjs` contains browser-independent operations:

- `createInitialState(config)` creates the ready state
- `applyAction(state, "flap")` starts, restarts, or flaps according to the current state
- `flap(state)` applies upward vertical velocity while active
- `advanceStep(state, dt)` advances one fixed simulation step
- `hasCollision(state)` checks ceiling, floor, and pipe contact

Game logic uses explicit state and configuration and does not access the DOM, Canvas, timers, browser events, or storage.

### Browser Adapter

`src/main.mjs` owns DOM lookup, fresh input detection, request-animation-frame timing, fixed-step accumulation, and Canvas rendering.

The simulation runs at approximately 60 updates per second. Excess elapsed time is capped after stalls so a slow frame cannot create an unbounded simulation backlog.

### Rendering

The Canvas displays:

- A light blue play area
- A dark floor strip
- A green rectangular pipe pair with an open gap
- A ghost emoji

The score and applicable instructions are DOM elements below the game header, so they remain readable outside the Canvas.

## Gameplay States

### Ready

The game starts with a score of zero. The ghost and pipe pair remain stationary until a fresh Space press or canvas click begins a run.

The starting action does not flap.

### Active

Gravity continuously increases downward velocity. Each fresh control action sets the ghost to an upward velocity. Pipes move from right to left and recycle after fully leaving the left edge.

A pipe pass adds exactly one point only if the ghost has not collided. Scoring is checked after collision so a simultaneous collision and pass awards no point.

### Game Over

Pipe, ceiling, or floor collision stops movement and scoring. The final score remains visible with instructions to restart.

A restart creates a fresh active state with a zero score, starting ghost position, and reset pipe pair. The restart action does not also apply a flap.

## Collision Model

The implementation uses rectangular bounds for the ghost and pipe geometry:

- Ceiling collision occurs when the ghost reaches the top boundary
- Floor collision occurs when the ghost reaches the floor boundary
- Pipe collision occurs when the ghost rectangles overlap the pipe pair horizontally and touch or cross a pipe outside the gap
- The remaining vertical area between `gapTop` and `gapBottom` is the passable pipe gap

The ghost, pipe, and play-area constants are defined in `DEFAULT_CONFIG` in `src/game-logic.mjs`.

## Manual Validation

Use the procedure in `specs/001-flappy-ghost-mvp/quickstart.md` to check:

1. Ready-state instructions and stationary initial scene
2. Starting independently with Space and mouse
3. Gravity and individual flaps
4. Pipe movement, recycling, and exactly-one scoring
5. Pipe, ceiling, and floor collisions
6. Game-over score retention and both restart controls
7. Layout at 1280 x 720 and 375 x 667
8. Frame timing, text contrast, and usability criteria

Automated tests cover the flap behavior. Visual layout, collision acceptance, frame timing, and participant usability require manual browser observation.

## MVP Scope

This project intentionally excludes:

- Third-party runtime dependencies
- Build or bundler configuration
- Cloud obstacles
- Multiple pipe pairs
- High-score persistence
- Accounts or leaderboards
- Sound or complex animations

## Specification

The implementation is documented under `specs/001-flappy-ghost-mvp/`:

- [Feature specification](specs/001-flappy-ghost-mvp/spec.md)
- [Implementation plan](specs/001-flappy-ghost-mvp/plan.md)
- [Data model](specs/001-flappy-ghost-mvp/data-model.md)
- [Interface contract](specs/001-flappy-ghost-mvp/contracts/game-interface.md)
- [Validation quickstart](specs/001-flappy-ghost-mvp/quickstart.md)
