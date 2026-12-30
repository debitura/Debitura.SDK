# Publishing the Debitura SDKs

**Status: LIVE.** Both packages have been published since 2026-06-23 (first version `v1.0.0`) and the publish pipeline is live. It is **gated**: the publish workflow only runs on a GitHub **Release (published)** or a manual **workflow_dispatch**, and each job pauses on a **required-reviewer** approval gate on its GitHub Environment before anything reaches a registry.

The two packages:

| Language | Package | Registry |
|---|---|---|
| TypeScript | `@debitura/debt-collection` | [npm](https://www.npmjs.com/package/@debitura/debt-collection) |
| Python | `debitura-debt-collection` | [PyPI](https://pypi.org/project/debitura-debt-collection/) |

Both packages take their version from `version` in the root `package.json`. Raise it to publish a new version. Neither registry allows republishing a version, so every change ships under a new version number.

> **Canonical operational reference:** the live publish wiring (registry accounts, the GitHub approval gate, the trusted publishers, verification, and gotchas) is documented in the Wiki runbook:
> **<https://github.com/debitura/Debitura.Wiki/blob/main/engineering/ops/sdk-publish-runbook.md>**
>
> This file is the in-repo quick reference for cutting a release; the runbook is the source of truth for the operational state.

---

## How publishing is wired (already set up)

The one-time go-live setup is **done** — it does not need redoing. For reference, the live wiring is:

- **npm** publishes via **trusted publishing (OIDC)** — no token. The `@debitura/debt-collection` package on npmjs.com trusts this repo, the workflow `publish.yml` and the environment `npm`. Renaming any of them breaks publishing until the trusted publisher is changed too. It needs npm 11.5.1 or newer, so the job runs on Node 24.
- **PyPI** publishes via **trusted publishing (OIDC)** — no token. A pending publisher was registered before the first upload and claimed the `debitura-debt-collection` name on first publish.
- The `npm` and `pypi` **GitHub Environments** exist, each with a **required reviewer**. The publish jobs pin to these environments (`environment: npm` / `environment: pypi` in `publish.yml`) — do not remove those lines; they bind the approval gate.

See the Wiki runbook above for the exact registry settings, and the `gh` commands used to provision them.

---

## Cutting a release

1. Raise `version` in the root `package.json` (not in the generated `typescript/package.json` or `pyproject.toml`) and run `node scripts/generate.mjs` to regenerate both clients. Commit the regenerated output and merge to `main`.
2. Create a **GitHub Release** with a tag matching the new version (e.g. `v1.1.0`), or run **Actions → publish → Run workflow** for a manual dispatch. Either triggers `publish.yml`.
3. **Approve the gate.** The run pauses on the `npm` and `pypi` environment approval gates; the required reviewer approves both (via **Review deployments** on the run page, or with the `gh` commands in the Wiki runbook). Once approved, both jobs build and publish.
4. **Verify** the published version:
   - npm: `npm view @debitura/debt-collection version --@debitura:registry=https://registry.npmjs.org`. npm reviews a new version before it shows it, so this can take several minutes.
   - PyPI: `pip index versions debitura-debt-collection` (or check the project page)

## Rolling back / no-overwrite

You cannot overwrite a published version on either registry. To fix a bad release, **raise `version` in the root `package.json`, regenerate, and publish a new version.** `npm deprecate` / PyPI `yank` can hide a bad version but cannot replace it.
