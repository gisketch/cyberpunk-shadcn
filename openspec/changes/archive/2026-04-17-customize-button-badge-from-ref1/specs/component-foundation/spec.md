## ADDED Requirements

### Requirement: Button SHALL express tactical primary and utility styling
The button component SHALL render with cyberpunk-ui tactical styling derived from `refs/ref1.html`, including uppercase label treatment, angular silhouette, dense border treatment, and a neon-accented primary presentation while preserving the existing button API and Base UI behavior.

#### Scenario: User renders default button
- **WHEN** a user renders `<Button>Label</Button>`
- **THEN** the component displays the tactical primary treatment instead of the near-default shadcn button styling

#### Scenario: User renders non-primary button variants
- **WHEN** a user renders outline, secondary, ghost, destructive, or link button variants
- **THEN** the component keeps the existing variant API while mapping those variants to cyberpunk-ui tactical styling rules

### Requirement: Badge SHALL express tactical status styling
The badge component SHALL render with compact tactical status styling derived from `refs/ref1.html`, including uppercase dense typography, angular silhouette, and variant-specific status emphasis.

#### Scenario: User renders default badge
- **WHEN** a user renders `<Badge>Live Feed</Badge>`
- **THEN** the component displays a tactical status chip treatment instead of the near-default shadcn badge styling

#### Scenario: User renders status variants
- **WHEN** a user renders badge variants such as secondary, destructive, or outline
- **THEN** the component maps those variants to distinct tactical status presentations without changing the public variant API
