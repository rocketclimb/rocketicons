import assert from "node:assert/strict";
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import test from "node:test";

const root = new URL("../../", import.meta.url);
const pkg = JSON.parse(readFileSync(new URL("package.json", root), "utf8"));

function runBuild(skip, exitCode) {
  const directory = mkdtempSync(path.join(tmpdir(), "rocketicons-release-build-"));
  try {
    writeFileSync(
      path.join(directory, "npm"),
      `#!/bin/sh\necho workspace-build\nexit ${exitCode}\n`,
      {
        mode: 0o755
      }
    );
    const env = { ...process.env, PATH: `${directory}:${process.env.PATH}` };
    delete env.SKIP_BUILD_ALL;
    if (skip !== undefined) env.SKIP_BUILD_ALL = skip;
    return spawnSync("sh", ["-c", pkg.scripts["build-all"]], { env, encoding: "utf8" });
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}

test("workspace build failures reach CI instead of being reported as skipped", () => {
  const result = runBuild(undefined, 17);
  assert.equal(result.status, 17);
  assert.match(result.stdout, /workspace-build/);
  assert.doesNotMatch(result.stdout, /skip build-all/);
});

test("successful workspace builds succeed with an empty skip flag", () => {
  const result = runBuild("", 0);
  assert.equal(result.status, 0);
  assert.match(result.stdout, /workspace-build/);
});

test("explicit install-time skip succeeds without executing workspace builds", () => {
  const result = runBuild("true", 17);
  assert.equal(result.status, 0);
  assert.doesNotMatch(result.stdout, /workspace-build/);
  assert.match(result.stdout, /skip build-all/);
});

test("release cuts generate and verify the complete catalog before tests and packaging", () => {
  const workflow = readFileSync(new URL(".github/workflows/prepare-release.yml", root), "utf8");
  const jobEnvironment = workflow.slice(
    workflow.indexOf("    env:"),
    workflow.indexOf("    steps:")
  );
  assert.match(jobEnvironment, /RI_GENERATE_ALL_ICONS: ["']true["']/);
  const build = workflow.indexOf("run: npm run build-all");
  const verify = workflow.indexOf("run: npm run test:catalog --workspace=packages/generator");
  const nativeSmoke = workflow.indexOf("run: npm run smoke --workspace=packages/native-test");
  const tests = workflow.indexOf("npm run test-all");
  const packageStep = workflow.indexOf("- name: Bump versions and prepare package");
  assert.ok(build >= 0 && verify > build && nativeSmoke > verify && tests > nativeSmoke && packageStep > tests);
});

test("release cuts reject missing provenance metadata before installing dependencies", () => {
  const workflow = readFileSync(new URL(".github/workflows/prepare-release.yml", root), "utf8");
  const validate = workflow.indexOf("node .github/scripts/release-publish.mjs --validate-repositories");
  const install = workflow.indexOf("- name: Install packages");
  assert.ok(validate >= 0 && install > validate);
  const baseline = workflow.indexOf("node .github/scripts/release-workspaces.mjs validate-root-baseline");
  assert.ok(baseline >= 0 && install > baseline);
});

test("prepared archives are validated before artifact upload and tag creation", () => {
  const cut = readFileSync(new URL(".github/workflows/prepare-release.yml", root), "utf8");
  const metadata = cut.indexOf("- name: Generate release metadata");
  const validate = cut.indexOf("node .github/scripts/release-publish.mjs --validate-archives .");
  const upload = cut.indexOf("- name: Upload tag artifact");
  assert.ok(metadata >= 0 && validate > metadata && upload > validate);
  const release = readFileSync(new URL(".github/workflows/release.yml", root), "utf8");
  const download = release.indexOf("- name: Download release metadata");
  const preflight = release.indexOf("node .github/scripts/release-publish.mjs --validate-archives prepared-release");
  const tag = release.indexOf("node .github/scripts/release-recovery.mjs tag");
  assert.ok(download >= 0 && preflight > download && tag > preflight);
});

test("a historical tag in releaser output cannot override the generated manifest", () => {
  const workflow = readFileSync(new URL(".github/workflows/prepare-release.yml", root), "utf8");
  const start = workflow.indexOf("            npm run release\n");
  const end = workflow.indexOf("            EXPECTED_COMMIT_SUBJECT=", start);
  assert.ok(start >= 0 && end > start);
  const directory = mkdtempSync(path.join(tmpdir(), "rocketicons-release-tag-"));
  try {
    mkdirSync(path.join(directory, ".github/scripts"), { recursive: true });
    copyFileSync(
      new URL(".github/scripts/release-guard.mjs", root),
      path.join(directory, ".github/scripts/release-guard.mjs")
    );
    writeFileSync(path.join(directory, "package.json"), JSON.stringify({ version: "0.11.0" }));
    writeFileSync(
      path.join(directory, "npm"),
      "#!/bin/sh\necho 'historical v0.10.0-release'\n",
      { mode: 0o755 }
    );
    const result = spawnSync("sh", ["-c", workflow.slice(start, end) + '\nprintf "%s\\n" "$TAG_NAME"'], {
      cwd: directory,
      env: { ...process.env, PATH: `${directory}:${process.env.PATH}` },
      encoding: "utf8"
    });
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /historical v0\.10\.0-release/);
    assert.match(result.stdout, /v0\.11\.0-release\n$/);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
