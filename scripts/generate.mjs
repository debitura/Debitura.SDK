#!/usr/bin/env node
/**
 * Generates the Debitura Customer API client SDKs (TypeScript + Python)
 * from spec/customer-api.json using @openapitools/openapi-generator-cli.
 *
 * The package version TRACKS the spec's `info.version`. A `vN` style version
 * (e.g. "v1") is normalised to semver "N.0.0" so a no-op spec change does not
 * churn a publish. If `info.version` is already semver it is used verbatim.
 *
 * Requirements: Node 18+, Java 11+ (openapi-generator-cli downloads its own jar).
 * Usage:
 *   node scripts/generate.mjs            # generate both languages
 *   node scripts/generate.mjs typescript # generate one language
 *   node scripts/generate.mjs python
 */
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync, copyFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const SPEC = resolve(ROOT, "spec/customer-api.json");

/** Convert an OpenAPI info.version to a semver string. */
export function toSemver(raw) {
  if (!raw) return "0.0.0";
  const v = String(raw).trim();
  // already semver-ish (1.2.3 / 1.2.3-rc1)
  if (/^\d+\.\d+\.\d+/.test(v)) return v;
  // "v1" / "1" -> major only
  const m = v.match(/^v?(\d+)$/i);
  if (m) return `${m[1]}.0.0`;
  // "v1.2" -> "1.2.0"
  const m2 = v.match(/^v?(\d+)\.(\d+)$/i);
  if (m2) return `${m2[1]}.${m2[2]}.0`;
  return "0.0.0";
}

const spec = JSON.parse(readFileSync(SPEC, "utf8"));
const SPEC_VERSION = spec.info?.version ?? "v1";
const PKG_VERSION = toSemver(SPEC_VERSION);
console.log(`Spec info.version = ${SPEC_VERSION}  ->  package version = ${PKG_VERSION}`);

function ogc(args) {
  // Uses the locally installed @openapitools/openapi-generator-cli wrapper.
  execFileSync("npx", ["--yes", "@openapitools/openapi-generator-cli", ...args], {
    stdio: "inherit",
    cwd: ROOT,
  });
}

function generateTypeScript() {
  console.log("\n=== Generating TypeScript (typescript-axios) ===");
  ogc([
    "generate",
    "-i", SPEC,
    "-g", "typescript-axios",
    "-o", resolve(ROOT, "typescript"),
    "-c", resolve(ROOT, "scripts/config.typescript.json"),
    "--additional-properties", `npmVersion=${PKG_VERSION}`,
    "--git-host", "github.com",
    "--git-user-id", "debitura",
    "--git-repo-id", "Debitura.SDK",
  ]);
  // The generated package.json drops our curated metadata; re-apply name,
  // version, homepage and repository so npm/SEO metadata is authoritative.
  patchPackageJson();
  // npm always includes a top-level LICENSE in the published tarball, but only
  // if it lives inside the package dir — copy the root MIT license in.
  copyLicense("typescript");
}

/** Copy the root MIT LICENSE into a package dir so it ships in the artifact. */
function copyLicense(pkgDir) {
  copyFileSync(resolve(ROOT, "LICENSE"), resolve(ROOT, pkgDir, "LICENSE"));
  console.log(`Copied LICENSE into ${pkgDir}/.`);
}

function patchPackageJson() {
  const p = resolve(ROOT, "typescript/package.json");
  const pkg = JSON.parse(readFileSync(p, "utf8"));
  pkg.name = "@debitura/debt-collection";
  pkg.version = PKG_VERSION;
  pkg.description =
    "Official Debitura client for the Debt Collection (Customer) API.";
  // openapi-generator stamps "OpenAPI-Generator Contributors"; we own this.
  pkg.author = "Debitura";
  pkg.homepage = "https://www.debitura.com/integration/debt-collection-api";
  pkg.repository = {
    type: "git",
    url: "git+https://github.com/debitura/Debitura.SDK.git",
    directory: "typescript",
  };
  pkg.bugs = { url: "https://github.com/debitura/Debitura.SDK/issues" };
  pkg.license = "MIT";
  pkg.keywords = [
    "debitura",
    "debt-collection",
    "debt-recovery",
    "api",
    "sdk",
    "openapi",
  ];
  pkg.publishConfig = { access: "public" };
  // Rule: our package brings axios 1.22.0 or newer.
  // Why: 1.22.0 is the first version without known security advisories. The .d.ts files we publish are also
  //   written with the axios types of that generation, and 1.19 and 1.20 cannot build this client at all (TS2527).
  // Breaks if: the minimum is lowered. Our own build still passes, because it installs the newest axios, but a
  //   customer whose app pins an axios below 1.19 gets type errors from our package.
  pkg.dependencies = { ...pkg.dependencies, axios: "^1.22.0" };
  writeFileSync(p, JSON.stringify(pkg, null, 2) + "\n");
  console.log("Patched typescript/package.json metadata.");
}

function generatePython() {
  console.log("\n=== Generating Python ===");
  ogc([
    "generate",
    "-i", SPEC,
    "-g", "python",
    "-o", resolve(ROOT, "python"),
    "-c", resolve(ROOT, "scripts/config.python.json"),
    "--additional-properties", `packageVersion=${PKG_VERSION}`,
    "--git-host", "github.com",
    "--git-user-id", "debitura",
    "--git-repo-id", "Debitura.SDK",
  ]);
  patchPyProject();
  // setuptools is the build backend and `python -m build` reads setup.py, so
  // the curated metadata must be stamped there too (pyproject alone is not
  // authoritative for the shipped sdist/wheel).
  patchSetupPy();
  patchUrllib3Range();
  // Ship the MIT license inside the sdist (referenced via license_files).
  copyLicense("python");
  normalizePythonManifest();
}

