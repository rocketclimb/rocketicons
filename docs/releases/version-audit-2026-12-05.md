# Release version audit — December 5, 2026

The published npm versions are the originally planned minor increments. No npm
version was skipped during the provenance repair or the registry-wait recovery.

| npm package | Previous published version | Current `latest` |
| --- | --- | --- |
| `rocketicons` | 0.4.0 | 0.5.0 |
| `@rocketicons/utils` | 0.8.0 | 0.9.0 |
| `@rocketicons/tailwind` | 0.8.0 | 0.9.0 |
| `@rocketicons/toolkit` | 0.2.0 | 0.3.0 |
| `@rocketicons/mcp` | 0.2.0 | 0.3.0 |

## Why the repository release is 0.11.1

The root/monorepo version names the GitHub release and is separate from the npm
package versions. The previous successful repository release was 0.10.0.
`v0.11.0-release` was reserved at `9f089cb5` before its first publication failed;
that tag exists, but no successful GitHub release was created for it.

Correcting the scoped package manifests required a fresh candidate. The workflow
refuses to reuse an existing tag for different source, so the correction advanced
only the repository number to 0.11.1. All five npm versions stayed unchanged.
The published `v0.11.1-release` tag points to `d5a330c5`, whose tree exactly matches
the corrected cut's `cf843ae9` tree.

The extra repository patch was a consequence of reserving a tag before detecting
invalid packed metadata. It was not required by npm's version numbering itself.
Earlier archive validation would have avoided this particular failed candidate.
Keep the already-published version numbers and historical tags intact; creating a
retroactive successful 0.11.0 release would misrepresent the publication history.

## Bookkeeping correction and prevention

The audit found that the manual root correction had left
`.versions.json["rocketclimb-icons"]` at 0.11.0 while the root manifest and
lockfile were already 0.11.1. Align that saved baseline to 0.11.1, preserving
workspace baselines and the legacy hash. Reject missing or mismatched root
baselines before any future cut; do not silently rewrite an inconsistent input.

Validate all five real archives offline after release metadata generation and
again before tag creation. The validation-only command reads manifests, catalog
identity and integrity without invoking npm or package lifecycle scripts. Tests
exercise valid archives with an npm executable that fails if called, invalid
repository metadata, stale/missing baselines and the workflow step ordering.

These changes affect release tooling and bookkeeping. They do not alter or
republish the current packages, move tags, or choose another version.

## Additional identity and scope checks

- Fresh registry histories and `latest` tags agree with the table above.
- All five locally prepared archive hashes still match public npm metadata;
  every advertised ECDSA registry signature verifies against npm's public keys.
- Decoded provenance subjects match those digests and identify
  `rocketclimb/rocketicons`, `.github/workflows/release.yml`, main commit
  `d5a330c5` and original publishing run 47532269477.
- The final recovery's `skip:` entries mean it found identical versions already
  uploaded; they do not mean version numbers were skipped.
- All eight approved PRs are ancestors of the published commit. #283, #294 and
  major tooling PRs #223/#222/#221 are not included.
- The public release notes retain #284's minor classification and explicit
  `LuFlipHorizontal2` / `LuFlipVertical2` migration guidance. The stable `latest`
  tag is correct; the much older `rc` channel was not changed by this release.

The previously recorded clean public installation and CLI/MCP checks remain
applicable because the audited package bytes are unchanged. See [publication verification](publication-verification-2026-12-05.md).
