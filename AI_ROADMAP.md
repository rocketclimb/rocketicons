# Rocketicons AI-First Roadmap

## Goal

Make Rocketicons the easiest and safest icon system for coding agents to discover, understand, and use in React and React Native projects.

The core product advantage must be stated consistently:

> Rocketicons adds only the icons a project chooses. The CLI writes the selected icon components into the user's source tree, so the application does not import an entire icon collection and does not depend on tree-shaking to remove thousands of unused icons.

Rocketicons should be equally pleasant for humans, but every important workflow must also be deterministic, non-interactive, machine-readable, and easy for an agent to verify.

## Current state

### Completed foundation

- [x] Export the website as portable static files.
- [x] Remove runtime SQLite, middleware, request-time routes, and Vercel dependencies.
- [x] Keep functional application URLs independent from the deployment hostname.
- [x] Generate English and Portuguese pages statically.
- [x] Publish a versioned static catalog under `/ai/v1/`.
- [x] Publish collection indexes and icon shards with stable schemas.
- [x] Keep catalog references root-relative.
- [x] Add the static-site build and deployment workflow (currently Cloudflare Pages).
- [x] Configure the custom hostname, DNS, and production `SITE_ORIGIN`, and verify the live deployment.

## Roadmap maintenance

This file is the source of truth for AI-first product progress.

**Last audited against the implementation:** 2026-09-23

Checkbox meaning:

- `[x]` — implemented and verified.
- `[ ]` — not complete; **Partial:** and **Deferred:** notes explain intentional intermediate states.

- Update this roadmap in the same pull request or commit that completes, changes, defers, or removes a roadmap item.
- Mark an item complete only after its implementation and proportionate verification are present in the repository or, for deployment work, verified in the target environment.
- Keep partially completed work unchecked and add a short **Partial:** note describing what remains.
- Add newly discovered follow-up work to the appropriate milestone instead of relying only on issues, pull-request descriptions, or chat history.
- When implementation changes the delivery model or terminology, update the affected roadmap text rather than preserving obsolete wording.
- During roadmap reviews, compare the checkboxes with the implementation and correct any drift.

### Existing product behavior to preserve

The current CLI already follows the right lightweight model:

1. `rocketicons init` prepares a local Rocketicons source directory.
2. `rocketicons add @collection/icon` selects one icon.
3. The CLI writes that icon's component into the application source tree.
4. The application owns and compiles only the selected icon source.

This differs from installing a package containing every icon and hoping the bundler removes unused exports. Documentation, examples, metadata, and agent tools must explain this accurately.

The current implementation still installs the shared Rocketicons utilities and Tailwind integration during initialization. We should describe those small shared dependencies honestly and measure their cost rather than claiming that the result has no dependencies.

## Product principles

1. **Minimal by construction** — copy only selected icons; do not make bundle size depend on tree-shaking.
2. **One source of truth** — CLI, MCP, website, search, and documentation consume the same versioned catalog schema.
3. **Deterministic operations** — the same input, catalog version, and configuration produce the same files.
4. **Agent-safe defaults** — support dry runs, structured output, explicit workspace boundaries, and clear errors.
5. **Progressive disclosure** — give an agent a small index first and detailed SVG data only when requested.
6. **Verifiable results** — every mutation reports files changed and provides a command or machine-readable result to validate them.
7. **Stable public contracts** — version schemas and identifiers; never silently change generated output.
8. **Honest positioning** — demonstrate advantages with reproducible measurements, not “AI” keyword stuffing or hidden content.

## Recommended implementation order

### Milestone 2 — Accurate product content and AI discovery

This should be completed before promoting the MCP server. An agent cannot choose Rocketicons correctly if the public explanation is outdated.

#### Refresh public content

- [x] Rewrite the home page around the “add only what you use” workflow.
- [x] Rewrite Getting Started to lead with the CLI workflow.
- [x] Rewrite Adding Icons with copy-pasteable CLI examples and generated-file examples.
- [x] Update the root README and package READMEs.
- [x] Display the generated Rocketicons/catalog version and content update date where useful.
- [x] Remove old statements implying that users must import the complete `rocketicons` package.
- [x] Document the shared runtime/Tailwind dependencies installed by `init`.
- [x] Add React, Next.js, Vite, Expo, and React Native quick starts.
- [x] Document JavaScript and TypeScript output where supported.
- [x] Explain when users should commit generated icon files.
- [x] Add migration instructions from `react-icons` and similar packages.
- [x] Add an honest comparison page covering installed size, application bundle behavior, platform support, styling, and offline use.
- [x] Replace all stale website and Ignition deployment instructions, including the old Vercel deployment text.

#### Establish one canonical message

Use a consistent short explanation across the website, npm, GitHub, `llms.txt`, MCP, and CLI help:

