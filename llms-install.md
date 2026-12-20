# Filltrace MCP — install instructions for Cline

Filltrace is a read-only Polymarket MCP server: resolution rules, order-book depth, fee estimates and shareable snapshots. No wallet, no trading, no API keys.

## Option 1: remote (recommended, nothing to install)

Add to `cline_mcp_settings.json`:

```json
{
  "mcpServers": {
    "filltrace": {
      "url": "https://filltrace.citedcart.com/mcp",
      "type": "streamableHttp",
      "disabled": false,
      "autoApprove": []
    }
  }
}
```

## Option 2: local stdio via npm (Node.js 22+)

```json
{
  "mcpServers": {
    "filltrace": {
      "command": "npx",
      "args": ["-y", "filltrace-mcp@1.0.0"],
      "disabled": false,
      "autoApprove": []
    }
  }
}
```

No environment variables or secrets are required. All 7 tools are read-only research tools; the server never signs or places orders.
