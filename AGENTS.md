# AGENTS.md — SWD-085

This file guides AI agents working in this repository. Read it before modifying code.

## Project
- Astro (Hybrid) + React islands + Tailwind CSS + SCSS (BEM 7-1) + Vitest.
- Frontend repo: `Swordsmen-085/SWD-085`. Backend repo: `Swordsmen-085/swd-085-backend-api`.
- Default branch: `dev`. Production branch: `master`. Deploy runs on push to `master`.

## Rules (from camiicode/camiicoderules)
- Read instructions before modifying code. Analyze the project before proposing changes.
- Do not make assumptions about architecture or dependencies. Do not fabricate test results.
- Do not modify files outside the requested scope. Explain significant technical decisions.
- Do not close tasks that are only partially implemented. Request authorization before destructive operations.
- Do not overwrite human-made changes. Do not delete code without verifying dependencies.
- Do not introduce unnecessary dependencies. Check for regressions before finalizing.

## Git
- Branch naming: `<type>/<short-description>` (feature/, fix/, docs/, refactor/).
- Conventional Commits: `<type>: <description>`.
- Atomic commits. No direct pushes to `master` or `dev`. PRs require human approval.
- Feature branches from `dev`. Merge `dev` -> `master` for releases.

## Code
- English only for code (variables, functions, comments). Issues/PRs/docs may be in Spanish.
- BEM with `swd-` prefix. Semantic HTML5. Images via `<img>`/`<picture>`, not `background-image`.
- Accessibility (WCAG), type safety, explicit error handling, security by design.
- DRY, KISS, SOLID where appropriate.

## Testing
- Mandatory TDD. Unit + integration + E2E where appropriate. Regression testing.
- Do not falsify test results or modify tests to hide errors.

## Documentation
- Keep ROADMAP.md, CHANGELOG.md, CONTRIBUTING.md, and this file updated.
" 