> Search thousands of open-source icons, then add only the icons your project uses. Rocketicons writes selected components into your source tree for React and React Native, with Tailwind-compatible styling. No full icon collection is imported into the application, and unused icons do not rely on tree-shaking to disappear.

**Progress:** the website, GitHub/npm READMEs, LLM discovery files, CLI help, and MCP package documentation use this message.

#### Publish LLM discovery files

Use the established plural filename as the canonical entry point:

- [x] `/llms.txt` — concise project summary, recommended workflow, primary documentation links, catalog links, CLI commands, MCP instructions, and licensing guidance.
- [x] `/llms-full.txt` — optional consolidated documentation for tools that want a larger context document.
- [ ] `/llm.txt` — optional compatibility copy or redirect only if real clients are found to request the singular form.
- [x] Reference `/llms.txt` from the HTML metadata and human documentation where appropriate.
- [x] Generate both language-neutral machine files from source content during the static build.
- [x] Keep these files concise enough to avoid wasting agent context.
- [x] Publish parseable Markdown resource links in both LLM guides, with absolute URLs that preserve a deployment base path, and keep the recommended agent workflow aligned with current CLI and MCP tools. The CLI guide requires `init` before `add`; the MCP plan/apply path includes setup.

#### Make the website navigable by agents

- [x] Give the logo link and icon-only navigation controls accessible names in English and Portuguese, and remove invalid ARIA from the logo SVG group.
- [x] Show a small, server-rendered agent entry point in both localized homepage footers, linking to the workflow guide, machine-readable catalog, and `llms.txt`.
- [ ] Verify the deployed mobile Agentic Browsing audit after the production release. **Partial:** source and static-output checks are complete; the live report must be rerun after deployment.

#### Add agent-oriented examples

- [x] “Find an icon and add it” end-to-end example.
- [ ] Batch icon installation example. **Deferred:** the current CLI accepts one icon per command; the documentation shows a safe repeated-command workflow until batch add lands.
- [x] React and React Native rendering examples.
- [x] Tailwind color, size, dark-mode, and state examples.
- [x] A verification example showing exactly which files should be created.
- [x] An example prompt that tells an agent to use Rocketicons without embedding private assumptions.

### Milestone 3 — CLI vNext

The CLI is the most important agent interface because it performs the useful project change.

#### Command design

- [x] `rocketicons init`
- [x] `rocketicons search <terms>`
- [x] `rocketicons list [collection]`
- [x] `rocketicons info <icon>`
- [x] `rocketicons add <icon...>` for one or many icons
- [x] `rocketicons remove <icon...>`
- [x] `rocketicons upgrade --dry-run --json` and `rocketicons upgrade --plan-id <id> --json` migrate catalog metadata while preserving installed components; verified through packed CLI and MCP artifacts.
- [ ] `rocketicons update [icon...]`
- [x] `rocketicons doctor`
- [x] `rocketicons config`
- [x] `rocketicons mcp` starts the local stdio server from the CLI package.

**Release preparation (2026-11-07):** publish the reviewed Lucide 1.55.0 / Octicons 19.40.0 refresh as a minor update. Call out the reversed `LuFlipHorizontal2` / `LuFlipVertical2` artwork in the package changelog and public release notes. The first integrated cut exposed two stale MCP telemetry fixtures after NativeWind setup validation; those fixtures now use the shared complete NativeWind configuration while retaining the health and confirmed-addition assertions. Release verification remains pending. A second cut passed the suites but exposed stale tag extraction from releaser output; tag generation now uses the generated root manifest, with stable-version and artifact identity checks retained.

#### Agent-friendly behavior

- [x] Add `--json` to every read command and mutation result.
- [x] Add `--yes` for non-interactive execution.
- [ ] Add `--dry-run` with an exact file-change preview. **Partial:** generated-file changes are exact; package-manager lockfile effects are identified but their exact diff is only known after install.
- [x] Add `--cwd <path>` and never mutate outside the resolved project root.
- [ ] Add `--package-manager npm|pnpm|yarn|bun`, with safe automatic detection. **Partial:** detection and command routing are implemented; live installation fixtures for pnpm, yarn, and bun remain.
- [ ] Publish compatible `@rocketicons/utils` and `@rocketicons/tailwind` runtime versions before promoting init. **Partial:** setup now derives its runtime requirements from the workspace versions bundled with the toolkit after release versioning. The npm `@rocketicons/tailwind@0.2.6` package depends on `@rocketclimb/tw-utils` from GitHub Packages and failed a clean npm initialization without credentials. LLM guides state the required CLI/MCP versions and a source-checkout fallback without claiming whether those versions are published; live npm installation verification remains pending.
- [x] Add `--catalog-version` or an equivalent reproducibility control. `rocketicons.json` pins the catalog used for new additions. Explicit preview/apply upgrades advance that pin while retaining per-icon provenance and existing files; mismatched add operations still require an upgrade first.
- [ ] Use documented, stable exit codes.
- [x] Write diagnostics to stderr and structured results to stdout.
- [ ] Make `init`, `add`, `remove`, and `update` idempotent. **Partial:** init, add, and remove are verified; update is not implemented.
- [x] Support exact icon IDs, component names, and unambiguous search results. Collection-qualified IDs disambiguate duplicate IDs across collections.
- [ ] Return useful alternatives when an icon name is not found.
- [x] Never require an interactive prompt when all required arguments are supplied.
- [x] Avoid shell interpolation for paths and package commands.
- [x] Use atomic writes and preserve unrelated user changes.

