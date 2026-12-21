# memgineering-cli

The client code of [memgineering](https://memgineering.com), exactly as it is
published on npm.

| Folder                            | npm package                                                  | Version |
| --------------------------------- | ------------------------------------------------------------ | ------- |
| [`memgineering/`](./memgineering) | [`memgineering`](https://www.npmjs.com/package/memgineering) | 0.31.0  |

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
npm pack memgineering@0.31.0
mkdir check && tar -xzf memgineering-0.31.0.tgz -C check
diff -r check/package memgineering && echo identical
```

The registry's checksums for that tarball:

- shasum `2e104ee82ce202a3bf5f9142f7a296a69b8eae28`
- integrity
  `sha512-Xl9W8L4PYkA7JhPNKU0lzOHHffp7L2EfG9z3HcI0e0y00Zzjhxtb/l21HMx3w9leziUlzDUyqpQQOKPBWE7vYw==`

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
