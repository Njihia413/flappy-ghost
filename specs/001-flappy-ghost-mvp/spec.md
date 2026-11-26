# Feature Specification: Flappy Ghost MVP

**Feature Branch**: `main`

**Created**: 2026-11-26

**Status**: Draft

**Input**: A browser-based arcade game in which a ghost flies through moving green pipes.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Start and Fly (Priority: P1)

As a player, I want to start a game and control a ghost with Space or a mouse click so that I
can fly through the play area.

**Why this priority**: Starting and controlling the ghost are essential to playing the game.

**Independent Test**: Open the game, start once with Space and once with a click, and observe
the ghost falling and responding to flaps during each run.

**Acceptance Scenarios**:

1. **Given** a newly opened game, **When** the ready screen appears, **Then** it shows a ghost
   emoji on the left, a score of zero, and instructions to press Space or click to start.
   (FR-001, FR-002, FR-004, FR-005, FR-017)
2. **Given** the ready screen, **When** the player presses Space or clicks the play area,
   **Then** the game enters active play. (FR-003)
3. **Given** active play with no flap input, **When** time passes, **Then** gravity pulls the
   ghost downward. (FR-006)
4. **Given** active play, **When** the player presses Space or clicks the play area, **Then**
   the ghost moves upward in response before gravity pulls it downward again. (FR-007)
5. **Given** the ready screen, **When** no start input is provided, **Then** the ghost and
   pipes remain stationary and the game remains ready. (FR-003)

### User Story 2 - Navigate Pipes and Score (Priority: P1)

As a player, I want to fly through moving pipe gaps and earn points so that I can measure my
progress.

**Why this priority**: Obstacles and scoring provide the central arcade challenge.

**Independent Test**: During an active run, watch one pipe pair travel across the play area,
pass its gap without collision, and observe its score and return after leaving the screen.

**Acceptance Scenarios**:

1. **Given** active play, **When** the pipes are visible, **Then** one pair of green
   rectangular pipes forms a gap and moves from right to left. (FR-008, FR-009, FR-017)
2. **Given** a pipe pair has fully left the left edge, **When** play continues, **Then** the
   pair is repositioned beyond the right edge for another pass. (FR-010)
3. **Given** the ghost has not collided with a pipe pair, **When** the entire pair moves past
   the ghost, **Then** the displayed score increases by exactly one. (FR-011, FR-012)
4. **Given** a pair has already awarded a point on its current pass, **When** it continues
   moving left, **Then** it awards no further points until it is repositioned and passed again.
   (FR-010, FR-011)

### User Story 3 - End and Restart a Run (Priority: P1)

As a player, I want collisions to end the run and allow me to restart so that I can try again.

**Why this priority**: Clear failure and restart complete the core game loop.

**Independent Test**: Cause each collision type in separate runs, verify the game-over state,
and restart after a scored run using both supported input methods.

**Acceptance Scenarios**:

1. **Given** active play, **When** the ghost touches either pipe, the ceiling, or the floor,
   **Then** the game enters the game-over state. (FR-013, FR-014)
2. **Given** a game has ended, **When** the game-over screen is shown, **Then** movement and
   scoring stop, the final score remains visible, and restart instructions appear. (FR-012,
   FR-014, FR-015)
3. **Given** a game-over screen, **When** the player presses Space or clicks the play area,
   **Then** a fresh active run begins with score zero, the ghost in its starting position,
   and a reset pipe pair. (FR-016)
4. **Given** a collision occurs as a pipe pair would otherwise be passed, **When** the game
   ends, **Then** that pair awards no point. (FR-011, FR-013)

### User Story 4 - Read the Play Area (Priority: P2)

As a player, I want a clear, minimal game screen so that I can distinguish the ghost, obstacles,
floor, score, and game state.

**Why this priority**: Clear visual contrast makes the core game understandable.

**Independent Test**: Inspect the ready, active, and game-over screens and compare their
visible elements to the specified design.

**Acceptance Scenarios**:

1. **Given** any game state, **When** the play area is displayed, **Then** it has a light blue
   background, green rectangular pipes, a dark floor strip, and a visible score. (FR-012,
   FR-017)
2. **Given** the ready or game-over state, **When** its instructions are displayed, **Then**
   the instructions identify the applicable Space and click action. (FR-005, FR-015)

### Edge Cases

- A held Space key or mouse button counts as one input until released and pressed again; it
  does not repeatedly start, flap, or restart the game. (FR-018)
