# Changelog

## v0.1.0 — 2026-11-29

- Initial release of `ens-watch` CLI and GitHub Action.
- On-chain ENS expiry and 90-day grace-period checks via batched `multicall` against the ENS Registry, BaseRegistrarImplementation, and NameWrapper contracts (supports unwrapped `.eth` 2LDs, wrapped `.eth` 2LDs, and wrapped subnames).
- Wallet discovery (`--wallet <address|ens>`) via the ENS Subgraph with on-chain RPC verification.
- Output formats: `table`, `markdown` (with direct ENS renewal links), and `json`.
- Alerting: configurable exit codes (`--fail-on`), webhooks (auto-formatted for Discord, Slack, or generic JSON with optional HMAC-SHA256 signing), and deduplicated GitHub issue sync with auto-close.
- Zero-install composite GitHub Action (`action.yml`) with `$GITHUB_STEP_SUMMARY` and JSON report outputs.
