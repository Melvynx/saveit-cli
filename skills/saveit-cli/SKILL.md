---
name: saveit
description: "Manage saveit via CLI - {{RESOURCES_LIST}}. Use when user mentions 'saveit' or wants to interact with the saveit API."
category: {{CATEGORY}}
---

# saveit-cli

## Setup

If `saveit-cli` is not found, install and build it:
```bash
bun --version || curl -fsSL https://bun.sh/install | bash
npx api2cli bundle saveit
npx api2cli link saveit
```

`api2cli link` adds `~/.local/bin` to PATH automatically. The CLI is available in the next command.

Always use `--json` flag when calling commands programmatically.

## Authentication

```bash
saveit-cli auth set "your-token"
saveit-cli auth test
```

## Resources

{{RESOURCES_HELP}}

## Global Flags

All commands support: `--json`, `--format <text|json|csv|yaml>`, `--verbose`, `--no-color`, `--no-header`
