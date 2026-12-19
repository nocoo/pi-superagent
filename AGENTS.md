# Pi Superagent

CLI-first general-purpose multi-task agent with persistent Pi coordination (`lib/`) and a local Basalt management panel (`web/`).
Docs: [README](README.md) · [Architecture](docs/007-architecture.md) · [Basalt Dashboard](docs/011-basalt-dashboard.md) · [Retrospective](Retrospective.md)

## Commands & Pitfalls

- Local panel: `bun run dev` (`https://superagent.dev.hexly.ai` -> `127.0.0.1:7062`); install with `bun install --frozen-lockfile --ignore-scripts` (`bun@1.5.0`).
- `bun test tests` requires compiled `lib/` (`bun run build:cli`, kept on `tsc` to preserve the Node module layout and `.d.ts` files). `bun run check` runs `fmt --check`, `lint --max-warnings=0`, and `bun check` (root + `web/tsconfig.json`).
- Local hook: `.githooks/pre-commit` (`git config core.hooksPath .githooks`) checks staged format/lint, `gitleaks`, and an index snapshot (`S1`/`B1`/`L1`).

## Invariants

- Keep `package.json` `overrides` intact and do not add `trustedDependencies` (`protobufjs` lifecycle script stays blocked; CI installs with `--ignore-scripts`).
- Never introduce `Bun.*` globals into `src/`, `lib/`, or `web/dist/`; `tsconfig.build.json` stays pinned to `"types": ["node"]`.
- `tests/cli.spec.ts` and `tests/control-cli.spec.ts` spawn `node` (not `process.execPath`) so `node:sqlite` `{ readOnly: true }` is verified against the real Node runtime (CI `L1` installs Node for this).
- Keep `src/core/` harness-free; `web/` is a loopback CLI/IPC bridge to one process-owned state dir and never imports `Store`, `Engine`, or server runtime.
- Read-only CLI commands must use SQLite read-only mode (`src/store/store-read.ts`) without schema setup so polling never locks a running instance.
- Keep tests isolated in per-run temp dirs (`tests/`); never run live probes (`bun run test:live`, `scripts/probe-web.ts`) or external API calls in CI.
- `web/` uses `@nocoo/basalt`; follow `system1-design-basalt` Everyday UI rules and native controls ([Basalt Dashboard](docs/011-basalt-dashboard.md)).
- Do not publish packages or alter branch protection without explicit authorization.

## Quality Exceptions

Follows `system1-quality` ([quality-slots.yml](.github/workflows/quality-slots.yml); `quality / Z1: Gate` required on `main`, no CD workflow).

- `L1 Unit`: Bun LCOV aggregate ratchet is `min-lines: 77`, `min-functions: 80` (baseline `77.20%` / `80.11%`); `source-globs` is left unset because `src/cli/commands/*` run in child Node processes and `src/sources/github*.ts` are live-only.
- `L2 Runtime`: `N/A` (no platform runtime binding); `P1 Package`: `N/A` (private package, not published).
- `L3 Integration`: `N/A` (CLI and web tests run in `L1` Bun test); `L4 E2E`: `N/A` (`scripts/probe-web.ts` is `manual`).
