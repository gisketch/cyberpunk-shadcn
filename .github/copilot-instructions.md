This project uses [OpenSpec](https://github.com/Fission-AI/OpenSpec) for spec-driven development (SDD).

## OpenSpec Context

- All changes follow the OpenSpec artifact workflow: proposal → specs → design → tasks → implement → verify → archive.
- Active changes live in `openspec/changes/<name>/`. Archived changes in `openspec/changes/archive/`.
- Main specs (source of truth) live in `openspec/specs/<domain>/spec.md`.
- Delta specs in changes describe what's being ADDED, MODIFIED, or REMOVED — not full rewrites.
- The OpenSpec CLI (`openspec`) manages change lifecycle. Use `openspec status --change "<name>" --json` to check state.

## Preferred Workflow

- Use `/opsx-one` for end-to-end work when you want one guided flow from intake through archive.
- Use generated `/opsx:new`, `/opsx:apply`, `/opsx:verify`, `/opsx:archive`, `/opsx:sync`, `/opsx:continue`, `/opsx:explore`, and `/opsx:onboard` commands when working phase-by-phase.
- Use structured questions for decisions and track progress with the tooling available in the current environment.

## Conventions

- Change names use kebab-case: `add-feature`, `fix-bug`, `refactor-module`.
- Task checkboxes in `tasks.md` drive progress: `- [ ]` incomplete, `- [x]` complete.
- Artifacts reference each other — read dependencies before creating new ones.
- `context` and `rules` from `openspec instructions` CLI output are constraints for the AI, never copied into artifact files.
- Baseline specs in `openspec/specs/` should describe current foundation behavior, not future aspirations.
