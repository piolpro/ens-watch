import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { describe, it } from "node:test";
import {
  ENS_NAME_WRAPPER_ADDRESS,
  GRACE_PERIOD_SECONDS,
  buildSummary,
  buildWebhookPayload,
  checkNames,
  classifyExpiry,
  discoverWalletNames,
  formatJson,
  formatMarkdown,
  formatTable,
  sendWebhook,
  shouldAlert,
  sortResults,
  syncGitHubIssue,
} from "../dist/index.js";

const DAY = 86_400;
const NOW = 1_800_000_000;

describe("classifyExpiry", () => {
  it("marks healthy .eth 2LD as ok", () => {
    const res = classifyExpiry({
      expiresTimestamp: NOW + 45 * DAY,
      nowSec: NOW,
      warnDays: 30,
      isEth2ld: true,
      owner: "0x1111111111111111111111111111111111111111",
    });
    assert.equal(res.status, "ok");
    assert.equal(res.daysRemaining, 45);
    assert.equal(res.graceEndsTimestamp, NOW + 45 * DAY + GRACE_PERIOD_SECONDS);
    assert.equal(res.graceDaysRemaining, null);
  });

  it("marks .eth 2LD at exact warnDays boundary as expiring", () => {
    const res = classifyExpiry({
      expiresTimestamp: NOW + 30 * DAY,
      nowSec: NOW,
      warnDays: 30,
      isEth2ld: true,
      owner: "0x1111111111111111111111111111111111111111",
    });
    assert.equal(res.status, "expiring");
    assert.equal(res.daysRemaining, 30);
  });

  it("marks .eth 2LD past expiry but within 90d as grace", () => {
    const res = classifyExpiry({
      expiresTimestamp: NOW - 10 * DAY,
      nowSec: NOW,
      warnDays: 30,
      isEth2ld: true,
      owner: "0x1111111111111111111111111111111111111111",
    });
    assert.equal(res.status, "grace");
    assert.equal(res.daysRemaining, -10);
    assert.equal(res.graceDaysRemaining, 80);
  });

  it("marks .eth 2LD at or past 90d grace period as expired", () => {
    const res = classifyExpiry({
      expiresTimestamp: NOW - GRACE_PERIOD_SECONDS,
      nowSec: NOW,
      warnDays: 30,
      isEth2ld: true,
      owner: null,
    });
    assert.equal(res.status, "expired");
    assert.equal(res.graceDaysRemaining, 0);
  });

  it("marks unregistered .eth 2LD when expiry is 0", () => {
    const res = classifyExpiry({
      expiresTimestamp: 0,
      nowSec: NOW,
      warnDays: 30,
      isEth2ld: true,
      owner: null,
    });
    assert.equal(res.status, "unregistered");
    assert.equal(res.expiresAt, null);
  });

  it("marks subname without expiry as no-expiry when owned, unregistered when unowned", () => {
    const owned = classifyExpiry({
      expiresTimestamp: null,
      nowSec: NOW,
      warnDays: 30,
      isEth2ld: false,
      owner: "0x1111111111111111111111111111111111111111",
    });
    assert.equal(owned.status, "no-expiry");

    const unowned = classifyExpiry({
      expiresTimestamp: null,
      nowSec: NOW,
      warnDays: 30,
      isEth2ld: false,
      owner: null,
    });
    assert.equal(unowned.status, "unregistered");
  });

  it("marks wrapped subname past expiry as expired immediately (no 90d grace)", () => {
    const res = classifyExpiry({
      expiresTimestamp: NOW - 1 * DAY,
      nowSec: NOW,
      warnDays: 30,
      isEth2ld: false,
      owner: "0x1111111111111111111111111111111111111111",
    });
    assert.equal(res.status, "expired");
    assert.equal(res.graceEndsAt, null);
  });
});

describe("shouldAlert and sortResults", () => {
  it("evaluates fail-on levels accurately", () => {
    assert.equal(shouldAlert("expired", "never"), false);
    assert.equal(shouldAlert("expired", "expired"), true);
    assert.equal(shouldAlert("grace", "expired"), false);
    assert.equal(shouldAlert("grace", "grace"), true);
    assert.equal(shouldAlert("expiring", "grace"), false);
    assert.equal(shouldAlert("expiring", "expiring"), true);
    assert.equal(shouldAlert("ok", "expiring"), false);
  });

  it("sorts by urgency then soonest expiry", () => {
    const sorted = sortResults([
      { normalizedName: "later.eth", status: "ok", expiresTimestamp: NOW + 100 * DAY },
      { normalizedName: "sooner.eth", status: "ok", expiresTimestamp: NOW + 50 * DAY },
      { normalizedName: "grace.eth", status: "grace", expiresTimestamp: NOW - 5 * DAY },
      { normalizedName: "dead.eth", status: "expired", expiresTimestamp: NOW - 100 * DAY },
      { normalizedName: "soon.eth", status: "expiring", expiresTimestamp: NOW + 5 * DAY },
    ]);
    assert.deepEqual(
      sorted.map((r) => r.normalizedName),
      ["dead.eth", "grace.eth", "soon.eth", "sooner.eth", "later.eth"],
    );
  });
});