#### Project manifest and provenance

- [x] Add a small project manifest such as `rocketicons.json`.
- [x] Record catalog/package version, output path, platform, and installed icon IDs. Optional per-icon catalog versions retain original provenance across project catalog upgrades; older schema-1 manifests remain readable.
- [x] Add a generated-file comment containing icon ID, collection, version, and license reference.
- [x] Detect local modifications before overwriting generated icons.
- [x] Hash a code-aware normalized copy of generated icon components so formatting-only edits remain current; report other edits as reusable, protected customizations in CLI and MCP workflows. Legacy byte hashes remain readable.
- [x] Replace unmodified core templates written by earlier toolkit releases during setup and icon plans; edited core files are still rejected as user changes.
- [ ] Provide a machine-readable diff when updating icons.
- [ ] Allow fully offline repeatable installation from a cached catalog. **Partial:** catalog and SVG assets are bundled and icon addition is offline; first-time runtime dependency installation still needs published compatible packages or an existing cache.

#### Performance claims to measure

- [ ] Time to search and add one icon.
- [ ] Files and bytes added for one, ten, and one hundred icons.
- [ ] Shared runtime dependency size.
- [ ] Resulting web and React Native bundle impact. **Partial:** core no longer imports the utils SVG parser. Unminified, with React and React Native externals, a Metro iOS bundle of `rocketicons/core` dropped from 105 modules (3.1 MB) to 14 modules (88 KB). An esbuild browser bundle dropped from 87 inputs (689 KB) to 3 inputs (3.7 KB). Minified application fixtures and full icon-package comparisons remain unmeasured.
- [ ] Comparison with importing from full icon packages, using reproducible fixtures.

### Milestone 4 — MCP server

Build the MCP server on the same toolkit layer used by the CLI. Do not create separate search, resolution, or generation logic.

#### Recommended MCP tools

- [x] `search_icons(query, collections?, variants?, limit?)`
- [x] `recommend_icons(project_path, intent, from_file?, limit?)` checks installed icons for reuse, searches existing project collections first, and returns Web and React Native usage. An optional source file makes imports relative and resolvable.
- [x] `get_icon(icon_id)`
- [x] `get_icon_svg(icon_id)` returns complete SVG markup from bundled icon data for HTML and other non-React projects without setup.
- [x] `compare_icons(icon_ids)` returns an offline visual contact sheet for up to five exact icons, with cell metadata and SVG links.
- [x] `get_icon_usage(icon_id, target?, language?, project_path?, from_file?)` returns a resolvable relative import when given a project and source file, without guessing an alias otherwise.
- [x] `plan_project_upgrade(project_path)` and `apply_project_upgrade(project_path, plan_id, dry_run?)` preview and apply manifest-only upgrades, reject stale plans and downgrades, and preserve missing, customized, or retired catalog entries. Verified for TS/JS React and React Native, including `0.3.3` migration and packed-package CLI/MCP smoke tests.
- [x] `plan_icons(project_path, icon_ids, from_file, ...)` previews exact managed paths and hashes, dependencies, and package-manager effects without writes.
- [x] `apply_icons(project_path, icon_ids, plan_id, from_file, ..., dry_run?)` rejects stale plans, applies setup and batch addition, and verifies the files and project health in TS/JS React and React Native fixtures.
- [x] `list_collections()`
- [x] `get_collection(collection_id)`
- [x] `add_icons(icon_ids, project_path, dry_run?)`
- [x] `remove_icons(icon_ids, project_path, dry_run?)`
- [x] `inspect_project(project_path)`
- [x] `doctor(project_path)`
- [x] Treat edited installed components as project-owned customizations: `inspect_project` and `doctor` report them, recommendations reuse them, and add/plan preserve them while removal stays protected.
- [x] Register the Rocketicons plugin automatically in an existing Tailwind CSS 4 web stylesheet; include the CSS edit in dry runs and plans, and diagnose missing web styling integration. React Native projects on NativeWind 4 (Tailwind CSS 3) get `nativeIconPlugin` registered in their existing CommonJS, ESM, or TypeScript `tailwind.config.*`, plans include that edit, and `doctor` diagnoses the Tailwind version, NativeWind preset, plugin, stylesheet import, Metro `withNativeWind`, and `nativewind/babel` preset; the framework quick start documents the full setup. **Follow-up:** NativeWind 5 (Tailwind CSS 4) is detected but not configured or diagnosed yet.
- [ ] `init_project(project_path, target?, language?, package_manager?, stylesheet_path?, dry_run?)`. **Partial:** file setup and dry runs pass TS/JS React/React Native fixtures, including Tailwind 4 web stylesheet registration; a clean real npm install waits on compatible runtime package publication, including an `@rocketicons/tailwind` release whose `tailwindcss >=3.4.0` peer range installs beside NativeWind 4 (0.8.0 requires Tailwind CSS 4 and fails with ERESOLVE).

