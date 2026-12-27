---
name: memgineering-setup
description: Use when the user asks to install or set up memgineering, to carry on a setup that stopped, or installs it on another computer; when they want memgineering taken out of their AI tools again with the memory kept (`setup --undo`, never by hand); when they want to change their brain's settings (what an AI may do without asking, folders not to record, the daily summary email, consent to outside AI processing); and for the account side: moving a brain between a machine and an account, saving the whole brain as one file (a backup, or to leave), renaming or deleting a hosted brain, deleting their whole account, or WHICH of their AI tools can see this memory, including a tool that is not on setup's list (a bot or always-on agent that loads an instruction file). Triggers include "install and set up memgineering", "set up my memory", "set up my brain", "carry on importing", "continue the setup", "bring in the rest", "set it up on this laptop too", "take memgineering out of my AI tools", "disconnect memgineering", "remove what you put in my settings but keep my memory", "ask me before you change my notes", "don't record conversations in this folder", "stop the summary email", "withdraw my consent", "back up my brain", "download my whole brain", "export my notes", "rename my brain", "delete that brain", "delete my account", "close my account", "does my other AI see this too", "will it work in the app on my phone", "can I use this in ChatGPT", "does it work in Claude.ai", "no brain is linked", "move my old brain", "keep the old brain", "delete my old brain", "connect my bot to my memory", "my agent is not on the list", "add another tool to my memory", "I installed the memgineering plugin", "the memgineering plugin shows nothing in Codex", "plugin and setup are both installed". Not for tidying what other tools left behind afterwards (memgineering-cleanup).
type: skill
allowed-tools: Bash(memgineering:*)
---

> **On Codex, when the shell does not find `memgineering`:** run it by its full path: `~/.codex/plugins/data/memgineering-memgineering/memgineering` (`$CODEX_HOME` in place of `~/.codex` when it is set) if that file exists, otherwise `bin/memgineering` in this plugin's folder, the folder that holds `skills/`. When its answer says that Codex's sandbox stopped it, do what that answer says.

# Setting memgineering up

## Setup is a conversation, and you lead it

The person says one line — "install and set up memgineering", in any language —
and you do the rest, in this conversation: install it, then set it up straight
away. Ask in their language and run every command yourself. The first connection
asks its questions in one message; after it, one thing at a time. Never hand them a command to type: the person may never have opened a
terminal.

Setup has two parts. **The first connection** (next section) ends with their first
memory coming back in a new conversation: three messages from them, a few commands
from you. **The rest** (a look at what they already keep, a short interview,
bringing notes in) can follow at once, or on another day.

If no `memgineering` command is found: the plugin for Claude Code and Codex carries its own (Claude Code: start a new
session; Codex: run it by the full path the session's guide or the plugin's skills name). Without the plugin:
`npm i -g memgineering`. Then, before anything else:

```
memgineering setup-state          # where setup is, which way through, the next step
```

It works before there is any brain, and whether or not this skill was loaded
when the conversation began — `guide` in its `--json` is the path of this file
as the CLI ships it, to read when your tool did not load the skill.

Its `plan` is what to do:

- `plan.next` — the step to do now; `plan.steps` — every step still to do here.
- `plan.path` — which way through:
  - `first`: the whole order below.
  - `resume`: setup stopped part-way; carry on from `plan.next`. What was done
    stays done.
  - `second_computer`: this brain was set up from another computer. The
    interview, the inference and the permission choice are done once per brain
    and are skipped (`plan.skipped`); this computer only looks at, asks about,
    brings in and tidies its OWN material.
  - `finished`: nothing to do for the brain here. The guidance in this computer's
    AI tools can still wait (`guidance` in the answer): see "After an upgrade". No
    `guidance` key means nothing is named in any tool the record holds: not in the
    built-in tools and not in a tool added with `--other-tool` (one that has not been
    looked at IS named, so the key is absent only when every such tool has a look
    recorded and nothing waits).
  - `unknown`: this computer's `config.json` could not be read, so there is no plan:
    do not proceed, and do not run `init`, `setup` or `login` as if nothing existed —
    the file is still there and so is any brain it names. Read `config` beside the
    plan (`state`, `why`, `step`) and say it to the person. `memgineering settings
new-config` (without `--confirmed`) shows what a fresh config would carry over and
    what it would leave out; ask the person whether to do it, and run it again with
    `--confirmed` only on their yes. The old file is kept either way. A config written
    by a newer memgineering (`config_from_newer_release`) is different: ask the person
    before `memgineering update`, because an update installs software. Nothing in the
    CLI checks that the person said yes to `--confirmed`: it relies on you following
    this page, as `old-brains` does.

**Record each step the moment it is done**, so a conversation cut off halfway
costs a pause, not the work:

```
memgineering setup-state --done survey
```

The record is kept in the brain itself — every AI on every computer sees how
far setup got — and on this computer, which is how a second computer is told
apart from the first. Only you, the AI leading the setup, record progress; a
subagent you hand work to does not.

When `setup-state --done` or `import --text` answers with `damaged_record`, this
computer's own record of setup could not be read. The file was kept aside, never
deleted (`kept_as` is where), and the step went into a fresh record, so setup
carries on as normal; a step that was only in the old file may be offered again,
and an earlier `import --text` run repeated would write its text again. Tell the
person once, in plain words, and that the kept file can be deleted when they no
longer need it. With `kept_as: null` the file could not be kept and nothing was
added to it. After `setup-state --done`, move the file away, keeping it, and run
the command again. After `import --text` the text is already in the note: do not
import it again; moving the file away is enough.

## The first connection

Do this when `plan.next` is `sign_in`. (Where memgineering came as a plugin, see
"Setup on a plugin-only machine" instead.)

**1. Look, then ask in one message.** Run
`memgineering setup --agent --no-login --dry-run --hook on`: it writes nothing and lists every file a
yes would write, by tool, the settings files with the hooks among them. Then one message, in their language and your own words:

- **Which tools**, by name, and what goes into each: one marked block in its instruction file,
  skill files beside it and, with a yes to the hooks, entries in its settings file
  (`~/.claude/settings.json`, `~/.codex/hooks.json`). `setup --undo` takes it all back. They may
  leave a tool out: `--tools` names the others, and it stays out of later runs until one names it.
- **Where the memory lives.** Recommend the account in one sentence: it follows them to
  other computers and to chat apps on their phone, and they sign in once in the browser.
  On this computer only is a fine choice too: say which folder (`~/memory`). Offer a name for
  the brain ("Memory", in their language) that they can change.
- **May it update itself and add hooks?** One yes covers both, and either can be left out.
  Say what the hooks do: a few note summaries at the start of a session, their rules before
  an edit, and **each ended conversation is kept on this computer for 30 days** (their
  messages and the final answers, secrets masked; or sent to their account brain, once the
  account agreed to outside AI processing).
- **One thing worth remembering about them**, in their own words.

When the dry run is refused with "no supported agent tools", its hint names the tools that are
installed and were never opened: ask them to open one once and close it. The brain and the first
memory need not wait. On this computer only, the command in 2b makes them now. On an account,
`setup --web` needs a tool, so sign in with `memgineering login --emit-only` instead (it opens the
page or prints its link; show them the code), then run the second command of 2a with
`--hook <on|off> --auto-update <on|off>` added. Each keeps the answers you give it,
exits 1 and says what to run once a tool was opened.

What they did not answer is not switched on. Do not fill an answer in for them; ask
again only about what is missing.

**2a. On an account.** Two commands, with the sign-in between them:

```
memgineering setup --web --hook <on|off> --auto-update <on|off>
memgineering setup --agent --brain "<name>" --locale <ko|en> --first "<their words>"
```

The first prints a short code, opens the sign-in page in their browser and RETURNS in
seconds — it does NOT wait for them. Tell them the page is open, show them the code (the
page asks them to compare it) and ask them to say when they have signed in. Once they
have, this machine installs into their tools on its own. With no browser here, add
`--print-url` and give them the link — only them, nowhere else: whoever holds the link can
drive that page. Add `--tools claude,codex` for only some of their
tools; the second command keeps to them.

Run the second when they say they signed in. It names the account and the brain: read
both back to them. Where this computer was signed in before, the first command says as whom:
tell them, because the memory goes to that account. A brain of that name is used when the account holds one in the new
layout, and made when it does not. A brain in the OLD layout is refused: agree another
name, and the old one is brought in at step 5 ("Brains from before"). A machine already
signed in is never switched to another account: when the page was confirmed by another one,
the second command refuses once (`conflict`), with nothing made, and says how to choose.

**2b. On this computer only.** One command, no account:

```
memgineering setup --agent --no-login --folder <new folder> --locale <ko|en> --hook <on|off> --auto-update <on|off> --first "<their words>"
```

The folder is new or empty; `~/memory` is a good default. `--tools claude,codex` for only some
of their tools. Notes they keep in other
folders are brought in at step 5; those folders are never turned into the brain itself, so
never `memgineering link` a notes folder in setup. Everything below works the same, minus
the account consents.

`--locale` is the language the area names are in: the one they read. `--first` is optional
and is written as their own words, so do not improve them.

**3. Say what is true.** The last line says "Ready to use now", or "Not ready yet" with the
one thing to do. `memgineering setup --check` says it again at any time, tool by tool. Someone
who would rather answer by themselves can run `memgineering setup` in their own terminal. In
Codex the hooks start only after the person has pressed `t` to trust them, the next time it
starts: tell them, never do it for them. Then tell them what a new conversation does: with the
hooks on, Claude Code and Codex start it knowing what they told you; without them, and in tools
that take none, the AI looks it up when it is asked. Offer the rest: "I can look at what you
already keep and ask a few questions, now or another day." On another day the session start
offers it by itself.

## The steps

| #   | Step                                           | Step id       |
| --- | ---------------------------------------------- | ------------- |
| 0   | The first connection (above)                   | `sign_in`     |
| 1   | Look at what is already on this computer       | `survey`      |
| 2   | Ask once, and the two account consents         | `consent`     |
| 3   | Work out what you can from what they agreed to | `inference`   |
| 4   | A short interview, then "more detail?"         | `interview`   |
| 5   | Bring their material in                        | `import`      |
| 6   | How much the AIs may do without asking         | `permissions` |
| 7   | Tidy up what was there                         | `cleanup`     |

When the last one is done: `memgineering setup-state --done cleanup --finished`.

`plan.path: finished` only says no step is left; the brain's setup is finished once it is
recorded that way. While every step is recorded and `--finished` was never passed,
`setup-state` says so and names `finish_command`: run that, alone, and nothing else is needed
(a second computer is never told to). The session start says the same in its own words
("not recorded as finished") and never counts zero notes as something still to bring in.

### 0. Sign in, or keep it on this computer