describe("checkNames with mocked RPC client", () => {
  it("checks unwrapped 2LD, wrapped 2LD, subname, and invalid name in one pass", async () => {
    const ALICE = "0x1111111111111111111111111111111111111111";
    const BOB = "0x2222222222222222222222222222222222222222";
    const ZERO = "0x0000000000000000000000000000000000000000";

    const mockClient = {
      async multicall() {
        return [
          // 1) unwrapped.eth (4 calls)
          { status: "success", result: ALICE },
          { status: "success", result: [ZERO, 0, 0n] },
          { status: "success", result: BigInt(NOW + 10 * DAY) },
          { status: "success", result: ALICE },
          // 2) wrapped.eth (4 calls) — BaseRegistrar expiry is authoritative (not NameWrapper's +90d)
          { status: "success", result: ENS_NAME_WRAPPER_ADDRESS },
          {
            status: "success",
            result: [BOB, 65536, BigInt(NOW - 5 * DAY + GRACE_PERIOD_SECONDS)],
          },
          { status: "success", result: BigInt(NOW - 5 * DAY) },
          { status: "success", result: ENS_NAME_WRAPPER_ADDRESS },
          // 3) app.wrapped.eth (2 calls)
          { status: "success", result: ENS_NAME_WRAPPER_ADDRESS },
          { status: "success", result: [BOB, 0, BigInt(NOW + 120 * DAY)] },
        ];
      },
    };

    const results = await checkNames(
      [
        { name: "Unwrapped.ETH" },
        { name: "unwrapped.eth" }, // duplicate, should be deduped
        { name: "wrapped.eth" },
        { name: "app.wrapped.eth" },
        { name: "bad..name.eth" },
      ],
      { client: mockClient, warnDays: 30, nowSec: NOW },
    );

    assert.equal(results.length, 4);
    assert.deepEqual(
      results.map((r) => [r.normalizedName, r.status, r.wrapped, r.owner]),
      [
        ["wrapped.eth", "grace", true, BOB],
        ["unwrapped.eth", "expiring", false, ALICE],
        ["bad..name.eth", "error", false, null],
        ["app.wrapped.eth", "ok", true, BOB],
      ],
    );
  });
});

describe("discoverWalletNames with mocked subgraph", () => {
  it("merges registrations, wrapped, and controlled names and filters noise", async () => {
    let seenAuth = "";
    const mockFetch = async (_url, init) => {
      seenAuth = init.headers.Authorization ?? "";
      return new Response(
        JSON.stringify({
          data: {
            registrations: [
              { expiryDate: String(NOW + 10 * DAY), domain: { name: "alpha.eth" } },
              {
                expiryDate: String(NOW + 10 * DAY),
                domain: {
                  name: "[aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa].eth",
                },
              },
            ],
            wrapped: [
              { name: "beta.eth", expiryDate: String(NOW + 50 * DAY) },
              { name: "sub.beta.eth", expiryDate: String(NOW + 50 * DAY) },
            ],
            controlled: [
              { name: "0xabc.addr.reverse", expiryDate: null },
              { name: "v\u200di.eth", expiryDate: String(NOW + 10 * DAY) }, // ZWJ spoof
            ],
          },
        }),
        { status: 200 },
      );
    };

    const res = await discoverWalletNames(
      "0x1111111111111111111111111111111111111111",
      {
        subgraphApiKey: "test-key",
        nowSec: NOW,
        fetchFn: mockFetch,
      },
    );

    assert.equal(seenAuth, "Bearer test-key");
    assert.deepEqual(res.names.sort(), ["alpha.eth", "beta.eth"]);
    assert.equal(res.skippedUnreadableLabels, 1);
    assert.equal(res.skippedInvalidNames, 1);
  });
});

