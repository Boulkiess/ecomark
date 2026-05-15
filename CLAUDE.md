# CLAUDE.md — Project Rules

## Technology Constraints

- **Only open source and free technology.** No proprietary SaaS services, no paid APIs, no closed-source dependencies.
- Prefer **Python** for the backend, **React** (TypeScript) for the frontend.
- Alternative stacks are acceptable if explicitly justified in the planning document.

## Code Quality & Testing

- Before every commit, all quality checks must pass:
  - **Python:** `ruff` (linting + formatting), `mypy` (type checking), `pytest` (unit tests)
  - **Frontend:** `prettier` (formatting), `eslint` (linting), `vitest` (unit tests), `tsc` (type checking)
  - Additional tools may be added as the project evolves.
- **Test backend routes yourself** before committing — run the server locally and hit the endpoints with curl or httpie. Do not commit untested routes.
- All new features must have corresponding unit tests.

## Configuration

- **Python:** All configuration (dependencies, tool settings, scripts) must be gathered in `pyproject.toml`. Do not use separate `setup.py`, `setup.cfg`, `requirements.txt`, or scattered config files.

## Git Workflow

- **Commit regularly** — after each milestone or logical unit of work. Do not batch unrelated changes into a single commit.
- Update **CHANGELOG.md** before each commit. Follow the Keep a Changelog format: `Added`, `Changed`, `Fixed`, `Removed` under a versioned heading.
- Commit messages should follow Conventional Commits: `feat:`, `fix:`, `docs:`, `chore:`, `test:`, `refactor:`.

## Internationalization (i18n)

- The app must fully support i18n from the start. No hardcoded user-facing strings.
- Frontend: use `react-i18next`. Backend: use `Babel` or equivalent for locale-aware responses where needed.
- Initial languages: English (en) + French (fr). Additional languages can be added by the community.

## Skill Routing

When the user's request matches an available skill, invoke it via the Skill tool. When in doubt, invoke the skill.

Key routing rules:
- Product ideas/brainstorming → invoke /office-hours
- Strategy/scope → invoke /plan-ceo-review
- Architecture → invoke /plan-eng-review
- Design system/plan review → invoke /design-consultation or /plan-design-review
- Full review pipeline → invoke /autoplan
- Bugs/errors → invoke /investigate
- QA/testing site behavior → invoke /qa or /qa-only
- Code review/diff check → invoke /review
- Visual polish → invoke /design-review
- Ship/deploy/PR → invoke /ship or /land-and-deploy
- Save progress → invoke /context-save
- Resume context → invoke /context-restore
