# Gameplay Requirements Checklist: Flappy Ghost MVP

**Purpose**: Review the clarity, completeness, and testability of MVP gameplay requirements
**Created**: 2026-11-26
**Feature**: [Flappy Ghost MVP](../spec.md)

**Note**: This custom checklist is based on the feature specification and provisional plan.
**Review Ownership**: This is a reviewer-owned requirements-quality review artifact. Mark an
item `[x]` only when the reviewer determines its requirements-quality criterion is satisfied.
**Marker Semantics**: `[x]` means the requirements-quality criterion is satisfied, not that
implementation work is complete.

## Requirement Completeness

- [ ] CHK001 Are the ready, active, and game-over states and their allowed transitions fully specified? [Completeness, Spec §FR-001, §FR-003, §FR-014, §FR-016]
- [ ] CHK002 Are the ghost, pipe pair, controls, score, and play-area boundaries covered without expanding MVP scope? [Completeness, Spec §FR-002, §FR-006 through §FR-013, §FR-017]
- [ ] CHK003 Are pipe movement, exit, repositioning, and subsequent scoring eligibility clearly specified for each pass? [Completeness, Spec §FR-009 through §FR-011]

## Physics and Collision Clarity

- [ ] CHK004 Are gravity and flap effects sufficiently specific to distinguish upward and downward movement and establish objective acceptance criteria? [Clarity, Spec §FR-006, §FR-007]
- [ ] CHK005 Are repeated flap inputs and their effect on existing upward or downward movement defined unambiguously? [Ambiguity, Spec §FR-007]
- [ ] CHK006 Is the ghost collision boundary defined, including whether edge contact and transparent space count? [Gap] [Clarity, Spec §FR-013]
- [ ] CHK007 Are collision conditions for both pipes, ceiling, and floor defined consistently, including boundary contact? [Clarity, Spec §FR-013]
- [ ] CHK008 Are playable gap, movement speed, and physics assumptions sufficiently bounded to support objective acceptance without prescribing an implementation? [Assumption, Spec §FR-006 through §FR-010, Spec §Assumptions]

## Scoring and State Consistency

- [ ] CHK009 Is the precise point at which a pipe pair has passed the ghost defined consistently between the specification and plan? [Ambiguity, Spec §FR-011] [Plan §Collision, Scoring, and Rendering]
- [ ] CHK010 Are once-per-pass scoring, eligibility after repositioning, and collision precedence consistent across requirements and scenarios? [Consistency, Spec §FR-010, §FR-011, §Edge Cases]
- [ ] CHK011 Are start and restart inputs, their non-flap behavior, and held-input rules consistent across requirements, scenarios, and assumptions? [Consistency, Spec §FR-003, §FR-016, §FR-018]
- [ ] CHK012 Are the game-over outcome and every value restored on restart specified without ambiguity? [Completeness, Spec §FR-012, §FR-014 through §FR-016]

## Acceptance and Edge Cases

- [ ] CHK013 Does every gameplay requirement trace to at least one clear Given/When/Then acceptance scenario with an observable outcome? [Traceability, Spec §User Scenarios & Testing, §Functional Requirements]
- [ ] CHK014 Are acceptance scenarios specific enough to distinguish a compliant result from a failure for gravity, flap, scoring, and collision? [Measurability, Spec §User Stories 1 through 3]
- [ ] CHK015 Are held inputs, simultaneous collision and scoring, and repeated pipe passes addressed consistently as edge cases? [Coverage, Spec §Edge Cases]
- [ ] CHK016 Are the stated gameplay assumptions and provisional collision decision distinguished from approved requirements, with conflicts resolved before implementation? [Assumption, Spec §Assumptions] [Plan §Constitution Check]

## Notes

- Mark items `[x]` only after a reviewer determines that the requirements-quality criterion is satisfied.
- Leave items unchecked when clarification, correction, or reviewer evaluation is still needed.
- `/speckit-implement` reads checklist state as a gate and must not modify markers.
- The built-in `checklists/requirements.md` has a separate lifecycle.