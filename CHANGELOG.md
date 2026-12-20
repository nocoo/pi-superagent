# Changelog

## 0.0.7

- Upgrade `@nocoo/basalt` to `3.7.0` and adopt unified Sidebar controls (`SidebarItem`, `SidebarPartition`, `SidebarSearch registerShortcut`).

## 0.0.6

- Migrate toolchain from `pnpm` (Biome/Vitest) to Bun `1.5.0` native `check`/`lint`/`fmt`/`test`, lockfile (`bun.lock`), `.githooks/pre-commit`, and native Bun CI slots.
- Bump `nocoo/base-ci` to `v2026.29` (`38ddab065c72`).

## 0.0.5

- Bump `nocoo/base-ci` to `v2026.27` (`a8a318475855`) and pin Node.js `26.15.1` (CVE-2026-143945).

## 0.0.4

- Upgrade `@nocoo/basalt` from `3.3.6` to `^3.5.1`.
- Remove `lucide-react` dependency and migrate shell icons to `@nocoo/basalt/icons`.
- Migrate `web/src/styles.css` to the 2-line `@import "@nocoo/basalt/styles"; @import "tailwindcss";` setup.
- Update `StatCard`/`StatGrid` import to `@nocoo/basalt/components/stat-card` and localize `ChatComposer`, `ChatMessage`, and `ToolChips` in `web/src/components/`.