(Where memgineering came as a plugin, this step differs: see "Setup on a plugin-only machine"
below in "When memgineering came as a plugin", and do not run the `setup` commands in this step.)

This is "The first connection" above: `memgineering setup --web` and then `setup --brain` for
an account, `setup --folder` for this computer only. The last two record the step as done;
after any other way in (`memgineering create`, `use --brain`, `init`), record it yourself:
`memgineering setup-state --done sign_in`.

To change the answer about updates or hooks, before the sign-in or after it:

```
memgineering setup --agent --no-login --auto-update <on|off> --hook <on|off>
```

An AI tool they opened for the first time after setup is not written into by this or by any run
without `--tools`: the run, and `setup --check`, name it. Ask them, then run the command it gives
for their answer (`--tools <tool>` for a yes, `--leave-out <tool>` for a no).

`memgineering whoami` tells you whether they are signed in. For a brain the account already
holds: `memgineering brains` lists them and `memgineering use --brain <name>` points this
computer at one.

### 1. Look at what is already on this computer

On a Mac, say this FIRST, in their language: their Mac may ask whether the
terminal may look in Documents, Desktop or iCloud Drive. "Allow" lets the list
include notes kept there; "Don't Allow" just leaves that folder out. Nothing is
read either way — only names, counts and sizes.

```
memgineering survey --json
memgineering setup-state --old-brains --json     # brains from before, if any
```

`survey` lists three kinds of material: note folders and vaults, other AIs'
memory and rule files, and other memory tools' hooks, plugins and connections.
It opens no note and no memory: names, counts and sizes only. Then
`memgineering setup-state --done survey`.

Two always-on bots are among "other AIs": Hermes and OpenClaw keep who the
person is and what they learned in plain files, and the survey lists them
(`tool` is `hermes` or `openclaw`). What a row's `kind` says:

- `profile_file` — what the bot wrote ABOUT the person (`USER.md`);
- `memory_file`, `memory_folder` — what the bot learned (`MEMORY.md`,
  `DREAMS.md`, its daily notes);
- `rule_file` — the bot's persona and instructions (`SOUL.md`, `IDENTITY.md`,
  `AGENTS.md`): the rules THAT BOT follows.

These are the bot's working files, not leftovers: it keeps reading them after
they are copied in. Cleanup (step 7) refuses to delete them, but only in the
places memgineering recognises: Hermes's home (`.hermes` and its named
profiles) and OpenClaw's workspace folders (`.openclaw/workspace`,
`.openclaw/workspace-<agentId>` and `.openclaw-<profile>/workspace`). Nowhere
else is protected. The survey does not read OpenClaw's own configuration and does not
look for a Hermes home moved by its environment variable, so a bot that keeps
its files in some other folder is NOT recognised there: the survey lists
nothing for it, and cleanup may offer to delete a note folder or vault that
holds them. If the person uses a bot and no row for it appears, ask which
folder it keeps its files in, and bring the files in the same way (step 5). A
folder the person named is a folder cleanup does not recognise: in step 7 KEEP
every item at, inside or above that folder (a vault, a note folder, a memory
folder), never `delete` it even when the list offers it, and tell the person so
in one sentence.

### 2. Ask once — and the two account consents

Show them the list in plain words — "your Obsidian vault in Documents, 412
notes", "Claude's memory for the shop project" — with EVERY item selected, and
the brains from before too. Let them unselect any.

A bot's files go in a group of their own, said plainly: "what Hermes noted
about you", "what OpenClaw remembers". Its notes about the person and its
memory start selected like the rest. Its persona and instruction files
(`rule_file` of `hermes` or `openclaw`) start UNselected: a bot's persona is
that bot's, and they usually do not want it to bind their other AIs. Add one
sentence: a bot's memory can hold things the person once pasted into a chat
with it, so they may leave out any file. Then one question for the
lot: may you read these, to set up their brain? Copies go into the brain; the
originals are not touched, and nothing is deleted (step 7 asks about that,
item by item).

**On an account**, two more answers, each asked on its own:

```
memgineering settings --json
```

Its `consent` holds both answers so far and the current `terms_version`, with
the terms and privacy policy links (`terms_url`, `privacy_url`; add `?lang=en`
for English). Ask each one only while its `answered` is `false` — an answer
already given, here or on another computer, is not asked again (they change it
later with `memgineering settings`). Give them the links in their language,
then ask:

- **Outside AI processing** — asked separately, never bundled. Yes: when a
  conversation ends, a shortened copy (their messages and the AI's final
  answers, passwords, keys and tokens masked) goes to the server, and an outside AI service (for
  example Anthropic) files it into their brain while the server's curation
  runs — the `effect` says whether it runs now; the raw conversation is deleted
  after 30 days, filed or not. No: nothing leaves the computer; their own AI organises when
  they ask it to. Either can be changed any time. Say plainly that the masking
  is a filter, not a guarantee: it hides a password, key or token it can
  recognise — after a label (with a colon, "is" or a Korean subject particle),
  as a JSON key, in an `Authorization` header, a connection string, a table
  cell beside or under its label, or a "login admin / …" pair. It leaves these
  as typed: a value of three characters or fewer; a password that is one plain
  word in a single case — all lowercase ("sunflower"), all capitals, or a
  script without capitals such as Hangul (after `label:` only when it is seven
  characters or fewer); a word whose only capital is its first letter when
  nothing but a space joins it to the label ("password Sunflower") or it sits
  in a table's header row; every word after the first of a passphrase with
  spaces; a password mentioned any other way ("changed the password to …",
  the value before its label, a table cell that is neither beside nor under
  its label, the second `user:password` of a connection string that lists
  several hosts, what follows a `<` after a login pair); a value that looks
  like a placeholder (it starts with `your-`, `my-`, `example`,
  `placeholder`, `redacted`, `todo`, `<`, `$` or `{{`, or is all `x`, `*` or
  `.`) or is only brackets and dashes; an `Authorization` value under eight
  characters or with no digit and no mix of upper and lower case. Tell them
  to keep such a password out of a conversation they let memgineering keep.
- **The daily email** — a summary with counts and a link, never a note's
  contents. It usually came with the terms when they signed up, so it is
  usually answered already.

Record only what they said, and only once they said it:

```
memgineering settings consent outside-ai give --confirmed --surface setup --terms-version <terms_version>
memgineering settings consent email withdraw --confirmed --surface setup
```

`give` for their yes, `withdraw` for their no. `--confirmed` says you asked and
they answered; without it nothing is recorded. A yes also names the
`terms_version` you showed them — one that is not current is refused, and you
show them the current text and ask again. The server cannot see the
conversation and trusts your relay (spec §4.4), so `--terms-version` is your
statement that you showed them the `terms_url` and `privacy_url` links before
they said yes: never pass it for a yes given without those links in front of
them. A question they did not answer
is left out — unanswered counts as no — and never answered for them. Tell them
what their answer does (`effect`).

Then record what they chose to bring in, by name and count:

```
memgineering setup-state --done consent --sources '[{"kind":"obsidian_vault","name":"Notes","note_count":412}]'
```

`--sources` is what is still to bring in from THIS computer; `remaining_notes`
is counted from it. A brain kept on this computer has no account consents —
nothing goes to an outside AI and no email is sent.

### 3. Work out what you can

Read what they agreed to — you, here; nothing is sent anywhere. From it, work
out three things: who they are and what they care about ("Me"), the rules their
AIs keep ("AI rules"), and their projects.

In a tool's rule file (`~/.claude/CLAUDE.md`, `AGENTS.md`, `GEMINI.md`) the
text between `<!-- memgineering-start -->` and `<!-- memgineering-end -->`, and
between `<!-- kordis-start -->` and `<!-- kordis-end -->`, is this product's own
guidance, not their rules. Skip it.

Write what you worked out as YOUR text, so it is never mistaken for theirs:

```
memgineering import --text "<what you worked out>" --area me --name "About me.md" --by ai
```

Then `memgineering setup-state --done inference`.

### 4. A short interview, then "more detail?"

Ask only what step 3 left empty, a few questions, one at a time: what to call
them, which language to answer in, what they do, what they are working on, what
an AI must be careful about, what must never be stored. Then ask: "Shall we fit
it to you in more detail?" If they say yes, keep asking until nothing is missing;
if no, stop there.

Write their answers as THEIR words:

```
memgineering import --text "<what they said>" --area me --name "Preferences.md" --by person
memgineering import --text "<a rule they gave>" --area ai-rules --name "<topic>.md" --by person
memgineering import --never-store "<subject>,<subject>"
```