#### Recommended MCP resources

- [x] Catalog metadata and schema.
- [x] Collection indexes.
- [x] Documentation topics.
- [x] License and attribution information.
- [x] CLI configuration schema.

#### Delivery model

- [x] Start with a local stdio MCP server distributed with the CLI or as a small sibling package. `@rocketicons/mcp@0.2.0` is published and tested over stdio, and the CLI exposes `rocketicons mcp`.
- [x] Make read-only discovery usable without initializing a project.
- [x] Require an explicit project path for mutations.
- [x] Restrict writes to the selected workspace. Dependency installation is rejected when a parent package-manager workspace could receive writes outside `project_path`; preinstalled workspace dependencies remain supported.
- [x] Return structured content plus a short human-readable summary.
- [x] Advertise output schemas for every MCP tool and return structured errors with actionable next steps and a text fallback.
- [x] Expose dry-run results before file mutations.
- [ ] Consider a hosted read-only MCP server later; do not make local icon installation depend on a hosted service. **Follow-up:** [#277](https://github.com/rocketclimb/rocketicons/issues/277) evaluates a Cloudflare Worker endpoint for remote clients; it does not block local telemetry.
- [x] Add explicit opt-in local MCP usage instrumentation with bounded delivery and unchanged tool behavior when disabled or unavailable. [#274](https://github.com/rocketclimb/rocketicons/issues/274) wraps all 17 tools, counts confirmed additions without repairs, and verifies consent, failure isolation, both stdio entrypoints, and package behavior. The production collector endpoint remains unset, so this build performs no telemetry requests or buffering even with opt-in. Deployment and reporting remain #275–#276; see the [v1 contract](packages/mcp/contracts/telemetry/v1/README.md).
- [ ] Publish setup examples for Codex, Claude Code, VS Code, Cursor, and other clients only after verifying their current configuration formats. **Partial:** the MCP README and English/Portuguese website guides include general stdio setup and copyable Codex, Cursor, and Claude Code configurations checked against official documentation. VS Code and other client examples remain. The MCP package and all setup guides require Node.js 20.9.0 or newer, matching sharp.
- [x] Validate Algolia icon IDs and requested filters against the bundled catalog before returning results. This keeps older installed MCP versions from offering icons they cannot add when the shared Algolia index moves to a newer release; unknown hits trigger local fallback. Per-record catalog versioning was removed because the index contains only the current release.
- [ ] Deploy `/ai/v1/search-config.json` with a public search-only key. **Partial:** the package bundles the existing browser-visible search-only credentials, and live MCP searches for `food` return Algolia results with collection and variant filters. The public config endpoint still returns 404.
- [ ] Extend the release pipeline to publish `@rocketicons/utils`, `@rocketicons/tailwind`, `@rocketicons/toolkit`, and `@rocketicons/mcp` in dependency order before the `rocketicons` package. **Partial:** Cut Release now generates all collections automatically before workspace tests and verifies every generated export and catalog record; build failures propagate to CI. New workspace version baselines are initialized automatically, and exact internal dependency pins are aligned after version bumps. CLI runtime requirements are generated from the packaged runtime versions; initialization respects explicit and inherited baseUrl settings. An explicit refresh can regenerate artifacts for an untouched open release PR using a leased branch update. The repository token pushes the branch and explicitly dispatches validation; the PR credential is only used for PR access, so it does not need repository write permission. The release 0.10.0 merge exposed a cut lookup failure that recovered on retry, squash-merge conflicts during branch synchronization, and npm E404 when publishing the first scoped package. The retry created the release tag but did not publish the new packages. Recovery now uses the recorded cut run with bounded API retries, verifies squash-release history before syncing, resumes matching tags and npm archives safely, and supports manual recovery of a merged release. Publication now skips identical existing versions for every package, including packages published manually, and checks again if a publish races another publisher or registry reads lag. Existing npm authentication and provenance behavior is retained. Regression tests cover lookup failures, squash conflicts and partial publication. See [the recovery guide](docs/releases/recovery-2026-09-26.md). Release 0.10.0 is now published: all five npm archives match the prepared artifacts, and recovery completed after maintainer publication of the scoped packages. npm accepted the main package but needed about seven minutes to expose it; successful uploads now allow ten minutes of confirmation waiting without republishing, while rejected uploads retain the short race check. Regression tests simulate delayed visibility, bounded exhaustion and immediate integrity/registry failures. Unattended publication of new scoped packages and a fresh public npm installation remain pending. The December 5 recovery passed the earlier authentication barrier but npm rejected the prepared utils archive with E422: missing `repository.url` did not match the provenance repository. All four scoped manifests now declare the repository, and release preflight checks source manifests before dependency installation plus packed manifests before any npm writes. Repository candidate 0.11.1 supersedes the failed 0.11.0 candidate without moving its existing tag or changing the five still-unpublished npm versions. Successful publication and clean public installation remain pending.
- [ ] Expand the scored search benchmark beyond the initial 15 Feather cases and measure live Algolia relevance. **Partial:** the local top-5 benchmark passes 14 of 15 English and PT-BR requests.

- [ ] Harden release gates, publisher metadata and dependency grouping. **Partial:** #308 adds the scoped repository metadata and source/archive provenance validation after npm reported E422 on December 5. Draft #297 retains the Cut Release native smoke gate and dependency-group exclusions. Required PR status contexts, curated-note automation and publication/deployment ordering remain proposals. The corrected 0.11.1 candidate and clean public installation are being verified; the previous 0.11.0 archives must not be retried. See [release findings](docs/releases/process-findings-2026-11-07.md).

### Milestone 5 — Expand `/ai/v1/`

The current catalog, collection indexes, and 500-icon shards are the correct base. Add discoverability and validation around them.

- [ ] Publish JSON Schema files for every public interface. **Partial:** schemas now cover capabilities and icon-context index/data envelopes; the catalog, collection index, and SVG shard interfaces still need published schemas.
- [x] Publish `/ai/v1/capabilities.json` describing versions and available resources.
- [ ] Publish a compact search index containing normalized names, aliases, tags, collection, component, and shard number. **Partial:** a 55,980-icon compact index is generated and bundled with the local application/MCP packages; the public `/ai/v1/` artifact remains pending.
- [ ] Add synonyms and semantic tags without changing stable icon IDs. **Partial:** reviewed English and PT-BR semantics cover all 219 Weather Icons, 189 Simple Line Icons, 287 Feather Icons, 364 Go Icons, 192 Devicons, 332 Radix Icons, 288 Circum Icons, 329 Flat Color Icons, 1 Rocketicons icon, 336 Typicons, 352 Themify Icons, 653 VS Code Codicons, 460 Heroicons, 972 Heroicons 2, 491 IcoMoon Free icons, 637 Grommet Icons, 704 css.gg icons, 696 Ionicons, 848 Ant Design Icons, 6,184 Tabler icons, 1,332 Ionicons 5 icons, 1,611 Font Awesome 5 icons, 1,544 Line Awesome icons, 1,634 BoxIcons icons, 2,754 Bootstrap Icons, 2,058 Font Awesome 6 icons, 4,040 Game Icons, 4,341 Material Design icons, 9,072 Phosphor icons, 3,188 Remix icons, 3,458 Simple Icons, 2,123 Lucide icons, and 1,671 Iconoir icons (53,360 reviewed bindings across 33 of 34 collections). Lucide's 2,122 bilingual semantic families are verified against lockfile-installed lucide-static 1.55.0, and Go's 343 families against Octicons 19.40.0 (see [the 2026-10-19 refresh](docs/icon-pack-update-2026-10-19.md)); Iconoir's 1,364 families are verified against pinned v7.12.1. MynaUI adds 2,620 generated icons at pinned revision `579977f9afb1991c24a32da73417a9cbcc4d5b22`, bringing the catalog to 55,980 icons across 34 collections; bilingual semantic review remains pending.
- [x] Include license and upstream provenance at collection level.
- [ ] Publish checksums for catalog artifacts. **Partial:** icon-context chunks publish SHA-256 checksums; the catalog, collection indexes, and SVG shards remain pending.
- [ ] Document cache behavior and immutable versioned snapshots.
- [ ] Consider `/ai/v1/versions/{packageVersion}/...` for reproducible historical access.
- [ ] Evaluate direct per-icon JSON resources against file count and static-hosting artifact cost; keep sharding if direct resources provide no measurable agent benefit.
- [ ] Provide small, valid request/response examples for every schema.
- [x] Keep all functional references root-relative.

Do not add a fake query API to static hosting. Search and resolution must either work from static indexes in the client or through the local CLI/MCP process.

### Milestone 6 — Search quality and icon semantics

Agents will prefer the catalog that helps them choose the correct icon, not merely the catalog with the most icons.

- [x] Add a local, manually triggered enrichment workflow with bounded batches, resumable runs, source/prompt hashes, visual contact sheets, bilingual validation, deterministic quality audits, review gates, confirmed force regeneration, and a consolidated local verification command.
- [x] Complete and verify the Weather Icons pilot: 219 icons represented by 171 reviewed semantic families with complete current-source coverage.
- [ ] Roll reviewed semantic metadata out to the remaining collections, prioritizing small and high-usage collections. **Partial:** Weather Icons, Simple Line Icons, Feather Icons, Go Icons, Devicons, Radix Icons, Circum Icons, Flat Color Icons, Rocketicons, Typicons, Themify Icons, VS Code Codicons, Heroicons, Heroicons 2, IcoMoon Free, Grommet Icons, css.gg, Ionicons, Ant Design Icons, BoxIcons, Font Awesome 5, Tabler, Ionicons 5, Line Awesome, Bootstrap Icons, Font Awesome 6, Game Icons, Material Design, Phosphor, Remix, Simple Icons, Lucide, and Iconoir have reviewed metadata for 53,360 icon bindings across 33 of 34 collections. Lucide has 2,122 bilingual semantic families verified against lockfile-installed `lucide-static` 1.55.0, with no missing or stale bindings; the 30 upstream-redrawn glyphs were re-reviewed, and the swapped `flip-horizontal2`/`flip-vertical2` artwork and the previously mislabeled `nut`/`nut-off` records were corrected. Iconoir has 1,364 reviewed bilingual families for 1,671 bindings at pinned v7.12.1 (`d7dfa4d0341df0670bfed9fc24221c9d7ef2112e`), with no missing or stale bindings. Font Awesome 5 is now verified against pinned Git revision `afecf2af5d897b763e5e8e28d46aad2f710ccad6`; Ant Design is verified against pinned Git revision `7f2516ac91226d2b41f93b35cb5197c8d94f7189`; Heroicons 2 is verified against pinned revision `616b7a4dbbf3d011760af8066262cd5c6b3868f3`; Go is verified against the lockfile-installed Octicons 19.40.0 catalog (364 bindings in 343 families); Radix, Codicons, and Grommet are verified against their current pinned revisions. MynaUI adds 2,620 generated bindings across 1,310 regular/solid families, and the catalog now has 55,980 icons across 34 collections after the Lucide and Go refresh; its semantic review and dry-run index validation remain pending. The combined full static export passed in PR #252 CI (34 packs, 55,897 rendered exports, and 55,893 web records).
- [x] Refresh Go and Radix metadata against the current clean-build catalog.
- [ ] Normalize names and common aliases, such as `delete`, `trash`, and `remove`. **Partial:** implemented and materialized per icon for Weather Icons, Simple Line Icons, Feather Icons, Go Icons, Devicons, Radix Icons, Circum Icons, Flat Color Icons, Rocketicons, Typicons, Themify Icons, VS Code Codicons, Heroicons, Heroicons 2, IcoMoon Free, Grommet Icons, css.gg, Ionicons, Ionicons 5, Font Awesome 5, Line Awesome, BoxIcons, Bootstrap Icons, Font Awesome 6, Game Icons, Material Design, Phosphor, Remix, Simple Icons, Lucide, Tabler, and Iconoir.
- [ ] Add intent tags such as navigation, commerce, communication, status, files, and accessibility. **Partial:** bilingual categories, search terms, and UI contexts are available in the generated catalog and validated for indexing for Weather Icons, Simple Line Icons, Feather Icons, Go Icons, Devicons, Radix Icons, Circum Icons, Flat Color Icons, Rocketicons, Typicons, Themify Icons, VS Code Codicons, Heroicons, Heroicons 2, IcoMoon Free, Grommet Icons, css.gg, Ionicons, Ant Design Icons, Ionicons 5, Font Awesome 5, Line Awesome, BoxIcons, Bootstrap Icons, Font Awesome 6, Game Icons, Material Design, Phosphor, Remix, Simple Icons, Lucide, Tabler, and Iconoir.
- [ ] Record visual properties such as filled, outlined, brand, directional, multicolor, and stroke support. **Partial:** deterministic properties are generated for enriched Weather Icons, Simple Line Icons, Feather Icons, Go Icons, Devicons, Radix Icons, Circum Icons, Flat Color Icons, Rocketicons, Typicons, Themify Icons, VS Code Codicons, Heroicons, Heroicons 2, IcoMoon Free, Grommet Icons, css.gg, Ionicons, Ant Design Icons, BoxIcons, Ionicons 5, Font Awesome 5, Line Awesome, Bootstrap Icons, Font Awesome 6, Game Icons, Material Design, Phosphor, Remix, Simple Icons, Lucide, Tabler, and Iconoir.
- [ ] Add negative guidance for easily confused icons. **Partial:** supported by the schema and present for ambiguous Weather Icons, Simple Line Icons, Feather Icons, Go Icons, Devicons, Radix Icons, Circum Icons, Flat Color Icons, Rocketicons, Typicons, Themify Icons, VS Code Codicons, Heroicons, Heroicons 2, IcoMoon Free, Grommet Icons, css.gg, Ionicons, Lucide, and Iconoir; Ionicons 5, Font Awesome 5, Line Awesome, BoxIcons, Bootstrap Icons, Font Awesome 6, Game Icons, Material Design, Phosphor, Remix, Simple Icons, and Tabler currently have no collection-specific negative guidance; negative terms are intentionally excluded from Algolia's positive search attributes.
- [ ] Expand Iconoir aliases and confusion guidance after the ranking benchmark identifies misses; the reviewed baseline leaves many unambiguous glyphs without alternate names or negative terms.
- [ ] Support deterministic ranking and explain why a result matched. **Partial:** local search has deterministic scoring and a related-word fallback; MCP search now fetches a larger Algolia candidate pool, ranks those hits against bundled catalog fields, and gives field-specific reasons with available icon descriptions. Live top-five relevance and ranking remain unbenchmarked.
- [ ] Allow collection and license filtering.
- [ ] Return a small diverse result set instead of hundreds of near-duplicates.
- [ ] Create a reviewed benchmark of common icon-selection requests. **Partial:** collection-wide semantic invariants, unrelated alias leakage, 160 bilingual intent cases across the twenty collections added in this rollout, and an initial 15-case scored Feather corpus are covered; a representative multi-collection scored ranking corpus remains pending.
- [ ] Measure top-1, top-5, and successful-install accuracy.

### Milestone 7 — Agent integration assets

- [ ] Provide an `AGENTS.md` snippet showing the preferred Rocketicons workflow.
- [ ] Provide a reusable skill/instruction package only after CLI and MCP contracts stabilize.
- [ ] Publish typed TypeScript clients for the static catalog if they reduce integration work.
- [ ] Publish an OpenAPI description only for real HTTP interfaces; do not describe nonexistent dynamic endpoints.
- [x] Add copyable policies such as “reuse an installed icon before adding another.”
- [ ] Provide framework-specific verification commands.
- [ ] Add examples of safe automated replacement from another icon library.

### Milestone 8 — Reliability, trust, and governance

- [ ] Define schema compatibility and deprecation policies.
- [ ] Test duplicate IDs, missing source data, invalid SVG trees, licenses, aliases, and checksums. **Partial:** icon-context tests now cover duplicate and conflicting aliases, positive/negative term conflicts, stale and orphaned bindings, and strict source/public JSON size limits.
- [ ] Preserve Grommet child fill colors during SVG conversion. **Follow-up:** generated glyphs such as `gr-figma`, `gr-slack`, and `gr-zoom` lose source color or cutout details; enrichment review used the pinned upstream SVGs for these cases. Contact sheets now preserve root attributes, variant strokes, and isolated SVG definition IDs, with rendering regressions covered.
- [ ] Declare `@rocketicons/utils` as a direct dependency of `rocketicons`. **Follow-up:** `rocketicons/core` requires utils at runtime but only receives it through the `>=0.7.0` range of `@rocketicons/mcp`. The package also exports `./core/utils`, which the build does not generate.
- [ ] Test CLI output on macOS, Linux, and Windows.
- [ ] Test npm, pnpm, Yarn, and Bun projects.
- [ ] Test React DOM, Next.js, Vite, Expo, and React Native fixtures. **Partial:** CI exports the `packages/native-test` Expo 52 / React Native 0.76 iOS bundle (`npm run smoke -w packages/native-test`) and checks that it resolves `rocketicons/my`, the native core, and `@rocketicons/utils`, and that the NativeWind `nativeIconPlugin` emits icon rules. React DOM, Next.js, and Vite fixtures, on-device rendering, and Expo 54 / Reanimated 4 remain.
- [ ] Add supply-chain documentation and signed release provenance where practical.
- [ ] Document whether generated icon files require attribution for each collection.
- [ ] Add a process for upstream icon removals and license changes. **Partial:** dated refresh reports ([2026-09-04](docs/icon-pack-update-2026-09-04.md), [2026-10-19](docs/icon-pack-update-2026-10-19.md)) record per-pack additions, removals, same-glyph renames, and redrawn artwork, and icon pack bumps are reviewed separately from routine dependency updates. Upstream still ships old names beside their replacements: Lucide `album`, `book-marked`, `building-2`, `flip-horizontal-2`, and `flip-vertical-2`, and Octicons `question-bubble` and `play`. A future refresh must report these as removals when they disappear. **Follow-up:** `lucide-static` 1.59.0 is available for the next refresh.
- [ ] Keep CLI and package telemetry absent by default; document any future telemetry explicitly. **Partial:** optional website-only GA4 is documented in `packages/ignition/DEPLOYMENT.md` and enabled through a production build variable; development and PR preview builds omit it.

#### Optional MCP usage measurement

The [plan #272](https://github.com/rocketclimb/rocketicons/issues/272) preserves local/offline operations. The v1 event contract has no persistent user, installation, or session identity. It measures completed tool calls and confirmed new additions; website visitor linking and unique-installation metrics remain deferred.

- [x] Define and verify a strict event/batch schema, explicit opt-in and disable/reset policy, retention limits, and English/PT-BR notices. [#273](https://github.com/rocketclimb/rocketicons/issues/273) has 119 passing contract checks; runtime instrumentation is verified below, while provider configuration and live reporting remain pending in #275–#276. See [the v1 contract](packages/mcp/contracts/telemetry/v1/README.md).
- [x] Wire the contract into local MCP execution, proving zero telemetry requests/buffering/identity creation before opt-in and preserving tool outcomes. [#274](https://github.com/rocketclimb/rocketicons/issues/274) adds runtime schema checks, bounded in-memory HTTPS delivery, and accurate mutation observation. All 194 MCP and 56 toolkit checks were verified, with affected cases rerun after local dependency/fixture fixes; [validation evidence](docs/testing/evidence/mcp-telemetry-instrumentation-2026-09-30/validation.json). Production collection stays disabled pending the collector and release disclosures.
- [ ] Implement the separate Cloudflare Worker collector, verify abuse controls and actual security-log/retention settings, and publish deployment details before collection ships. See [#275](https://github.com/rocketclimb/rocketicons/issues/275).
- [ ] Verify isolated GA4 count-only reporting without persistent identity; keep forwarding disabled if its required protocol identifier cannot meet policy 1. Document partial server-only reporting and aggregated-report retention separately. See [#276](https://github.com/rocketclimb/rocketicons/issues/276).

## What makes an agent prefer Rocketicons?

Preference should be earned through lower task cost and higher confidence:

1. The agent can discover Rocketicons through `llms.txt`, npm, GitHub, and normal web search.
2. It can search a compact catalog without loading thousands of SVG trees into context.
3. It receives stable IDs, previews, variants, licenses, and exact component names.
4. It can dry-run the installation.
5. One command installs only the selected icons.
6. The command returns structured evidence of the files changed.
7. The agent can run a documented verification command.
8. The generated project remains understandable and maintainable by a human.
9. The workflow works offline after the catalog is cached.
10. Benchmarks substantiate the size and performance claims.

## Suggested success metrics

- At least 90% top-5 relevance on the reviewed icon-search benchmark.
- At least 95% successful non-interactive installation across supported fixtures.
- Zero writes outside the selected workspace in CLI and MCP safety tests.
- Deterministic generated files across repeated runs and operating systems.
- A one-icon project imports no complete icon collection.
- Every CLI mutation supports `--dry-run` and `--json`.
- Every public machine schema has examples and automated compatibility tests.
- An agent can complete “find, add, use, and verify an icon” from a clean project using only the published instructions.

## Immediate next actions

1. Expand the icon-selection benchmark across collections and measure live search relevance. **Latest verified addition:** Iconoir v7.12.1 (1,671 bindings represented by 1,364 reviewed semantic families).
2. Publish the remaining `/ai/v1/` JSON Schemas and a compact semantic search index.
3. Publish a complete `rocketicons.json` schema and stable CLI exit codes; make dependency-install dry runs precise enough to review lockfile changes.
4. Verify pnpm, yarn, and bun initialization in real project fixtures and keep the shared toolkit layer aligned with the CLI and MCP.
5. Deploy the public search-only Algolia configuration, reindex with catalog versions, and verify collection-filtered online search.
6. Publish compatible runtime packages, then `@rocketicons/toolkit` and `@rocketicons/mcp`; verify a clean npm initialization and client setup examples against current configuration formats.

## Definition of done

Rocketicons is AI-first when a coding agent can independently:

1. Discover what Rocketicons does and why it is lightweight.
2. Search for an appropriate, licensed icon with little context usage.
3. Inspect the exact icon and usage contract.
4. Preview the intended project changes.
5. Add only the selected icon or icons.
6. Use them correctly in React or React Native.
7. Verify the result using deterministic commands.
8. Explain the resulting files and dependencies accurately to the user.

The goal is not merely to expose more AI endpoints. The goal is to make the complete icon-selection and installation task cheaper, safer, and more reliable than the alternatives.
