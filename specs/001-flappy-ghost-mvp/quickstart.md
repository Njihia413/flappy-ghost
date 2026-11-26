# Quickstart: Flappy Ghost MVP Validation

This guide applies after implementation. The spec is currently Draft, and the ghost collision
boundary requires clarification and approval before implementation or collision sign-off.

## Prerequisites

- Node.js 20 or later and a current desktop browser with Canvas and ES module support.
- A local static-file server for development. The example below uses Python 3 solely as an
  optional development tool; it is not an application runtime dependency.

## Run and Test

From the repository root, after the application files exist:

```sh
node --test
python3 -m http.server 8000
```

Open `http://localhost:8000/` in a browser. Use another port if 8000 is occupied. No package
installation or bundling is required. The server continues until stopped with Ctrl+C.

## Acceptance Checks

1. Confirm the ready screen shows zero and Space/click instructions; wait and verify that the
   ghost and pipes remain still. Start separate runs using Space and a mouse click.
2. During play, observe downward gravity and upward movement on each fresh flap. Hold and
   release Space and the mouse button to verify no repeated action from a held input.
3. Observe one green pipe pair move left and reappear on the right. Pass it without collision
   and verify exactly one point per pass, including after repositioning.
4. After the collision boundary is approved, contact each pipe, ceiling, and floor in separate
   runs; verify game over, stopped motion, retained score, and no score on a simultaneous pass.
5. Restart a scored run separately with Space and click; each begins active play with the ghost
   and pipes reset and score zero. Verify the restart press does not also flap.
6. Inspect ready, active, and game-over screens at 1280x720 and 375x667 for visible,
   non-overlapping content. Measure text contrast at 4.5:1 or greater.
7. Observe a 60-second active run and measure displayed-frame intervals; at least 95% must be
   at most 50 ms. Record the browser, viewport, and measurement method.
8. Run the usability checks in SC-004 and SC-005 and record participant counts and results;
   do not claim those outcomes from unit tests alone.

See [game-interface.md](contracts/game-interface.md) and [data-model.md](data-model.md) for
behavior and state details.