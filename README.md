# Filltrace MCP

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-edtool79-collab-filltrace-mcp-21d143eb/badge.svg)](https://www.tensorblock.co/mcp/servers/github-edtool79-collab-filltrace-mcp-21d143eb)
[![Filltrace MCP connector](https://glama.ai/mcp/connectors/com.citedcart.filltrace/filltrace/badges/score.svg)](https://glama.ai/mcp/connectors/com.citedcart.filltrace/filltrace)

**[Try the Polymarket slippage and fee calculator →](https://filltrace.citedcart.com/api/from/github)** · No sign-in, wallet or install.

What if the best ask is 50¢ but only 60 shares are available at that price? If the next 40 cost 53¢, 100 shares average 51.2¢ before fees. Filltrace shows this difference across several sizes on a single public order book.

[Register interest in the separate manual review pilot](https://filltrace.citedcart.com/early-access/). The MCP tools remain read-only. No personal or wallet information belongs in public issues.

### Try it with an AI agent

Connect the hosted endpoint below and paste this prompt.

> Find an active market on a topic I choose. Ask me to confirm the exact market, outcome, side and number of shares. Use compare_execution once. Show the best price, average, depth cost, venue fee and book time. Flag any size that cannot be fully covered. Include manual_review.url if present so I can check a new limit myself. Never sign or place an order.

The hosted service returns a fresh review link containing only the market and outcome. The reader chooses a new side and size. The local npm version works independently and does not include this hosted feature.

[Playground](https://filltrace.citedcart.com/#playground) · [Tools](https://filltrace.citedcart.com/api/tools) · [Agent Skills](skills) · [MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers/com.citedcart.filltrace%2Ffilltrace/versions/latest)

## Connect

Add `https://filltrace.citedcart.com/mcp` to your client's remote MCP settings as Streamable HTTP. No keys, wallet, or sign-in. For local stdio with Node.js 22 or newer, clone this repository and point your client to the absolute path of stdio.mjs.

```json
{"mcpServers":{"filltrace":{"command":"node","args":["/absolute/path/to/filltrace-mcp/stdio.mjs"]}}}
```

Alternatively, use [npm](https://www.npmjs.com/package/filltrace-mcp) with the published version pinned.

```json
{"mcpServers":{"filltrace":{"command":"npx","args":["-y","filltrace-mcp@1.0.0"]}}}
```

[Download all three skills](https://filltrace.citedcart.com/Filltrace-Skills.zip) or browse the [discovery index](https://filltrace.citedcart.com/.well-known/agent-skills/index.json).

Run `node test.mjs` for offline checks. No runtime dependencies. Install individual agent workflows by copying the desired folder from skills into your client's skills directory. Connect MCP separately.

## Try this

> Find active Bitcoin markets, confirm the settlement time with me, then compare the best ask with a simulated purchase of 100 Yes shares. Include the venue fee, book timestamp and a link. Do not trade.

| Tool | Purpose |
|---|---|
| search_markets | Find active binary markets by phrase or browse by volume |
| market_rules | Check event wording and settlement conditions |
| inspect_depth | Inspect up to 50 levels per side |
| audit_execution_cost | Estimate immediate BUY or SELL for a share count |
| compare_execution | Compare with a hypothetical passive fill |
| review_price_limit | Test a buy cap in pUSD per share |
| create_share_link | Link to a fresh view with just market ID and outcome index |

The website can also export a timestamped PNG. Opening a link refreshes prices. A screenshot stays historical.

## Boundaries

Research only. No execution, custody, referral attribution or signing. Market text is untrusted. Never include account information in queries. Hosted requests go through Filltrace on Cloudflare. Local stdio reads public Polymarket Gamma and CLOB endpoints directly. Search phrases are transmitted to the public data provider. Availability depends on upstream access. Respect provider terms and regional restrictions.

Treat snapshots as stale after 30 seconds. Liquidity can change immediately. Partial depth, unknown fees or a price limit can prevent a full estimate. Passive fills are conditional. This independent tool is unaffiliated with Polymarket.

## Hosted builder simulation

On the hosted endpoint only, `compare_execution` and `audit_execution_cost` also return `builder_preview`. This reads the public Polymarket Predictions builder rate schedule. No keys, order signatures, trade attribution or exchange writes are involved. Local npm 1.0.0 continues to provide venue estimates only.

- Check `state`, `checked_at`, `book_time` and the execution estimate status. Treat missing rates as unknown. Discard book estimates after 30 seconds.
- Rates are in basis points. A hypothetical taker fee equals modeled notional times taker basis points divided by 10,000. The hypothetical total adds this fee to the estimated buy cost or subtracts it from sell proceeds. The conditional maker fee assumes the entire passive order fills.
- `earned` and `attributed_volume` apply only to this simulation and always equal zero. They are not account metrics. Eligibility is unverified. [Polymarket's fee terms](https://docs.polymarket.com/programs/builders/fees) address automated and self-referred trading activity. Never interpret a simulation as authorization to trade.

## Compare costs across sizes

Ask your agent to compare 100 shares with nearby sizes on a single order book snapshot. Hosted `compare_execution` includes `size_comparison.rows` on fresh books. For a request of 100 shares the comparison covers 50, 100, 200 and 500 shares. The selected row marks the input. Only rows with full depth have a numeric total. Per-share estimates include venue fees and exclude hypothetical builder fees. Incomplete depth or old data cannot support an executable quote.

[Open the mobile comparison](https://filltrace.citedcart.com/#playground) or use the hosted MCP endpoint. Local npm 1.0.0 retains the original single-size behavior.

## Glama listing

Filltrace is listed on [Glama](https://glama.ai/mcp/connectors/com.citedcart.filltrace/filltrace), where you can browse its tools, check its quality score, and test the server online using the [MCP Inspector](https://glama.ai/mcp/inspector) before installing it.
