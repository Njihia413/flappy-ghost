# Data Model: Flappy Ghost MVP

## Run

- `phase`: `ready`, `active`, or `game-over`.
- `score`: nonnegative integer, initially zero and reset on restart.
- `ghost`: the current ghost state.
- `pipes`: the one reusable pipe pair.
- `config`: play-area dimensions, movement constants, and obstacle geometry, supplied to logic.

## Ghost

- `x`, `y`: position in play-area coordinates, with positive y downward.
- `verticalVelocity`: signed distance per second; a flap sets a negative value.
- `width`, `height`: proposed collision bounds; subject to the unanswered product clarification.

## Pipe Pair

- `x`, `width`: common horizontal position and width of both pipes.
- `gapTop`, `gapBottom`: vertical bounds of the gap; upper and lower pipes extend to the
  ceiling and floor boundaries respectively.
- `scored`: whether this pair has already awarded a point on its current pass.

## State Transitions and Invariants

1. Initial state is `ready`, score zero, and stationary ghost and pipes.
2. A fresh start input changes `ready` to `active` without flapping.
3. During `active`, a fresh input flaps; each fixed step advances motion, checks collision,
   and only then considers scoring and pipe recycling.
4. Collision changes `active` to `game-over`; movement and scoring stop and score is retained.
5. A fresh restart input creates a new run in `active`, resetting score, ghost movement and
   position, pipe position, and scoring eligibility without flapping.
6. One collision-free pass adds at most one point. A pair that fully leaves the left side is
   reset on the right with `scored` false. Collision takes precedence over a simultaneous pass.

The dimensions and physics constants must yield a playable gap. Their values are implementation
tuning, while collision geometry remains a product decision requiring approval.