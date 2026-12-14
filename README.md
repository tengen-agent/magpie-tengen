# magpie-tengen

Official Magpie plugin for [Tengen](https://github.com/tengen-agent/tengen). Toggle **Tengen** in Magpie's Agents page to sync Magpie's models, MCP servers, and Skills into `~/.tengen/agent`.

## Installation

Search for `magpie-tengen` in Magpie's plugin marketplace and enable **Tengen** on the Agents page.

## Directories

| Resource            | Target Path                   |
| ------------------- | ----------------------------- |
| Models              | `~/.tengen/agent/models.json` |
| Global instructions | `~/.tengen/agent/AGENTS.md`   |
| MCP                 | `~/.tengen/agent/mcp.json`    |
| Skills              | `~/.tengen/agent/skills/`     |

## Requirements

Requires Tengen `0.1.0` or later.

## Development

Use Node.js 24.24.0 and pnpm 12.29.0. Run `pnpm install --frozen-lockfile`, then `pnpm run check:ci` for type checking, formatting, Vite+ tests with coverage, and the production ESM build. `pnpm run pack:check` creates the package in `artifacts/`. CI loads the packed plugin on both supported runtime lines, Node 22.23+ and Node 24.

## License

Apache License 2.0. See [LICENSE](./LICENSE).
