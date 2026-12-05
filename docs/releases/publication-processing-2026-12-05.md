# Accepted npm upload exceeded the confirmation window

[Release Packages 47532269477](https://github.com/rocketclimb/rocketicons/actions/runs/47532269477)
accepted all five corrected uploads. The four scoped packages became public with
archive integrities matching [cut 47531106510](https://github.com/rocketclimb/rocketicons/actions/runs/47531106510).
npm returned success for `rocketicons@0.5.0` at **14:55:43 UTC**, but registry
reads still did not expose it when confirmation stopped at **15:05:50 UTC**.
There was no npm rejection for that upload. The GitHub release step was correctly
skipped because publication was not yet confirmed.

## Proposed change

Allow twenty minutes of confirmation after a successful upload, retaining the
30-second read interval, exact integrity checks and a single write per package.
Rejected uploads keep their short race check and original error. The limit still
fails clearly when the registry never exposes a package.

Regression coverage simulates visibility after fourteen minutes and proves there
is no second upload, checks bounded twenty-minute exhaustion, and preserves
immediate failure on different archive bytes or registry errors. This changes
only the confirmation window; it cannot accelerate npm processing.

## Recovery of this release

The current candidate and versions remain unchanged. Wait until the main version
is publicly visible with the prepared integrity before resuming #309. The
recovery workflow will then verify and skip all identical published archives,
and create the GitHub release. Do not resubmit an accepted upload merely because
the confirmation window expired, rebuild the archives, or disable provenance.

This follow-up is a proposal. It does not change npm publisher permissions,
perform another upload, or alter the running/failed release's prepared artifacts.

## Final disposition

npm sent the successful main-package publication notice at **15:06:04 UTC**, fourteen seconds after the old confirmation deadline. All five public registry hashes were subsequently verified against the corrected cut. [Recovery 47534809424](https://github.com/rocketclimb/rocketicons/actions/runs/47534809424) skipped all five existing archives, made no new npm uploads and created the GitHub release. Public consumer verification is recorded in [the publication record](publication-verification-2026-12-05.md).

The current release is complete. This twenty-minute-window proposal remains separate and unmerged; its focused release tests pass. It addresses the observed timeout without changing the package versions, artifact bytes or npm authentication.
