# Rocket Icons public release verification — December 5, 2026

[Repository release 0.11.1](https://github.com/rocketclimb/rocketicons/releases/tag/v0.11.1-release)
is published with `rocketicons@0.5.0`, utils/Tailwind 0.9.0 and toolkit/MCP 0.3.0.
All five public registry integrities match [cut 47531106510](https://github.com/rocketclimb/rocketicons/actions/runs/47531106510),
and all five versions include provenance metadata.

[Publish run 47532269477](https://github.com/rocketclimb/rocketicons/actions/runs/47532269477)
accepted every upload. The main package exceeded its ten-minute visibility window;
npm sent its successful-publication notice at 15:06:04 UTC, shortly after the
15:05:50 deadline. After registry identity was verified,
[recovery 47534809424](https://github.com/rocketclimb/rocketicons/actions/runs/47534809424)
logged `skip:` for all five archives and performed no new npm uploads before
creating the GitHub release. [Draft #310](https://github.com/rocketclimb/rocketicons/pull/310)
proposes a longer bounded confirmation window.

## Public package checks

A fresh temporary environment installed the published package using only the
public npm registry, empty user/global npm configuration and no npm/GitHub
credentials. No prepared tarball or source-checkout dependency was substituted.

- CJS and ESM React DOM rendering pass without eagerly loading HTML/XML parsers.
- The catalog reports 55,980 IDs across 34 collections, including 1,671 Iconoir
  icons; a bundled Iconoir SVG resolves locally.
- Clean React/Tailwind 4 and NativeWind 4/Tailwind 3 projects initialize, install
  the public utils/Tailwind runtimes, add icons, pass diagnostics, preserve aliases,
  and make no changes when initialization is repeated.
- Both the CLI and standalone MCP entrypoints advertise all 17 tools, return the
  collection catalog and local Iconoir SVGs, and render comparison PNGs.

The native check installs Expo 52 / React Native 0.76 dependencies and verifies
setup. Its iOS bundle is covered by [release PR #309 CI](https://github.com/rocketclimb/rocketicons/actions/runs/47531594397);
on-device rendering and full standalone Next.js/Vite consumer bundles were not run.

## Published scope and follow-ups

The corrected scoped archives differ from the original candidate only in their
package manifests; every compiled/catalog byte is unchanged, and the main archive
is byte-for-byte identical. The old 0.11.0 tag remains intact.

The public release notes document #284 as a minor catalog update and explicitly
explain the `LuFlipHorizontal2` / `LuFlipVertical2` orientation swap. #283, #294 and
major tooling upgrades remain deferred. Production Pages/Algolia deployment and
main-to-develop synchronization succeeded.

[Draft #297](https://github.com/rocketclimb/rocketicons/pull/297) retains the broader
native-cut, dependency-group and release-policy proposals. The provenance fix is
already merged in [#308](https://github.com/rocketclimb/rocketicons/pull/308).
