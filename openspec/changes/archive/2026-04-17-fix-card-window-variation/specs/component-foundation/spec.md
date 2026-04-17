## ADDED Requirements

### Requirement: Window card SHALL use header bar as primary title row
The window card variation SHALL use its top header bar as the primary title row, with window title on the left and icon or status content on the right, instead of splitting that responsibility across separate stacked header sections.

#### Scenario: User renders window header
- **WHEN** a user renders the window card variation
- **THEN** the top window header itself presents the main title and right-aligned icon or status content

### Requirement: Window card SHALL use sharp outer diagonal geometry
The window card variation SHALL apply sharp diagonal geometry on the outer shell matching the reference orientation, including top-right and bottom-left cut behavior.

#### Scenario: User views window shell
- **WHEN** a user views the window card variation
- **THEN** the outer card silhouette has the intended diagonal cuts instead of a plain rectangular shell

### Requirement: Window card content SHALL remain reusable after header correction
The corrected window card structure SHALL remain reusable through exported card primitives rather than hard-coded demo-only markup.

#### Scenario: Maintainer composes window card
- **WHEN** a maintainer builds a new window card
- **THEN** they can compose the corrected title bar and body layout using exported card primitives
