# Changelog

## 0.0.5

- Bump `nocoo/base-ci` to `v2026.27` (`a8a318475855`) and pin Node.js `26.15.1` (CVE-2026-143945).

## 0.0.4

- Upgrade `@nocoo/basalt` from `3.3.6` to `^3.5.1`.
- Remove `lucide-react` dependency and migrate shell icons to `@nocoo/basalt/icons`.
- Migrate `web/src/styles.css` to the 2-line `@import "@nocoo/basalt/styles"; @import "tailwindcss";` setup.
- Update `StatCard`/`StatGrid` import to `@nocoo/basalt/components/stat-card` and localize `ChatComposer`, `ChatMessage`, and `ToolChips` in `web/src/components/`.
