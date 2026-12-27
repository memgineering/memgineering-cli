# memgineering

One memory for the AI you connect.

Your notes stay in a folder you own. Every agent you use — Claude Code, Codex,
Grok, Gemini CLI, anything that can run a command — reads and writes the same
brain through one CLI, so what you told one of them is there for the next one,
tomorrow, and in whatever tool you move to after that.

**You do not have to run any of this yourself.** Ask whichever agent you are
already talking to — "install memgineering and set it up" — and it does the
whole thing, asking you only what it genuinely cannot decide.

<details>
<summary>The commands, for the agent (or for you, if you prefer a terminal)</summary>

```bash
npm i -g memgineering
memgineering setup-state                # the setup steps, in order — the memgineering-setup skill walks them
```

The first connection asks where the memory lives, whether memgineering may update
itself and add hooks, and for one thing to remember. Nothing is switched on that
you were not asked about. The brain, the AI tools and that first memory then go in
with one command, or two with a sign-in between them:

```bash
# on this computer only
memgineering setup --agent --no-login --folder ~/memory --locale en --hook on --auto-update on --first "…"

# on an account
memgineering setup --web --hook on --auto-update on
memgineering setup --agent --brain "Memory" --locale en --first "…"

memgineering setup --check              # does it work here, tool by tool
memgineering setup --undo               # take back what setup put into the tools
```

Notes you already keep are copied into the brain afterwards; the folder they
are in is left as it is.

</details>

**Installed it yourself in a terminal?** Then tell your AI: "install and set up
memgineering", or run `memgineering setup` and answer it yourself: it shows what it
would write and switch on, and asks before it does. npm 11.16 and later hold install scripts back until you approve
them (`npm warn allow-scripts … memgineering`), so the line that says this at
install time may not appear. Nothing is broken and nothing needs approving:
the first `memgineering` command you run in a terminal says it instead.

## As a plugin (Claude Code, Codex)

Claude Code and Codex can also take memgineering as a plugin: the guide, the skills and the
session hooks, installed the way plugins are installed instead of through `memgineering setup`.
The plugin carries its own copy of the `memgineering` command (Node.js 20 or newer is needed), so
nothing else has to be installed; a `memgineering` that the tool's own PATH already finds is used
instead of the carried copy, at every call.

- Claude Code: `/plugin marketplace add memgineering/memgineering-cli`, then
  `/plugin install memgineering@memgineering`.
- Codex: `codex plugin marketplace add memgineering/memgineering-cli`, then
  `codex plugin add memgineering@memgineering`. Then start `codex` and trust the plugin's hooks on
  the screen it shows first, or open `/hooks`: until you do, Codex runs none of them — no guide, no
  session notes — and it asks again after every plugin update. A non-interactive `codex exec` run
  shows no review prompt, so without an earlier review none of the hooks and none of the guide run
  there. The plugin's tenth skill, `memgineering:memgineering`, is a fallback an agent may load; it
  is not the always-on guide.

By itself the carried copy changes none of your tools' files and never updates itself (the plugin's
host does); it keeps its working files in `~/.memgineering`, which stay when the plugin is taken
back. On Codex the plugin's hook also keeps one small file in the plugin's data folder.

Codex runs your AI's commands without the network and without writing outside the folder you work
in, unless a command is allowed to. Saving a note needs that. Who allows it depends on your version
of Codex and on your settings: Codex asks you, or a reviewer of its own decides without asking you.
With an OpenAI sign-in and nothing set, codex-cli 0.180.0 did the second when we ran it.

To be asked, type `/permissions` in Codex and choose "Ask for approval"; in codex-cli 0.180.0 that
holds for the one session. To be asked in every session, set `approvals_reviewer = "user"` in
`~/.codex/config.toml`, above the first line that begins with `[`: if a line there already begins
with `approvals_reviewer`, change that line; only if there is none, add it at the very top. With two
such lines Codex does not start.

