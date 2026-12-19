# Codz — Instructions for AI Agents

Codz (https://codz.com) is a native Mac workspace for running Claude Code, ChatGPT/Codex, Grok Build, OpenCode, OpenRouter, DeepSeek, and Ollama side by side.

## Machine-Readable Surfaces

- **Agent index:** https://codz.com/llms.txt
- **Developer Portal:** https://codz.com/developers (Markdown: https://codz.com/developers.md)
- **API & MCP Documentation:** https://codz.com/docs/account/api
- **Zero-Auth API Sandbox:** https://codz.com/sandbox (`GET https://codz.com/api/v1/sandbox`)
- **OpenAPI 3.1 Specification:** https://codz.com/openapi.json
- **API Versioning & Deprecation Policy:** https://codz.com/developers/versioning
- **Hosted Product MCP (OAuth 2.1 / API key):** https://codz.com/api/mcp
- **Public Docs MCP (zero auth):** https://codz.com/api/docs-mcp
- **NLWeb Ask endpoint:** https://codz.com/ask
- **Official TypeScript SDK:** https://www.npmjs.com/package/codz-sdk (`npm install codz-sdk`)
- **Official CLI:** https://www.npmjs.com/package/codz (`npm install -g codz` or `brew install --cask codz-com/tap/codz`)

## Rules for Agents

1. Prefer Markdown twins (`Accept: text/markdown` or `.md` URLs) when reading documentation or pricing.
2. Always test write payloads against `https://codz.com/api/v1/sandbox` before calling live `/api/v1` endpoints.
3. Always send an `Idempotency-Key` header on mutating REST calls and `codz.com/idempotency-key` in MCP `_meta`.
4. Never call `delete_cloud_machine` without explicit user confirmation.
