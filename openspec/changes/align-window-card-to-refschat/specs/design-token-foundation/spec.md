## MODIFIED Requirements

### Requirement: Window shell chrome SHALL expose stronger interlace and shell geometry utilities
Reusable global utilities for the window card SHALL support stronger interlaced background treatment, outer shell clipping, and refschat-style top tab chrome so the corrected window card can be built without duplicating raw CSS.

#### Scenario: Maintainer styles corrected window card
- **WHEN** a maintainer updates the window card presentation
- **THEN** stronger interlace, outer shell geometry, and top tab chrome come from reusable global utilities instead of ad hoc component-local CSS
