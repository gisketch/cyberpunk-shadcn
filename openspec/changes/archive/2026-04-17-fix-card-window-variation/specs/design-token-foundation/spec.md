## ADDED Requirements

### Requirement: Window shell chrome SHALL expose stronger interlace and shell geometry utilities
Reusable global utilities for the window card SHALL support both stronger interlaced background treatment and outer shell clipping so the corrected refschat-style window can be built without duplicating raw CSS.

#### Scenario: Maintainer styles corrected window card
- **WHEN** a maintainer updates the window card presentation
- **THEN** stronger interlace and outer shell geometry come from reusable global utilities instead of ad hoc component-local CSS
