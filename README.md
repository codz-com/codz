<p align="center">
  <a href="https://codz.com/cli">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/codz-com/codz/main/.github/assets/readme-dark.webp">
      <img src="https://raw.githubusercontent.com/codz-com/codz/main/.github/assets/readme-light.webp" width="880" alt="A keycap with the Codz mark on top and “codz” printed on its front.">
    </picture>
  </a>
</p>

# Codz CLI (`codz`)

Official command-line interface for [Codz](https://codz.com) — query the zero-auth API sandbox, call the Codz REST API, search documentation, and control local coding agents on macOS.

## Install

```bash
npm install -g codz
# or run without installing:
npx codz sandbox issues
```

On macOS you can also install `Codz.app` + the native `codz` binary via Homebrew:

```bash
brew install --cask codz-com/tap/codz
```

## Quickstart

```bash
codz sandbox                     # inspect zero-auth sandbox endpoints
codz sandbox issues              # read sample sandbox issues
CODZ_API_KEY=codz_sk_... codz api /me
codz docs "mcp oauth"
```

## Links

- [Codz CLI](https://codz.com/cli)
- [Codz Developer Portal](https://codz.com/developers)
- [Codz API & MCP Docs](https://codz.com/docs/account/api)
- [Zero-Auth API Sandbox](https://codz.com/sandbox)
- [Codz MCP Server](https://codz.com/mcp)
- [TypeScript SDK (`codz-sdk`)](https://www.npmjs.com/package/codz-sdk)