When Codex asks and you choose not to be asked again, memgineering may run that one command without
asking from then on, also after it updates itself and while the plugin is switched off. To take
that back, delete the line that names memgineering in `~/.codex/rules/default.rules`. Allowing
`remember` allows it with any of its options, also one that names another brain. Allowing the path
alone allows every memgineering command. If the path of your Codex folder holds a space or another
special character, Codex asks before every save and cannot remember your answer, where it is you
that it asks.

Either the plugin or `memgineering setup` is enough for a tool. With both in one tool, one copy
of the session-start hook prints the page per firing as a rule, and a finished conversation is
kept once; the first session after the plugin is installed next to `setup`, and the first after
a long gap in using that tool, may show the page twice. The guide is shown twice when `setup`'s
guide block is not exactly what `setup` writes now. `setup` says when it finds the plugin in a
tool it worked on, and the plugin's own README lists the steps to keep only one of the two. In a
tool that has both, the hook question `setup` asks says what each answer does there (yes adds
`setup`'s end-of-conversation hook next to the plugin's; no hooks removes `setup`'s hooks only,
and the plugin's keep running), and the check after an upgrade leaves out a tool that has the
plugin and none of `setup`'s files. Windows uses `memgineering setup`, not the plugin: its hooks
are written for a POSIX shell and have not been run on Windows. The plugin updates when its
marketplace does; the copy the plugin carries is updated with it, and a command
installed with `npm i -g memgineering` is updated with that (or by itself where `setup`
installed it, unless it ran with auto-update off); when their versions differ, a session names
the one to update in its first lines, once a day.

**What happens to a conversation.** The end-of-conversation hook is on where the plugin is installed
(on Codex, once you trust its hooks), and where `memgineering setup` has added it to Claude Code or
Codex: at a terminal `setup` shows you what the hooks do and asks first, and when an AI agent runs it or `setup --web`
runs with nobody to ask, the hook stays off until you have answered `--hook on`, and `setup` says so. When
a conversation ends, the hook reduces it to what you said and the answer each turn ended with, with secrets masked. In a folder brain, and in an account brain whose
account has not agreed to processing by an outside AI, that text stays on this computer for 30 days by
default and is never searched. Only when the brain is an account brain in the new layout and the account
has separately agreed to outside AI processing (no answer counts as no) is the text sent to the hosted
brain; if the agreement cannot be checked or sending fails, it stays here. On the hosted brain it is
kept for organising only, never shown by recall or at session start, and deleted after 30 days. It may
be organised by an outside AI service only while the server's organising is running; where it is not,
the text is deleted without being processed. Nothing is kept for a folder you excluded, for a
conversation in which you told your AI "don't record this" (it runs `memgineering stop-recording`),
or for a brain still in the old layout. To exclude a folder, run
`memgineering settings exclude-folder <path>`; to take the agreement back,
`memgineering settings consent outside-ai withdraw`. To remove the hook itself, remove each copy: `memgineering setup --agent --no-login --hook off` removes the hooks
`setup` added and leaves the plugin's, and uninstalling the plugin removes the plugin's and leaves
`setup`'s; with both in one tool, do both.

## What it does

```bash
memgineering recall "how do we deploy"
```

```
## recall: how do we deploy  (2 cards)

### 1. Deploy is manual
stated

> launchctl kickstart on the Mac Studio, no CD pipeline

`open: deploy-manual`
```

Cards first, not documents. Your agent gets the shape of what you know and a
handle for the one that matters, then opens only that:

```bash
memgineering open deploy-manual                  # the claims behind the card
memgineering open deploy-manual --detail full    # the whole note
```

And it writes, without stopping to ask:

```bash
memgineering remember "deploys are manual — launchctl by hand, no CD"
memgineering undo                                # if that was wrong
```

## Why there is no approval step

Most memory tools queue what an agent learned and wait for you to approve it.
That tax lands on every true observation in order to catch the rare wrong one,
and what it produces in practice is a backlog nobody reads.

memgineering trades permission-before for correction-after. Every write records
what changed, against which bytes, and how to reverse it — in a ledger that
lives inside your brain and travels with it.

```bash
memgineering log      # what has changed, and what can still be undone
memgineering undo <op>
```

The one thing it refuses to do is undo on top of an edit you made yourself. If
the note moved on since, it stops and says so rather than throwing your work
away.

## Your notes stay yours

- **Nothing is uploaded until you say so.** A brain is a folder on this disk;
  only `push`, or connecting a hosted brain, carries notes to your account. The
  index is derived and lives outside your notes folder; deleting it costs a
  rebuild and nothing else.
- **Prose is never rewritten.** `revise` only touches the memory block in a
  note's frontmatter. Your paragraphs are yours.
- **You decide what is read.** Setup lists what is on your computer by name,
  count and size, and reads nothing until you agree; notes you bring in are
  copied into the brain and the folder they came from is left as it is. Notes
  whose content looks like a credential are refused automatically; anything
  else you want left alone goes in `.memgdeny`.
- **You decide what is never written.** Say "nothing about my health goes in
  here" and it is enforced, not advised: any later write carrying one of the
  words is refused with the word quoted back — whether or not the agent read
  anything first. In a brain in the new layout (the ten areas setup makes) the
  words are a list in the never-store note of the AI rules area:
  `import --never-store "health, hospital"` adds to it, and you take a word off
  by deleting its line there. A rule there is a note in the AI rules area:
  `remember "…" --rule` writes it. In a brain in the old layout,
  `remember "…" --never-store "health, hospital"` records the boundary in your
  own words; widen it one word at a time with `revise --never-store-add`, and
  retire the declaration to lift it.
- **`memgineering unlink --purge`** removes every trace this tool kept locally.

## Progressive reading

Depth is a parameter, because context costs money.

| `--detail` | what you get                                    |
| ---------- | ----------------------------------------------- |
| `title`    | just the titles                                 |
| `card`     | title + summary (default)                       |
| `summary`  | + the note's headings                           |
| `chunks`   | + every section, or one with `--section <name>` |
| `full`     | the whole note                                  |

`memgineering recall "deploy" --limit 1 --detail full` is "find the best match
and read it" in a single call.

## Several brains

A personal one, a team folder that syncs, one per repository, one in your
account. Which one answers is decided in this order:

1. an explicit flag — `--vault <path>`, `--brain <name>` (a hosted brain, without
   moving the machine's pointer), or `--local`
2. the hosted brain this machine is pointed at, when you are signed in
3. a `.memgineering` pointer, found by walking up from the current directory
4. the brain the current directory is inside
5. the only one linked

If nothing settles it, memgineering refuses and lists the candidates rather
than guessing. To bind a directory once — a repository root, say — or to point
the whole machine at a hosted brain:

```bash
memgineering use ~/brains/work    # writes a relative path when it can, so it commits
memgineering use --brain "work"   # this machine now reads that hosted brain
```

## Starting a session

```bash
memgineering resurface
```

No query. It ranks by what has been recalled before, how recently, and which of
your base notes have gone unread — a folder-local signal joins in when the
brain lives on this machine. `memgineering setup` can register it to run
automatically when a Claude Code session starts.

## Commands

**Memory — day to day**

|                   |                                                       |
| ----------------- | ----------------------------------------------------- |
| `recall <query>`  | recall memory cards for a question                    |
| `open <ref>`      | open one memory — by handle, id, path, or exact title |
| `evidence <ref>`  | how much a memory has been used, and why it changed   |
| `remember <text>` | write something down now                              |
| `revise <ref>`    | change a memory's conclusion                          |
| `undo [op]`       | take back the last change, or a named one             |
| `resurface`       | what is worth having in view, unasked                 |
| `rules`           | the standing decisions that bind here                 |

**Brain — set up and point**

|                                     |                                                                          |
| ----------------------------------- | ------------------------------------------------------------------------ |
| `setup-state`                       | the setup steps, in order — where a new brain starts                     |
| `init <path>`                       | a new brain on this computer, in ten areas                               |
| `link <path>`                       | the old layout — only on a computer that already keeps a brain in it     |
| `onboard`                           | what to ask so an old-layout brain knows who it belongs to               |
| `use [brain]`                       | bind this folder — or, with `--brain`, point the machine at a hosted one |
| `unlink` · `reindex` · `sync-rules` | brain housekeeping                                                       |
| `log`                               | what changed, and what can still be undone                               |

**Curation — occasional**

|                         |                                                     |
| ----------------------- | --------------------------------------------------- |
| `retire` · `unretire`   | mark a memory no longer current, or current again   |
| `exclude` · `unexclude` | stop reading a note entirely, or resume             |
| `consolidate`           | find memories worth merging — reads, writes nothing |
| `propose <action>`      | draft a change for approval — writes no note        |
| `proposals`             | review what is waiting — approve, reject, rebase    |

**Account — optional; everything above works without it**

|                                      |                                                     |
| ------------------------------------ | --------------------------------------------------- |
| `login` · `logout` · `whoami`        | the account session on this machine                 |
| `brains`                             | list your hosted brains, and which one answers here |
| `create` · `rename` · `delete-brain` | make, rename, or delete a hosted brain              |
| `push` · `pull`                      | carry a brain to your account, and back down again  |
| `delete-account`                     | delete your account — brain and registry — for good |

`delete-account` deletes the hosted brain account (every brain, note and
token on it) and then the registry account the same Google sign-in made
(the account is renamed `deleted-…`; its published packages and versions
stay at their existing addresses), and signs this machine out. It asks for the sentence `delete my account` — typed at the prompt, or
`--confirm "delete my account"` — and checks first that both sign-ins work and
belong to one person (their emails match; if either account has no email, the
registry sign-in this machine got from the brain sign-in is the match). If it stops halfway, run it again: it finishes the side
that is left. Folders on this disk are never touched. Without a sign-in you
can use, mail support@memgineering.com from the address on the account.

**System**

|          |                                                                                                   |
| -------- | ------------------------------------------------------------------------------------------------- |
| `setup`  | install into your agents; `--dry-run` shows the files, `--check` tests it, `--undo` takes it back |
| `update` | update memgineering itself                                                                        |

Every command takes `--json`.

## Environment

|                            |                                                              |
| -------------------------- | ------------------------------------------------------------ |
| `MEMGINEERING_HOME`        | state and derived index (default `~/.memgineering`)          |
| `MEMGINEERING_JSON=1`      | force JSON output without the flag                           |
| `MEMGINEERING_NO_UPDATE=1` | skip the version check for one run                           |
| `MEMGINEERING_API_URL`     | hosted brain server (default `https://api.memgineering.com`) |
| `MEMGINEERING_AGENT_HOME`  | where `setup` installs agent files (default: your home)      |

## A brain that is not on this machine

A brain can also live in a memgineering account, so the same memory reaches
every tool and device you sign in from. Nothing about the local path went away —
`--local` reads the folder on this disk whether or not you are signed in.

```bash
memgineering push                 # carry this folder up, note by note
memgineering pull ~/my-brain      # bring it back down, as markdown
```

The pair is deliberately asymmetric in the same direction: **`push` never
deletes anything here, and `pull` never overwrites anything here.** A file
already at that path is left alone and reported, so an interrupted transfer is
finished by running the command again and a mistyped folder costs you nothing.

What `pull` writes is your notes, at the paths they had, including the ones your
rules exclude — excluded means "stop reading this", not "this is no longer
yours" — with `.memgignore` alongside them so the scoping survives the trip.
It is a folder of markdown, not yet a brain on this computer. On a computer
that already keeps an old-layout brain, `memgineering link` makes it one and
shows you what it would read first; anywhere else, setup (`memgineering
setup-state`) copies its notes into the brain and leaves the folder as it is.

## Licence

Apache-2.0. See [LICENSE](./LICENSE) and [NOTICE](./NOTICE), which also states
the update and support policy.