`--name` is one plain file name — no `/`, `\` or `:`, and no leading dot, or the
command is refused with nothing written; a subfolder goes in `--folder`.
Text for a note that is already there is added to its end. Running the same
command again adds nothing (`done: already_there`), and neither does an item
already listed. The person's words are still written when an AI's text already
holds them, or says the same thing as the AI's own: only the person's own
statement counts as theirs. A never-store item
blocks every later save that touches it, whatever the permissions; use short
nouns, in the words they would actually say (`bank account`, not
`my bank account number`). Tell the person only the items the answer names as
in force (`items`); one of a single character is refused. Then
`memgineering setup-state --done interview`.

### 5. Bring their material in

A COPY of each note, into the area it belongs in. You decide the area from the
note; the originals stay exactly where they were.

```
memgineering import <files...> --area <area> --folder "<the source's name>"
```

Give each source — a vault, a note folder, a brain from before — its own
`--folder` named after it ("Notes vault", "Old brain work"), so two sources'
notes with the same name never meet.

| Area               | For                                                                  |
| ------------------ | -------------------------------------------------------------------- |
| `me`               | who they are, preferences, what to be careful of, facts to get right |
| `ai-rules`         | rules every AI keeps                                                 |
| `slip-box`         | lasting ideas, one per note                                          |
| `projects`         | work with an end date                                                |
| `responsibilities` | ongoing parts of life and work, no end date                          |
| `resources`        | material from outside: links, articles, courses, research            |
| `archive`          | finished or paused                                                   |
| `references`       | memos they wrote themselves, kept as written                         |

Leave `attachments` and `templates` alone here.

- **A note that is not saved as UTF-8** (older Korean Windows editors) comes back as
  `failed` with `code: not_utf8`: it was left out, because the copy would have had
  characters missing. Tell the person which files; they save each as UTF-8, then you
  import those again. Until then it is not brought in: do not call the move done.

- **A rule file inside a project folder** (`scope: project` in the survey, with
  its `project`) is that project's rule only:
  `memgineering import <file> --area ai-rules --project <project folder>`.
- memgineering's own guidance block is left out of every file automatically,
  and a file that holds nothing else is skipped.
- Running the same import again is safe: a note already there with the same
  text is `already_there`, and that is how a cut-off import is finished. A
  DIFFERENT note at the name is `name_taken`: nothing is written or replaced —
  import that file again under its source's own `--folder` (the hint names one).
- **A file its own folder says not to read is left out.** Before a file is
  read, the rules of the folder it sits in are applied — an old brain's or a
  vault's `.memgignore` (what `memgineering exclude` wrote), its `.memgdeny`,
  and names that look private. Such a file is `skipped`, unread, and
  `skipped_files` says which and why (`excluded`, `listed_in_memgdeny`,
  `private_name`). That is the person's earlier "do not read this": leave it
  out, tell them how many were left out and why, and never copy or rename a
  file to get it past. Only they lift the rule.
- **A file YOU wrote** — what you worked out about them, too long for
  `--text` — takes `--by ai`, so it is stored as the AI's text and never as
  something they said. Their own notes take no `--by`.
- **A bot's files** (`tool` `hermes` or `openclaw`) are what a bot observed
  or was given, not what the person said, so by default they are imported with
  `--by ai`: stored as AI text, never as something the person declared. (The
  person's own notes, which no bot wrote, take no `--by`.) Give each bot its
  own `--folder` (`"Hermes notes about you"`, `"OpenClaw memory"`), and
  decide the area from the note, as for any note:

  | Row                            | Into                                                                                                                 |
  | ------------------------------ | -------------------------------------------------------------------------------------------------------------------- |
  | `profile_file` (`USER.md`)     | `--area me`: what the bot knows about them                                                                           |
  | `memory_file`, `memory_folder` | the area each note belongs in; a bot's own diary (`DREAMS.md`, the reports under `memory/dreaming/`) may be left out |
  | `rule_file` of a bot           | only when the person says this bot's persona should bind their other AIs: `--area ai-rules`; otherwise leave it      |

  `memory/` can hold copies of other tools' memory (`memory/imports/`): if the
  count looks larger than the bot's own notes, say so and let them decide.
  A bot's `MEMORY.md` for Hermes is a list of short entries separated by a
  line holding `§`; it is copied as it is. The one exception to `--by ai`: a
  file the person says they wrote themselves, by hand, goes in without `--by`.

- **Each import run can be taken back as one.** The answer's `batch` names the
  run, how many notes it holds, and `batch.undo` — the whole command that
  sends those notes to the trash. Run it exactly as printed, and only when
  the person wants that import gone. One note alone goes with that file's
  `op_id`: `memgineering undo <op_id>`. Tell them an import can be taken back.
  `batch` is `null` when the run brought nothing in. With
  `batch_unavailable` set, the account's server is older than this CLI: the
  notes are in, and nothing here takes them back yet — say so, do not try.
  `stopped: "batch_closed"` means another command closed or undid this run's
  batch while it ran: the files marked `not_attempted` were not tried; import
  them again only if the person still wants them in. With
  `batch.undone: true` the batch was taken back: the notes it brought in are
  in the trash, `batch.undo` is `null` (nothing is left to undo), and running
  the same import again brings every file in as a new batch.
- **Many notes** (more than about fifty) — when your tool can run subagents,
  split the work: give each a batch of files with the area for each, tell it to
  run only `memgineering import` and report the result, and NOT to record setup
  progress. Imports that meet on the brain wait their turn.
- After each batch, record what is left, and when everything is in, say so:

```
memgineering setup-state --sources '<what is still to bring in>'
memgineering setup-state --sources '[]' --done import
```

### 6. How much the AIs may do without asking

Two AIs act on the brain: the one in the conversation, and — on an account with
outside AI processing — the one that organises in the background. Each has a
mode. Explain in plain words, and say the default:

- `all_auto` (the default, for both) — they write, add, tidy, move and file
  without asking. Every change is recorded and can be undone.
- `writes_auto` — new notes and additions without asking; changing, moving or
  deleting asks first.
- `all_ask` — everything asks first.
- `custom` — action by action.

```
memgineering settings --json                                   # what is set now
memgineering settings set conversation writes_auto             # a mode for one AI
memgineering settings set background all_ask
memgineering settings set conversation.delete ask              # one action; the rest keep theirs
```

Leave it as it is when they take the default; set each AI they chose
differently.

The same step sets the brain's time zone, which decides which day "today" is
for the daily note. `this_computer_time_zone` in `memgineering settings --json`
is this computer's: tell them which zone it is, and unless they name another,

```
memgineering settings set time-zone <IANA name, e.g. Asia/Seoul>
```

A refusal `needs_person_confirmation` means the brain asks the
person before an AI changes its settings: say exactly what would change, ask,
and with their yes run the same command with `--confirmed`. Then
`memgineering setup-state --done permissions`.

### 7. Tidy up what was there

Follow the memgineering-cleanup skill: for each item from step 1, keep it,
delete it (and then: with a backup, or right away), or — for a hook or a
connection — turn it off. A rule file inside a project folder is never deleted:
the team may share it. A bot's files (Hermes, OpenClaw) are kept too, because
the bot keeps using them, but only in the places step 1 says memgineering
recognises; for a folder the person named for a bot, KEEP every item at, inside
or above it, as step 1 says. Then
`memgineering setup-state --done cleanup --finished`.

**Say what is true at the end, and no more.** Commands work now. The guidance
just installed into their tools is read at the start of a conversation, so it
arrives with the next one. Do not tell them they must restart — they need not.

## Carrying on — "carry on importing"

At the start of a session the hook says whether setup is finished. When it is
not, it suggests carrying on. Printing that line is NOT offering it — tell the
person, and record their answer:

```
memgineering setup-state --answer yes     # they want to carry on (then do it)
memgineering setup-state --answer later   # not now: offered again tomorrow
memgineering setup-state --answer no      # never offered again on this computer
```

Until an answer is recorded it comes back at most once a day on this computer,
and again when the setup moved on. The line can also say "not finished" on a
brain whose setup IS finished: that is this computer's own part (`Setup: not
finished` with `survey` or the next step named) on a computer that has not
done its own part, whether the interview was held elsewhere or in a chat app —
offer it the same way, and it comes back once a day until the answer is
recorded. The computer that held the interview reads "Setup: finished." When
they say to carry on:

```
memgineering setup-state
```

and go from `plan.next`. `remaining_sources.here` is what waits on this
computer; `remaining_sources.elsewhere` counts what waits on another computer,
which is brought in from that one.

## A second computer

The same one line on the other computer: install, then `memgineering setup-state`.
Sign in to the same account and point at the same brain (`memgineering use
--brain <name>`). `plan.path` is then `second_computer`: no interview. Survey this
computer, ask once about its own material, bring it in, tidy up — the same
commands, the same records.

`use --brain` does not end the second computer's setup, and its answer says so.
While this computer's part is not done, or no guidance and hooks are recorded
for its AI tools, the answer ends with what is left ("Next on this computer",
and `setup` plus `hint` in `--json`): the same step `setup-state` gives, worded
from the brain's real state — finished, not finished, or not started. Relay it
and offer the person that step. The answer's last sentence says why, and the
reason depends on the state. With no guidance or hooks recorded, the computer
is not ready to use as it is: it was only pointed at the brain, so tomorrow's
conversation starts knowing nothing. With guidance recorded and only a step
missing, just do not call setup finished on this computer yet. When the answer
could not read the state it only points at `setup-state`; run that. When both
are done, or the brain is in the old layout and guidance is recorded, nothing
is added.

## In a chat app

ChatGPT and the Claude apps cannot see the person's computer. There, setup is the
interview and whatever they paste or upload; what is on their computer comes in
when they set it up with an AI on that computer.

The connector carries that setup itself: its `brain_setup` tool gives the
steps, recorded under the same step ids as `setup-state`, so a setup begun in a
chat carries on here as a second computer — the interview is already done. A
chat records the two consents the same way you do (the person's own answer,
after the links, surface `setup`), so `memgineering settings --json` may show
them answered already; it cannot change the permission mode — that is
`memgineering settings` here.

## Brains from before

Somebody who used memgineering before a brain had ten areas has brains in the
old layout. Until they move, those work exactly as before. At the start of a
session such a brain ends the page with a line offering the move: tell the
person, in their language, and never block what they are doing. Printing the
line is NOT offering it — only their answer, recorded, settles it:

```
memgineering old-brains offer --answer yes     # they want to move it
memgineering old-brains offer --answer later   # not now: offered again tomorrow
memgineering old-brains offer --answer no      # never offered again on this computer
```

Until an answer is recorded the line comes back at most once a day on this
computer, and again when the move has moved on (a brain in the new layout now
exists). When the page says it was already offered today, say nothing unless
they bring it up. `--brain <name>` or `--vault <folder>` names the old brain
when it is not the one this computer reads.

The answer to a `yes` names the file that holds this section (`guide` in
`--json`, the path in the printed line): the setup skill that ships with the
running memgineering. Read the section there. The copy in your tool's own skills
folder was written by an earlier `setup` and can be older and lack this
section; if `guide` is null the answer says to reinstall, and the file is not
somewhere else to look for. `memgineering setup-state --old-brains` names the
same file whenever you need it again.

When they agree, it is this skill from the top: make the ONE new brain (step 0)
and point this machine at it. Then `memgineering setup-state --old-brains --json`
lists the old brains: on the account (`old_brains.account`) and in folders
here (`old_brains.folders`). Show the whole list with every one selected; bring
the ones they keep selected into the new brain at step 5, as existing material,
each under its own `--folder` named after that brain:

- A folder brain: import its files from the folder. Skip its `memgineering/`
  folder (its own ledger) and `.memgignore`. Notes it excluded or denied are
  skipped by `import` on their own and reported (`skipped_files`).
- An account brain: `memgineering pull --brain <old name> <empty folder>` brings
  it down as files (it overwrites nothing), then import from there. Use a NEW
  empty folder each time: that pull is noted on this computer
  (`copy_recorded: true`), and the keep-or-delete step below compares the
  brain with it. Its excluded notes come down with its `.memgignore`, so the
  import leaves them out.
- The old starting notes in `01_BASE/`: `USER.md`, `PREFERENCES.md`,
  `CRITICAL_FACTS.md` and `TOOLING.md` go to `me`; from `BOUNDARIES.md`, what
  must never be stored goes in with `memgineering import --never-store`, and
  what an AI must ask about first goes to `ai-rules` as their words. A file that
  is still the empty starting template is skipped.

Record them as sources like any other (`"kind":"old_brain"`).

**When it is done, ask about EACH old brain on its own: delete it, or keep it.**
Nothing is changed until they answered for that brain, and `--confirmed` says
they did:

```
memgineering old-brains keep --brain "<old name>" --confirmed
memgineering old-brains keep --vault <old folder> --confirmed
memgineering old-brains delete --brain "<old name>" --confirm "<old name>" --confirmed
memgineering old-brains delete --vault <old folder> --confirmed --backup
```

- **Keep** makes it read-only, an archive of the brain this machine reads now
  (so point at the new brain first). Its notes stay readable. Anything still
  saved to it — from another computer, a chat app, an older memgineering —
  lands in today's daily note in the new brain, and the old brain does not
  change. Tell them so. A folder kept this way is read-only to memgineering
  only: other apps can still edit its files. When the new brain has no time
  zone, keep sets this computer's, so those saves land on the person's day —
  the answer says so; tell them.
- **Unkeep** puts a kept brain back the way it was, writable, if they change
  their mind: `memgineering old-brains unkeep --brain "<old name>" --confirmed`
  (or `--vault <old folder>`). Keeping and unkeeping are both recorded in the
  old brain's own log.
- **Saves made after the copy.** An old account brain goes on taking saves —
  a chat app, another computer — after you pulled it. `old-brains delete` and
  `keep` compare the brain with the pull noted on this computer first.
  `delete` is refused, naming them, when the brain recorded changes since
  (`changes_since_copy`): tell the person, then either pull it again into a
  new empty folder and import what is new, or keep it instead. `keep` goes
  ahead and names the changes that stay in the archive and are not in the new
  brain (`changes_since_copy_list`) — tell them, and offer to bring those
  across the same way. `copy_compared: false` means no pull was noted here,
  so nothing was checked: say that before a delete, do not assume the copy is
  whole.
- **Delete** on the account is for good — the typed name is theirs to give.
  Before you ask for it, tell them where the copy `pull` made during the move
  is (the folder you pulled it into): that copy is their backup of the old
  brain, the only one once it is deleted. Ask whether to keep that folder; it
  is theirs, and nothing deletes it unless they say so.
  A folder: ask how — with a backup (`--backup`: a checked `.tar.gz` first) or
  right away (`--no-backup`); `--dry-run` shows what would go. The folder is
  unlinked here afterwards. `not_utf8` in the answer names notes that were never
  brought in because they are not UTF-8; `--no-backup` is refused while there are any.

**An old brain on the account, and a new brain in a folder** (the person chose
to keep the new brain on this computer only): the old one cannot be kept
read-only — the server cannot send its saves into a folder on this computer,
and `keep` refuses. Say so plainly and offer the two real choices: delete it,
or leave it as it is, writable — knowing that anything saved to it (from
another computer, a chat app) stays there and does not reach the folder
brain.

`memgineering old-brains list` shows every old brain, which were kept and where
each points. A computer that still reads a kept brain is told at session start
where it moved, with the command that switches it: offer that, and record the
answer the same way as the move's — `memgineering old-brains offer --answer
yes|later|no`. Unanswered, it comes back at most once a day.

## Which tools this actually reaches, today

Answer this from here, not from a guess. The line is capability, not brand, so
it does not move as products come and go:

|                                                            |                                                                                                                                                                                         |
| ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Any tool that can run a shell command**                  | Reads and writes the same brain. Nothing has to be built for a tool that does not exist yet.                                                                                            |
| **A chat app that takes a custom MCP connector, no shell** | Reads and writes the **hosted** brain on their account through `https://mcp.memgineering.com/mcp`, once they add that connector in the app and sign in with Google. Not a folder brain. |
| **Neither**                                                | **Not yet.**                                                                                                                                                                            |