- Starting or restarting does not also trigger a flap; flaps require a subsequent input.
  (FR-003, FR-007, FR-016)
- On a simultaneous collision and pass, collision takes precedence and no point is awarded.
  (FR-011, FR-013)
- A repositioned pipe pair is eligible to score once again on its next successful pass.
  (FR-010, FR-011)
- While game over, inputs other than the specified restart actions do not resume play or
  change the score. (FR-014, FR-016)

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The game MUST present a ready-to-play state when opened.
- **FR-002**: The player character MUST be represented by a ghost emoji (👻) positioned toward
  the left side of the play area.
- **FR-003**: The ready state MUST remain stationary until a Space press or play-area click
  begins active play; that start input MUST NOT also cause a flap.
- **FR-004**: A new game MUST begin with a current score of zero.
- **FR-005**: The ready screen MUST instruct the player to press Space or click to start.
- **FR-006**: Gravity MUST continuously pull the ghost downward during active play.
- **FR-007**: Each new Space press or play-area click during active play MUST make the ghost
  flap upward before gravity pulls it downward again.
- **FR-008**: The game MUST display one pair of green rectangular pipes with a gap between
  the upper and lower pipes.
- **FR-009**: During active play, the pipe pair MUST move from right to left.
- **FR-010**: Once the pair fully exits the left edge, the game MUST reposition it beyond the
  right edge and make it eligible to score on its next pass.
- **FR-011**: The score MUST increase by exactly one when the entire pipe pair passes the
  ghost without collision, at most once per pass; collision takes precedence over scoring.
- **FR-012**: The current score MUST be visible during ready, active, and game-over states.
- **FR-013**: Contact between the ghost and either pipe, the ceiling, or the floor MUST end
  the active run.
- **FR-014**: On collision, the game MUST enter a game-over state and stop movement and
  further scoring until restarted.
- **FR-015**: The game-over screen MUST display the final score and instruct the player to
  press Space or click to restart.
- **FR-016**: A new Space press or play-area click in the game-over state MUST begin a fresh
  active run, resetting the score, ghost position, and pipe pair; the restart input MUST NOT
  also cause a flap.
- **FR-017**: The play area MUST use a light blue background, green rectangular pipes, and a
  dark floor strip, with a visible ghost and score.
- **FR-018**: A held Space key or mouse button MUST register only one action until released
  and pressed again.

### Non-Functional Requirements

- **NFR-001**: In a supported desktop browser, the play area, score, and state instructions
  MUST remain visible without overlapping at viewport sizes of 1280 by 720 and 375 by 667
  pixels. (Acceptance: inspect all three states at both sizes.)
- **NFR-002**: During a 60-second active-play observation on a supported desktop browser,
  at least 95% of successive displayed frames MUST appear within 50 milliseconds of the
  preceding frame. (Acceptance: measure displayed frame intervals during the run.)
- **NFR-003**: In each game state, score and applicable instructions MUST be readable against
  their backgrounds with a contrast ratio of at least 4.5:1. (Acceptance: measure contrast.)

### Key Entities *(include if feature involves data)*

- **Run**: One attempt, with a ready, active, or game-over state and a current score.
- **Ghost**: The player character, with a position and vertical movement during a run.
- **Pipe pair**: One upper and lower obstacle with a gap, position, and scoring eligibility
  for its current pass.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: In acceptance testing, 100% of attempts to start with Space and with a click
  enter active play from the ready screen.
- **SC-002**: In acceptance testing, 100% of successful pipe passes add exactly one point,
  and 100% of tested collisions end the run without an extra point.
- **SC-003**: In acceptance testing, 100% of restarts with either input begin a fresh run
  showing a score of zero.
- **SC-004**: In a usability session, at least 90% of participants can identify how to start
  and restart without assistance after viewing the relevant screen.
- **SC-005**: At least 90% of usability-session participants report that the ghost, pipes,
  floor, and score are distinguishable during play.

## Assumptions

- The MVP is a single-player game in a desktop browser with a keyboard and mouse; no account,
  leaderboard, saved score, sound, touch controls, or additional game modes are included.
- A single pipe pair is reused throughout a run; its gap position and movement speed need
  only allow a playable passage and are not otherwise prescribed here.
- The player starts or restarts by pressing Space or clicking within the play area; each
  requires a fresh press or click, and the initiating input is not a flap.
- The score is for the current run only, remains visible after a collision, and resets on
  restart; the game does not need external services.
- Performance and layout checks use a current desktop browser at the stated viewport sizes;
  375 by 667 tests a narrow window and does not add touch support.