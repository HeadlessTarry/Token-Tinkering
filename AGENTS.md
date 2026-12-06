# 🔧 Token Tinkering

## 🧭 Overview

Token-Tinkering holds the maintainer's overhaul mods for Claude Code and the `token-tinkering` marketplace that serves them. Terms are defined in [GLOSSARY.md](GLOSSARY.md); review rules live in [CODING_STANDARDS.md](CODING_STANDARDS.md). It follows the Baseline and the TypeScript golden path, as its [.golden-path.yml](.golden-path.yml) declares.

**Adding an overhaul mod:** create `overhaul-mods/<id>/` with a `.claude-plugin/plugin.json`, and add an entry to `.claude-plugin/marketplace.json` whose `source` is `./overhaul-mods/<id>`. Leave `version` out of `plugin.json` (see [README.md](README.md)).

The cross-repo conventions (worktrees, commit messages, pull requests, markdown headers) are in the Home repo's [AGENTS.md](https://github.com/HeadlessTarry/Token-Effort/blob/main/AGENTS.md).

## 🚧 Gate

**Before making changes:** run `./setup_dev_env.sh --skip-checks` in the worktree.

**Before committing:** run `./run_checks.sh` and fix all failures. CI runs the same script.

## 📚 Documentation

- **[docs/development_environment.md](docs/development_environment.md)**: when setting up or troubleshooting local dev.
- **[docs/running-checks.md](docs/running-checks.md)**: when a check fails, or when adding or changing a hook or check.
- **[docs/agents/domain.md](docs/agents/domain.md)**: when naming a domain concept or recording a decision. Single-context layout: one `GLOSSARY.md` at root, ADRs in `docs/adr/`.
- **[CODING_STANDARDS.md](CODING_STANDARDS.md)**: when writing agent-facing docs, any doc, or config and permissions.