`memgineering setup` writes its guidance into the agent tools it finds on the
machine the first time, and from then on into those the person said yes to. `setup --dry-run` names the ones it actually found rather than
guessing from a list.

So when someone names a tool and asks whether it remembers too, work it out from
those rows and answer plainly — not a hedge, not a promise:

- **Claude.ai, Claude Desktop, Cowork** — **Customize** → **Connectors** →
  **Add custom connector** → `https://mcp.memgineering.com/mcp`. One connector
  covers all three, and custom connectors are on every plan, the free one
  included. Then sign in with Google when it asks and tick both consents on the
  connect screen (below).
- **ChatGPT** — **paused for now.** The connect screen refuses it with
  `connector_recipient_paused` while the notice about OpenAI is verified. Say so
  plainly, and offer Claude or Gemini instead, or trying again later; do not
  walk them through Developer mode in the meantime.
- It reaches the brain **on their account**. A brain that lives only as a folder
  on this machine is out of its reach until it is moved up (see "Moving a brain
  between this machine and their account").
- Moving it up does NOT make it appear in the chat app by itself. When their
  brain is still a folder, the answer is both steps, in order: move it up, then
  add the connector above in their app. An answer that stops at the first step
  leaves them with an account brain and no way in.
- `npx memgineering-mcp` — the local, stdio server — is **registry-only**. It has
  no memory tools; for memory from a chat app, the URL above is the way.

"You are signed in here, so it works everywhere" is still the wrong answer: the
account syncs the brain between machines, and each chat app needs the connector
added in that app, once.

### A tool that is not on the list

`setup` finds four tools by their folders. A tool it does not list — an always-on
agent, a bot, anything that loads an instruction file when a session starts and
can run a shell command — can still use the brain, because it reads and writes
through the same `memgineering` commands. What it lacks is the guide. Ask the
person ONE thing: which file does that tool load at the start of every session?
It must be the tool's **instruction file** — text the model reads as instructions,
usually Markdown (`AGENTS.md`, any `.md`, `.mdc` or `.txt` file, or a name ending
in `rules` such as `.cursorrules`) — and never a shell start-up file (`.zshrc`,
`.bashrc`, `.profile`) or a JSON, YAML or TOML configuration file: the guide is
Markdown, and in one of those it would break the shell or the tool. Setup refuses
such a file by its name, or by text that is a script or JSON or XML, and writes
nothing. If the tool has no instruction file of its own, it cannot be added this
way: tell the person so, and do not point setup at its configuration instead. The
file must already exist — setup never creates it, because a file the tool does
not load would report success and change nothing. Then:

```
memgineering setup --agent --no-login --other-tool <name> --guide-file <path>
memgineering setup --agent --no-login --other-tool <name> --guide-file <path> --skills-dir <dir>   # only if they name a folder for the skills
```

`<name>` is a short lowercase name for the tool; `<path>` is the full path of the
file, or starts with `~/`. The guide goes between the usual markers in that file
and the person's own text around it is left as it is; the nine skills go to a
folder of memgineering's own (or the one named), and the guide names that folder
so the tool can open them. The file keeps its mode, and if the tool rewrote it
while setup was running, setup leaves the tool's version and says so — run it
again.

**No hook runs for it.** Setup installs nothing in a tool it cannot identify, so
nothing calls memgineering on its behalf. Its guide tells it to run
`memgineering resurface` when it starts work in a folder and `memgineering rules`
before it changes a file; tell the person that is all it has, and that a tool
which does not do those two things will not hear what they decided.

It is remembered. A later plain `setup` brings this tool current like the four;
`setup --agent --dry-run --json` lists it under `other_tools`. After an upgrade
nothing rewrites its guide by itself, not a session start and not the once-a-day
check: the notice names it, and
`memgineering setup --agent --no-login --refresh-other-tools` brings exactly the tools
added this way up to date ("After an upgrade", below). If its file has
gone, the run says so, exits `1`, and the hint is one command: put the file back,
or `memgineering setup --agent --no-login --forget-other-tool <name>`. The four
tools in the same run are not held up by it.

Setup refuses with the next step in the hint, before it writes anything for any
tool, when it can see the problem ahead: a file that does not exist, a link (name
the file it points to), a file with more than one name on disk, something that is
not text, a file that already holds a guide start or end line of its own that setup
has no record of writing (take those lines out, or name another file), a file or a
folder it cannot write, a file that belongs to another user, a file inside
the folder of one of the four tools (`--tools` is for those), inside a brain's
folder or inside memgineering's own folder, a skills folder that is a brain, sits
in one, holds a registered brain's root or has a brain as a direct child (a brain
deeper down is not looked for), a skills folder that already holds a different
file where one of the nine goes (setup only writes files it creates itself: move
it away or name another folder), a name that is already in use, and `--web`. A
path that goes through a link is judged by where it really leads, and so is every
place it is compared with (a tool's folder that is itself a link, a brain's root);
that real place is what is recorded. The file itself may not be a link. If
something fails that nothing could show ahead, the add is taken back before it is
reported — the block comes out of the file and the files it made are removed —
and nothing is recorded; the four tools may already have been refreshed in that
run.

The person's own text stays as it is: the guide is added behind it with at most a
blank line. Setup replaces and removes only a block it has a record of, found by
what it wrote; any other line that holds only a guide start or end marker is the
person's text and is left alone, and a mention of a marker inside inline code, a
quote, an indented example or in the middle of a line is not a marker at all. The
file keeps its mode and group (extended attributes are not carried over). A run
that only touches tools that are not on setup's list says nothing about hooks
working, because none was installed.

In the skills folder setup only ever writes, rewrites and deletes files it
created itself. A file already there with exactly setup's bytes is left alone and
not recorded; on a later run a file setup has no record of is left as it is and
reported, with the way to have setup keep it current (move it away, then run
`memgineering setup`).

To stop: `memgineering setup --agent --no-login --forget-other-tool <name>` takes
the guide and the skills back out and stops managing the tool. It removes only
what setup recorded writing and finds exactly as it left it, takes out the blank
line it added with the block, and leaves the rest of the file as it finds it, so a
file nobody else has edited comes back exactly. (One case to know: if the person
pasted an exact copy of the whole block above setup's own, setup cannot tell the
two apart and takes the first.) If the block is no longer
in the file as setup wrote it, or a skill was changed or was already there before
setup came, that part is left where it is and named in `forgotten`, and the tool
is forgotten all the same.

A forget can be finished by running it again. It marks the tool in the record first
and removes the entry last. If a step cannot be done (the guide file or a skill file
cannot be written or read, `config.json` cannot be saved, the record cannot be written), the
run stops, names the step and gives the one command that finishes it: the same
`--forget-other-tool <name>`. Until then setup leaves that tool's files alone and
says so in one line, and `--other-tool` for that name is refused. Give the person
that line and run the command once they have made the folder writable.

The tools added this way are kept in their own file, `other-tools.json` in
memgineering's folder, so a save of `config.json` by any other copy of memgineering
leaves them alone. If that file is lost (removed), a plain `setup` on a machine with one
of the four tools names the guide file and the skill files under `unclaimed_guides`, and
`--forget-other-tool <name>` answers that the name is unknown. Both hints give the
way out: `--other-tool <name> --guide-file <the file>` finds the block by its
record of what was written and records the tool again (it leaves the file alone when
the guide text is unchanged, and rewrites the block when this release ships a newer
one); forget then takes out the block and the skill files, trimming the blank lines
above the block and leaving one newline at the end of the file. If `config.json` has
lost its record of what was written too (it was started over, or deleted), the file
counts as the person's: an add is refused, forget and refresh need that record as
well, and the person takes the guide lines out by hand (`setup --agent --dry-run --json`
says what setup sees); the skill folders setup made stay until they are removed by hand.

