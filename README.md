# memgineering-cli

The client code of [memgineering](https://memgineering.com), exactly as it is
published on npm.

| Folder                            | npm package                                                  | Version |
| --------------------------------- | ------------------------------------------------------------ | ------- |
| [`memgineering/`](./memgineering) | [`memgineering`](https://www.npmjs.com/package/memgineering) | 0.33.0  |

memgineering gives the AI tools you use one shared memory: a folder of notes
you own, read and written through one CLI. The package's own README is
[`memgineering/README.md`](./memgineering/README.md).

## Install

```bash
npm i -g memgineering
```

As a plugin for Claude Code or Codex, from this repository's marketplace
(the plugin is the folder [`memgineering/assets/plugin`](./memgineering/assets/plugin)
of the same package, and carries its own copy of the command):

- Claude Code: `/plugin marketplace add memgineering/memgineering-cli`, then
  `/plugin install memgineering@memgineering`.
- Codex: `codex plugin marketplace add memgineering/memgineering-cli`, then
  `codex plugin add memgineering@memgineering`.

The package's README says what the plugin does and what Codex asks you to
review first.

## What happens to a conversation

The end-of-conversation hook is on where the plugin is installed
(on Codex, once you trust its hooks), and where `memgineering setup` has added
it to Claude Code or Codex: at a terminal
`setup` shows you what the hooks do and asks first, and when an AI agent runs
it or `setup --web` runs with nobody to ask, the hook stays off until you have
answered `--hook on`, and `setup` says so.
A hook that an earlier version added stays on until you run
`memgineering setup --hook off`.
When a conversation ends, the hook reduces it to what you said
and the answer each turn ended with, with secrets masked. In a folder brain,
and in an account brain whose account has not agreed to processing by an
outside AI, that text stays on your computer for 30 days by default and is
never searched. Only when the brain is an account brain in the new layout and
the account has separately agreed to outside AI processing (no answer counts
as no) is the text sent to the hosted brain; if the agreement cannot be
checked or sending fails, it stays on your computer. On the hosted brain it is
kept for organising only, never shown by recall or at session start, and
deleted after 30 days. It may be organised by an outside AI service only while
the server's organising is running; where it is not, the text is deleted
without being processed. Nothing is kept for a folder you excluded, for a
conversation in which you told your AI "don't record this", or for a brain
still in the old layout.

To switch it off: `memgineering settings exclude-folder <path>` for a folder,
or `memgineering settings consent outside-ai withdraw` to take the agreement
back. To remove the hook itself, remove each copy: uninstalling the plugin
removes the plugin's and leaves `setup`'s, and
`memgineering setup --agent --no-login --hook off` removes the hooks `setup`
added and leaves the plugin's.

## What this repository holds

Each package folder is the npm tarball of that version, unpacked, byte for
byte: the same files `npm i -g memgineering` puts on your machine.
`dist/index.js` is the program as published, one bundled ES module, not
minified. The TypeScript it is built from is not in this repository.

Two files at the root are not from the tarball: `.claude-plugin/marketplace.json`
and `.agents/plugins/marketplace.json`. They tell Claude Code and Codex where
the plugin is in this repository, and name nothing else.

To check the folder against the registry, from the root of this repository:

```bash
npm pack memgineering@0.33.0
mkdir check && tar -xzf memgineering-0.33.0.tgz -C check
diff -r check/package memgineering && echo identical
```

The registry's checksums for that tarball:

- shasum `4912d66d8319244a4ea6494862676f1e7a7b6969`
- integrity
  `sha512-DIkNrHMNA3Wx8+qh/6v0HCcg1m5Gz5xsxK1ma8fv86Pc0B3YNMxYwkfppKg0NnEdzkUaM98TbeLrG46dif33EA==`

Later releases are added as their own commits, so `git log -p memgineering/`
shows what changed between published versions.

From 0.28.1 on, the `repository` and `bugs` addresses inside
`memgineering/package.json` point here. Version 0.28.0 (in this folder's
history) pointed to a repository that is not public; use this one instead.

## Questions and bugs

Open an issue here, or mail support@memgineering.com. Report security problems
privately, never in an issue: see [SECURITY.md](./SECURITY.md).

## License

Apache License 2.0. [LICENSE](./LICENSE) and [NOTICE](./NOTICE) are copied
unchanged from the published package.
