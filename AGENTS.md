# Pi Superagent

CLI-first general-purpose multi-task agent with persistent Pi coordination (`lib/`) and a local Basalt management panel (`web/`).
Docs: [README](README.md) · [Architecture](docs/007-architecture.md) · [Basalt Dashboard](docs/011-basalt-dashboard.md) · [Retrospective](Retrospective.md)

## Commands & Pitfalls

- Local panel: `pnpm dev` (`https://superagent.dev.hexly.ai` -> `127.0.0.1:7062`); install with `pnpm install --frozen-lockfile`.
- `pnpm test` requires compiled `lib/` (`pnpm build:cli`); no local hooks (`manual`), so run `pnpm check`, `pnpm lint`, and `git diff --check` before commits.

## Invariants

- Keep `pnpm-workspace.yaml` build restrictions and overrides intact.
- Keep `src/core/` harness-free; `web/` is a loopback CLI/IPC bridge to one process-owned state dir and never imports `Store`, `Engine`, or server runtime.
- Read-only CLI commands must use SQLite read-only mode (`src/store/store-read.ts`) without schema setup so polling never locks a running instance.
- Keep tests isolated in per-run temp dirs (`tests/`); never run live probes (`pnpm test:live`, `scripts/probe-web.ts`) or external API calls in CI.
- `web/` uses `@nocoo/basalt`; follow `system1-design-basalt` Everyday UI rules and native controls ([Basalt Dashboard](docs/011-basalt-dashboard.md)).
- Do not publish packages or alter branch protection without explicit authorization.

## Quality Exceptions

Follows `system1-quality` ([quality-slots.yml](.github/workflows/quality-slots.yml); `quality / Z1: Gate` required on `main`, no CD workflow).

- `L2 Runtime`: `N/A` (no platform runtime binding); `P1 Package`: `N/A` (private package, not published).
- `L3 Integration`: `N/A` (CLI and web tests run in `L1` Vitest); `L4 E2E`: `N/A` (`scripts/probe-web.ts` is `manual`).