If the answer carries `other_tools_record` (or a command refuses with
`other_tools_record_damaged`, `other_tools_record_from_newer_release` or
`other_tools_record_unreadable`), that file exists and could not be read: this is not
"no tool was added", so do not add the tool again as if nothing were recorded. Say what
it says to the person and ask. For a damaged file the step prints a `mv` command that
moves it aside under a name made from its content: run it only after the person agrees,
then `memgineering setup --agent --dry-run --json` lists the files setup wrote in
`unclaimed_guides`, and `--other-tool <name> --guide-file <the file>` records each tool
again. For a file a newer memgineering wrote, ask before updating, because an update
installs software. A plain `setup` still does the four tools in the meantime and says it
skipped the others; `cleanup delete` waits, `survey` and `cleanup list` run with the
line. If `config.json` cannot be read too, deal with that first (`settings new-config`
never touches this file).
If a recorded
folder has since turned into a link into somewhere setup would not have accepted,
the run writes and deletes nothing there (`other_tool_place_changed`) and the hint
names the forget command.

## When memgineering came as a plugin

Some people install memgineering as a plugin for Claude Code or Codex (`/plugin marketplace add
memgineering/memgineering-cli` or `codex plugin marketplace add memgineering/memgineering-cli`, then
install `memgineering`) instead of running `memgineering setup`. The plugin brings the guide, these
skills (named `memgineering:memgineering-<name>`, loaded through the tool's skill tool) and the same
three hooks. It also carries its own copy of the `memgineering` command (Node.js 20 or newer is needed), which a
`memgineering` found on the tool's own PATH replaces at every call. Claude Code finds the carried copy by name; Codex
does not, so there you run it by the full path that the session's guide and these skills name. Windows uses
`memgineering setup`, not the plugin.

- **Codex shows none of it until the person reviews the plugin's hooks**, once after the install and
  again after every plugin update. An interactive `codex` shows the review at its start ("Hooks need
  review"), and `/hooks` opens it at any time; a session started with `codex exec` cannot show it and
  does not say that the hooks are waiting. Until then the skills are there but no guide and no session
  page arrive. So when a Codex user says the plugin shows nothing, this is the first thing to tell them.
- **In Codex a save has to be allowed first, and it may not be the person who is asked.** Codex runs your
  commands without the network and without writing outside the work folder, so `remember`, and with an
  account brain `recall` too, stops until it is allowed. The command's own answer says how to ask. Then
  Codex asks the person, or a reviewer of its own decides without asking them: that depends on Codex's
  version and the person's settings (codex-cli 0.180.0, with an OpenAI sign-in and nothing set, did the
  second). So do not promise that Codex will ask them, and do not say that they allowed a save. Tell a
  person who wants to be asked this, and change that file only when they ask you to; look at it first,
  and afterwards check that `codex features list` still runs, which reads the file:
  "To be asked, type `/permissions` in Codex and choose 'Ask for approval'; in codex-cli 0.180.0
  that holds for the one session. To be asked in every session, set `approvals_reviewer = "user"`
  in `~/.codex/config.toml`, above the first line that begins with `[`: if a line there already begins
  with `approvals_reviewer`, change that line; only if there is none, add it at the very top. With two
  such lines Codex does not start."
  Where they are asked, "don't ask again" for one verb holds after updates too, and deleting the line
  that names memgineering in `~/.codex/rules/default.rules` takes it back.
- **One of the two is enough for a tool.** With both the plugin and `setup`, one copy of the
  session-start hook prints the page per firing as a rule, and at the end of a conversation both copies
  run and it is kept once. The first session after the plugin is installed next to `setup`, and the first
  after a long gap in using that tool, may show the page twice: that is expected, and not a reason to
  remove one of the two. Two guides ARE shown when setup's
  guide block is not exactly what `setup` writes now (an older release, edited, or written with the
  hooks off): the plugin then prints its own. The skill list shows both sets of skills. When you find
  both, ask which they want to keep before removing anything. To keep only the plugin, three steps by
  hand for that one tool, none of which runs `setup`, in the folder `setup` wrote into (the user's home
  folder unless `setup`'s answer names another): delete the memgineering block (the lines between its
  two marker lines) from the tool's instruction file, delete the `memgineering-*` folders under its
  skills folder, and remove the memgineering HOOK entries (the lines under "hooks" whose command runs
  memgineering) from its hooks file. Leave the plugin's own lines in that file: on Claude Code,
  `enabledPlugins` and `extraKnownMarketplaces` sit in the same `settings.json`, and removing them
  switches the plugin off. To keep only `setup`: `claude plugin uninstall memgineering@memgineering`
  (Codex: `codex plugin remove memgineering@memgineering`). `setup --agent --hook off` is not a way
  out: it answers for the whole machine and writes the very files you are removing.
- **The carried copy is updated with the plugin, never by itself.** In Claude Code:
  `claude plugin marketplace update memgineering`, then `claude plugin update memgineering@memgineering`.
  Codex installs a new version by itself when a session starts, and the person reviews the hooks again;
  `codex plugin marketplace upgrade memgineering`, then `codex plugin add memgineering@memgineering`
  does it at once. A `memgineering` installed with npm updates with `npm i -g memgineering`. When the
  versions of the plugin and of the command differ, the first lines of a session name the one to update.
- **A hook that runs past the host's time limit is dropped without a word** (measured on both
  hosts): that session has no guide or no page and nothing says why. A new session is the remedy.
- Signing in and connecting a brain are the same as for anyone, minus the installing: see the part
  right below.

### Setup on a plugin-only machine

The plugin already put the guide, the skills and the hooks in this tool, so the part of setup that
installs them is skipped, and this computer needs no `setup` command at all (it would install a
second copy of all three). The steps change like this:

- **Step 0** is only the brain. With an account: `memgineering login --emit-only`, show them the
  code it prints (the sign-in page asks them to type it), then `memgineering brains`,
  `memgineering create <name> --areas --locale <ko|en>` or `memgineering use --brain <name>` as in
  step 0 above. On this computer only: `memgineering init <empty-folder> --areas --locale <ko|en>`.
  Then `memgineering setup-state --done sign_in`. The questions about the hooks do not apply: they
  are the plugin's, turned on and off in the tool's own plugin settings.
- **"Installing into their tools"** further down is skipped as a whole, with its flags (`--tools`,
  `--hook`, `--auto-update`). Nor is there anything to turn off in "Turning things off" on this
  machine: the answer for auto-update is part of the command that installs setup's copy. The tool updates
  the plugin, and the command with it; memgineering has no switch for that. `MEMGINEERING_NO_UPDATE=1`
  in the environment skips the version check for a run.
- Steps 1 to 7 are unchanged: they read and write the brain and install nothing.
- A second computer: install the plugin there too, then carry on from `memgineering setup-state`.
- The command may be the copy the plugin carries: then the first line of `memgineering setup-state` says "This memgineering is the
  copy inside the plugin". That copy never changes a tool's files by itself and refuses setup in every form (it writes nothing); the
  plugin's host updates it, and `memgineering update` only prints the host's commands. Setting up OTHER tools needs the command
  installed outside the plugin first, and setup run from that copy.

## Installing into their tools

Step 0 installs the guidance and the hooks — `setup --web` once they sign in,
`setup --agent` at once. Their answers go in as flags; one that is not given is
not switched on, and `setup` names it until it is answered:

```
memgineering setup --agent \
  --tools claude,codex \        # default: all detected the first time, then the ones they said yes to
  --auto-update on \            # recommended; off until they answered
  --hook on \                   # off until they answered: session-start summary, rules before an edit, end-of-conversation recording
  --error-telemetry on          # anonymized crash reports; unset = undecided (off)
```

`--dry-run` reports what would change without changing it. `setup` closes with
"Ready to use now" only when a brain answers on this computer; "Not ready yet"
says what is missing, and its `Next:` line is the one thing to do. `--human` is the screen a
person gets when they run `memgineering setup` in their own terminal: everything it would do,
and one answer. `--wait` makes `setup --web` block until the page is
answered, for a script that wants that.

**Ask before setting policy for them.** Auto-update means the tool updates
itself: once a day, when a newer version exists, a global install starts
`memgineering update` in the background and the next run uses it (a project-local
or npx copy is never touched — it only gets the notice; nor is any package installed
from a session hook or under CI — memgineering's own unedited guide text is
another matter, see "After an upgrade"). One install runs at a time: `memgineering
update` run while a background install is going answers `update_in_progress`
and installs nothing — wait a few minutes and run it again; it reports whether
that install worked. `update_claim_stuck` means a crashed install's leftover
could not be cleared; its hint names the folder to delete. `--hook on` means note
summaries and their standing rules reach an agent unasked, and that each ended
session's conversation is kept for the brain — their messages and the final
answers, secrets masked: on this computer for 30 days, or sent to their account
brain once the account agreed to outside AI processing. The hooks go on and off
together. Recommend both, but they are theirs to decide.

**After an upgrade the CLI does most of this itself, in the background.** At
the first session start after an upgrade, a separate background process looks at
the guide block and sub-skill files in the tools this computer was set up for and
brings them up to date where the file is still what setup last wrote, what an
earlier background refresh wrote, or what this release would write — and adds the
sub-skills this release ships to a tool that already holds ours. The session start
itself does none of that work. Only a computer whose session start runs
memgineering's hook gets the refresh; with hooks off, or in a tool that has no
session-start hook, the notice below is all there is. It never replaces a file that
differs from that, never writes through a link, never opens anything that is not a
plain file, never adds or removes a hook, never starts a sign-in, makes no request,
touches nothing outside the markers, and writes nothing where auto-update is off.
It says what it brought up to date once, on a later page. The new text applies from
the next conversation.

What it cannot do is said in one sentence at the top of the session page and in
full by `memgineering setup-state` (`guidance`: `waiting[]`, `command`,
`no_hooks_command`, `not_now_command`, `detail`). Until it is dealt with, the page
does not call setup finished on this computer, and neither should you. When the
page says only that what is out of date has not been checked yet, run
`memgineering setup-state` to see what waits. It can be: a hook this release adds,
a file that differs from what setup last wrote, a guide whose markers are broken,
a file behind a link whose text is not this release's yet, a link that leads to nothing
(the page says it once, `setup-state` and `setup --check` while it lasts; the person puts
the file back or deletes the link, then `setup`; alone it leaves nothing else unfinished), in
the same way a file that is not UTF-8 text (nothing writes it; the person saves it as UTF-8,
then `setup`; do not convert it for them unasked), an entry
that is not a plain file, a file with a second name or
that its owner cannot write, auto-update off, a record it cannot trust, and text
from an older release that nothing has refreshed (hooks off, a tool without a
session-start hook, auto-update off): it is said for as long as it is true, with the
command, and the command is always named. Where memgineering's session-start hook runs
in a tool and auto-update is on, the next session start there brings the text up to date
by itself and no command is needed; if the notice is still shown after a new session,
that hook is not running there (a tool that asks to trust a changed hook runs none of
them until it is trusted there), so run the command. Where auto-update is off, or the
record of which release wrote the guidance cannot be read, a session start brings nothing
up to date and the notice says so: run the command. Tell the
person in a sentence or two, and say what the command does before you run it.