describe("formatters, webhooks, and GitHub issues", () => {
  const sampleResults = [
    {
      name: "soon.eth",
      normalizedName: "soon.eth",
      status: "expiring",
      isEth2ld: true,
      wrapped: false,
      owner: "0x1111111111111111111111111111111111111111",
      registrant: "0x1111111111111111111111111111111111111111",
      expiresAt: "2026-12-10T00:00:00.000Z",
      expiresTimestamp: NOW + 11 * DAY,
      daysRemaining: 11,
      graceEndsAt: "2027-03-10T00:00:00.000Z",
      graceEndsTimestamp: NOW + 101 * DAY,
      graceDaysRemaining: null,
      fuses: null,
    },
    {
      name: "safe.eth",
      normalizedName: "safe.eth",
      status: "ok",
      isEth2ld: true,
      wrapped: true,
      owner: "0x2222222222222222222222222222222222222222",
      registrant: "0x2222222222222222222222222222222222222222",
      expiresAt: "2030-01-01T00:00:00.000Z",
      expiresTimestamp: NOW + 1000 * DAY,
      daysRemaining: 1000,
      graceEndsAt: "2030-04-01T00:00:00.000Z",
      graceEndsTimestamp: NOW + 1090 * DAY,
      graceDaysRemaining: null,
      fuses: 65536,
    },
  ];

  const summary = buildSummary(sampleResults, {
    warnDays: 30,
    failOn: "expiring",
    rpcUrl: "https://ethereum-rpc.publicnode.com",
    checkedAt: "2026-11-29T12:00:00.000Z",
  });

  it("renders table, markdown, and json", () => {
    const table = formatTable(summary);
    assert.match(table, /soon\.eth/);
    assert.match(table, /EXPIRING/);
    assert.match(table, /Checked 2 names/);

    const md = formatMarkdown(summary);
    assert.match(md, /ENS Expiry Alert: 1 name needs attention/);
    assert.match(md, /https:\/\/app\.ens\.domains\/soon\.eth/);

    const parsed = JSON.parse(formatJson(summary));
    assert.equal(parsed.shouldFail, true);
    assert.equal(parsed.alerting.length, 1);
  });

  it("detects Discord, Slack, and generic webhooks and signs HMAC-SHA256", async () => {
    const discord = buildWebhookPayload(
      "https://discord.com/api/webhooks/123/abc",
      summary,
    );
    assert.equal(discord.provider, "discord");
    assert.ok(Array.isArray(discord.body.embeds));

    const slack = buildWebhookPayload("https://hooks.slack.com/services/T/B/X", summary);
    assert.equal(slack.provider, "slack");
    assert.match(slack.body.text, /soon\.eth/);

    let capturedHeaders;
    let capturedBody = "";
    const res = await sendWebhook("https://example.com/hook", summary, {
      secret: "top-secret",
      fetchFn: async (_url, init) => {
        capturedHeaders = init.headers;
        capturedBody = init.body;
        return new Response("ok", { status: 200 });
      },
    });
    assert.equal(res.provider, "generic");
    const expectedSig =
      "sha256=" +
      createHmac("sha256", "top-secret").update(capturedBody).digest("hex");
    assert.equal(capturedHeaders["X-ENS-Watch-Signature"], expectedSig);
  });

  it("creates, updates, and auto-closes GitHub issues", async () => {
    const calls = [];
    const mockFetch = (existingIssues) => async (url, init = {}) => {
      calls.push({ method: init.method ?? "GET", url });
      if (!init.method || init.method === "GET") {
        return new Response(JSON.stringify(existingIssues), { status: 200 });
      }
      return new Response(
        JSON.stringify({
          number: 7,
          title: "[ens-watch] 1 ENS name expiring or lapsed",
          html_url: "https://github.com/owner/repo/issues/7",
        }),
        { status: 200 },
      );
    };

    const created = await syncGitHubIssue(summary, {
      repo: "owner/repo",
      token: "ghp_test",
      fetchFn: mockFetch([]),
    });
    assert.equal(created.action, "created");
    assert.equal(created.issueNumber, 7);

    const updated = await syncGitHubIssue(summary, {
      repo: "owner/repo",
      token: "ghp_test",
      fetchFn: mockFetch([
        {
          number: 7,
          title: "[ens-watch] 1 ENS name expiring or lapsed",
          html_url: "https://github.com/owner/repo/issues/7",
          body: "old <!-- ens-watch-managed -->",
        },
      ]),
    });
    assert.equal(updated.action, "updated");

    const healthySummary = buildSummary([sampleResults[1]], {
      warnDays: 30,
      failOn: "expiring",
      rpcUrl: "https://ethereum-rpc.publicnode.com",
      checkedAt: "2026-11-29T12:00:00.000Z",
    });
    const closed = await syncGitHubIssue(healthySummary, {
      repo: "owner/repo",
      token: "ghp_test",
      fetchFn: mockFetch([
        {
          number: 7,
          title: "[ens-watch] 1 ENS name expiring or lapsed",
          html_url: "https://github.com/owner/repo/issues/7",
          body: "old <!-- ens-watch-managed -->",
        },
      ]),
    });
    assert.equal(closed.action, "closed");
    const marker = "<!-- ens-watch-managed -->";
    const issue = {number: 7, title: "[ens-watch] prior alert", html_url: "", body: marker};
    for (const [result, record] of [
      [healthySummary, {...issue, body: "manually filed"}],
      [healthySummary, {...issue, pull_request: {}}],
      [buildSummary([{...sampleResults[1], status: "error"}], {warnDays: 30, failOn: "expiring", rpcUrl: ""}), issue],
    ]) {
      calls.length = 0;
      const untouched = await syncGitHubIssue(result, {repo: "owner/repo", token: "test", fetchFn: mockFetch([record])});
      assert.equal(untouched.action, "noop");
      assert.deepEqual(calls.map(c => c.method), ["GET"]);
    }
  });
});
