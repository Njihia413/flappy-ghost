<!--
Sync Impact Report
Version change: unversioned scaffold -> 1.0.0
Modified principles: None; the previous document was an unfilled scaffold.
Added sections: Eight core principles, Engineering Constraints, Development Workflow, Governance.
Removed sections: None.
Follow-up TODOs: Confirm the original ratification date and replace TODO(RATIFICATION_DATE).
Remove this report before committing the constitution.
-->

# Flappy Ghost Constitution

## Core Principles

### I. Test-Driven Development

Every behavior change MUST demonstrate the Red-Green-Refactor cycle: first write a test and
observe it fail for the intended reason, then implement the minimum code needed to make it
pass, and finally refactor while keeping the tests passing. Tests MUST NOT be modified or
weakened merely to make them pass. Test changes MUST be justified by an approved requirement
or acceptance criterion change, or by correction of an erroneous test.

### II. Separation of Game Logic

Game rules and state transitions MUST be separate from rendering and browser interaction.
Rendering and browser input MUST interact with game logic through defined interfaces rather
than embedding game rules.

### III. Maintainable JavaScript

JavaScript MUST be organized into modules with clear responsibilities and readable names.
Changes MUST preserve understandable control flow and avoid unnecessary duplication or
complexity.

### IV. Independently Testable Game Logic

Game logic MUST be testable independently of the browser, DOM, rendering, and user input.
External inputs and environmental dependencies MUST be supplied through explicit interfaces
so that tests can control them.

### V. Node.js Built-in Testing

Automated tests MUST use Node.js built-in testing capabilities, including the built-in test
runner and assertion modules. A third-party testing framework MUST NOT be required.

### VI. Minimal Dependencies

Third-party dependencies MUST be avoided when Node.js or browser capabilities adequately
meet the requirement. Any proposed dependency MUST have a documented need and justification
before it is introduced.

### VII. Requirement Traceability

Every feature MUST trace to an approved requirement and at least one acceptance criterion.
Implementation tasks and tests MUST identify the requirement or acceptance criterion they
verify, enabling reviewers to trace delivered behavior back to the specification.

### VIII. Approved MVP Scope

Implementation MUST remain within the approved MVP specification. Functionality outside that
specification MUST NOT be implemented unless the specification is amended and approved first.

## Engineering Constraints

- JavaScript is the implementation language; Node.js built-in tools are the testing baseline.
- Game logic MUST run under Node.js without a browser environment.
- Dependencies MUST satisfy the Minimal Dependencies principle before adoption.

## Development Workflow

- Before implementation, identify the approved requirement and acceptance criterion for each
	feature and confirm that it is within the approved MVP.
- Record or otherwise demonstrate the failing test, passing test, and refactoring stages for
	each behavior change. Run the relevant tests again after refactoring.
- Review changes for requirement traceability, test integrity, separation of concerns,
	independent testability, and dependency justification.
- Changes MUST pass the relevant Node.js tests before they are accepted.

## Governance

This constitution governs project development and takes precedence over conflicting project
practices. Amendments MUST document the proposed change and its rationale, receive project
maintainer approval, update this document and its version, and identify any migration needed
for existing work.

Constitution versions follow semantic versioning: MAJOR for backward-incompatible principle
removals or redefinitions, MINOR for new principles or materially expanded guidance, and
PATCH for clarifications and other non-semantic corrections. The ratification date records
original adoption; the last-amended date changes when the constitution is amended.

Plans and changes MUST be reviewed against these principles before approval. Any conflict MUST
be resolved through an approved amendment or by changing the work to comply; exceptions MUST
NOT silently bypass the constitution.

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE): confirm original adoption date | **Last Amended**: 2026-11-26