- **Anything the command fixes** (files that differ, files behind a link, files it does not replace,
  auto-update off, a record it cannot trust): when the person agrees, run
  `memgineering setup --agent --no-login --tools <the tools the notice names>`. It
  starts no sign-in, keeps the recorded answers, writes only into those tools (a
  tool found on the machine and not named stays as it is), replaces the files that
  differ and names them, and — with the hooks on — also adds the end-of-conversation
  hook and any other memgineering hook that is missing there. Its receipt then says
  "Added under the hooks already switched on … nobody was asked about it"; it says
  so even after the person said yes. A tool may ask the person to approve its hooks
  again.
- **A tool added with `--other-tool`** is named in the same notice and is never brought
  up to date by a session start or by the background check (which only looks); no page and no
  typed answer opens its file, they say what the last look recorded. The notice says whether
  it is behind, left as it is (with the reason and the file) or not looked at yet, and names
  the command that looks at it again.
  When the person agrees, run
  `memgineering setup --agent --no-login --refresh-other-tools`. It writes only into those
  tools, touches no tool on setup's list and no hook, starts no sign-in, keeps every
  recorded answer, replaces a sub-skill file the person edited (the notice names those files as
  the last look found them, and the command with `--dry-run` names them as they are now: what was
  typed in them is lost) and exits `1` when it refused a tool's file (the reason is said, the
  other tools are written; when the refused file is a tool's guide nothing of that tool is
  written, when it is one of its sub-skills the rest of that tool is); a sub-skill file setup never wrote is left as
  it is with a hint and the exit code stays `0`. It takes no other option. `setup-state`
  `guidance.other_tools_command` is that command while any such tool is named. A guide
  whose block the person edited, whose file is gone or is no longer a plain file is left as
  it is: put it right, then run the same command, which looks again. If that command does
  not come back, a file it reads cannot be read: make it a plain readable file again, or
  stop managing the tool with `--forget-other-tool <name>` as the last step.
- **A hook this release adds** has three answers, and none is run before the person
  has heard what the hook keeps (with hooks on, the end-of-conversation hook keeps
  each ended conversation, as above):
  - yes: the command above;
  - no hooks: the same command with `--hook off` — every memgineering hook goes from
    those tools, the one that shows their rules before an edit included (rules are
    then shown only when you run `memgineering rules`); there is no command for the
    new hook alone. It also rewrites the guide and sub-skill files in those tools and
    replaces a file that differs, and the notice lists the files it will replace;
  - put it off: `memgineering setup --hook-defer` — records that the question was
    put off for this release and does nothing else (no sign-in, no tool file, no
    hook, no answer). A later `setup` with the hooks on still adds the hook and says
    so; the question comes again in the next release.

  In a tool where the plugin is installed too, the notice says what each answer does
  there: yes adds setup's end-of-conversation hook next to the plugin's (a conversation
  is still kept once); no hooks removes setup's hooks only, the plugin's own hooks stay
  and keep running; put it off leaves both as they are. Say that to the person as the
  notice words it. A tool that has the plugin and none of setup's files is left out of
  the notice and out of the command altogether: never run `setup` for it.

**Error telemetry is theirs to decide too, and defaults to off.** With
`--error-telemetry on`, the CLI sends an anonymous report when it ITSELF
breaks: error kind, CLI/Node version, platform, and a sanitized message
excerpt — never note content, commands, tokens or sign-in codes, or anything
naming them, and the server has no columns identity could land in. Unset leaves it `undecided`
(behaves as off) so a person can be asked later; a person who answers `setup`
in their own terminal is asked only under "one by one", and nobody else is. Two off-switches at any time:
`memgineering setup --error-telemetry off`, or `MEMGINEERING_NO_TELEMETRY=1`
in the environment. Deleted server-side after 90 days; the full contract is
at api.memgineering.com/privacy.

**`--hook off` removes them**, it does not merely decline to add them, so it is
the answer when someone already has the callbacks and has decided they do not
want them. Only groups memgineering wrote are taken out; anything else in that
settings file is left alone.

**One sign-in covers both halves.** Signing in also links the user's registry
account (same Google account, automatic), so the credentials hold a registry
session next to the brain token. `memgineering whoami` reports both — the brain
identity and a `registry:` line with the username. If the registry line says
"not linked", the link simply did not happen at sign-in time (older server,
registry briefly down); a fresh `logout` + `login` links it. Never treat a missing
registry line as a failed brain sign-in — the brain token stands on its own.
Consent to the terms is asked once, when an account is first created. Two
other consents are asked on every chat-app connection instead. Connecting
Claude or Gemini gives the company that runs it what the app reads from the
brain — brain names, the questions asked, note titles, summaries, claims and
sources, the rules in force, opened notes in full — and what it writes,
automatically at the start of every conversation and without asking each time
it records; that company is in the United States. So the connect screen names
who receives it and how to reach them, what it is used for (that company's
model training included, as the app's own settings allow) and how long it is
kept, and asks for two ticks: one to the provision to that company, one to the
transfer abroad. Without both the app is not connected, and nothing else
changes; to connect, the user starts again from the app and ticks both. If the
screen says the notice changed, the user reloads it (or starts again from the
app) and approves again. A program on their own computer (a connector
redirecting to 127.0.0.1 or localhost) asks for no tick — what it sends onward
follows that program's own terms. An app whose recipient memgineering has no
notice for is refused (`unknown_connector_recipient`): suggest Claude or
Gemini.

**`logout --all` is "disconnect everything".** It ends every brain token on
the account (every machine, ChatGPT and Claude connections, the website), and
anything approved before that moment — a sign-in nobody collected yet, a half-
finished connection — can no longer finish. It also ends every registry
sign-in of the same Google account. `--json` carries `registry_sessions`:
`revoked` (with a count), `not_linked`, or `unreachable` with a `hint` — on
that one, tell the user the brain side is done and relay the hint (it names
`kordis logout`). Signing in again afterwards works as usual. With nothing
signed in on this machine, it says how to do it instead: the website's button,
or `login` first. `signed_out: false` with `files_left` (exit code 1, also from
plain `logout`) means the server did its part and a file on this computer could
not be deleted: say both, and run the same command again once the folder can be
written. When the answer says this computer's sign-in had been ended before, it
did not end the others: relay its hint, never say "everywhere". A sign-in file
that cannot be used ends in an error, and nothing was ended: send the person to
the website's "disconnect everything" button, above all when they fear a stolen
sign-in. `registry: "unconfirmed"` or `"revoke-failed-expires-on-its-own"` is
said to them too.

**When this computer's sign-in has ended** (a command says the server refused it, or
"sign in again"), run `memgineering login --emit-only` and show them the code and the
link. It says that the earlier sign-in had ended (`earlier_sign_in_ended: true`), and no
`logout` is needed first. Until they approve, every command that needs the account answers
`login_pending` with the same code and link and saves nothing; the first one after that
collects the sign-in. The brain this computer reads and its linked folders stay. "Already
signed in" with `checked: false` means that the server could not be asked: try again later.
Only a missing or ended registry sign-in (`not_linked`) beside a working brain sign-in needs
`memgineering logout`, then `memgineering login`, with their yes; tell them that this
ends the computer's sign-in to the brain too.

**`signins` shows where the account is signed in, and ends one.**
`memgineering signins` lists every sign-in on the account — this terminal,
other terminals, the website, each chat app — with its id, when it was made,
when it was last used (to the hour at best) and whether it is read-only; this
terminal is marked. `memgineering signins end <id>` ends one (the first 8
characters of the id are enough). Use it when the person says "I do not
recognise that one" or "end the Claude connection"; use `logout --all` only
when they do not know which one to end. Ending one chat app also ends its
refresh lineage, so it cannot reconnect itself.