// Rule: python/.openapi-generator/FILES never lists the per-model test stubs (test/test_*.py).
// Why: openapi-generator writes a test stub only when it does not exist yet and lists it in FILES only on that
//   run, so a fresh checkout and an existing one produced different manifests for the same spec. CI's generate
//   workflow then saw a diff on every new model and failed trying to open a PR.
// Breaks if: this filter is removed, or the generator is told to overwrite tests (then every run must list them).
function normalizePythonManifest() {
  const manifest = resolve(ROOT, "python/.openapi-generator/FILES");
  if (!existsSync(manifest)) return;
  const lines = readFileSync(manifest, "utf8").split("\n");
  const kept = lines.filter((line) => !/^test\/test_.*\.py$/.test(line));
  if (kept.length !== lines.length) writeFileSync(manifest, kept.join("\n"));
  console.log(`Normalized python FILES manifest (${lines.length - kept.length} test-stub entries removed).`);
}

function patchPyProject() {
  // openapi-generator (python) emits pyproject.toml; stamp version + metadata.
  const p = resolve(ROOT, "python/pyproject.toml");
  let toml = readFileSync(p, "utf8");
  toml = toml.replace(/^version = .*/m, `version = "${PKG_VERSION}"`);
  // PyPI distribution name uses hyphens (import name stays underscored).
  toml = toml.replace(/^name = .*/m, `name = "debitura-debt-collection"`);
  toml = toml.replace(/^license = .*/m, `license = "MIT"`);
  toml = toml.replace(
    /^description = .*/m,
    `description = "Official Debitura client for the Debt Collection (Customer) API."`
  );
  // Replace generator-boilerplate keywords (strip "OpenAPI-Generator").
  toml = toml.replace(
    /^keywords = .*/m,
    `keywords = ["debitura", "debt-collection", "debt-recovery", "api", "sdk", "openapi"]`
  );
  if (!/^homepage =/m.test(toml)) {
    toml = toml.replace(
      /^(name = .*)$/m,
      `$1\nhomepage = "https://www.debitura.com/integration/debt-collection-api"`
    );
  }
  if (!/^documentation =/m.test(toml)) {
    toml = toml.replace(
      /^(repository = .*)$/m,
      `$1\ndocumentation = "https://docs.debitura.com"`
    );
  }
  // Ensure the import package maps to the hyphenated distribution name.
  if (!/packages = /.test(toml)) {
    toml = toml.replace(
      /^(readme = .*)$/m,
      `$1\npackages = [{ include = "debitura_debt_collection" }]`
    );
  }
  writeFileSync(p, toml);
  console.log("Patched python/pyproject.toml name + version + metadata.");
}

function patchSetupPy() {
  // `python -m build` uses setuptools and setup.py is authoritative for the
  // shipped sdist/wheel — the generator emits generic boilerplate here, so we
  // stamp the curated metadata to match pyproject.toml.
  const p = resolve(ROOT, "python/setup.py");
  let py = readFileSync(p, "utf8");

  py = py.replace(/^VERSION = .*/m, `VERSION = "${PKG_VERSION}"`);
  py = py.replace(
    /description="[^"]*"/,
    `description="Official Debitura client for the Debt Collection (Customer) API."`
  );
  py = py.replace(
    /url="[^"]*"/,
    `url="https://www.debitura.com/integration/debt-collection-api"`
  );
  py = py.replace(
    /keywords=\[[^\]]*\]/,
    `keywords=["debitura", "debt-collection", "debt-recovery", "api", "sdk", "openapi"]`
  );
  // Undo the HTML entity the generator emits in the long_description.
  py = py.replace(/you&#39;re/g, "you're");

  // Add license + project_urls right after the url= line (idempotent).
  if (!/license=/.test(py)) {
    py = py.replace(
      /(url="https:\/\/www\.debitura\.com\/integration\/debt-collection-api",\n)/,
      `$1    license="MIT",\n` +
        `    license_files=["LICENSE"],\n` +
        `    project_urls={\n` +
        `        "Homepage": "https://www.debitura.com/integration/debt-collection-api",\n` +
        `        "Documentation": "https://docs.debitura.com",\n` +
        `        "Source": "https://github.com/debitura/Debitura.SDK",\n` +
        `    },\n`
    );
  }

  writeFileSync(p, py);
  console.log("Patched python/setup.py metadata + license.");
}

// Rule: the Python client accepts every urllib3 from 1.25.3 up to, but not including, 3.0.0.
// Why: generator 7.6.0 writes "< 2.1.0", and every version below that has known security advisories. The minimum
//   stays low on purpose: the fixed versions need Python 3.10, so requiring them would make the package impossible
//   to install on Python 3.8 and 3.9.
// Breaks if: a new generator version writes the line differently or needs a newer minimum. Generation then stops
//   here, instead of publishing the generator's own limit or a minimum its code no longer supports.
function patchUrllib3Range() {
  const line = /^(\s*"?urllib3 (?:= ")?)>= 1\.25\.3(?:, < [\d.]+)?(?="|$)/m;
  // setup.py decides what the published package requires; the other two are kept equal to it.
  for (const file of ["setup.py", "requirements.txt", "pyproject.toml"]) {
    const p = resolve(ROOT, "python", file);
    const text = readFileSync(p, "utf8");
    if (!line.test(text)) throw new Error(`No recognisable urllib3 requirement in python/${file}.`);
    writeFileSync(p, text.replace(line, "$1>= 1.25.3, < 3.0.0"));
  }
  console.log("Patched the urllib3 range in setup.py, requirements.txt and pyproject.toml.");
}

const which = process.argv[2];
if (!which || which === "typescript") generateTypeScript();
if (!which || which === "python") generatePython();
console.log("\nDone.");
