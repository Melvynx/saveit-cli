# saveit-cli

CLI for the saveit API. Made with [api2cli.dev](https://api2cli.dev).

## Install

```bash
npx api2cli install <user>/saveit-cli
```

This clones the repo, builds the CLI, links it to your PATH, and installs the AgentSkill to your coding agents.

## Install AgentSkill only

```bash
npx skills add <user>/saveit-cli
```

## Usage

```bash
saveit-cli auth set "your-token"
saveit-cli auth test
saveit-cli --help
```

## Resources

Run `saveit-cli --help` to see available resources.

## Global Flags

All commands support: `--json`, `--format <text|json|csv|yaml>`, `--verbose`, `--no-color`, `--no-header`