Say three things plainly. A terminal's sign-in is shown as `terminal sign-in`
(or `setup sign-in` from `setup --web`), never by program, version or operating
system: the brain keeps those for ten minutes only, so two terminals are told apart
by their id, when they were made and last used, and whether they are read-only (the
person's own memory of when they signed in helps). A row that says
"sign-in (device not recorded)" was made with no client text, or with an
approval code on the website, and is not claimed to be a terminal. Ending a
terminal's sign-in ends its brain access only: the registry sign-in made beside
it (package publishing) stays until `logout --all` or the website's
"Disconnect everything" — the answer says so (`registry_ended: false`), repeat
it. And two things are refused with a hint rather than done: this terminal's own
sign-in (`current_sign_in`: `logout` also clears the stored token) and a website
sign-in (`website_sign_in`: ending one alone changes nothing, the browser makes
a new one on its next page load). An id that is not live is `not_found`
whether it was never theirs or is already ended. Never end a sign-in the person
did not ask you to end.

**`login --read-only` signs a terminal in so it can read and cannot change anything.**
Only when the person asks for it ("let it look but not touch", "read-only");
it is never the default and `setup` never uses it. Run
`memgineering login --read-only --emit-only` and show the code as for any
sign-in: the approval screen tells the person, in plain words, that this
sign-in can read and download everything in every brain of the account, can
also see the account's name and email address, which places are signed in to
the account, its settings and its consent answers, and cannot change or delete anything, and it makes no registry sign-in (package
publishing answers `not_linked`; registry search and reads need no sign-in).
Three answers to know:

- `read_only_unsupported` — the server cannot issue one. Nothing was started
  and nothing is stored; tell the person. Never fall back to a full sign-in
  on your own.
- `already_signed_in` with `read_only: false` — this terminal's current sign-in
  can change things; switching is `memgineering logout`, then
  `memgineering login --read-only`, and it is the person's call.
- afterwards, every change is refused with `read_only_sign_in`: nothing was
  written. Tell the person once what you would have changed, and stop — do not
  retry, do not try another route, and do not run `logout` yourself, because a
  writing sign-in is something the person approves. Reading works: `recall`,
  `open`, `evidence`, `resurface`, `rules`, `export`, `signins`; each recall,
  open and resurface is still recorded in the read log, as for any sign-in.

`whoami` and `signins` show a read-only sign-in as read-only, and
`memgineering logout` ends it. Folder brains (files on this computer) are not
affected: "read-only" means the account's hosted brains.

### When it reports something it could not do

The guide lives between `<!-- memgineering-start -->` and
`<!-- memgineering-end -->`, and those markers are the only way it can be found
again. Three outcomes are worth recognising:

- **`N file(s) could not be written`** — a guide setup wrote is still in that
  file with its markers gone, or a settings file is not valid JSON. Everything
  else in that run WAS applied; the exit code is non-zero so the one skipped
  file is not mistaken for a clean install. Put the markers back around the
  block, or delete the block, then run setup again. Never append a second copy
  by hand: two guides means both are in the user's context every session.
- **A guide file refused over its markers** — setup replaces the guide only
  where the file holds exactly one start line and one end line, start first.
  A start with no end, an end with no start, an end before the start, or more
  than one of either leaves that file untouched, because setup cannot tell
  where the guide stops and the user's own text begins. Everything else in the
  run is still applied, and the exit code is non-zero. The message (and, under
  `--json`, `marker_refusals[]` with `code: guide_markers_malformed`, `shape`,
  `file`, `hint`; the same fields in the `setup --web` result) names the file,
  the shape and the line numbers where markers were found, and what to do. Follow
  that hint, and tell the user which file it is. **Never add or move a marker by
  guessing where the guide ends**: the next run replaces everything between the
  markers, the user's own notes included. Delete the lone marker and the guide
  text next to it only if you can see exactly where the guide ends; otherwise
  move the user's own notes out of the file, delete the guide block and the
  markers, run setup, and put the notes back outside them. If the marker text is
  quoted in the user's own notes (a code example, say), change that mention so
  it is no longer an exact copy: markers are matched as plain text, so a mention
  anywhere in the file counts. Then run setup again.
- **`Appended below an unmarked guide`** — the same shape, on a file setup has
  no record of writing, so it installed rather than refusing. Look at the file:
  if an older unmarked copy is now sitting above the new block, delete that copy.
  If those lines are the user's own writing, nothing is wrong.
- **`Replaced N file(s) you had edited`** — the bytes on disk were not the ones
  setup last wrote, so someone's own words were just overwritten. setup owns
  those files and an upgrade has to replace them; what belongs to the user goes
  OUTSIDE the markers, where nothing touches it. Ordinary upgrades do not print
  this, and a file the CLI itself brought up to date after an upgrade is never
  counted as edited.

The session-start, before-edit and end-of-conversation hooks go to Claude Code
and Codex, and only there; Grok gets one hook of its own (below), Antigravity
none. Codex asks the user to
review new hooks once at the start of the next session and runs neither until
they answer — **tell them the key: `t` trusts them.** Measured on Codex
0.149.1: both hooks show `Installed 1 / Active 0` until that panel is
answered, and the trust is recorded per hook CONTENT
(`[hooks.state."<path>:<event>:0:0"] trusted_hash`) in `~/.codex/config.toml`,
so an upgrade that changes a hook asks again. Somebody who is not told this
reads the silence as an install that did not take.

**An update brings the hooks along.** The first `resurface` (session start)
after an update — or the next command anybody types — replaces memgineering's
own hook commands with the new version's, in both Claude Code and Codex, and
says so once (the guide and sub-skill text follow the same rule: see "After an
upgrade"; it adds no hook). It replaces only a command memgineering itself shipped: a hook
someone edited (an absolute path, say), a removed hook, a symlinked or
unreadable settings file are left exactly as they are, and the last two are
named once. When a Codex hook changed this way, Codex asks for the review
above again at its next start — relay that, with the key.

Grok is the case worth knowing, because the obvious guess is wrong: it has
hooks, more events than either of those two, and `~/.grok/hooks/` needs no
trust prompt — but a hook there cannot say anything to the model. Measured
three ways on 1.0.3, each with a value the session could not have known:
`PreToolUse` with `additionalContext`, `SessionStart` stdout, and
`UserPromptSubmit` with `additionalContext`. All three hooks ran; none of the
three arrived. Its own docs agree — `PreToolUse` reads `decision`/`deny`, and
"every other event is passive". So Grok gets the guide and the skills, which do
reach it, and one hook: `Stop`, the one event that did arrive
(`memgineering guard --at stop`, the person's rules at the end of each turn).
It gets no session-start or before-edit hook, which would spawn a process to
talk to nobody.

On Grok and Antigravity, run `memgineering resurface` yourself when you start
work in a folder, and `memgineering rules` before you change anything — that is
the same job the hooks do elsewhere, done by hand.

## Renaming and deleting a hosted brain

**A wrongly-named brain is a rename, not a delete.** `memgineering rename
<new name>` changes what the brain this machine reads is called, in place —
notes, ledger and id untouched; `--brain <name-or-id>` renames another one.
Other machines pick the new name up on their own next command; nothing on
them breaks, because pointers hold the id. Never create a second brain to
fix a name. On an account brain in the new layout a rename is a recorded
change like any other: it is in `memgineering log`, and `rename` prints the
command that takes it back (`undo` in `--json`) — `memgineering undo <op_id>`
when this machine reads the renamed brain, else the rename back by id,
because `undo` acts on the brain this machine reads. Run that command exactly
as printed: the old name in it is quoted for the shell, and retyping it by
hand is how a name with a quote or a `$` in it goes wrong. When the old name
begins with `--` no command is given (`undo_hint` says so): the person renames
it back on the website. The undo is refused, saying why, when the brain was
renamed again or another brain took the old name meanwhile.

`memgineering delete-brain <name-or-id> --confirm "<exact name>"` is the
destructive one: the brain, every note in it, its ledger and its
measurements, gone from the server, not recoverable. Run it ONLY when the
person has explicitly asked for THIS brain to be deleted, and take the
confirm name from what they said — never type it for them from a listing to
tidy an account up. Without `--confirm` in a real terminal it asks the
person to retype the brain's name; with no terminal it refuses rather than
deciding. `unlink --brain` is the gentle sibling: it only stops this machine
reading a brain and deletes nothing.

### Deleting the whole account

`memgineering delete-account --confirm "delete my account"` deletes the
hosted brain account (every brain on it, every note, every token) and the
registry account the same Google sign-in made (profile, stars, follows,
comment text, sign-ins; the account is renamed `deleted-…`, and its
published packages and versions stay at their existing addresses), in that
order, then signs this machine out. Nothing comes back. Run it ONLY
when the person has explicitly asked for their account to be deleted, and
pass the sentence exactly as written; without `--confirm` in a real terminal
it asks them to type it, and with no terminal it refuses rather than
deciding. There is no dry run.

A person with no terminal can delete the same two accounts on the website:
signed in at memgineering.com/brain, the "Delete my account" section at the
bottom of the page, confirmed with one tick (there is no sentence to type). Point
them there when they ask; you cannot press it for them. A deletion that stopped
half way is finished from the same page ("Finish deleting"). A Google account
that never opened a brain can delete its registry account from the same page too:
signed in, the consent screen shows a "Delete my account" section below the terms,
with the same single tick. Only an account that never signed in with Google, and a
brain account whose terms were never accepted, are deleted by mail to
support@memgineering.com.

- **Before deleting anything** it checks both sign-ins work and belong to one
  person: the two accounts' emails, or — when either account has no email on
  record — this machine's registry sign-in, which the brain sign-in issued. `--json` says which in `matched`. Different people answer
  `account_mismatch` and nothing is deleted.
- **It refuses rather than deleting half**: a machine signed in to a brain
  with no registry half answers `not_linked` (`memgineering logout`, then
  `memgineering login`, links it). A machine signed in to nothing answers
  `not_signed_in`: a brain kept in a folder has no account, and this command
  never touches folders on this disk.
- **Stopped halfway** — `account_partly_deleted` means the brain account is
  gone and the registry account is not. Tell the person exactly that, then
  run the same command again: it skips the brain and finishes the registry.
- Somebody who cannot sign in, or whose account never used Google, writes to
  support@memgineering.com from the address on the account.

## Several brains

One person has one brain; work, private life and study are areas inside it.
Brains from before are brought into it (above). Which one answers on this
machine is decided in this order: `--vault <path>` → a `.memgineering` pointer
found by walking up → the brain the cwd is inside → the only one linked → their
default.

```
memgineering use ~/brains/work          # bind this directory to one brain
memgineering use --default ~/brains/work
```

Inside a repository `use` writes a relative path, so it can be committed and
resolves for a teammate who links the same brain.

**An account can hold several hosted brains. `brains` lists them and
`use --brain <name>` switches.**

```
memgineering brains                     # what the account holds, and which one this machine reads
memgineering use --brain work           # name or id; nothing is uploaded
```

**Run `brains` before you switch, not after a guess.** It carries a note count
and a creation date, which is what tells two brains apart when their names do
not — and it marks the one this machine currently reads. `--json` puts that id
at the top level as `current`, so you do not have to scan the array to answer
the question you most often have. An absent `note_count` is `null` and not `0`:
zero notes is an empty brain, and no count is a server too old to send one.

It moves the one hosted brain this machine reads and touches no notes — `push`
and `pull` are what move those. The answer ends with this computer's next setup
step when there is one (see "A second computer"). It does not create: an
unknown name is refused with the account's list, because pointing at a brain
that does not exist would have every recall answer from an empty one, and from
the outside that looks like the notes are gone. It refuses a folder path,
`--default` or `--here` in the same call. Those bind a folder; this is one
setting for the whole machine.

**Do not give up on a write because the choice is ambiguous.** A refused
`remember` means the thing they asked you to keep was not kept — ask which
brain, or pass `--vault` for the write and settle the default afterwards.

### Which project a folder is

```
memgineering project                    # what this folder answers to, and how it was decided
memgineering project acme/site          # bind a name of your own to this repository
memgineering project --unset            # back to the derived name
```

Derived without asking: the git remote's `owner/repo`, else the checkout's
folder name, else nothing — a folder outside any repository names no project
until somebody sets one. The name follows the repository, so worktrees and
subfolders of one checkout answer the same. It is what `remember` stamps as a
note's scope, what `import --project` stamps on a project's rule file, and what
the reads send as `asked_from` — as a name; the folder's path never leaves the
machine. Renaming does not move history: what was recalled under the old name
stays recorded there and the new name starts fresh, which the command says out
loud whenever it changes anything.

## Asking where things stand, without changing them

None of these writes anything:

```
memgineering setup-state               # how far setup got, for this brain and on this computer
memgineering setup --agent --dry-run   # which tools are installed, what would change
memgineering whoami                    # which account this machine is signed in as
memgineering use                       # which brain answers recall and takes writes
```

**`use` is the one to run before believing anything about where a note went.**
Signed in and pointed at a hosted brain, it names that brain — where `recall`
reads and every write lands — and then the folder on this disk, which `--local`
reaches and which the before-edit hook reads.

Pointed at one with no sign-in here (what `logout` leaves: token cleared,
pointer kept), it names the **folder** first, because that is genuinely where
the next write goes — nothing refuses, it falls through to the local brain.

That kept pointer names a brain, not an account. When somebody then signs in
as a DIFFERENT account, `setup` (and `setup --web`) asks that account what it
holds: `brain.status` is `not-on-this-account` — never `pointed` — and `next`
lists the account's own brains to choose from, or says to make one. The
pointer is left as it is, so signing back in to the first account makes it
work again; until a brain is chosen, recall and remember answer
`brain_not_found`. `pointed` with `checked: false` means the server did not
answer the question: say that it could not be checked, and run
`memgineering brains` once it is reachable.

The third state is a sign-in left waiting by `login --emit-only`: it names the
folder AND the waiting sign-in, because until somebody approves it the next
command's claim is refused and the write lands in the folder — and once approved
that same claim succeeds and everything goes to the hosted brain.

In `--json`, read **`destination`**: `"hosted"`, `"local"`, or `"pending"`.
`"pending"` is not a hedge — a sign-in waiting for approval lands writes in
`brain` until somebody approves it and in the hosted brain after, and this
command will not open a browser to find out which. Do not read
`hosted.signed_in` for this: it is `false` for both the logged-out and the
waiting state, and those go to different places. It reads state off the disk, so
it answers with the server down and never finishes a sign-in just for being
asked.

`setup --agent --dry-run` is worth naming out loud, because the answer to "am I
installed" lives behind a verb that otherwise installs. It writes nothing at
all — it reports.

The hook itself is `memgineering guard`, deliberately absent from `--help`: it
reads a PreToolUse payload on stdin and does nothing without one, so listing it
would put "run this" in front of an agent for a command that cannot work when
run. If a hook is misbehaving, that is the name to look for in the tool's hook
config — not a command to invoke by hand.

## Moving a brain between this machine and their account

```
memgineering push                    # this folder → their account (an old-layout folder)
memgineering pull ~/my-brain         # their account → a folder here
```

`push` carries a folder in the OLD layout. A folder brain in the new layout —
the ten areas — is refused, with nothing sent and no brain made. Bring its
notes into the account brain one area at a time, and its never-store items on
their own, as the refusal says:

```
memgineering import <files...> --area <area>
memgineering import --never-store "<item>,<item>"
```

Both are safe to run twice and careful in opposite directions: **`push` never
deletes anything locally, `pull` never overwrites anything locally.** Whatever
was already there is left alone and counted, so an interrupted transfer finishes
by running the same command again. `--dry-run` on either lists what would move.

Reach for `pull` when they are moving machines or ask where their memory
actually lives. For a backup to keep, `export` (below) is one file, with the
attachment originals too. **Say what it brings**: notes the brain excludes
from recall come down too — excluded means "stop reading this", not "this is no
longer yours" — along with `.memgignore`. Readable files in a folder is not
something to let them discover later.

**One `pull` is one brain, not one account.** If the output names other hosted
brains (`other_brains` in `--json`), this folder is not their memory — it is part
of it. Run `pull --brain <name> <folder>` for each before telling them anything
is backed up. A partial backup nobody knows is partial is worse than one that
failed.

## Saving the whole brain as one file

```
memgineering export                  # this brain → <name>-<date>.zip in this folder
memgineering export ~/Backups        # into that folder; a name ending in .zip is the file
```

Reach for `export` when they want a backup, are leaving, or want their notes in
another app. An account brain comes down as one zip: every note as the markdown
file it is, at its path (inside the ten areas, in a new-layout brain), every
attachment original beside its text note, and the empty folders. It changes
nothing in the brain, and it never replaces a file that is already there. The
same file is what the export button on the web screen gives.

**Say what is in it and what is NOT.** Notes the brain excludes from recall are
in it (`excluded_notes`) — they are theirs. NOT in it (`not_included`): the
trash, the change history, the settings, the conversations kept for curation,
the changes waiting for their approval, and drafted proposals. Tell them before
they delete anything counting on the archive to hold it.

**Read `complete`.** `false` means part of the brain could not be put in, and
the JSON names it: `missing_attachments` are originals storage could not give
back (their text notes are in the archive), `not_written` are notes left out —
`unsafe_path` (a name that would unpack outside the folder, at a drive's root
or on another machine) or `changed_during_export` (moved while the archive was
made: export again). Name those files to them; do NOT call the archive a full
backup.

`export_incomplete` means the download stopped and nothing was saved. Run the
same command again; if it stops twice, tell them the brain server could not
finish the export. A folder brain is files already: `export` writes nothing
there and says which folder to copy (`already_files`, `hint`).

One export is one brain, like `pull`: if `other_brains` is not empty, export
each (`export --brain <name>`) before telling them their memory is backed up.

### What a hosted brain does that a folder does not

Every verb works on either kind. Three things are only true of a hosted brain.

**A chat app with no shell can reach it** — through the connector above. A
folder brain is reached only by tools that can run `memgineering`.

**Meaning is searched, if a model is configured for it.** That is what lets an
English question reach a Korean note. It needs `BRAIN_EMBEDDING_URL` and
`BRAIN_EMBEDDING_MODEL` set on the server; with neither, the brain searches text
and says so. Recall reports which happened — `semantic: "used"` or `"skipped"`
with a reason — so if somebody expected meaning-based matching and did not get
it, read that field before guessing. A brain in a folder always searches text
and needs no model anywhere; that is a decision, not a gap.

**Its indexes live on the server.** Writes keep the index in step on their own.
`memgineering reindex` reaches either kind of brain: on a hosted one it backfills
what is missing and clears stored rows for notes the brain has since been told
not to read, reporting both; `--local` forces the folder brain. On a brain in a
FOLDER it also names what it left out — notes a deny name, a `.memgignore` rule
or a symlink kept from the index, any folder a rule excluded whole, and any other
symlink, which is never followed — so "3 notes rebuilt" is never the whole
answer when a fourth was dropped.

Under `--json` that is `not_indexed` with `denied_by_name`, `denied_explicitly`,
`excluded_by_rule`, `skipped_symlinks`, `excluded_folders` and
`skipped_other_symlinks`. **Read the count together with the last two**: a rule
that names a folder stops the walk at the folder, and a symlink is never
followed, so the notes in such a folder are never counted — `not_indexed: 0`
beside a non-empty `excluded_folders` or `skipped_other_symlinks` means the count
is a floor, not the answer. `push` reports the same set with its total under
`not_sent`. `--rebuild` exists for one situation only, where an embedding model
changed the shape of its answers without changing its name and the index has to
be laid down again.

## Checking it worked

```
memgineering setup --check         # each tool, the brain, and the one thing to do if not; changes nothing
memgineering recall "anything"     # should answer, even if with "nothing matched"
memgineering log                   # what this brain has recorded
```

## Changing settings later

`memgineering settings` shows what the person decided about their brain: what
each AI may do without asking — the AI in the conversation (you) and the AI
organising afterwards, eight actions each, `auto` or `ask`, grouped in the modes
`all_auto`, `writes_auto`, `all_ask` and `custom` — the folders whose
conversations are not recorded, the daily summary email, consent to outside AI
processing, and this computer's session-start budget. Run by the person in a
terminal, it is a screen they answer themselves. From your shell it opens
NOTHING: it prints each setting and the command that changes it (`--json` for
parsing).

```
memgineering settings set conversation all_ask            # a mode for one AI
memgineering settings set background.delete ask           # one action; the others keep their values
memgineering settings exclude-folder ~/work/private       # not recorded there any more
memgineering settings include-folder ~/work/private
memgineering settings set digest-email off                # account brains only
memgineering settings set time-zone Europe/London         # which day "today" is
memgineering settings consent outside-ai withdraw --confirmed
memgineering settings set session-context-tokens 2000     # this computer only, 500 or more
```

- **An excluded folder is stored as typed and, when it is reached through a
  link, by its real path as well** — two entries for one folder, so it matches
  however a tool names the folder. `settings` says so when it lists a folder
  twice, and `settings include-folder` with either spelling removes both. Do
  NOT remove one of the two by hand to tidy the list. To take back a folder
  change you just made, run the `undo` command its answer printed, exactly as
  printed — it removes only what that change added (`added` in the answer).
  Do NOT reach for `include-folder` instead: when the folder was already
  listed under another spelling it would take that entry off too.
- **Change a setting only when the person asked for it.** A brain set to ask
  refuses a settings change with `needs_person_confirmation`: say exactly what
  would change, ask, and repeat it with `--confirmed` once they said yes
  (`memgineering-writing`). An AI never gives itself more room on its own.
- **A consent is the person's own answer.** `settings consent` records nothing
  without `--confirmed`; its refusal carries the terms and privacy links and
  what the answer does. Show them, ask, and never answer for them.
- **Withdrawing outside AI processing deletes** the conversations still waiting
  on the server to be organised; from then on conversations stay on this
  computer. Say so before they decide.
- A folder brain has no server: it mails nothing and sends nothing to an outside
  AI, so `digest-email` and `consent` do not apply to it.
- **The daily summary email holds three numbers and a link, nothing else**:
  how many changes an AI made, how many wait for the person's approval on the
  website, and whether setup has more to do. It never carries a note's title
  or text. It goes once a day, in the morning of the brain's time zone, about
  the day before, and NOT on a day when no AI changed anything and nothing
  waited. It needs both the person's email consent and `digest-email` on; a
  brain still in the old layout gets none.

## Turning things off

Where memgineering came only as a plugin, the first line below would put setup's copy of the guide,
skills and hooks beside the plugin's: leave it out (see "Setup on a plugin-only machine").

```
memgineering setup --agent --auto-update off   # the hook stays as this machine recorded it
memgineering unlink            # stop reading a brain; notes untouched
memgineering unlink --purge    # also delete the local index and undo snapshots
memgineering setup --agent --no-login --forget-other-tool <name>   # stop managing a tool added with --other-tool (above)
memgineering setup --undo                 # show what setup put into their tools; changes nothing
memgineering setup --undo --confirmed     # take it back, once they saw the list and said yes
```

`setup --undo` removes the guide, the skills and the hooks from Claude Code, Codex,
Antigravity CLI and Grok; the rest of each file stays as it is. What it cannot prove is
setup's own (an edited guide or skill, a hook command they changed) is left and named
with the reason: show it to them. It does not touch the brain, the sign-in, the
conversations kept on this computer, tools added with `--other-tool` or the plugin, so
say that too: "undo" here is not "delete my memory". Never take these out by hand: part
of them stays behind. "Disconnect memgineering" means this too. `memgineering unlink` is
another thing: this computer stops reading a brain, and every guide and hook stays in the
tools. When you cannot tell which one they mean, ask. On a computer where you are not allowed to run `memgineering
setup`, ask the person to run `memgineering setup --undo` in their own terminal; it
shows the list and asks them there.

`MEMGINEERING_NO_UPDATE=1` skips the update check for a single run without
changing the setting.
