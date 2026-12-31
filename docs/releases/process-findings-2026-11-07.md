# Release process findings — November and December 2026

## Scope and observed behavior

The owner authorized #284–#288 and #290–#292 for this release, with #284 classified as a minor update and the flipped Lucide artwork documented. #283, #294 and major tooling upgrades remain deferred.

The first merge attempt through the GitHub connector returned `403 Resource not accessible by integration`; the authenticated GitHub CLI completed the authorized merges. This is a connector permission limitation, not a repository code defect.

After the base changed, GitHub reported #288 and #284 as conflicting. A normal local merge of the current develop revision completed without textual conflicts for both branches. Those integration commits were pushed without force, preserving the NativeWind configuration, React Native SVG 15.15.x pin, runtime-template migration and telemetry changes. GitHub's earlier conflict response alone was not enough to justify a rebase or discarded changes.

## Blocking integration failure and fix

[Cut Release 42393521458](https://github.com/rocketclimb/rocketicons/actions/runs/42393521458) stopped before packaging because two MCP telemetry fixtures lacked the NativeWind setup newly required by #288. [#298](https://github.com/rocketclimb/rocketicons/pull/298) fixes the fixtures without relaxing production checks or telemetry assertions. [Its validation](https://github.com/rocketclimb/rocketicons/actions/runs/42393909350) passed all 753 automated tests, the full catalog check, the Expo iOS bundle and the static site export before it merged. The release cut is retried from that corrected integrated source.

## Proposed improvements in this PR

1. Run the Expo iOS smoke test in Cut Release after the complete catalog build. Pages CI already has the smoke test, while the cut workflow currently packages without it. This PR adds the missing gate and checks its ordering in the release workflow regression test.
2. Exclude catalog sources, Satori, Cheerio and the NativeWind/React Native dependency stack from routine version and security groups. Individual update PRs remain enabled. The deferred [#294](https://github.com/rocketclimb/rocketicons/pull/294) fails in `element-to-tree.ts` because Cheerio no longer exports `Element`, and also proposes unreviewed artwork/rendering and React Native version changes.
3. Record explicit merge, publisher and post-publication verification gates in the release runbook.

The grouping syntax follows [GitHub's Dependabot options reference](https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference). An exclude-pattern only removes a package from that group; it does not ignore the dependency.

## Further proposals requiring a separate decision

- Require `Test and export static site` on the generated release PR. Main is protected and normally requires one approving review, but its required status-check list was empty on 2026-11-07. This is repository policy configuration rather than a file change; this PR does not alter it.
- Verify unattended npm publication of a new version. The [successful September recovery](https://github.com/rocketclimb/rocketicons/actions/runs/36262440163) logged `skip:` for all five packages after manual publication. It establishes identical archives, not successful trusted-publisher writes. Do not add a personal-token fallback based on that evidence.
- Make curated compatibility notes an explicit input to Cut Release. The current release notes come from the legacy releaser; package changelog entries need an explicit check before the GitHub release is finalized.

## Validation and disposition

This is a follow-up proposal for review, separate from the already authorized release scope. It makes no dependency upgrades, npm publisher changes, branch-protection changes, or production deployments. Workflow tests and YAML/document checks are recorded in the PR before handoff. The release's actual publication result will be recorded in the current QA report.


## Publication gate after the main merge

The corrected [cut 42395102753](https://github.com/rocketclimb/rocketicons/actions/runs/42395102753) prepared repository release 0.11.0 and `rocketicons@0.5.0`. All five archives passed identity/catalog checks, and every new version was absent from public npm before merge. [Release PR #305](https://github.com/rocketclimb/rocketicons/pull/305) passed its complete CI before the owner's administrator merge; main's normal one-review rule could not be satisfied by the same account that authored the generated PR. No protection settings were changed.

[Publication run 42396281909](https://github.com/rocketclimb/rocketicons/actions/runs/42396281909) verified and created the tag, then npm rejected the first upload (`@rocketicons/utils@0.9.0`) with E404/permission denied. No package in the new set had been published by that attempt. Local npm reported ENEEDAUTH and the npm browser opened at Sign In. Account access is needed to inspect the actual trusted-publisher records; the error does not establish which setting is wrong.

After owner sign-in, the active npm account was `programad`. The unscoped `rocketicons` Settings page was available and showed a **Valid** GitHub trusted publisher for `rocketclimb/rocketicons`, workflow `release.yml`, allowing both `npm publish` and staged publishing. No change to that connection is needed.

The public registry lists `programad` and `amorimjj` as maintainers of `rocketicons`, but lists only `amorimjj` for each of `@rocketicons/utils`, `@rocketicons/tailwind`, `@rocketicons/toolkit` and `@rocketicons/mcp`. The scoped utils package exposes no Settings tab to this session, and its access page returns Not Found. The owner's `rocketclimb` team access to the unscoped package does not establish access to the separate scoped packages. The next step is an authorized scoped-package maintainer session, or an owner-approved write-access grant for `programad`, before their trusted publishers can be inspected. This browser-account mismatch does not by itself establish why the CI OIDC publish failed.

As inspected in November, [npm trusted-publishing documentation](https://docs.npmjs.com/trusted-publishers/) requires a matching repository URL, exact owner/repository/workflow fields and permission for the publish operation used. New, unvalidated publisher configurations can also expire. The metadata correction was initially proposed here, then isolated and merged in #308 after the December recovery produced explicit E422 evidence. The historical E404 alone did not establish that cause.

The original permission-recovery plan reused PR #305 and cut 42395102753. That retry was performed on December 5 and exposed invalid packed metadata. **Do not retry #305 now:** preserve its tag and artifacts, and use the corrected 0.11.1 candidate described in the [provenance recovery guide](provenance-recovery-2026-12-05.md). Keep publication open until every registry integrity matches the new cut and public installation checks pass.

## Public notes and machine access

The generated notes for 0.11.0 use an outdated comparison (`v0.9.4-release...v0.10.0`), repeat historical entries, and omit the explicit flipped-icon migration note. The packaged changelog does contain that note. Reviewed public notes are included in #305 and will be applied when the GitHub release is finalized. A follow-up should derive the comparison from the previous successful release and support a curated compatibility section as an explicit input to Cut Release.

A production catalog request using Python urllib's default User-Agent returned HTTP 403 with Cloudflare error 1010. The in-app browser succeeded, and the same HTTP client succeeded with the descriptive `RocketiconsReleaseQA/0.11.0` application User-Agent. This is the [documented Cloudflare Pages behavior](https://developers.cloudflare.com/pages/platform/known-issues/#browser-integrity-check-on-pages). Client examples should identify their application; this finding does not justify disabling site security or a hosting migration.

Production Pages/Algolia deployment currently runs independently of npm publishing. Consider a separate change that gates release-related deployment on successful package publication, so a registry permission failure cannot expose a newer catalog before its npm packages exist. Preserve ordinary website-only deployment behavior when designing that dependency.


## Historical package and publication trail

The scoped packages are active dependencies, not removed packages:

| Evidence | Finding |
| --- | --- |
| [f30adec7](https://github.com/rocketclimb/rocketicons/commit/f30adec7) — 2024-03-29, Jeferson Amorim | Renamed the Tailwind workspace from `@rocket-climb/bolt-tailwind` to `@rocketicons/tailwind`. |
| [63cfe9e4](https://github.com/rocketclimb/rocketicons/commit/63cfe9e4), incorporated by [#158](https://github.com/rocketclimb/rocketicons/pull/158) | Jeferson introduced `@rocketicons/utils`; the original feature commit is dated 2025-09-03 and the integration PR merged in August 2026. |
| [#254](https://github.com/rocketclimb/rocketicons/pull/254) — 2026-09-24, Jeferson J Amorim | Added toolkit/MCP and changed release publication from only `rocketicons` to all five packages in dependency order. |
| Public npm history — 2026-09-26 | Publisher `amorimjj` published utils/tailwind 0.8.0 and toolkit/MCP 0.2.0. Those were the public versions when the November release began; December publication advances them to 0.9.0 and 0.3.0. No deprecation marker was present at the historical check. |
| [#265 recovery guide](https://github.com/rocketclimb/rocketicons/blob/main/docs/releases/recovery-2026-09-26.md) | Records the same E404 failure, manual scoped-package publication, and recovery by verifying/skipping the existing archives. The green recovery did not prove unattended publication of a new scoped version. |

Current source still imports utils runtime helpers, installs utils/Tailwind during initialization, and depends on toolkit/MCP from the main package. No package manifest deletion appears in the integrated history. Removing these packages from the release would require an architectural change, not a release repair.

### Exact package-side checklist for Jeferson

1. Open Settings for `@rocketicons/utils`, `@rocketicons/tailwind`, `@rocketicons/toolkit` and `@rocketicons/mcp` using an account with access to their publisher records.
2. Verify a valid GitHub Actions trusted publisher for organization `rocketclimb`, repository `rocketicons`, workflow filename `release.yml`, with direct `npm publish` allowed and no environment mismatch. The unscoped `rocketicons` connection already matches and is Valid.
3. If ongoing access for `programad` is desired, grant the intended package/team write access explicitly. Confirm the existing scope's administration rather than inferring access from the separate `rocketclimb` owner role.
4. The corrected candidate from cut 47531106510 is now published through #309 and recovery 47534809424. Future recovery must verify exact integrity first and select that corrected PR; the old #305 archives cannot pass provenance validation.
5. After publishing, verify all five registry integrities against the corrected cut. Resume only from that new merged release PR if a transient registry problem occurs; never substitute or modify its archives.

Target versions: utils/Tailwind 0.9.0, toolkit/MCP 0.3.0, then rocketicons 0.5.0. Public install, CLI/MCP checks and finalized GitHub notes remain required after publication. This checklist is a handoff document; no maintainer message or permission change has been performed.

## December recovery disposition

The maintainer confirmed the trusted-publisher update. [Recovery 47529726710](https://github.com/rocketclimb/rocketicons/actions/runs/47529726710) signed provenance for utils, then npm rejected the empty repository URL with E422. No target package was published. [Merged #308](https://github.com/rocketclimb/rocketicons/pull/308) corrects all four scoped manifests, validates source metadata before cut dependency installation, and validates packed metadata before any npm writes. Its complete CI, catalog, native bundle and site export passed.

Repository candidate 0.11.1 preserves the existing failed 0.11.0 tag and the still-unpublished npm target versions. [Cut 47531106510](https://github.com/rocketclimb/rocketicons/actions/runs/47531106510) prepares the corrected archives. This draft retains the broader native-cut and dependency-group proposals; the provenance fix has already shipped separately into develop. Public installation and final publication are now verified; see [the publication record](publication-verification-2026-12-05.md).

## Final public verification and remaining proposals

All five target versions are public with provenance and matching corrected-archive integrities. npm accepted the main upload at 14:55:43 UTC; its successful-publication notice arrived at 15:06:04, shortly after the 15:05:50 confirmation deadline. [Draft #310](https://github.com/rocketclimb/rocketicons/pull/310) proposes a longer bounded window without repeated writes. [Recovery 47534809424](https://github.com/rocketclimb/rocketicons/actions/runs/47534809424) skipped all five existing archives and created the GitHub release. The owner also confirmed accepting membership in the npm rocketicons organization; that confirmation does not imply a particular package-admin role.

Credential-free public installation, CJS/ESM rendering, clean web and NativeWind 4 initialization/addition/diagnostics/idempotency, and both MCP entrypoints pass. Production deployment and main/develop synchronization also pass. The public notes preserve #284's minor classification and flip migration guidance; deferred work stays outside the release. This PR remains a proposal for the native cut gate, dependency grouping and runbook improvements.
