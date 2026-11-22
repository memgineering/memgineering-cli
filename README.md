# memgineering-cli

The client code of [memgineering](https://memgineering.com), exactly as it is
published on npm.

| Folder                            | npm package                                                  | Version |
| --------------------------------- | ------------------------------------------------------------ | ------- |
| [`memgineering/`](./memgineering) | [`memgineering`](https://www.npmjs.com/package/memgineering) | 0.28.1  |

memgineering gives the AI tools you use one shared memory: a folder of notes
you own, read and written through one CLI. The package's own README is
[`memgineering/README.md`](./memgineering/README.md).

## Install

```bash
npm i -g memgineering
```

## What this repository holds

Each package folder is the npm tarball of that version, unpacked, byte for
byte: the same files `npm i -g memgineering` puts on your machine.
`dist/index.js` is the program as published, one bundled ES module, not
minified. The TypeScript it is built from is not in this repository.

To check the folder against the registry, from the root of this repository:

```bash
npm pack memgineering@0.28.1
mkdir check && tar -xzf memgineering-0.28.1.tgz -C check
diff -r check/package memgineering && echo identical
```

The registry's checksums for that tarball:

- shasum `abb8c2f8ab2d549254b5eaf9d3aa4fafe3ff7800`
- integrity
  `sha512-tYJc9hNv6VsLc6MwalVregbCzDi7DHzbKZP1N8xsQBbYsiygXIv9ugRoUpY6m/CXCdfeosQr1SZJRKzAxAa9fg==`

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
