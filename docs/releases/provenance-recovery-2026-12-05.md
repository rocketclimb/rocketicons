# npm provenance recovery — December 5, 2026

[Recovery run 47529726710](https://github.com/rocketclimb/rocketicons/actions/runs/47529726710)
reused the unchanged artifacts from cut 42395102753 after the maintainer corrected
the package-side trusted publisher. npm signed the provenance statement, then
rejected `@rocketicons/utils@0.9.0` with E422: its packed `package.json` had no
`repository.url`, while the statement identified
`https://github.com/rocketclimb/rocketicons`.

This is the first explicit evidence that repository metadata blocks this release.
The earlier E404 did not establish that cause. None of the five target versions
was published by either attempt.

## Correction and prevention

- Declare the GitHub repository and workspace directory in all four scoped
  manifests. The unscoped `rocketicons` manifest already declares the repository.
- Validate all five source manifests before Cut Release installs dependencies.
- Validate the repository in every packed manifest before publication can write
  any package, alongside the existing catalog and archive-identity checks.
- Preserve trusted publishing, 2FA and provenance. No token fallback is added.

The metadata requirement is documented in
[npm's provenance prerequisites](https://docs.npmjs.com/generating-provenance-statements/#prerequisites).
Regression coverage includes absent/empty metadata, a different repository, a
case mismatch, and a malformed prepared archive.

## Corrected candidate

The original `v0.11.0-release` tag already exists, and its archived manifests are
invalid. Do not mutate the archives, move the tag, or retry that candidate.
Repository release **0.11.1** carries the correction through a fresh cut and a new
release PR. The five npm versions remain utils/Tailwind **0.9.0**, toolkit/MCP
**0.3.0**, and `rocketicons` **0.5.0**, provided they are still unpublished at cut
time. The package version and repository release version are independent.

Keep #284's minor classification and its `LuFlipHorizontal2` /
`LuFlipVertical2` migration note. #283, #294 and major tooling upgrades stay
deferred. Verify new archive integrities, public initialization and both MCP
entrypoints after publication, then finalize the public notes. A successful
utils authentication attempt does not establish the publisher settings of the
other packages; report any subsequent error precisely.
