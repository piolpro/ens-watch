# ens-watch

CLI and GitHub Action that monitors ENS domain expirations and 90-day grace periods — for explicit names or every name a wallet owns — and alerts via exit code, webhook (Discord, Slack, or generic JSON), or GitHub Issue before they lapse.

- **On-chain authoritative**: reads `BaseRegistrarImplementation`, `ENSRegistry`, and `NameWrapper` directly via batched `multicall` over standard Ethereum JSON-RPC (no API key required).
- **Handles wrapped and unwrapped names**: accurately separates `.eth` 2LD registration expiry from the 90-day grace period (including wrapped 2LDs where `NameWrapper.getData` adds the grace period), plus wrapped 3LD+ subnames.
- **Wallet discovery**: pass `--wallet 0x...` or `--wallet vitalik.eth` to discover every active or in-grace name a wallet owns via the ENS Subgraph and verify each on-chain.
- **Zero-install distribution**: single bundled ESM executable for `npx` and a zero-install composite GitHub Action.

## Quick start

Run directly with `npx` (Node 20+):

```bash
npx github:piolpro/ens-watch#v0.1.0 vitalik.eth nick.eth brantly.eth uniswap.eth aave.eth
```

Real Ethereum mainnet output:

```text
NAME         STATUS  EXPIRES     TIME LEFT  GRACE ENDS  OWNER          WRAPPED
-----------  ------  ----------  ---------  ----------  -------------  -------
aave.eth     OK      2031-10-27  1793.4d    -           0xC776...0D13  no
nick.eth     OK      2034-11-08  2901.3d    -           0xDa02...B7F6  no
uniswap.eth  OK      2035-05-05  3079.1d    -           0x1a9C...35BC  no
brantly.eth  OK      2041-05-02  5268.4d    -           0x9831...6744  no
vitalik.eth  OK      2048-03-16  7778.1d    -           0x2208...3A9D  no

Checked 5 names · 5 ok
```

### Scan every ENS name a wallet owns

```bash
npx github:piolpro/ens-watch#v0.1.0 --wallet vitalik.eth --warn-days 90
```

```text
NAME                        STATUS    EXPIRES     TIME LEFT  GRACE ENDS  OWNER          WRAPPED
--------------------------  --------  ----------  ---------  ----------  -------------  -------
vitalikwall.eth             EXPIRING  2027-01-26  58.0d      2027-04-26  0xd8dA...6045  no
vbwall.eth                  EXPIRING  2027-01-26  58.0d      2027-04-26  0xd8dA...6045  no
skynft.eth                  EXPIRING  2027-02-25  87.9d      2027-05-26  0xd8dA...6045  no
strawmap.eth                EXPIRING  2027-02-25  88.4d      2027-05-26  0xd8dA...6045  no
vitalikishot.eth            OK        2027-04-07  128.7d     -           0xd8dA...6045  no
$ethereum.eth               OK        2027-05-17  169.0d     -           0xd8dA...6045  yes
...
```

Exits with code `1` because 4 names are within the 90-day warning threshold.

### Watch from a file

Create `ens-names.txt`:

```text
# Core protocol domains
vitalik.eth
uniswap.eth

# Treasury wallet (0x address or wallet:<ens>)
0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045
wallet:nick.eth
```

```bash
npx github:piolpro/ens-watch#v0.1.0 -f ens-names.txt --warn-days 30
```

## Alerting

### Exit codes

| Code | Meaning |
| --- | --- |
| `0` | All checked names are healthy (or `--fail-on never`) |
| `1` | At least one name matched `--fail-on` (`expiring`, `grace`, or `expired`) |
| `2` | Usage, configuration, RPC, or network error |

### Webhooks (Discord, Slack, or generic JSON)

```bash
ens-watch vitalik.eth --warn-days 30 \
  --webhook "https://discord.com/api/webhooks/..."
```

- **Discord** (`discord.com/api/webhooks/...`): sends a color-coded embed (red for expired/grace, amber for expiring, green for healthy).
- **Slack** (`hooks.slack.com/...`): sends formatted Slack alert text.
- **Generic webhook**: sends structured JSON (`event`, `checkedAt`, `counts`, `alerting`, `results`). Pass `--webhook-secret <secret>` to include an `X-ENS-Watch-Signature: sha256=<hex>` HMAC-SHA256 header.

### GitHub Issue sync

```bash
ens-watch --wallet treasury.eth --warn-days 30 \
  --github-issue --github-repo myorg/ops --github-token "$GITHUB_TOKEN"
```

- Opens a single `[ens-watch]` issue with a Markdown table and direct `https://app.ens.domains/<name>` renewal links.
- Updates that existing issue in place on subsequent runs (no duplicate spam).
- Automatically posts a recovery comment and closes the issue once all names are healthy (disable with `--no-auto-close`).

## GitHub Action

Run daily on a schedule to write a job summary, open/update a GitHub issue, and ping Discord/Slack:

```yaml
name: ENS Expiry Watch

on:
  schedule:
    - cron: "0 9 * * *"
  workflow_dispatch:

permissions:
  issues: write

jobs:
  ens-watch:
    runs-on: ubuntu-latest
    steps:
      - uses: piolpro/ens-watch@v0.1.0
        with:
          names: |
            uniswap.eth
            aave.eth
          wallets: |
            0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045
          warn-days: "30"
          fail-on: expiring
          github-issue: "true"
          webhook: ${{ secrets.ENS_WEBHOOK_URL }}
```

### Action inputs & outputs

- **Inputs**: `names`, `wallets`, `file`, `warn-days` (`30`), `fail-on` (`expiring`), `format` (`table`), `rpc`, `subgraph`, `subgraph-api-key`, `include-expired`, `include-subnames`, `webhook`, `webhook-secret`, `webhook-always`, `github-issue`, `github-token`.
- **Outputs**: `report` (path to JSON report), `alerting-count` (number of alerting names).

## CLI options

| Flag | Env var | Default | Description |
| --- | --- | --- | --- |
| `-w, --wallet <addr\|ens>` | — | — | Discover and check every ENS name owned by a wallet (repeatable) |
| `-f, --file <path>` | — | — | Read names/wallets from a file (`#` comments ignored) |
| `--warn-days <n>` | `ENS_WARN_DAYS` | `30` | Warn when expiry is within N days |
| `--fail-on <level>` | — | `expiring` | Alert threshold: `expiring`, `grace`, `expired`, `never` |
| `--format <fmt>` | — | `table` | Output format: `table`, `markdown`, `json` |
| `--rpc <url>` | `ENS_RPC_URL` | publicnode/drpc/1rpc fallback | Ethereum mainnet JSON-RPC endpoint |
| `--subgraph <url>` | `ENS_SUBGRAPH_URL` | ENS Subgraph | GraphQL subgraph URL for `--wallet` |
| `--subgraph-api-key <key>` | `THEGRAPH_API_KEY` | — | Bearer token for The Graph gateway |
| `--include-expired` | — | `false` | Include lapsed names in `--wallet` discovery |
| `--include-subnames` | — | `false` | Include 3LD+ subnames in `--wallet` discovery |
| `--webhook <url>` | `ENS_WEBHOOK_URL` | — | POST alert payload to webhook |
| `--webhook-secret <sec>` | `ENS_WEBHOOK_SECRET` | — | HMAC-SHA256 signing secret |
| `--webhook-always` | — | `false` | Send webhook even when healthy |
| `--github-issue` | — | `false` | Sync a deduplicated GitHub issue |
| `--github-repo <o/r>` | `GITHUB_REPOSITORY` | — | Target repository for `--github-issue` |
| `--github-token <tok>` | `GITHUB_TOKEN` | — | GitHub token for `--github-issue` |
| `--no-auto-close` | — | `false` | Do not auto-close the GitHub issue when healthy |
| `--no-color` | `NO_COLOR` | `false` | Disable ANSI colors |

## Status definitions

| Status | Meaning |
| --- | --- |
| `OK` | Registered and more than `--warn-days` remaining |
| `EXPIRING` | Registered and expiring within `--warn-days` |
| `GRACE` | Past expiry, inside the 90-day `.eth` grace period (still renewable by anyone) |
| `EXPIRED` | Past the 90-day grace period (lapsed / in temporary premium or available) |
| `UNREGISTERED` | Never registered or unowned |
| `NO-EXPIRY` | Owned subname with no wrapper expiry set |

## Development

```bash
npm install
npm run typecheck
npm test
```

## License

MIT
