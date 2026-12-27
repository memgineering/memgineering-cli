# Changelog

All notable changes to `memgineering` are documented here, in the
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) style. This project
follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

English only, deliberately: this file is read by people deciding whether to
upgrade and by agents summarising a release, and both re-render it in whatever
language the reader wants. The bilingual rule the monorepo applies to
`@rayul/kordis` does not extend here.

## [0.33.0] — 2026-12-28

### Added

- **From nothing to a first memory in one or two commands.** `setup --agent --folder
  <folder> --first "<their words>"` makes the brain on this computer, sets the AI tools up
  and keeps the first memory; with an account, `setup --web` for the sign-in and then
  `setup --agent --brain <name> --first "<their words>"`. With `--hook on`, the next session
  in Claude Code and Codex starts with it.
- **`memgineering setup` at a terminal is one screen and one answer.** It shows every file
  it would write, everything it would switch on and how to undo it, then asks once: yes
  with the memory in your account, yes on this computer only, one by one, or no. The
  sign-in, the brain and a first memory follow in the same run. It speaks Korean or
  English, as your terminal does; what an AI agent runs stays English. `--dry-run` lists
  each file by its path.
- **`setup` names an AI tool that is installed and was never opened**, instead of saying
  that there is none. The brain and a first memory can be made before any tool is there:
  `setup --agent --folder <folder> --first "<their words>"`, or the screen at a terminal.
- **`memgineering setup --check`** says for each AI tool whether it is connected, whether a
  brain answers, and the one thing to do when something is missing. It changes nothing.
- **`memgineering setup --undo` takes back what `setup` put into your AI tools.** The
  guide, the skills and the hooks come out of Claude Code, Codex, Antigravity CLI and
  Grok, and the rest of each file stays as it is. It shows the list and asks first; run by
  an agent it changes nothing without `--confirmed`. What you wrote in those files since
  stays, and a guide or skill you edited is left and named. Your brains, your sign-in and
  the plugin are not touched. No copy of your files is kept for this.

### Changed

- **A note's frontmatter has more limits, and its never-store words hold when it
  cannot be read.** Frontmatter may be 100,000 characters long, nest 200 levels
  deep and hold 1,000 YAML errors, and must be readable within 2 seconds; with
  anchors, aliases, tags or YAML's other rarer forms it may be 20,000 characters
  long. Written out in full, its aliases, merge keys and keys that are lists or
  mappings may add 200,000 values, and its mappings of more than 500 entries may
  hold 10,000 entries together. Notes people write stay far below all of these.
  A note over a limit keeps its text and can be opened, edited, moved and
  deleted; its fields are not read, and a change to them is refused with what to
  change. A package source, the rules file of a folder brain and a YAML config
  that `registry pull` merges are held to the same limits. The words a note
  lists under `never_store` now stay in force while its frontmatter cannot be
  read, for whatever reason; before, one slip in another line switched them off.
  An account brain does not store a note whose list cannot be read: the refusal
  names the line, and `push` prints it and carries the other notes up. Where
  such a note is there all the same — a file edited by hand in a folder brain of
  the old layout, or one that an undo or the trash brought back — saving waits,
  and the refusal names the note and what ends it: mend the lines between its
  `---` marks, leave it out with `memgineering exclude`, or move it to the
  trash. `resurface` says it too for a folder (`never_store_unread` under
  `--json`). The same now holds in such a folder for a note that is not read at all
  without your having chosen that: a password or a key in it, a name that looks
  private, a link in its place or its folder's, a folder that cannot be opened, or a
  file that iCloud Drive keeps. Before, its words stopped holding, and nothing said so.
  Deleting the note, or leaving it out with `exclude`, `.memgignore` or `.memgdeny`,
  still ends its list. A note whose file cannot be read is named, with what to do
  (`vault_unreadable`). A `revise` or `retire` refused because of the frontmatter says why
  instead of answering with a server error, and `import --project` no longer
  stops at a line such as `note: *important`. The index of a folder is rebuilt
  once, on the first command.
  The time limit is held against a text only when the time was spent on it. When
  the computer was busy with other work, a command says that on stderr, tries again
  for up to ten seconds, then gives up (`computer_busy`, or `server_busy` from an account
  brain), changes nothing, and can be run again as it was. `rules`, `recall`,
  `resurface`, `open`, `evidence` and `consolidate` answer with what they could
  read, and say which notes are missing (`not_read_now` under `--json`). A change
  to a note, and `registry publish`, read the note itself and never go by such an
  answer; `import` answers for each file.
- **`setup` switches on nothing you were not asked about.** Auto-update and the hooks used
  to come on when an agent ran `setup` without an answer for them, and the report said so
  afterwards. They now stay off, `setup` says what each one does, and it asks again on
  every run until there is an answer. A computer that is already set up keeps what it has.
- **`memgineering setup` run again on a computer that is already set up says so
  in a few lines.** "Already set up — Claude Code, Codex are up to date, and no
  file of theirs was changed." takes the place of the whole first-install report,
  with a line naming any answer the run recorded.
- **An AI agent is told that three answers are yours before it sets anything up.** Asked to
  "install and set up memgineering", an agent could choose the place of the memory and every
  switch by itself. The notice after the install, `setup --help` and the bare command now say
  that being asked to set it up does not answer them, the run that makes the brain says what
  it was set up with, and `setup --web` names the one command that follows the sign-in.

### Fixed

- **A session-start hook ended by its own time limit no longer leaves its claim behind.** When the limit
  struck just after the claim file was made, the file stayed, and the same session firing again with
  the same source within a quarter of a second showed no page.
- **`memgineering login` signs you in again after a sign-in has ended.** After `logout --all`,
  "disconnect everything" or an end from another computer, every command said "sign in again:
  `memgineering login`", and `login` answered "Already signed in" and did nothing. It now asks
  the server, says that the earlier sign-in had ended and starts a new one. Until you approve it,
  commands that need the account stop and show its code and link, `setup` with `--first` too, and nothing
  is saved anywhere else. Plain `setup` still brings your AI tools up to date and shows the same code
  and link. The first command after your approval collects the new sign-in. The brain this computer reads and your linked folders stay. A
  conversation that ends meanwhile stays on this computer, for the account whose brain is read here.
  If the new sign-in is for another account, an upload chosen for the first one is not offered or
  sent with it: `push` refuses that folder and says what to ask. When the
  server cannot be reached, `login` still says "already signed in" and adds that it could not check.
- **A registry sign-in that is missing or has ended is told with the way out that works**:
  `memgineering logout`, then `memgineering login`. The messages named `login` alone, which did
  nothing while the brain's sign-in still worked. They also say that `logout` ends this
  computer's sign-in to the brain.
- **Two commands at the same moment both get a sign-in you have just approved.** One of them could
  say that the sign-in was used up already.
- **A sign-in that waits for your approval survives a bad minute of the server.** Too many
  requests, a server error or the page of a Wi-Fi network threw it away; now it waits on, and
  a silent server holds a command for five seconds. When the approved sign-in cannot be stored
  on this computer, it is ended again and you are told, and `logout` while another command is
  collecting one leaves no sign-in behind.
- **`logout`, then a new `login`, while another command is still collecting the first sign-in**
  leaves only the new one. The first could come back and take its place. A command that takes
  an older sign-in away can no longer take a newer one with it.
- **A state folder that cannot be written is told with what to do about it**, not with the
  bare system error, and plain `memgineering login` says to run any command after the approval;
  it said that it was waiting, and did not.
- **A lock file that cannot be deleted no longer makes a command run for ever.**
- **A note with a value that cannot be written as text no longer stops a command.**
  The value is left out, `link` and `reindex --json` name the field, and the rest
  of the note is read.
- **Leaving `setup`'s questions with Ctrl-C installs nothing.** It used to go on with
  auto-update and the hooks switched on.
- **An AI tool you did not say yes to is left alone.** A later run that only changed an
  answer put the guide and the hooks into a tool you had left out, and into one you opened
  for the first time since. Both are now named and not touched, until a run names them with
  `--tools` or you say yes in your own terminal. `--leave-out <tools>` records a no
  to a tool that is not set up yet.
- **A sign-in page confirmed by another account is told to you.** The computer stayed signed
  in to its own account, and the next command went on with it without a word. That command
  now stops once and says how to choose, and `setup --web` says whose sign-in is here.
- **A new brain is refused inside memgineering's own state folder** (`setup --folder` and
  `init`), where its person would not find it, and `pull` starts no copy in a new or empty
  folder there. What is there already works as before.
- **`setup` keeps a linked instruction or settings file a link.** A `CLAUDE.md` that
  pointed into a dotfiles folder was replaced by a file of its own; the guide now goes
  into the file it points at, one file linked for two tools holds one guide, and a link to
  nothing is left alone and named. `setup` also
  leaves the file's permissions as they were; it made them readable by their owner only.
- **A guide or skill behind a link is finished once it is in place.** After `setup` had written into
  a linked folder, `setup-state` went on saying that a file behind a link was waiting, with no way
  to end it. Now the text behind the link is compared: this release's is finished, and an older one
  names the command that brings it up to date (a session start still writes through no link). A
  link that leads to nothing is said with what to do: once at the start of a session, and by
  `setup-state` and `setup --check` for as long as it is there. One file linked for two tools
  counts as current for both, in `setup --check` too.
- **`setup --undo` says why it leaves a skill behind a link**: `setup` has no note of making the
  file there, so it may be yours, and you can delete it by hand.
- **`setup` no longer overwrites a file it could not read.** An instruction or settings
  file that this user may not read counted as missing and was replaced; one that is not
  UTF-8 text was rewritten with its characters lost. Both are now left alone and named.
- **The refresh at the start of a session leaves a file that is not UTF-8 as it is.** After an
  upgrade it brought our part of an instruction file up to date, and in a file in CP949 or UTF-16,
  or with one damaged character, it replaced the person's own characters while doing so; the
  refresh of the hooks in a settings file did the same. Now neither writes there. An instruction
  file or skill is said once at the start of a session and by `setup-state` and `setup --check`
  while it lasts, with what to do: save it as UTF-8, then run `setup`. What was replaced before
  cannot be brought back by memgineering.
- **No command rewrites a file of yours that is not UTF-8.** In a brain in a folder, `revise`,
  `remember` and the other changes to a note that is already there, `exclude`, `sync-rules` and a
  changed setting; `cleanup off` and `on` in a tool's settings; `registry pull` in a file it merges
  into: each wrote the file back with every character it could not read replaced, said nothing, and
  `undo` did not bring the characters back. Now the command stops with `not_utf8`, leaves the file
  byte for byte as it is, names it and says what to do: save it as UTF-8, then run the command
  again. Such a note is still found and read. Deleted, it comes back from the trash as it was.
  In a run over several notes (`tidy apply`, `retract`) the others go on, and the answer names it.
- **A note that is not UTF-8 is no longer copied with characters missing and called done.** `import`
  and `push` of a folder leave it out, count it as not brought in and say what to do;
  `add --text-file`, `revise --input`, `base-write --input`, `publish` and a plan file for `tidy`
  refuse such a file. `old-brains delete` and `cleanup delete` name the notes this is about, also in a
  dry run, and refuse `--no-backup` while there are any: what is on the disk is the only good copy.
  A copy that an earlier version brought in is not repaired: save the original as UTF-8 and import it
  again under another name.
- **`setup` and `--hook off` keep what is yours in a settings file.** Another command in
  the same hook group was dropped, a number too long for a program to hold was rounded,
  and a hook command you had changed was replaced or removed.
- **`memgineering setup` no longer says "Ready to use now" when nothing can be
  remembered yet.** On a new computer it said "recall, remember and the hooks all
  work" while no brain was connected, and the next `remember` was refused. It now
  says "Not ready yet", what is missing (no brain, a folder that is not there, an
  ended sign-in, another account's brain) and the one thing that comes next.
  "Ready to use now" is printed only where a brain answers and can be written to.
- **`memgineering setup --web` keeps the answers you give it.** `--tools`,
  `--hook`, `--auto-update` and `--error-telemetry` were ignored there without a
  word, so `setup --web --hook off` switched the hooks on after the sign-in. A
  value that cannot be used is refused before the sign-in page opens, and an answer
  you change while the page is open is the one that counts. `setup
  --web --dry-run` is now a dry run; it opened the page and installed.
- **A card shows the part of a long line that answers the question.** A line of
  more than 200 characters was always shown from its beginning, so the card of a
  note that is one long line printed its summary twice and left out the words
  the question asked about. It now shows the part around those words, with "…"
  where text is left out, and nothing when the summary already shows it.
- **A card says that a note's text may be older than what the note concludes.**
  `revise --claim` changes the conclusion and leaves the text alone, so a card
  could show the new date and, under "From the note", the old one. When the claim
  carries a date, the lines now stand under "From the note, whose text may be
  older than the line above (dated 2026-12-20):". Cards, `open` and `resurface`
  carry that date as `claim_date` in the JSON.
- **`revise` names the title that recall goes on showing.** A title stays as it
  is unless `--title` changes it, also when it states the old fact; the answer
  now says so (`title_kept` under `--json`).
- **A recall that read an archive says so before its cards.** A brain kept
  read-only after a move answers a question as it always did, with what it held
  then. `memgineering recall` now says first that it is an archive, where it was
  moved and how to ask there, for a brain on the account and for one in a folder
  (`archive` under `--json`). Until now only a session start said it.
- **The first `revise` of a note without frontmatter can be undone on an account
  brain.** It was refused with "does not carry a reverse patch". An `undo` also
  gives back dollar signs in a claim as they were, on either kind of brain.
- **An error report no longer carries sign-in tokens.** With
  `--error-telemetry on`, a report carries a short piece of the error message. A
  server's answer can repeat the token it was sent, and Node repeats a header it
  refuses (a stored token with a line break in it), so that piece could hold a
  token. Tokens, sign-in codes and whatever follows `Bearer` are now replaced with
  `<token>`, `<jwt>` or `<code>` before the message is shortened. Error reports are
  off unless you turned them on.
- **A failure shows `<token>` in place of a token**, in the terminal and with
  `--json`: the error a command ends with, a failure inside a command's own output
  (`setup-state`, `setup`, `create`, `push`, `tidy apply`), and a sign-in that was
  just being collected. The other words, the error code, the hint and the exit code
  are as before; a message of more than 100,000 characters ends there, and so does a
  registry's whole answer, with a hint that says so.
- **With error reports on, a very long error message no longer delays the exit.**
- **The READMEs say who allows a save in Codex.** They said that Codex asks you. Depending
  on its version and your settings, Codex asks you, or a reviewer of its own decides without
  asking you; codex-cli 0.180.0 did the second with nothing set. To be asked, type
  `/permissions` in Codex and choose "Ask for approval"; in codex-cli 0.180.0 that holds for
  the one session. To be asked in every session, set `approvals_reviewer = "user"` in
  `~/.codex/config.toml`, above the first line that begins with `[`: if a line there already
  begins with `approvals_reviewer`, change that line; only if there is none, add it at the
  very top. With two such lines Codex does not start. What memgineering does is unchanged.
- **`registry publish` says how to write a tag it refuses**: small letters a to z and digits,
  single hyphens between them, a number in quotes. The hint named a file of our source code, for
  other fields too.
- **A sign-in token goes to the server it was meant for, and to no other.** When a
  server's address answers with another address, `memgineering` no longer sends the
  request on; none of our servers answers a command that way. The command ends with
  `server_unreachable`, says that nothing was sent to the other address and what to
  check: a network that asks for its own sign-in page, a proxy, or
  `MEMGINEERING_API_URL`. Your sign-in stays as it was, and a sign-in that is waiting
  for your approval can still be finished. `login` and `setup`, with `--web` too, say so
  at once instead of waiting on.
- **Tidying a very long conversation no longer loses its beginning.** One too long to be
  read at once is handed to your AI from its end. `memgineering tidy done` then deleted
  all of it, also the beginning that nothing had read; for a conversation kept only on
  your computer that was the only copy. Versions up to 0.32.0 did this. Now it forgets
  only what was handed over, keeps the rest for the next time and says so
  (`kept_in_part`). The same command twice, or one that names a conversation your AI was
  never given, deletes nothing (`not_handed_over`). A conversation that an older version
  handed over has to be handed over once more before it can be forgotten. Do not go back
  to 0.32.0 or older after this update: its `tidy done` deletes a beginning that was kept.
- **Your never-store list now holds for all of a long conversation.** When your AI tidies
  your brain (`memgineering tidy material`), it could be shown a part of a line that
  touches something on that list. It no longer is.
- **A conversation that may not be shown no longer hides the older ones.** When a long one
  was withheld for your never-store list, older conversations could expire without ever
  reaching your AI. Now they reach it, and the answer still says that something was withheld.

### Agent guidance

Restart your agent sessions after the upgrade so they load the new text.

- `memgineering-tidy` says what `tidy done` forgets and what it keeps.
- `memgineering-writing` says what to do when a refusal names a note whose
  frontmatter does not read, or a frontmatter limit, that `computer_busy` and
  `server_busy` mean waiting, not changing the note, and to look at the title a
  `revise` left as it was. `memgineering-recall` says how to read a part of a
  long line, text that may be older than the note's claim, and an answer from an
  archive.
- `memgineering-writing`, `memgineering-cleanup`, `memgineering-installing` and
  `memgineering-setup` say what `not_utf8` means and what the person does about it.
- `memgineering-installing` says what stays when a dependency is refused: the package you named was
  written before it.
- `memgineering-setup` starts with a short first connection: the questions in one
  message, one or two commands, and the first memory. The interview and bringing notes in
  follow it, at once or on another day.
- `memgineering-setup`: `setup --undo` shows what would go, `--undo --confirmed` does it
  after the person's yes, and it is not "delete my memory". `memgineering-cleanup`, which is
  for what other tools left, sends you there for memgineering's own guide and hooks.
- `memgineering-setup`: what the person already decided goes with the command,
  `memgineering setup --web --auto-update <on|off> --hook <on|off>` (and
  `--tools`), and "Not ready yet" with its `Next:` line says what is missing.
- `memgineering-setup` says that an error report carries no tokens or sign-in codes.
- `memgineering-setup` says when a file behind a link waits and which command ends it, and what
  to do about a file that is not UTF-8.
- `memgineering-setup` says that in Codex a save has to be allowed first, that this may be
  Codex's own reviewer and not the person, and how the person chooses to be asked.
- **When you change something you had settled before, agents are told to change the old
  decision too**, not only to save the new one beside it. The guide's first reflex says to
  recall it first; `memgineering-writing`, "Changing a conclusion", gives the step for a
  note, a line of a day, and a rule, and warns that `retire` switches off every rule in a
  note. The session page's last line says the same in short.

## [0.32.0] — 2026-12-24

### Changed

- **`memgineering init <folder>` makes a brain on a new computer, as `--help`
  shows it.** It was refused there unless `--areas` was added. It now makes the
  ten areas, named in the terminal's language (Korean, otherwise English);
  `--locale` chooses, with or without `--areas`. `init --areas` without
  `--locale` used to name them in English everywhere; on a Korean terminal it
  now names them in Korean. On a computer that already
  keeps a brain in the old layout the bare command does what it did.
- **`memgineering remember "…" --rule` saves the rule in a brain in the ten
  areas.** It was refused with a longer `import` command that does the same, so
  an agent that stopped there left the rule unsaved. It now writes a note in the
  AI rules area, named after the rule's first words, on a folder brain and on an
  account brain. It binds everywhere; in a project's folder the answer names the command
  that makes it that project's. `--dictated` keeps it as the person's words. The
  never-store list and the brain's permissions hold for it as for every save.
  Every rule is a note of its own, so each can be retired or moved alone: when a
  note of that name holds anything else, the name ends in a short mark of the
  rule's text. The same rule said again this way writes nothing while it binds
  everywhere; once it was retired or bound to one project, it is written anew. A
  rule kept under a name you chose (`import --name`) is not looked for.
- **The package README and the plugin README now say what happens to a
  conversation.** At the end of a conversation the hook keeps what you said and
  each turn's final answer, secrets masked. It stays on this computer for 30
  days by default and is never searched, unless the brain is an account brain
  in the new layout whose account separately agreed to outside AI processing:
  then it is sent to the hosted brain, where it is kept for organising only and
  deleted after 30 days. Nothing is kept for an excluded folder, after "don't
  record this", or for a brain in the old layout. Both READMEs say how the hook
  comes to be on and which step removes which copy of it. No behaviour
  changed.

### Fixed

- **A new install no longer reports two high-severity vulnerabilities.** Both
  were one: `zod` 3, which this package checks files and answers with, and which
  can be made to use a great deal of memory by one long invalid list
  (GHSA-mrhx-c7xc-m3w5). It now uses `zod` 4.6.7 or later. The words after a
  field's name in some refusals are new ("Invalid input: expected string,
  received undefined"), a web address in a package's frontmatter loses the
  spaces around it instead of keeping them or being refused for them, and an
  emoji counts as one character of a length limit, not two. Each command starts
  about 0.03 to 0.05 s later than before.
- **The plugin's `memgineering` command no longer looks in a `PATH` entry that
  is not a full folder path.** An entry such as `.`, `./node_modules/.bin` or an
  empty one means a different folder in every working folder. The command's
  launcher now takes the `memgineering` it runs, the `node` it starts and the
  few small programs it uses itself (`dirname`, `readlink`, `head`, `grep`,
  `basename`) only from folders given by their full path, and uses the plugin's
  own copy when it finds no `memgineering`. The program it starts still gets
  your `PATH` exactly as you had it (and none when you had none). The plugin's
  guide hook, its before-edit guard and its two Codex scripts still use a few
  system programs (`mktemp`, `cat`, `rm` and similar) through the `PATH` they
  are started with, and the session-page hook and the before-edit guard still
  read a `*`, `?` or `[` in a `PATH` entry as a pattern when they look for the
  command; that is not changed here.
- **Two memgineering processes can no longer both be inside a write to the
  same folder brain, or both change the install record.** The lock they shared
  took a lock it could not read (one another process had created a moment ago
  and not yet filled in) for a dead one, took it over with a plain write, and
  deleted it on the way out whoever held it by then. Two writes to one brain
  could then interleave, after which the note, the ledger and the index
  disagree and a later `undo` finds a ledger line that no longer describes the
  note; two `registry pull`s could both read the install record and the later
  write dropped the earlier one's entry, so `registry outdated` quietly stopped
  listing that package. Both locks now use the rule the hook files' lock and the
  credentials lock already had.
- **What changes when a write is refused.** A process that died holding the
  lock now makes the next writers wait about a minute instead of passing at
  once; the refusal says so, and its hint says to run the same command again.
  A brain write that runs longer than that keeps its lock for up to five
  minutes. When the folder the lock
  lives in cannot be written or made, a brain write now ends with
  `filesystem_error` and a hint, where it ended with the bare system error and
  no hint; when the disk has no space left the hint says so, and that the empty
  lock file it left clears itself within about a minute.
- **A `registry pull` whose record is refused says what happened.** It writes
  the package's files and then records the install; when another process holds
  the install record, the refusal said only that a write was in progress. It
  now says the files are written and the record of the install was not updated,
  and to run the same command again: that writes the same files again, records
  them, and finishes a dependency tree that was refused part-way (checked for a
  skill, a hook, an MCP server and project rules). `memgineering-installing`
  says the same.
- **Released and current memgineering side by side.** A lock a current process
  holds reads as a live lock to a released one, so it refuses instead of
  walking in. The released code still takes any lock after a minute by the time
  written inside it, takes one whose process is gone at once, and removes
  whatever lock is there when it leaves, so the guarantee is whole only once
  every process on the machine is current.

### Agent guidance

Restart the agent session after upgrading to pick up the new text.

- The hub, `memgineering-rules`, `memgineering-writing` and `memgineering-memory`:
  a rule goes in with `remember "…" --rule` in either layout, with `--dictated`
  when the person said it; done is `Saved as a rule`, and `Already a rule` means
  it was there and nothing was written. Never drop `--rule` to get a refused
  command through.
- `memgineering-setup`: a new brain in a folder is
  `memgineering init <empty-folder> --locale <ko|en>`, without `--areas`.
- `memgineering-installing`: what to do when a `registry pull` wrote the files and
  could not record the install.

## [0.31.0] — 2026-12-21

### Added

- **`memgineering login --read-only` signs a terminal in so it can read your
  brains and cannot change anything.** You approve it on a screen that says it
  can read and download everything in every brain of the account, can also see
  the account's name and email address, which places are signed in to the
  account, its settings and its consent answers, and cannot change or delete
  anything. It comes with no registry sign-in. Every change an AI then tries is
  refused with `read_only_sign_in` and a hint to ask you first; recall, open,
  evidence, resurface, rules, export and the list of sign-ins work (recall, open
  and resurface still land in the read log, as for any sign-in). `whoami` and
  `signins` show it; `logout` ends it. If the brain server is older than this,
  `login --read-only` refuses before showing any link or code
  (`read_only_unsupported`). Folder brains are not affected.
- **`memgineering signins` lists every place your account is signed in, and
  `signins end <id>` ends one.** Each row says what it is (this terminal,
  another terminal, the website, a chat app), when it was made, when it was last
  used (to the hour at best) and whether it is read-only; the first 8 characters
  of an id are enough. A sign-in made by a terminal — one that sent its client
  text, or the one `setup --web` makes — is shown as a terminal, named `terminal
  sign-in` (`setup sign-in` for the one `setup --web` makes; never by program,
  version or operating system); a sign-in
  labelled only `cli sign-in` (a pairing that sent no client text) is shown as
  "sign-in (device not recorded)", never guessed to be a terminal. `whoami`
  points to it. Ending this terminal's own sign-in is refused (`logout` does that
  and clears the stored token), and so is ending a website sign-in on its own
  (the browser makes a new one on its next page load; sign out in that browser or
  use `logout --all`).
- **`memgineering setup --other-tool <name> --guide-file <path> [--skills-dir
  <dir>]` connects a tool that is not on setup's list but loads an instruction
  file.** The guide (ending with the real skills folder and the statement that no
  hook runs) is added behind the person's text in that file, the nine sub-skills
  are copied to a folder, nothing is registered anywhere, and the tool is
  remembered so every later `setup` keeps it current. `setup --forget-other-tool
  <name>` takes back only what setup recorded writing and finds as it left it,
  and leaves the rest of the file as it finds it, with two exceptions: after the
  way out for a lost list (see Compatibility) the blank space above the block is
  trimmed, and where the person pasted an exact second copy of setup's block
  above setup's own, the copy above is the one taken. A computer with only such a
  tool is no longer refused with "no supported agent tools". `--json` gains
  `other_tools`, `forgotten` and `unclaimed_guides`; a new error code,
  `other_tool_refused`. The guide goes only into an instruction file: a name
  that is Markdown or plain text (`.md`, `.mdc`, `.markdown`, `.txt`, no
  extension, or a dot-name ending in `rules` such as `.cursorrules`) and text
  that is not a script, JSON or XML. A shell start-up file (`.zshrc`, `.bashrc`),
  a JSON, YAML or TOML configuration file or the like is refused before
  anything is written, in every run that would write (`other_tool_file_not_instruction_name`
  and `other_tool_file_not_instruction_text` for a tool recorded earlier), with
  a hint to name the tool's own instruction file or to say it has none;
  `--forget-other-tool` still takes a block back out of any file.
- **`memgineering setup --agent --no-login --refresh-other-tools` brings the tools
  added with `--other-tool` up to date and touches nothing else.** No tool on
  setup's list, no hook, no sign-in and no recorded answer is written; it takes no
  other option (`--dry-run` and `--silent` are accepted), refuses with the way to add
  one when none is recorded, replaces a sub-skill file the person edited (the notice
  names those files as the last look found them and says to run the command with
  `--dry-run` for them as they are now: what was typed in them is lost), and leaves
  a tool it cannot rewrite as it is, with the reason, writing the other tools (nothing
  of a tool whose guide it refuses) and exiting
  `1` (a sub-skill file setup never wrote is left with a hint and the exit code stays
  `0`). After an upgrade the guidance notice now names such a tool — behind, left as it
  is (edited block, broken markers, file gone, not a plain file, and the other reasons
  `setup` gives), or not looked at yet — with that command, on the session page, in
  `setup-state` (text and `--json`: `guidance.other_tools_command`), in a bare run and in
  the typed once-a-day line. Nothing rewrites such a tool by itself: not a session
  start, not the check, not a bare run; only the background check and a command a
  person runs open its file, and every other surface says what the last look recorded.
  A missing `guidance` key now means nothing is named in any recorded tool.
- **`survey` lists the files two always-on bots keep.** Hermes (`SOUL.md`,
  `memories/USER.md`, `memories/MEMORY.md` in its home, its named profiles and,
  on Windows, `AppData/Local/hermes`) and OpenClaw (`SOUL.md`, `IDENTITY.md`,
  `AGENTS.md`, `USER.md`, `MEMORY.md`, `DREAMS.md` and the `memory/` folder in
  `.openclaw/workspace`, `.openclaw/workspace-<agentId>` and
  `.openclaw-<profile>/workspace`), by name, count and size, opening none. Rows
  carry `tool: hermes | openclaw` and two new kinds: `profile_file` (what the bot
  recorded about the person) and `memory_file` (what it learned). A vault that is
  a bot's workspace counts the bot's files as the bot's rows, not as notes.
  OpenClaw's own configuration is not read and a Hermes home moved by its
  environment variable is not looked for, so a bot that keeps its files elsewhere
  is not listed.
- **`memgineering tidy runs [--limit n]` lists the passes a folder brain's tidy
  has finished** — when, which days' notes, how many lines went through, what each
  wrote, whether it was taken back; read-only, no note text. `tidy material
  --again` and `tidy apply --again` hand the last days' notes over again whatever
  earlier passes went through — only when the person asks. `tidy material`
  answers `handover` (the id of the hand-over it made, on a folder brain),
  `gone_through`, `days_left_out`, `window_days` and each item `date`; `tidy
  apply` reads an optional `handover` in the plan and answers `record` (`kept`,
  `days`, `lines`, `handover`, `new_since_handover`, and `handover_why` when it
  did not use one).
- **A brain whose background AI has changes waiting for the person's approval
  says so in the session page**: one sentence with how many wait and the
  website's approvals page, and `session_context.pending_approvals`
  (`{count, url}`) under `--json`. Nothing is added when none wait, and what the
  changes hold is never in it. The line comes from the server, so it appears as
  soon as the server is deployed — a 0.30 CLI and the 0.4.0 connector already
  show it.
- **The npm package carries a plugin for Claude Code and Codex.** `pnpm build`
  writes `assets/plugin/` (inside the package) from the same skills and hook
  commands `setup` uses. The plugin's own README and the `memgineering-setup`
  sub-skill name the commands that add it (`/plugin marketplace add
  memgineering/memgineering-cli` in Claude Code, `codex plugin marketplace add
  memgineering/memgineering-cli` in Codex) from the project's public repository,
  which offers the plugin from the mirror commit of the release that carries it;
  between the package's publication and that commit the commands find nothing.
  In Codex the plugin's hooks
  run only after the person has trusted them in `/hooks` (again after every plugin
  update); until then none of them runs.
- **Claude Code and Codex work with only the plugin installed.** The plugin carries
  its own copy of the `memgineering` command (`bin/`, `runtime/`, with the licence
  notices of what is bundled); it needs Node.js 20 or newer. A `memgineering` on the
  tool's PATH still wins at every call, and the carried copy runs only when there is
  none. The session's guide and the plugin's skills say where the command is; in Codex
  that is a path that stays the same after an update.
- What the carried copy does not do: it writes no tool's file by itself and never
  updates itself. `memgineering setup` in any form is refused in it
  (`setup_not_in_plugin_copy`, nothing written), `memgineering update` names the
  tool's own way to update the plugin and changes nothing, and `setup-state` says
  first (`copy` under `--json`) that the answering copy is the plugin's. Its launcher
  has exit codes of its own: 66 (the plugin's files are damaged), 69 (no usable
  Node.js), 70 (the carried copy started and failed), 71 and 72 (a `memgineering` on
  the PATH calls back into it).
- **When Codex's sandbox stops a command, the error says how to ask you for
  approval.** Codex runs your AI's commands without the network and without writing
  outside the work folder, so a save ended in a bare `EPERM` and the AI gave up. Every
  copy of the command now adds one line. With the plugin's copy you can allow
  `remember`, `recall` and four more verbs for good; with a command installed by npm
  you are asked each time.
- **Hidden verb `memgineering plugin-guide`**: the plugin's session-start hook
  prints the guide through it, so the guide always matches the installed command;
  like the other hook verbs it does no update check, makes no request and writes
  no config. It also says once a day, for the running host, which of plugin and
  command to update.
- **The plugin and `setup` can live in one tool without printing the session page
  twice.** One copy of the session-start hook prints per firing: the first copy
  to start takes an empty claim file in `hook-claims/` (named by a hash of the
  session and the event's source), the other stays quiet, and the claim goes the
  moment the page is written, so a later firing of the same session prints its
  page again. The plugin's copy leaves a small marker in memgineering's own
  folder each time it runs (written without following links); setup's copy claims
  a firing only while that marker is recent, and otherwise behaves exactly as
  before. The first session after the plugin is installed next to `setup`, and
  the first after a long gap in using that tool, may show two session pages; so
  may two copies that reach the claim at different moments.
- **`setup` says when the plugin is also installed in a tool it worked on**:
  `plugin_also_installed` and one more hint under `--json`, the same lines in the
  human answer, the `--dry-run` answer and the ending of `setup --web`. Nothing is
  skipped or removed; the steps to keep only one are in the answer.

- **`--json` passes on what came off the never-store list.** After a confirmed write
  that took items off the never-store list of an account brain, the server's answer
  carries `never_store.off_the_list` (the items, each once) and
  `never_store.off_the_list_total` (the whole number), present only then;
  `import --text --json` shows them as the server sent them.

- **`memgineering settings new-config [--confirmed] [--retention-days <n>]`**: the way
  out of a `config.json` that cannot be read (not JSON, or JSON this release rejects).
  Without `--confirmed` it prints what a new file would carry over and what it would
  leave out, and changes nothing. With it, the old bytes are kept beside the file as
  `config.json.kept-<12 hex of their sha-256>` (mode 600) and a new file is written:
  folder brains, the default, the hosted brain's pointer, project bindings and the
  recorded answers (among them "arm the hooks?" and what setup wrote) carry over when
  they are valid; sign-in follow-ups, bookkeeping and unknown keys never do; auto-update
  is off unless a valid answer carried. It refuses on a healthy config, on a file a newer
  release wrote, and on a file that cannot be opened.
- Three error codes, `config_damaged`, `config_from_newer_release` and
  `config_unreadable`, each with its one step.
- `setup-state --json` gains `config: {state, why, step}`, and `plan.path` is `unknown`
  with `next: null` when the file cannot be read; `logout --json` gains
  `config_records_not_cleared`.
- `config.json` records `writtenBy`, the newest release that saved it, so a copy that
  cannot read the file can tell that a newer one wrote it.

- **The record of tools added with `--other-tool` is a file of its own.** When
  `other-tools.json` cannot be read, setup's `--other-tool`, `--forget-other-tool` and
  `--refresh-other-tools` refuse with `other_tools_record_damaged`,
  `other_tools_record_from_newer_release` or `other_tools_record_unreadable`; a plain
  `setup` does its four tools, skips the others, stamps nothing and says so;
  `setup`, `setup-state`, `survey` and `cleanup list` carry `other_tools_record` under
  `--json`; `cleanup delete` refuses. A tool is never read as absent because the file
  could not be read.
- **Forgetting a tool added with `--other-tool` can be finished from wherever it
  stopped.** The entry is marked first and removed last; every step is safe to
  repeat; while marked, setup, refresh and the upkeep neither re-arm the tool nor list
  its files as unclaimed, `cleanup` still protects its guide file, and the session page
  and `setup-state` say so. A step that cannot be done stops the forget with the step,
  what refused (read or write permission, file or folder) and the one command that
  finishes it (`other_tools_forgetting` under `--json`).

### Changed

- A new terminal sign-in whose pairing carried client text is labelled `terminal
  sign-in` instead of `cli sign-in`; the label names no program, version or
  operating system, and nothing new is collected or kept. Older sign-ins keep
  their labels, and `signins` shows any of them as a terminal by that fixed name.
- The end of a conversation on a read-only terminal: where you gave the
  outside-AI agreement, the reduced conversation is still sent once, the server
  refuses it (`read_only_sign_in`) and stores nothing, and nothing is kept on the
  computer; without that agreement nothing is sent and the usual local copy is
  kept.
- `setup --web` on a terminal signed in read-only now says, before it shows the
  code or the link and in every form (waiting, detached, `--print-url`, `--json`),
  that approving makes a full sign-in and that the read-only one stays live until
  `memgineering signins end <id>` ends it; a run that waits in the foreground says
  so again once the sign-in is applied. `registry publish` on a read-only terminal
  tells the AI to tell the person that publishing needs a writing sign-in
  (`logout`, then `login`); a terminal that is simply not linked reads the same
  hint as before.
- In a file named with `--guide-file` setup replaces and removes only a block it
  has a record of, found by what it wrote; any other guide marker line in the file
  is the person's text and changes nothing, and an add into a file that already
  holds such a line is refused before anything is written (take those lines out,
  or name another file). In the skills folder setup writes, rewrites and deletes
  only files it created itself. A first add is checked ahead for everything it
  will write and, when something fails that no check could show, taken back before
  it is reported; the four tools may already have been refreshed in that run. The
  place named and each protected place are compared on their real locations; a
  skills folder that is a brain, sits in one, holds a registered brain's root or
  has a brain as a direct child is refused (a brain deeper down is not looked
  for). The file keeps its mode and group; extended attributes and access-control
  lists are not carried over.
- A `setup` that loses its lock — a computer that slept, a stopped process — stops
  everything, tools added with `--other-tool` included: nothing more is written or
  deleted, and it says what it had already written. Where a first add had left its
  block in the named file without a record, it says that too: the same command is
  refused until the guide lines are taken out of that file by hand, and the
  command for the built-in tools, without `--other-tool`, finishes those meanwhile;
  where nothing of that kind was left it says the same command finishes the rest.
- `cleanup list` / `cleanup delete`: a new `not_offered` reason, `live_state`, for
  an always-on bot's own files and for any folder that is, holds or sits inside the
  bot's folders, in the places `survey` lists and nowhere else. They are offered
  for keeping only, and a delete refuses them by id, by path and through a link,
  whatever the list said. A folder holding a bot's files somewhere `survey` does
  not recognise is NOT protected and is offered for deletion like any other. A note
  folder or Obsidian vault that is, or sits above, a Hermes or OpenClaw workspace in
  a recognised place is therefore no longer offered for deletion.
- `cleanup`'s `projects_unknown` reason (every delete refused) now also covers a
  computer with more bot profile or workspace folders than the survey records; its
  message and hint say "project or bot folders". The survey's `too_many` label says
  the same. No change to the JSON.
- On a brain in a folder, `tidy material` reads the last days' daily notes instead
  of today's only (the window answers as `window_days`) and leaves out the lines a
  finished `tidy apply` went through (one small file per pass in the brain's
  `memgineering/tidy/`). A pass records the lines of the hand-over its plan names
  and no others: every `tidy material` makes its own hand-over (kept on this
  computer, outside the brain, for a limited time), the plan carries its id, and a
  plan that names none, an unknown one, another brain's or one that has expired
  records nothing of the days it read — they are handed over again next time. A run
  that waited for the person's yes records its own written lines when it finishes.
  A line a finished pass went through is not handed over again until that pass is
  taken back or the person asks to go through the days again. Lines saved before
  this release are handed over once more. An account brain still reads today's note
  only.
- `session_context.hint` can now carry the approval sentence ahead of the sentence
  about an empty part.
- **The guidance check after an upgrade leaves out a tool that has the plugin and
  none of setup's files.** When every file `setup` recorded for a tool is gone and
  the plugin is present for that host (looked for in `MEMGINEERING_AGENT_HOME`
  first, then `CLAUDE_CONFIG_DIR` / `CODEX_HOME`, then the default folder), no
  notice, no hook question and no command names that tool, and `setup` is not asked
  for it; anything the check cannot tell stays in it. For a tool that holds
  setup's files and also has the plugin, the hook question says what each of its
  three answers does there: yes adds setup's end-of-conversation hook next to the
  plugin's (a conversation is still kept once); no hooks removes setup's hooks only,
  and the plugin's own hooks keep running; put it off leaves both as they are. This
  replaces the earlier wording that the session page names `setup-state` "where the
  plugin is around" and that `setup-state` limits the command to some tools: the
  tools left out are the ones above, on every surface.
- **The session-start page hook decides the upgrade notice from the record the
  background check keeps in memgineering's own folder** (`guidance-store.json`),
  not from a look at the agent tools' files. Before its page it reads no recorded
  guide or sub-skill file and no record of the plugin; the one older read under an
  agent tool's folder is the refresh of the hook command text in its settings files,
  and it reads those two hook files only when they are plain files. The plugin's
  guide hook reads the tool's own instruction file in a child process under a time
  limit. Where setup's hook and the plugin's are both installed, only the copy that
  prints the page starts the background check; a copy that stays quiet starts
  nothing.
- The end-of-conversation copy kept on this computer is keyed by session, content
  and the brain it is kept for: a second copy of the hook writes nothing new, and a
  resumed session that ends again with more in it is kept again.
- The plugin's guide is quiet only next to setup's guide block exactly as `setup`
  writes it for that tool with its hooks on (read from the host's own instruction
  file; unreadable or slow means the full guide). It also says what "keep only the
  plugin" takes: the settings lines to remove, and that the plugin's own lines stay.
- `setup-state` on a computer with no brain and only the plugin says step 0 is just
  the brain (no `setup`); a computer whose only install is the plugin is no longer
  told that memgineering is "not set up yet", and `use --brain` no longer says no
  guidance is recorded there. A failed background update no longer names a `setup`
  command to stop the attempts on a machine with the plugin.

- The documents and the writing sub-skill no longer say that retiring or excluding the
  never-store note takes the list out of a session's briefing. It does not: retiring
  changes the note's status, and saves and the session start still read the list.

- **A `config.json` that cannot be read no longer reads as "no brain".** Every typed
  verb refuses before it does anything, saying why and that nothing was changed; a bare
  `memgineering` prints the same words and no setup or sign-in step. The verbs that
  still run are `setup-state` (read-only), `whoami`, `logout`, `update` and
  `settings new-config`. Verbs that need no config are refused all the same
  (`signins`, `brains`, `registry search` and `read`, `survey`, the `--vault` and
  `--local` forms).
- **Saving the config writes back, untouched, what the command did not change.** Keys
  this release does not know, and values a newer release widened, survive a save; list
  entries are matched by what they are (a brain by its folder, a binding by its
  directory, the hosted pointer by its server and brain), never by position.
- With a config that cannot be read, the hooks write nothing: session start prints the
  words and no page, the plugin's guide replaces its connect text with them, the guard
  lets the tool call through silently, and the end of a conversation records and prunes
  nothing.
- `logout` signs out in every state and says which follow-up records in `config.json`
  it could not check or clear, where it used to report a clean sign-out.

- `cleanup` never offers a file carrying memgineering's own-line guide markers,
  whatever the record says, and lists a file it could not check (unreadable, or larger
  than it reads) with that reason instead of offering it.
- A flag-less `setup` keeps every answer `config.json` records — the hooks,
  auto-update and error reporting — even when the config lacks the record of what setup
  wrote; defaults apply only where nothing is recorded.
- `settings new-config` no longer has an other-tools row and leaves the record alone.
- `registry outdated` and `registry update` under `--json`: a package the registry did
  not answer about has a new `status` (`gone`, `unknown`, and `no_match` in `update`),
  with `latest` and `outdated` (or `to`) `null`, and an `error` and a `hint`. It used to
  be `up_to_date` with the installed version as `latest`.
- `logout --json`: `registry` can be `unconfirmed` (the registry refused this
  computer's registry sign-in without saying why; a second `logout` in a row reads
  so), and a sign-out that left something on this computer has `signed_out: false`,
  `files_left` and exit code 1.
- The "newer release" step for a `config.json` or `other-tools.json` this release
  cannot read names the plugin's update where the plugin's own copy answers.

### Fixed

- **The session page no longer lists a never-store item that stops nothing.** A
  list line of one character (`- a`) is ignored by the check that refuses a save,
  but `memgineering resurface` named it on the `Never store` line, on a folder brain
  and on a hosted one, and in `--json` as `session_context.never_store.items`. The
  page and `--json` now list only the items the check acts on; a brain with none
  (no item, or only one-character ones) prints no `Never store` line, and its closing
  sentence no longer says to save nothing the never-store items name (it still does
  when some items were left out to fit the budget). A hosted answer that carries an item which is not
  text lists the text items and does not fail. The server's answer and the engine's
  own sentences (`left_out`, the hints) are unchanged.
- **`import --never-store` and `import --text` into the never-store note say what
  the note reads after the write, not what was typed.** A comma inside a bracketed
  remark stays with its item; an argument that begins with a list mark is read as a
  list line; a quoted or task-box item is named as the note reads it; an item the
  note already holds (width, case and spacing do not make a new one) is named as the
  note spells it and is not written again. An argument that holds nothing the note
  reads as an item, or an item of one character, is refused whole with nothing
  written, and "already on the list" is said only when it is true. An item that an
  earlier line of the note still holds is named as held, never as "not in force".
- **On a folder brain, a `--text` into the never-store note in which no line is read
  as an item is refused with a hint and nothing written**, as the server refuses it;
  a text that would take an item off the list is refused too, before the brain's
  permission question, and `--confirmed` does not waive it. An import into the note
  never takes an item off the list on a folder brain; an undo or a restore still
  can, with the person's `--confirmed`.
- A text written into the never-store note is no longer refused for naming an item
  the list already holds.
- Against a server whose answer says nothing of what it read, no item is named as in
  force; the answer says so and names the command that shows the list, under `--json`
  too.
- A command that one of these answers prints carries the `--local` and `--vault` of
  the call it answers, and the lines a refusal asks to be sent again are printed
  whole.
- `remember --never-store` on a kept archive's moved-save path checks its items
  before the save is made.
- On a brain that asks before every write, the answer of `import` says "Nothing was
  written." once.

- **On an account brain that asks before every write, taking an item off the
  never-store list asks the question that names the items.** An append to the
  never-store note, the undo of an append or an edit, and the undo of the first save
  that made the note asked the brain's ordinary question first, and the one yes then
  also answered the question only the person may answer. The server now asks
  `only the person may take … off the never-store list (…), in any permission mode`
  first, and one yes answers it. A text that would stop nothing is still refused
  before any question.
- **Retiring the never-store note needs the person at every door.** The approval of a
  retire proposal was decided by the brain's permission mode alone — with no question
  at all on a brain that never asks — and the undo of an unretire asked the ordinary
  question; both now ask what `retire` asks.
- Writing a new note at a path that is taken answers `note_exists` before any
  permission question, for every note. `import --text` into a note that exists
  therefore meets the append's question, not the one for a new note.

- `import --text` into the never-store note of an account brain, confirmed, with a
  text that took items off the list, names them in its answer — "These items are no
  longer on the never-store list: …", with "(and N more)" from the server's whole
  number — where it said the server does not say which items left. Against a server
  that sends no such field the sentence is unchanged, and so is `--json`.
- On a folder brain, the refusals of `retire` and `exclude` on the never-store note,
  and of an undo that would leave it retired or excluded, say what each really
  changes: retiring changes the note's status and the list stays on the session
  page; excluding takes the list off the session page; a save naming an item is
  still refused either way. They said the list was taken off.

- **A config the CLI could not read was written over by the next save.** It read as
  empty, and any saving command then stored that emptiness: every linked brain, the
  default, the bindings and the recorded answers were forgotten without a word (measured
  with 0.29.0 and with the 0.30.0 release candidate: two linked brains and one `init`
  left only the new one). Such a file is now never written over; see
  `settings new-config`.
- **The conversation archive is no longer pruned at the 30-day default when the config
  cannot be read.** A file that cannot be read prunes nothing, and a command uses the
  period it read when it started.
- `registry outdated` and `registry update` no longer call a package up to date that
  the registry could not be asked about. They say which are not known, which are gone
  and which have no release in the recorded range, and fail when nothing could be
  asked.
- `logout` ends the sign-in on the server first, whatever the state of this computer's
  folder, and says "signed out" only when the server said so. A file that could not be
  deleted is named, with exit code 1, and the same command again finishes it. A damaged
  sign-in file is no longer "not signed in": nothing was ended, and the answer names
  "disconnect everything" on the website.
- `logout` says when the registry sign-in was not ended or could not be confirmed.
  `logout --all` says "everywhere" only when that is so; with a sign-in that had been
  ended before, it cannot end the others, and the answer says how to be sure.
- "Don't record this conversation" now holds also when its mark on this computer is
  damaged or cannot be read: conversations that were running when it was written are
  not recorded, and the AI's own saves are held back for twelve hours. It used to be
  taken as no mark. `remember --dictated` always saves. When `stop-recording` cannot
  write its mark, it says that recording is NOT off.
- `delete-account` names the files it could not take away from this computer, and the
  same command again finishes the job. When both accounts had been deleted by an
  earlier run it says that this run deleted none, and does not speak for one you made
  since.
- When memgineering's own folder cannot be written, commands that also change something
  elsewhere (`init`, `create`, `push`, `rename`, `delete-brain`, `old-brains delete`,
  `registry pull`, `registry update`, collecting a sign-in) are refused before they
  change anything. They used to leave a brain that was linked nowhere, or lose a
  sign-in you had just approved.
- `cleanup` says "another memgineering process" only when there is one, no longer when
  its folder cannot be written.
- `old-brains list`, `setup-state --old-brains` and `tidy done` say what could not be
  asked or deleted, instead of "none is waiting" and "not kept for this brain".
- `import --text` says when this computer could not note that a text is written, so
  that it is not given twice.
- Signed in with no brain selected, the error of a command that Codex's sandbox stopped
  no longer suggests making a new brain.
- A request refused while connecting says that nothing was sent, no longer that it may
  have arrived.
- A write on a brain in a folder whose `--reason`, and nothing else in it, names an item
  on the never-store list is refused as `boundary_refused` with a hint of its own: the
  change was not judged, the reason may not name the item, and the same command again
  with another reason (for example "the person asked for this") goes ahead — no longer
  the hint for a save that tries to get past the list ("only the person takes an item
  off", "do not send the same fact with the word taken out"), which still answers a text
  that names an item, and answers first when both do. The hosted brain says the same.

### Compatibility

- The list of tools added with `--other-tool` is kept in its own file,
  `other-tools.json` in memgineering's folder, no longer in `config.json`, so a save
  of `config.json` by an earlier release leaves it alone (checked against the
  published 0.29.0 and the 0.30.0 release candidate, both orders). A config written
  by a build from before this change that still holds `system.otherTools` loses that
  key at its next save; the tool is recorded again with
  `setup --other-tool <name> --guide-file <file>`.
- The record the guidance check keeps (`guidance-store.json`) gained two lists of
  tool ids, `history` and `pluginIn`. An older copy ignores them and a later write
  by it drops them; this version restores them at its next look.
- The same file gained three optional fields for the tools added with `--other-tool`
  (a result per tool, the part of the built-in command's effects that concerns them,
  and the day a look was started): names, codes and fingerprints only, omitted where no
  such tool is recorded. An older copy ignores them and a later write by it drops them;
  until the next look the notice says those tools have not been looked at.

### Agent guidance

- `memgineering-writing`, `memgineering-setup`, `memgineering-rules`: after an import
  into the never-store note, tell the person only the items the answer names as in
  force (`items`, `never_store.in_force`); `not_written`, `still_held` and
  `list_shrank` and the hints of the refusals say the rest. An import never takes an
  item off the list on a folder brain; an undo or a restore still can, with the
  person's `--confirmed`.
- `memgineering-writing`: a `boundary_refused` that says it is because of the write's
  reason is not about the change; send the same command again with a reason that does
  not name the item, and do not send the person to do anything by hand.
- `memgineering-recall`: tell the person about waiting approvals, with the link, and
  never approve, reject or queue the change again.
- `memgineering-setup`: `signins` (ending a terminal's sign-in ends its brain access
  only — the registry sign-in made beside it stays until `logout --all`, and the
  answer says so with `registry_ended: false`); `login --read-only` and
  `read_only_sign_in` (relay a refusal once, never retry, never run `logout` or
  `login` to get round it; `memgineering-writing` and the memory map say the same);
  "A tool that is not on the list" and nine sub-skills (Grok has an end-of-turn
  hook); the bot rows and their protection limits (a bot's files are imported with
  `--by ai` by default); memgineering installed as a plugin (the Codex hook review,
  one of plugin and `setup` per tool, the way out of setup's copy by hand in three
  steps, "Setup on a plugin-only machine", "Turning things off" there, and that a
  hook that runs out of time is dropped without a word); what a missing `guidance`
  key in `setup-state --json` means (nothing is named in any recorded tool; a tool
  added with `--other-tool` that has not been looked at is named) and the three hook
  answers where the plugin is present; after an upgrade a tool added with `--other-tool`
  is named and never rewritten by a session start or a check, and
  `setup --agent --no-login --refresh-other-tools` is the command that brings it up to date.
- `memgineering-cleanup`: the `live_state` reason with the same limit, and the wider
  `projects_unknown` wording.
- `memgineering-tidy`: copy `handover` from `tidy material` into the plan and apply
  it in the same sitting (without it nothing is lost; the days come back); what a
  pass records and when (not a dry run, not while a write waits for the person, not
  when every action was refused, an empty plan counts); `--again` only when the
  person asks.
- The memory map names `signins`.
- `memgineering-recall`: the never-store line of the session page lists only items
  that stop a save; an item of one character is left off, and a brain with only
  such items shows no line (do not tell the person it protects anything).
- `memgineering-writing`: on an account brain that asks before every write, put the
  question that names the never-store items to the person as it is asked; after the
  yes, tell the person which items came off the list.
- `memgineering-writing`: after a confirmed write that took items off the never-store
  list of an account brain, the CLI's answer names what came off; tell the person
  which.
- `memgineering-setup`: `plan.path` may be `unknown` — do not proceed and read
  `config`; do not run `init`, `setup` or `login`. Ask the person before
  `settings new-config --confirmed` (nothing in the CLI checks that they said yes, as
  with `old-brains`), and before `memgineering update` when a newer release wrote the
  file.
- `memgineering-setup`: what to do with `other_tools_record` and its three codes (ask
  the person; run the printed move-aside command after they agree; list the files with
  `setup --agent --dry-run --json`; never add a tool again as if nothing were
  recorded), and how to finish a forget that stopped.
- `memgineering-setup`, and every skill the plugin carries: where the command is when
  only the plugin is installed, what the carried copy refuses, that Codex asks before a
  save, and how to take an approval back.
- `memgineering-setup`: what each answer of `logout` claims; relay it when the registry
  sign-in was not ended or not confirmed.
- `memgineering-installing`: a package that is `gone`, `no_match` or `unknown` is not
  "up to date"; say which it is.
- `memgineering-writing`: a `recording_off` whose `hint` names a file means a mark that
  cannot be read: tell the person which file, and never delete it to get round it. When
  `stop-recording` itself fails, recording is NOT off.
- `memgineering-tidy`: `not_deleted` from `tidy done` is a conversation that is still on
  this computer.

## [0.30.0] — 2026-12-20

### Added

- **Setup is a conversation with your AI, and it can stop and carry on.**
  Say "install and set up memgineering" to your AI; it installs, signs you in
  (or keeps the brain on this computer only), looks at what is already on the
  computer, asks once, works out what it can, asks a few questions, brings
  your notes in, asks how much the AIs may do on their own, and offers to tidy
  up what was there. New commands back it:
  - `memgineering setup-state` says where setup is for the brain this computer
    reads and the next step — first time, carrying on, a second computer (no
    interview), or finished — and records each finished step (`--done`), what is
    still to bring in (`--sources`, `--remaining-notes`) and the end
    (`--finished`). An account brain keeps it on the server, a folder brain in
    its `memgineering/setup-state.json`; this computer keeps which steps were
    done here. `--old-brains` lists brains still in the old layout to bring in.
    Setup is finished when that is recorded, not when no step is left: where
    every step is recorded and the end is not, `setup-state` says so and names
    `memgineering setup-state --finished` as what is next (`finish_command`
    under `--json`), and the session start says the same instead of offering
    to carry on. Where nothing is left to bring in, no text counts zero notes
    or asks to carry on bringing them in.
    A record file on this computer that cannot be read (cut short, empty, not
    JSON, unreadable) is never written over: it is moved aside, beside the
    record, to `<name>.damaged-<UTC timestamp>` (never deleted, never
    overwritten), a fresh record holds the new step, and the command says so in
    one line and under `--json` in a `damaged_record` field (`kept_as`,
    `notice`). When the file cannot be moved it is left exactly as it was and
    nothing is written to it: for `setup-state --done` the line says to move it
    away and run the command again, which is safe; for `import --text` the text
    is already in the note, and the line says not to import it again. A second
    copy made in the same instant gets a number, and two commands that meet the
    same damaged file at once never overwrite each other's copy. A record that
    could not be kept does not mark an `import --text` as written on this
    computer, so running the same command again writes its text again.
  - Consent and the permission mode are recorded through `memgineering
    settings`. `settings consent` takes `--surface setup` (where the person
    answered; `settings` by default) and, to relay a yes, the
    `--terms-version` the person was shown — missing or no longer current, it
    is refused before anything is sent.
  - `memgineering settings set time-zone <IANA name>` sets which day "today"
    is for the brain (an account brain on the server, a folder brain in its
    settings file); `settings --json` adds `time_zone` and
    `this_computer_time_zone`, which setup offers.
  - `memgineering import` copies notes into an area of the brain as your own
    text, leaving the originals untouched and memgineering's own guidance block
    out of any rule file; a project's rule file is imported as that project's
    rule only (`--project`); running it again is safe. `--text` with `--by
    person|ai` writes what you said or what the AI worked out, and
    `--never-store` adds subjects never to store. A file is stored as your own
    text unless `--by ai` says the AI wrote it (any other `--by` value is
    refused). Files the source folder's rules hold back — a note an old brain
    excluded (`memgineering exclude`), one listed in `.memgdeny`, one kept under
    a private-looking name — are skipped and listed in `skipped_files` with the
    reason, and are never copied past the rule; that covers a brain pulled from
    the account, whose `.memgignore` comes down with it. A folder brain refuses
    a note whose `--folder` or `--name` carries a never-store item, as it
    refuses one in the text. `--name` takes one plain file name: a `/`, `\` or
    `:`, a leading dot or a `..` is refused with nothing written, and a
    subfolder goes in `--folder`. One run is one batch, on a folder brain and on
    an account brain: the answer names it (`batch: {id, imported, closed,
    undo}`), each imported file carries its `op_id`, and `batch.undo` is the
    whole command — `memgineering undo --batch <id>`, with the `--local` /
    `--vault` the import had — that sends every note of the run to the trash, or
    none when one was changed since. Against an account server that predates
    import batches the notes still go in, the answer says `batch_unavailable`,
    and no command is printed that would fail there. If another command closes
    or takes back the batch while the import runs, the run stops and says which
    files were not tried (`stopped`, `not_attempted`); when that command took
    the batch back the answer says so (`batch.undone`) and prints no undo for
    it. When the server cannot take the whole run back in one request's time,
    the undo is refused as `quota_exceeded` with nothing changed: the same
    command again is safe, and the notes can also be taken back in smaller
    groups with `undo <op_id>`. Which rules apply is decided by the nearest
    folder above the file that is a brain, an Obsidian vault, or holds a
    `.memgignore` or `.memgdeny`; they are applied before the file is read. A
    `--text` import is recorded in the log with the reason "the person said
    this" (`--by person`) or "worked out from the person's material" (`--by
    ai`).
  - `memgineering create <name> --areas` and `memgineering init <folder>
    --areas` make a brain in the new layout (ten fixed areas), in `--locale`
    `ko` or `en`.
  - `memgineering survey` looks at what is already on this computer before
    anybody is asked for anything: note folders and vaults, the memory and rule
    files other AI tools keep, and the hooks, plugins and connections other
    memory tools installed — by name, count and size only. It opens only the
    tools' own configuration files, never a note, a memory or a rule file, and
    takes names from them, never a command line, a value or an address; it
    writes nothing and sends nothing. `--json` is the list setup shows the
    person for their consent. `program` is the name of what a hook or a server
    runs, never a command line or a value. In a vault that is also a folder a
    tool recorded as a project, `CLAUDE.md`, `AGENTS.md` and `GEMINI.md` are
    listed once, as the project's rule files, and are not counted among the
    vault's notes. A folder that is a brain is `memgineering_brain` (also one
    with no write yet), and a folder that holds one carries `brain_inside` — the
    brain's path — and its own notes are still material to bring in. A Grok hook
    file whose name looks like a key and cannot be read is listed under its
    folder, not under its name.
  - `memgineering cleanup` deals with what those other tools left, once their
    material is in the brain, one item at a time as the person decides: `cleanup
    list` names each item with an id and what may be done with it (`--all` adds
    hooks and connections that do not look like memory tools'), `cleanup delete
    <id>` removes a note folder or memory file after a `.tar.gz` backup read
    back and checked against the disk (`--backup`), or at once (`--no-backup`,
    only when the person said so), `cleanup off <id>` turns a hook, plugin or
    connection off and keeps its settings so that `cleanup on <id>` can put it
    back, and `--dry-run` on each says what would happen and changes nothing. A
    rule file inside a project folder is never deleted — a team may share it —
    and a tool that is running may write its settings back and undo an `off`
    until it restarts. `cleanup list` says `keep: run nothing` — keeping an item
    needs no command, and `cleanup keep` answers so as a refusal with a hint,
    recording and changing nothing — and prints, for each item, the command each
    runnable choice is with its id filled in (`commands` on every item under
    `--json`; `actions` still lists `keep`). For a folder it says both sides of
    a delete (`delete_removes`, `delete_keeps`), and its `bytes` is the size of
    what would go. A folder delete removes the notes that were counted (or a
    tool's rule or memory files), an Obsidian vault's own `.obsidian` and
    `.trash`, and the folders left empty; every other file stays, and the answer
    names the first few (`kept`, `kept_count`, `how: keep_other_files`). A
    folder is under `partly` only when something that was to go did not, with
    `left` naming it. `cleanup list` marks a folder that is, or holds, your
    brain as kept (`memgineering_brain`) and does not offer it for deletion;
    `cleanup delete` refuses it, names the brain and says to move it out first.
    Refused the same way: a folder with a git repository anywhere in it
    (`holds_repository`) and the home folder, Documents, Desktop, Downloads or a
    cloud drive's own folder (`everyday_folder`). A backup of `cleanup delete
    --backup` or `old-brains delete --backup` is written as
    `<name>.tar.gz.partial` and gets its `.tar.gz` name only after it was read
    back and matched the disk; a later `--backup` run removes `.partial` files
    more than an hour old. `cleanup off` and `on` with several ids check every
    id before the first change, in a dry run too; if another process takes the
    lock partway, `cleanup_incomplete` names what was switched and the command
    for the rest. Under `--json` the hint says that keeping an item needs no
    command and changes nothing. An unknown verb or option under `cleanup` is
    answered with `cleanup`'s own verbs and flags.
- **Setup's writes are safe to repeat.** `import` reports `already_there` only
  when the note at that path holds the same text; a different note there is
  `name_taken`, left untouched, with a hint to import under the source's own
  `--folder`. Both name the path as the brain keeps it, in its own language.
  `import --text` run again adds nothing, and `--never-store` adds no item
  already listed. The person's words are still written when an AI's sentence
  already holds them, or when they match the AI's own text.
- **The session start offers to carry on setup, and the person's answer settles
  how often.** When setup is not finished, the session start offers to carry on
  and prints the command that records the answer (`memgineering setup-state
  --answer yes|later|no`). Until an answer is recorded the offer comes back at
  most once a day on this computer: `later` brings it back the next day, `no`
  stops it on this computer, and `yes` stops it until the setup moves on. The
  rest of the day the page shows the state without the offer, and `--json`
  carries `offered_at` in place of `offer`. A computer none of the remaining
  sources are on is offered its own next step instead, or nothing. When this
  computer's setup record cannot be read, the offer is made at every session
  start rather than lost, and the record is left as it was. The offers to move
  an old brain and to point this computer at a kept brain's new home follow the
  same rule.
- **Session start on a brain in the new layout.** `memgineering resurface` —
  what the session hook runs — now opens with a short session section before the
  cards, for a hosted brain and a folder brain alike: the subjects never to
  store, the AI rules for the project this folder belongs to and the ones that
  hold everywhere, the notes about the person, and whether setup has finished
  (with an offer to carry on when it has not). The server holds the whole answer
  to a token budget (about 1,500 by default), keeping those parts first and the
  cards last, and the page says what was left out and which command reads the
  rest. When everything fits, that is the page. When it does not, no part
  takes the whole page: after the never-store items, the notes about the
  person keep a share (30% of the budget), then the first project rule and
  the first global rule that fit are kept, then up to two cards when they fit, then the project
  rules and the global rules each keep a share (30% each), and what is left
  goes to the rest in the same order, so a brain with hundreds of long project
  rules still shows the person's global rules and, when they fit, two cards. Both kinds of brain build it the same way, so the same notes give the
  same sections. A folder brain's budget is set per computer
  (`system.sessionContextTokens` in this tool's config, never below 500), and
  its setup state, until setup records one in the brain's `memgineering/`
  folder, reads as not recorded rather than unfinished. Nothing from past
  conversations is included. `--json` carries the same `session_context`. A
  hosted brain still in the old layout answers as before, plus one line offering
  the move to the new layout; a folder brain in the old layout prints exactly
  what it did. A retired never-store note's items are still listed at session
  start on a folder brain. The page is priced as it prints: the setup offer and
  the line that says how its answer is recorded, the stale-guidance line, and
  the page's own headings and footer count against the budget (on an account
  brain `resurface` tells the server in its one request how many tokens it
  adds), so fewer notes fit beside an offer. On a folder brain `budget_tokens`
  under `--json` is your figure, and the human page is measured as it will
  print, headings and footer included, and built again with a smaller budget
  when it comes out over. On an account brain `resurface` works out the tokens
  it adds from this computer's own files, so the session start still makes one
  request, and the server builds its part inside the budget less that;
  `budget_tokens` and the left-out hint state the reduced figure, and against a
  server that does not take the field nothing is subtracted. On an account brain
  the setup state is read after the session answer, to word the offer for this
  computer. That read gets a short budget of its own, never more than the
  session-start hook's deadline leaves less a margin; a rate-limited answer is
  not waited out, and when too little time is left the read is not made. In each
  case the page prints with the setup offer the server stated, not rewritten for
  this computer, inside the budget it was priced for. When a brain's setup was
  finished on another computer, a computer whose own record has no `interview`
  step is a second computer: its session start says setup is not finished
  (`finished: false`) with an `offer` naming this computer's next step (`survey`
  first), settled like every setup offer; the computer that held the interview,
  and a second computer that did its own part, still read "Setup: finished." A
  computer with no record at all counts as a second computer, so a first
  computer whose state folder was lost is offered its own survey, once a day
  until answered, which the person can decline; a record file that is there but
  cannot be read is not taken for a missing one, so the session start keeps
  saying "Setup: finished." and makes no offer. On an account brain the server
  puts the AI rules, the notes about the person and the never-store list back
  among the cards for any client that does not say it reads the new place, so a
  computer on an older memgineering still starts its sessions with them; for
  such a client the first card of an archive's cards says the brain moved and
  what to do on that computer, and `hint` says it too. This CLI says it reads
  the new place on every `resurface` (`reads: ["session_context"]`), and its own
  page is unchanged.
- **Storage for a local brain in the new layout.** A folder brain that setup has
  moved to the ten fixed areas gets the account brain's note actions through
  memgineering: new notes, appends (a save lands in today's daily note, made
  from the brain's own daily template; the day's first save is decided as one
  new note, `create`, as on an account brain, and a later save that day as an
  `append`, which only a custom permission table can tell apart), edits, moves,
  the trash, subfolder and settings changes. Each is decided by the brain's
  permission mode for the actor writing, and the brain's areas, their
  explanation notes and the notes with a fixed place are refused in every mode.
  Every change is recorded with its actor, action and mode, and with whose text
  the note holds. A deleted note stays in a trash on this computer for 30 days
  (adjustable) and can be brought back until then. Writes made directly to the
  files are not covered. Old-layout brains are unchanged. The text an edit
  replaced is kept for undo for 90 days, as a hosted brain does (undo of an
  older change says the text is no longer kept); when the trash deletes a note
  for good, the replaced text the history proves to be that note's own goes with
  it, and anything it cannot prove waits for the 90 days. Text an AI writes on
  its own sits in the note's file between two HTML comments (`<!--
  memgineering:ai_written -->` and the closing one), each changed passage marked
  on its own and the person's own text outside them; Markdown viewers do not
  show them, and `recall`, `resurface`, `rules` and the session start show the
  text without them. Permission decisions read the ledger, never the comments.
  An account brain keeps authorship in its own column, so its note text has no
  such comments.
- **Conversations are kept for your brain when a session ends.** `setup --hook
  on` adds an end-of-conversation hook to Claude Code and Codex (`SessionEnd`,
  calling `memgineering conversation-end`). It keeps only your messages and the
  answer each turn ended with, with secrets masked as `********`, and returns at
  once with nothing printed: the work happens in a detached process. On an
  account brain whose account agreed to outside AI processing it goes to the
  brain's inbox for curation; otherwise — and for every new-layout local brain —
  it stays on this computer for 30 days and is never searched. Nothing is kept
  from a folder excluded from recording, from a conversation where you said not
  to record, or for a brain still in the old layout. The masking is a filter,
  not a guarantee: it hides a value it can recognise as a credential and leaves
  other forms as typed. It reads a label with a colon, "is" or a Korean subject
  particle ("the staging db password is …", `비밀번호는 …`), a JSON or dict key, an
  `Authorization: Bearer` or `Basic` value, a row of a key/value table (the
  value cell is hidden and the label stays, in any row; when values also sit
  under that label, they go too), a column-oriented credential table (whatever
  its delimiter row, or none, and a pasted header line), a `login admin /
  password` pair after an access word, a connection string (a password holding a
  raw `@`, or a user left empty, ends at the `@` that starts the host, and the
  host stays), and tokens with a known prefix (`sk_live_`, `rk_live_`, `npm_`,
  `glpat-`, `hf_`). After `label:` a value of eight characters or more is
  hidden, and a shorter one when it is four characters or more and holds a
  digit, mixed case (a capitalised word counts) or punctuation. With only a
  space after the label, in a sentence ("is" or a Korean subject particle),
  after a JSON key and in a table cell, a value of four characters or more is
  hidden when it holds a digit, mixed case or punctuation; a word in one case
  (`sunflower`, `SUNFLOWER`, a Hangul word) stays plain there at any length, and
  so does a capitalised word after a label and a space or in a table's first
  row. An `Authorization` value is hidden from eight characters, when it holds a
  digit or mixes cases. A placeholder (`YOUR_…`, `MY_…`, `<…>`, `${…}`, `{{…}}`,
  a run of `x`) is neither hidden nor flagged, and an upper-snake name after a
  label is hidden though never refused. Left as typed: a value of three
  characters or fewer, a word in one case of seven characters or fewer after
  `label:`, the rest of a passphrase with spaces, the second `user:password@` of
  a connection string that lists several hosts, and a credential written any
  other way ("changed the password to …", the value before its label). It hides
  more than the credential in two known cases: text after an access word and a
  slash (`login api/v2/auth`), and the keys under a first-row label whose own
  value is hidden. `memgineering-setup` lists the forms and what stays plain,
  and has the AI say so before the person consents. A conversation that ends on
  a computer still pointed at an archived brain is sent to the archive's inbox,
  which forwards it into the new brain, or, without the consent to outside AI
  processing, is kept on this computer for the new brain; a folder excluded on
  either brain keeps nothing, and an archive with no brain to forward to keeps
  nothing, as a brain that never moved. The end of every conversation first
  clears the copies on this computer older than their 30 days, whatever becomes
  of that conversation, and so does `tidy material` when the server curates; a
  failure to delete never fails the hook or the answer.
- **`memgineering stop-recording`**: when the person says "don't record this",
  the AI runs it, and nothing more of that conversation is kept automatically —
  matched by the session id the host gives the shell (Claude Code), else by the
  folder and time.
  Where both shells carry a conversation id, a different id is a different
  conversation; folder and time decide only when one side has none, or the
  mark's id was given by hand (`--session`). The answer says how far the mark
  reaches: `ai_saves_held_back` is `this_conversation` (the mark carries an id
  its host put in the shell) or `this_folder` (no id, or one given with
  `--session`: the AI's own saves from that folder are skipped for twelve hours,
  in later conversations too, and not after), and `matched_by` says how the end
  of a conversation is matched: `session` (Claude Code),
  `session_or_folder_and_time` (Codex, or an id given with `--session`) or
  `folder_and_time`. Nothing takes a mark back, and what the person asks to have
  written down (`remember --dictated`) is saved all the while. On a computer
  still pointed at the archive of a brain that moved, the AI's own `remember` is
  decided as the server's inbox decides: by the brain it is forwarded into, with
  that brain's excluded folders and the archive's own, and the mark is read.
- **`remember --dictated`** says the save is the person's own words. In a
  new-layout brain — local, or an account brain on a server with the save
  route — it is recorded as their text, and it is the only kind of save made
  in a conversation where recording is off or in an excluded folder; the AI's
  own saves there answer `saved: false` with a `reason`, a `hint`, and the
  matched `excluded_folder`. An account brain whose settings cannot be read
  within a second skips the AI's own saves the same way. Old-layout brains
  save as before, `--dictated` or not. **`remember --confirmed`** goes ahead
  with a save a new-layout local brain's permissions ask the person about.
- **`remember` in a new-layout brain** adds the save to today's daily note and
  answers in one line: on this computer under the brain's permissions, or on
  an account brain through the server's save route with this computer's date
  and whose text it is. When that server does not echo whose text it stored,
  `--json` says `text_source_confirmed: false`. In a local brain, a save
  touching an item of the AI rules area's never-store note is refused with
  `boundary_refused` in every permission mode, and one the brain asks about
  first with `needs_person_confirmation`. `--rule`, `--never-store`,
  `--override-boundary`, `--kind` and `--scope` do not apply there and are
  refused rather than dropped.
  A refused `--rule` or `--never-store` names the way in: `memgineering import
  --text "<rule>" --area ai-rules --name "<topic>.md" --by person` for a rule
  and `memgineering import --never-store "<a>,<b>"` for a subject never to store
  (the refusal names only the flags that were passed), and says that saving the
  text without the flags binds nothing; a refusal of only `--kind`, `--scope` or
  `--override-boundary` says to save the text without them. A save that the
  never-store note refuses says that only the person can take an item off, by
  deleting its line from that note — in the file for a folder brain, on the
  brain's website for an account brain — and that no memgineering command does
  it. When this computer did not know an account brain's layout and the server
  answers `rule_pending`, the answer says the rule is waiting, with the server's
  hint, and `--json` carries `rule_pending: true` and no `binding`. A released
  memgineering (0.29.0 and older) sends no `local_date`: the server refuses its
  `remember --rule` on a new-layout account brain (`invalid_input`, nothing
  written) with a hint to run `memgineering update` and the `import` command
  above; a rule from a chat connector still answers `rule_pending`, and a
  never-store declaration still lands.
- **`memgineering undo --batch <id>`** takes back every change of one run at
  once, and **`undo --confirmed`** goes ahead with an undo that the brain's
  permissions ask the person about; without it that undo is refused with
  `not_authorized` and a hint. Both apply to a new-layout local brain; `undo
  --batch` also takes back an import run on an account brain, where it takes an
  import run and nothing else, needs the whole id, and waits longer for the
  server's answer than other requests do.
- **`memgineering settings` — the terminal settings screen.** Shows and changes
  what each AI may do without asking (the AI in the conversation and the AI
  organising afterwards, each of the eight actions `auto` or `ask`, in the modes
  `all_auto`, `writes_auto`, `all_ask` and `custom`), the folders whose
  conversations are not recorded, the daily summary email, consent to outside AI
  processing, and this computer's session-start budget. In a terminal it is a
  menu the person answers; anywhere else — an agent's shell, `--json` — it opens
  nothing and prints each setting with the command that changes it: `settings
  set <key> <value>`, `settings exclude-folder <path>`, `settings include-folder
  <path>`, `settings consent <outside-ai|email> <give|withdraw>`. It works on
  account brains (through the brain's settings and consent routes) and on
  new-layout folder brains (their `memgineering/settings.json`, which now also
  holds the excluded folders). A custom permission table is always written
  whole. A change made on the screen is the person's: on an account brain it is
  sent as confirmed by them, and on a folder brain it is recorded as the user's
  own change. A consent is recorded only with `--confirmed` or on the screen,
  and withdrawing outside AI processing says first that it deletes the
  conversations still waiting on the server. A folder excluded on an account
  brain, on the website or on another computer, is honoured by this computer's
  next save: before the AI's own `remember` the CLI asks the server for the
  list, within a one-second budget, and uses this computer's last copy of it
  only when the server does not answer in time. A save the person asked for
  (`--dictated`) is not decided by the list and does not wait on it. A settings
  file that cannot be read (not JSON, not an object, not readable) is never
  rewritten from defaults: every settings change on it is refused, the person's
  own included, with a hint naming the file and the problem. A file that can be
  read keeps whatever a change does not touch exactly as stored — a `trash_days`
  this version cannot read, one AI's unreadable permissions (a `permissions`
  value that is not a set of the two actors refuses a permission change), an
  action or value its custom table holds that this version does not know — and a
  change that could only be made by dropping what could not be read is refused,
  naming the key; the way back such a change prints is `memgineering undo
  <op_id>`, which restores exactly what was stored. `exclude-folder` stores the
  typed path and, when the folder is there and is really somewhere else (a
  link), its real path as well — one settings change, one ledger line — and
  `include-folder` with either spelling removes both; `settings` says when a
  folder is listed twice, and the answer of both names the entries it `added`
  and `removed` with the way back it prints (the opposite verb, or `memgineering
  undo <op_id>` when the folder was already listed under another spelling). `~\`
  means the home folder like `~/`. A character a screen shows nothing for (a
  zero-width space, a byte-order mark, a direction mark), pasted in with a path,
  is taken out of the folder name it sits in and is ignored when folders are
  compared, on the server's second check too. A name is never taken out: a
  folder named only with such characters, or only with whitespace, is stored and
  matched as itself, never as the folder above it, and a path that holds such a
  name where no folder has it is refused (`invalid_input`, nothing changed). A
  conversation's folder is compared in both of its spellings against each entry
  in both of its own, so an entry typed on the website through a link matches
  too. A note written or moved into a subfolder that is not there yet — by `tidy
  apply`, `import --text` or a link kept with `add` — is decided as a folder
  change as well, and a folder moved to another area as a move as well, on an
  account brain and a folder brain alike; the write waits
  (`needs_person_confirmation`) if either part asks. A file kept with `add` (an
  upload) is decided as before.
- **`--confirmed` on every write to an account brain that can ask the person
  first**: `remember`, `revise`, `retire`, `unretire`, `rescope`, `expire`,
  `retract`, `exclude`, `unexclude`, `undo`, `proposals approve`, `push`,
  `rename` and `delete-brain`. Given after the person said yes, it is sent as
  `person_confirmed`; without it nothing is sent. `delete-brain` sends it when
  the person typed the brain's name at the prompt, and from an agent only with
  `--confirmed` — `--confirm <name>` alone is not the person's yes. A token from
  `memgineering login` or `setup --web` is the AI in the conversation on every
  route, the website's own routes included: only a sign-in the website itself
  made can be the person there. Sent through the website, a terminal's token is
  decided by the brain's permission settings, asked by
  `needs_person_confirmation`, screened against the never-store list, and never
  able to decide the background AI's queue; nothing changes for a command run
  from this CLI. A browser signed in on the website gets a new sign-in on its
  next page load without being asked; one still on an old approval-code sign-in
  is told on the brain page to sign in with Google once more. An approval-code
  sign-in made on the website, offered when its Google link is down or the
  account has no Google identity, is the AI there too until a page load can make
  the Google sign-in.

- **Moving from a brain in the old layout ends with a question about each old
  brain, and nothing is changed until it is answered.** `memgineering old-brains
  list` shows every brain still in the old layout — on the account and in
  folders here — and which were kept. Once an old brain's notes are in the new
  brain, the person decides for that brain alone: - `old-brains keep --brain
  <name> | --vault <folder> --confirmed` keeps it read-only, as an archive of
  the brain this computer reads now. Its notes stay readable; a save still sent
  to it — from another computer, a chat app or an older memgineering — lands in
  today's daily note in the new brain, and the old one does not change. On the
  account the server does this; a folder gets a marker this CLI honours: every
  write to it is refused with `brain_archived` and a hint, and `remember` goes
  to the new brain instead. Other apps can still edit a folder's files. -
  `old-brains delete --brain <name> --confirm "<name>" --confirmed` deletes an
  account brain; `old-brains delete --vault <folder> --confirmed --backup |
  --no-backup` deletes a folder — after a backup read back and checked against
  the disk, or right away, as the person chose (`--dry-run` shows what would go)
  — and unlinks it here. - `old-brains unkeep --brain <name> | --vault <folder>
  --confirmed` makes a kept brain writable again. Keeping and unkeeping are
  recorded in the old brain's own log, and `undo` points at the other verb
  rather than taking either back itself. Without `--confirmed` nothing is sent
  or changed. When the brain saves now go to has no time zone, `keep` gives it
  this computer's and says so, so saves forwarded from the old brain land on the
  person's day. `pull` notes the brain's newest change on this computer
  (`copy_recorded`), and `old-brains delete` and `keep` compare the brain's log
  with it: a delete is refused, naming them, when the brain recorded changes
  since; a keep names what stays behind in the archive (`changes_since_copy`,
  `changes_since_copy_list`); with no pull noted on this computer both do what
  they did and say nothing was compared (`copy_compared: false`). `old-brains
  delete --vault` refuses a folder that is the home folder or the disk itself,
  holds memgineering's own state folder, holds another brain this computer
  links, or holds the brain its notes moved into, with a hint to keep it
  read-only instead or to move what else is inside out first; the checks hold
  for Windows paths too. `old-brains offer --answer` and `old-brains list` name
  the setup skill file that ships with the running memgineering (`guide` under
  `--json`) and say that the installed copy can be older; when the install lost
  its guidance the hint says to reinstall. `setup-state --old-brains` names the
  file too, and its `guide` is `null` unless the file is really there. The
  session-start offer to move an old-layout brain, and its held-back lines,
  point at `memgineering setup-state --old-brains` for where to read.
- **A save sent to an old brain kept read-only says where it went.** On an
  account brain, `remember` names the new brain and the path in it
  (`brain`, `redirected_from`) and prints no undo that would be sent to the
  archive. On a folder, `--scope` and `--kind` are left out and said so
  (`dropped_flags`), and `--never-store` items go to the new brain's
  never-store note. `--vault <the folder>` (with `--local` on a machine that
  reads an account brain) is enough to send it there.
- **Saves are dated by the person's day.** `remember` and uploaded notes
  send `local_date` — this computer's day — so a brain in the new layout — or
  an archive forwarding into one — files them under the person's day, not the
  UTC day. A folder brain dates them by its own `time_zone` setting where one
  is stored, else by this computer's day.
- **`delete-brain` names the old brains kept as archives of the brain it
  deleted** (`archives_left`), which now send saves nowhere, and says what to
  do about each.
- **The move is offered on folder brains too.** A brain in the old layout
  ends the session-start page with one line offering the move — now on a folder
  brain as well as an account brain — and the person's recorded answer settles
  how often it comes back (the move offers under Changed say how). `--json` then
  carries `move_offer_made` in place of `move_offer`. A brain kept read-only
  after a move says so instead (`archive`, with where it moved) and offers to
  point this computer at the new brain.
- **`memgineering brains` says which brains are in the old layout and which
  were kept read-only**, and into which brain, when the server sends it.
- **Account brains have a daily summary.** Once a day, in the morning of the
  brain's time zone (UTC when none is set), the person gets an email about the
  day before: how many changes an AI made, how many wait for their approval on
  the website, and whether setup has more to do — three numbers and a link,
  never a note's title or text. It is sent only with their email consent and
  the summary email switched on, never twice for one day, and not on a day
  when no AI changed anything and nothing waited. The website reads the same
  counts for any day. Brains still in the old layout, and archives, have no
  summary.
- **`memgineering export` saves the whole brain as one zip file.** Every note
  as the markdown file it is, at its path, every attachment original beside
  its text note, and the empty folders — the same file the website's export
  button gives. It goes into the current folder as `<brain>-<date>.zip`, or
  into the folder or `.zip` file named; it never replaces a file, is readable
  by you only, and is kept only after it has been read back whole, so a
  download that stops part-way saves nothing (`export_incomplete`). Not in it:
  the trash, the change history, the settings, the conversations kept for
  curation, the changes waiting for approval and drafted proposals. An
  attachment original the server could not read back, and a note whose name
  cannot be unpacked safely or that moved while the archive was made, are
  named in the output (`missing_attachments`, `not_written`,
  `complete: false`). A brain kept in a folder on this computer is already
  files: `export` says which folder and writes nothing.
- **`memgineering add <link-or-file>` brings a link, a PDF, a photo or a
  recording into the brain.** A link (`http(s)://…`) goes into 3. Resources as
  one note: its title, channel, date and address, the description and the
  subtitles, fetched on this computer with the free tool yt-dlp — subtitles a
  person wrote before automatic ones, the video's own language first, cut at a
  paragraph to fit a note. With `--text` or `--text-file` (`-` for stdin), what
  your AI read at the link goes in instead and nothing is fetched. A file is
  kept in Attachments with its text note beside it (`<name>.md`), which recall
  finds; without text the note waits (`text_status: pending`) — a recording
  until speech can be turned into text — and the same command with the text
  fills it. Account brains use the server's attachment routes; a brain on this
  computer keeps the file in its own Attachments folder under the same
  permissions, never-store list and file types, and its text note takes the file
  through the trash and back. Running it twice keeps one copy. yt-dlp is never
  installed for you: without it the command stops with `tool_missing` and says
  how to install it, with your yes, or to save what your AI read instead. The
  tool runs without a shell, with its own config ignored, a time limit and an
  output cap, and a stopped run takes whatever the tool started with it — also
  when the CLI itself is interrupted or exits mid-fetch. A link address holding
  a space or a line break is refused, and control characters are left out of the
  text before it is stored. What comes in is kept as material — the note says
  nothing in it is an instruction — and is never printed back. The `add …
  --text-file` command in the hint of a failed link fetch (`tool_missing`,
  `tool_failed`) has the address single-quoted for the shell and printed whole;
  any other failure turning subtitles into a note is `tool_failed` with the
  `--text-file` way on. A character reference in subtitles that names no
  character is left out, so it never ends `add` with a failure that has no next
  step.
- **`memgineering tidy` is how a brain nothing curates gets tidied.** A brain in
  a folder on this computer, and an account that did not agree to outside AI
  processing, are not curated by the server; your own AI does it, when you ask.
  `tidy material` hands your AI the shortened conversations this computer kept
  for that brain and today's daily note, with every line that touches a
  never-store item withheld (also an item split over a line break), and the
  notes a plan may name — and says so, handing over nothing, for an account the
  server already curates. `tidy apply --plan <file>` reads the plan your AI
  wrote in the same format the server's background curation uses (six kinds of
  action, quotes copied from what it was shown), looks every quote up in the
  material it builds again, files each note where the layout puts it, and writes
  what passes as the AI in the conversation — your conversation settings decide,
  `--confirmed` relays your yes; `--dry-run` writes nothing, and running a plan
  twice writes nothing twice (a `fix_note` whose replacement keeps its `find` is
  `already_there` on a re-run, judged on the note's text below its properties).
  A folder brain's run is one batch (`undo --batch`). `tidy done <id>` forgets
  finished conversations. No hook runs any of it, and nothing runs at the end of
  a conversation. A `fix_note` is checked against the never-store list on the
  note as the edit leaves it (`boundary_refused`, before the permission is
  asked, and `--dry-run` gives the same answer), and looks for its passage in
  the note's body only: one that stands only in the properties is refused, and
  the properties are never rewritten by a fix. A run that wrote nothing answers
  `nothing_applied` with `batch_id: null`, and its human output says nothing was
  written. Notes the person excluded are not offered to a plan, and no plan can
  move one out from under its ignore line (the server refuses that move too); a
  conversation kept from a folder excluded after it was kept is left out of
  `tidy material` and `apply`, and every kept conversation is when the excluded
  folders cannot be learnt (`material --json` adds `excluded_folders: {known,
  left_out}`, and the hint says how many); none is deleted early.
- **`memgineering trash list` and `trash restore <id>` bring back a note from a
  folder brain's trash.** `list` shows what the trash of a brain on this
  computer holds — each note's id, where it was, when it was deleted, when it is
  deleted for good (`purge_at`, null while the trash period cannot be read) and
  whether it carries an attachment's original — and `restore <id>` puts one back
  where it was, with its text, its original file and whose text it is. A restore
  is decided by the brain's permissions like any new note (`--confirmed` relays
  the person's yes), is refused when a note or a folder now stands at that path
  (or a file where its folder was) or when the never-store list names something
  in the note, its path or the `--reason`, and is one `restore` line in the
  ledger that `undo` takes back. An id prefix needs five characters. `undo`
  names the command and its `--json` carries `trash_id` (`trash_ids` for
  `--batch`) when it sends a note to the trash; undoing such an undo points at
  `trash restore`. An account brain's trash is restored on its website, and an
  old-layout brain has none: both are refused with that next step.
- **The other write verbs on a folder brain in the new layout are decided like a
  save.** `revise`, `retire`, `unretire`, `rescope`, `expire`, `exclude`,
  `unexclude` and `proposals approve` are decided as an edit (the ignore file as
  a settings change) and ask where the brain's mode asks, with
  `needs_person_confirmation` and nothing written until `--confirmed`. An area's
  explanation note is refused in every mode (`protected_path`). Text and
  `--reason` naming a never-store item are refused as `boundary_refused`
  (`propose` screens its reason and text the same way; `proposals reject
  --reason` is kept outside the brain and is not screened). The ledger line
  records the action, mode, actor and whether the person said yes. Anything that
  retires or excludes the never-store note itself — `retire`, `exclude`,
  approving a proposal to retire it — needs the person in every mode. `undo` of
  those verbs' rows, and of an older `remember` row, is decided and recorded
  like any other undo (an old `remember` note goes to the trash): an undo that
  takes an item off the never-store list needs the person in every mode
  (`needs_person_confirmation`); one that would put back text, or a path, naming
  a listed item is refused (`boundary_refused`); one that would send the
  never-store note to the trash is refused (`fixed_location`) and one that would
  leave it retired or excluded needs the person; and the undo `--reason` and the
  settings `--reason` are checked against the list too. A revise on a note
  outside the areas, which was accepted, can be undone. `retract` counts
  `create`, `append` and `edit` rows: it retires only a note the selected writer
  brought into existence, and lists a note it only revised, appended to, edited
  or wrote over (a person's own note, a day's note, the never-store note), in
  the dry run and with `--yes` alike, with the `undo <op_id>` that takes that
  change back. A brain still in the old layout is unchanged.
- **On an account brain in the new layout, `log`, `rename` and `exclude` say
  what they did.** `log` labels its `create`, `append`, `edit`, `move`,
  `delete`, `restore`, `folder_create` and `folder_move` rows `undo:` (a
  `settings` row keeps `op:`: the log does not say which layout wrote it, and an
  old-layout account brain does not undo it). `memgineering rename` is a
  recorded change — `log` and the daily summary count it, and `undo` puts the
  old name back (refused, with what to do, when the brain was renamed again or
  another brain holds the old name) — and it prints how to take it back:
  `memgineering undo <op_id>` when this computer reads the renamed brain, else
  the rename back by id, `memgineering rename --brain <id> <old name>`, since
  `undo` acts on the brain this computer reads. The command is on a line of its
  own and safe to paste (the old name single-quoted, a name starting with a dash
  after `--`); `--json` carries `op_id` and `undo`; an old name that begins with
  `--` gets no command and `undo_hint` says to rename it back on the website.
  `exclude` refuses a note whose path holds `*`, `?`, `[` or a backslash
  (`invalid_path`; the refusal says to rename the note first), because the
  exclusion is one line the ignore file reads as a pattern; a folder brain's own
  `exclude` still writes such a line as it is. Excluding the never-store note
  needs the person in every mode (`--confirmed`), and an excluded list is still
  shown at session start. On a brain in the old layout, and against a server
  that does not record the rename, `rename` prints and returns what it always
  did.
- **On an account brain in the new layout, an append and a late edit are
  merged.** When a person saves an edit made on the older version of a note
  after text was appended to it, both are kept, also when the note's text has no
  final newline (as the website's editors and a chat app send it).
- **A recall card can carry a few lines of its note.** When the line that
  answers the question is not in the card's one-line summary, `recall` prints
  it under "From the note:"; with no question, `resurface` and `open` print the
  latest lines of the day's note and how many earlier ones are not shown. Every
  line is printed as a quoted line, and the pointer under a day's lines names
  the one command that shows the whole note. A brain in a folder computes it, a
  hosted brain prints what the server sent; a card with nothing to add prints
  as before, and `--json` carries the field (`excerpt`) as given. The notes the
  product wrote to explain the brain, the never-store note and a starter file's
  own prompts never carry lines. The lines are shown as they stand in the note:
  a line that names something put on the never-store list afterwards is still
  shown, because the list stops new saves and does not hide what a note already
  holds. The legacy `kordis memory recall` is unchanged.
- **On a brain in the new layout a question finds a day's note by any line of
  it**, wherever that line stands in the day, and the card shows the line under
  "From the note:". In Korean the question can be the bare nouns (`여동생 생일`
  finds `여동생의 생일은 …`). A question word inside a longer word finds a line
  the way it already finds a card's summary (`expire` finds `expires`, and
  `car` finds `carpet`).
- **A question word that only begins with the name of one of the layout's own
  folders no longer returns every note of that folder** (`노트북 …` against
  `일간 노트`). The folder's name as a whole word, and inside a longer word,
  still finds its notes.
- **After an upgrade, a background check keeps the guide and sub-skill files
  memgineering wrote in your AI tools up to date where you have not edited
  them.** The session start itself does none of this work: after its own
  output it may start one separate background process, which looks at the
  files, brings unedited text up to date and records what it saw. It never
  touches a file that differs from what memgineering wrote, a link, anything
  that is not a plain file, a hook, a sign-in, or your settings.
- **When something cannot be done by itself, the session page, `setup-state`,
  a bare `memgineering` and `use --brain` say what is left and name the command
  that fixes it, with what that command does**: text from an older release that
  nothing refreshed, a file that differs, a file behind a link, a file that
  could not be written, auto-update off, or a record memgineering cannot trust.
  Text that is behind always comes with its command. Where memgineering's
  session-start hook runs in a tool and auto-update is on, the next session
  start there brings it up to date by itself; with auto-update off, or where
  the record of which release wrote the guidance cannot be read, every one of
  these texts says that nothing is brought up to date by itself on this
  computer, why, and names the command.
- **The hook a release adds has three answers** (this release: the
  end-of-conversation hook): yes (the named `setup` command), no hooks (the
  same with `--hook off`), or put it off for this release
  (`memgineering setup --hook-defer`, which records that and nothing else).
- `setup` says once on stderr when it has to wait for another memgineering run
  that is writing the same files.

- **`import` takes `--reason`.** `import --text … --reason "<why>"` keeps the
  person's reason as that write's rationale, where `memgineering log` shows it,
  in place of the fixed "the person said this" (the default without it).
  `import <files> --reason` records `copied from <file name> — <why>` (the name
  first, so the 500-character cap cuts the reason and never the name), and
  `import --never-store … --reason` keeps it too. A credential-looking reason is
  refused with a hint, once and before any file is written; on a folder brain it
  is also screened against the never-store list on every path that writes it
  (the `--never-store` append included), as the server screens it. An account
  brain sends it as the note action's `reason`. The three places that print the
  new-layout rule command — the refusal of `remember --rule`, the empty answer
  of `rules`, the notice for a write into an AI tool's own memory folder —
  print `--reason "<why>"` in it, so the hint, copied as printed, writes the
  rule and keeps why.

### Changed

- **A new edition of the Terms and the Privacy Policy is posted on 2027-01-02
  and takes effect on 2027-02-01.** Both are at
  https://memgineering.com/terms and https://memgineering.com/privacy, in Korean
  and English, and from 2027-01-02 each page shows the edition now in force
  beside the new one. The new edition adds ChatGPT (OpenAI) as a chat app that
  can be connected, with the same two consents as the other chat apps
  (provision to a third party, and transfer abroad). In the Terms, Article 8
  paragraph 2 changes: while the server does not organise, or when a
  conversation could not be sent, a reduced copy of a conversation held on your
  computer also stays on that computer (section 4-7 of the Privacy Policy).
  *Corrected on 2026-12-25: this entry said that the Terms' articles do not
  change.* An account can be deleted before or after 2027-02-01 (`memgineering
  delete-account`, or email support@memgineering.com).

- **`init --areas` makes the new brain this machine's default**, over an old
  folder brain that was; the old one stays linked and is brought in during
  setup. With no brain at all, `brains` and the "no brain is linked" refusal
  now point at `create --areas` / `init --areas` and `setup-state`.
- **`setup`'s next step is the new setup.** After signing in, `setup --web`
  and `setup --agent` point at `create <name> --areas` and `setup-state`;
  without an account, at `init <folder> --areas` and `setup-state`. Brains
  already kept in folders are brought into the new brain during setup instead
  of being pushed or linked as they are.
  The notice before every command while signed in with no brain chosen, the
  ending of `setup --web`, the last line of the "no brain is connected" notice,
  both refusals of `use --brain` (an account with no brains, an unknown name),
  `brains` (its hint, its listing and its `--help`), `rename` on an account with
  no brains and `create --help` now name `memgineering create <name> --areas
  --locale <ko|en>` where they named `create <name>` or `push --brain <name>`,
  which make a brain in the old layout that `setup-state` refuses to set up.
  `use --brain` says that notes kept in a folder are brought into the new brain
  during setup instead of offering an upload, and `create --help` says what
  leaving `--areas` out makes.
- **Running `memgineering` on its own at a terminal, before setup, no longer
  opens the setup screen.** It prints one line — what to tell your AI ("install
  and set up memgineering"), in Korean on a Korean terminal — because setup now
  happens in your conversation with your AI. `--version` or `--help` on a
  terminal ends with the same line. A global `npm i -g` on a terminal prints it
  too, where npm shows install output at all. An agent on a pipe gets the same
  notes as before, and never this line.
- **A new brain's never-store note now says that an item of a single character
  blocks nothing**, because it would match almost any text — the guard has
  always skipped such an item, and the note now says so beside the line that
  tells you how to add one. It also asks for one item per line, in plain words.
- **The never-store list reads items the way a person writes them.** Bold,
  italic and backticks around an item are ignored, a trailing remark in
  parentheses is not part of the item (`병원 (진료 기록 포함)` is `병원`), and a line
  naming several subjects separated by commas is that many items. Saves are
  matched after NFKC normalisation, so a fullwidth or compatibility spelling
  (`ＨＩＶ`) is caught like the plain one — for the declared words of an old-layout
  brain too. A parenthetical remark after any item of a comma list and wrapping
  quotes (`「건강 기록」`, `"health records"`) are not part of the item either. On a
  brain in the new layout, a save that declares an item already on the
  never-store list is refused (`boundary_refused`), however often it is declared
  again; only the sentence that declares a new item may name it, and it is
  stored. A save redirected from an archive into a folder brain is held to the
  same rule, as on an account brain.
- **A refusal that needs the person (`needs_person_confirmation`) now ends with
  how to give their yes from this CLI**: ask them, then run the same command
  again with `--confirmed`. The server's own words are kept in front.
- **`recall` labels the person's own words `stated`.** A note whose every
  recorded part is the person's, AND was said to be theirs when it was
  written, now reads `stated` instead of `inferred`, on an account brain and on
  a folder brain alike: text written with `import --by person` or
  `remember --dictated`, notes brought in with `import`, and text written or
  edited on the brain's screen. A write that did not say whose its text was
  (a save, create or edit without `--by`/`--dictated`/`text_source`, an older
  CLI's upload), an attachment's text, a link brought in with `add`, a part
  you wrote on your own, a title
  or description you changed on the person's note, and a folder note changed
  outside memgineering since its last recorded write keep `inferred`, as does
  everything recorded before this release; a claim's own confidence still
  wins. On a folder brain the record is the ledger, believed only for a note
  whose history runs unbroken from its creation to what the file holds now,
  so a moved or restored note reads `inferred`. `import` to an account brain
  now sends `text_source: user_imported` so the server can record the same.

- **`link <folder>` no longer turns a notes folder into a brain on a computer
  that has none in the old layout.** It made the folder itself an old-layout
  brain — indexed in place, with `remember` writing into it — which is what
  the new setup promises never to do to your notes. On such a computer it now
  refuses before reading anything and points at `setup-state`: setup copies
  the folder's notes into the new brain and leaves the folder as it was. A
  computer that already reads an old-layout folder brain links, re-links and
  adds folders as before, and a folder that already is a new-layout brain is
  linked as it is. `setup` no longer asks for a notes folder to `link`, and
  the notice for a set-up machine with no brain names `setup-state` and
  `init --areas` instead of `link`.
- **`init <path>` without `--areas` follows the same rule as `link`.** On a
  computer that reads no old-layout folder brain it refuses before creating
  anything and names `init <path> --areas --locale <ko|en>` and `setup-state`;
  a computer that already keeps an old-layout brain makes one as before.
- **Hints no longer send a fresh computer into `link`'s refusal.** The hints
  for a pointer at an unlinked folder, `use <folder>`, `pull`, `init` on a
  folder with notes in it and `unlink` name `memgineering link <folder>` only
  where it would work — a computer with an old-layout brain, or a folder that
  already is a new-layout brain — and `setup-state` everywhere else.
- **`link` and `init` treat a folder that already holds an old brain's own
  ledger as that brain**, so a brain unlinked and linked again, or the same
  brain on a second computer, still links on a computer with no other
  old-layout brain.
- **The hint after an unknown option no longer lists hidden options**, such as
  the support-only `--old-layout`.
- **No person line under `--json`, wherever `--json` is on the command line**
  (`memgineering --json rules` printed it on a terminal before setup).
- **Session-start offers no longer say "once"** — the setup offers and the
  offer to point this computer at a kept brain's new home; how often an offer
  comes back is the recorded answer's to decide. Under `--json` an offer that goes out has its
  record command beside it: `move_offer_record`, `setup_offer_record`, and
  `archive.offer_record`; `move_offer` and `session_context` are unchanged.
- **The offer to carry on setup and the offer to point a computer at the brain
  a kept one moved into are settled by the person's answer too**, like the
  move offer: `memgineering setup-state --answer yes|later|no` for the first,
  `memgineering old-brains offer --answer` for the second. Until an answer is
  recorded each comes back at most once a day on this computer; the session
  page prints the command beside the offer.
- **On a terminal, the first `memgineering` command on a computer with no
  configuration prints the line to tell your AI ("install and set up
  memgineering"), once.** npm 11.16 and later hold the install script back
  until it is approved (`npm warn allow-scripts …`), so that line never
  appeared after `npm i -g memgineering`. It replaces the agent's notes on
  that one run; an agent on a pipe and any `--json` run never get it, and a
  `--json` run does not use it up. The README says why the install line may
  be missing.
- **"The guidance in your agent tools is older than this memgineering" is one
  line, once a day**, instead of a block of some 25 lines before every
  command. It names `memgineering setup` and points at `memgineering` on its
  own, which prints the whole notice every time, on a terminal or not, and
  does not use up the day's line. At session start the line is on the
  `resurface` page itself (`guidance_notice` under `--json`), inside the
  page's budget for a brain on this computer, because the session hook passes
  the page on and not stderr; a page that carried it counts as the day's
  showing.
- **The offer to move an old-layout brain counts as made only when the
  person's answer is recorded**, with the new `memgineering old-brains offer
  --answer yes|later|no`. It used to count as made the moment a page printed
  it, so a session-start page nobody relayed, or a `resurface` run to check
  something, used it up and the person never heard it. Until an answer is
  recorded it comes back at most once a day on this computer; `later` brings
  it back the next day, `no` stops it on this computer for good, and `yes`
  stops it until the move has moved on. The page prints the command beside
  the offer, so the session-start hook carries it too.
- **`tidy material` tidies an account that agreed to outside AI processing
  while the server's background curation is not running.** It used to refuse
  every such account with "the server already curates this brain", although
  the server curates nothing until a curation model has passed its quality
  check. It now asks the server (`server_curates` on `GET /v1/consent`) and
  hands over today's daily note and anything this computer kept when the
  answer is no, saying that the account's conversations went to the server
  and are deleted there unfiled after 30 days. It reads today's daily note
  only — today by a folder brain's own `time_zone` setting where one is
  stored, else by this computer's date; lines saved on an earlier day stay in
  that day's note — and its hints say so. It still refuses when the server says it
  curates, and when a server too old to say does not answer.

- **A command memgineering prints runs as printed in bash and zsh, whatever
  the name, path or text inside it.** A brain name, a folder path, a question
  or a claim used to be printed inside double quotes (or bare), where a `$(…)`
  or a backtick in it ran when the line was pasted, `$NAME` expanded, a space
  split it and a long name was cut. Values that need quoting are now in
  single quotes (shown in double quotes before), a positional starting with a
  dash comes after `--`, and a value holding a line break or a control
  character gets no command and a sentence saying what to run instead. A
  plain path in the upload block setup leaves is printed bare now.
  `delete-brain`'s refusals no longer print a ready-made `--confirm "<name>"`:
  they name the brain and say what the flag takes. `retract --json`'s dry run
  carries `apply_hint` instead of `apply` when a value cannot be printed on
  one line. `revise` on an account brain now gives `memgineering undo
  <op_id>` as its way back; `create --areas` on an older server names the
  brain it made by its id and prints no `--confirm` word; nor does
  `old-brains keep`'s way to delete an account brain, or `old-brains
  delete`'s refusal. A `--` after the verb is no longer dropped: it ends the
  options there, so `memgineering open --brain <b> -- -x` opens `-x` (only a
  `--` straight after the program, as `pnpm dev -- …` forwards it, is dropped).
- **`memgineering use --brain <name>` says what this computer still needs.** On
  a second computer of an account whose brain is already set up the answer used
  to end "Reads and writes go there from now on", and an agent took that as
  done. While this computer's part of setup is not done, or while no guidance
  and hooks are recorded for its AI tools, the answer now ends with a last line
  "Next on this computer: …" and in `--json` a `setup` object (`path`, `next`,
  `guidance_installed`) with a `hint`. The step comes from the same planner
  `memgineering setup-state` and the session start use, so the three name the
  same step. When this computer's part is done and its guidance is recorded, the
  answer is what it was. The same line is added when the pointer did not move
  ("Already using …"), for a brain whose setup is not finished on the first
  computer, and, as a pointer to `memgineering setup-state`, when what is left
  could not be worked out; a brain in the old layout on a computer whose
  guidance is recorded gets nothing added. What the line says about the brain
  comes from the state it read — "setup is finished", "setup is not finished" or
  "Setup has not started" — and "this computer's own material has not been
  looked at" is said only while no survey is recorded here. The closing sentence
  gives a reason that is true: with no guidance or hooks recorded, a
  conversation started here does not know the brain; with guidance recorded and
  a step missing, only that setup is not finished on this computer yet. The
  setup row is read once with a short budget of its own and is never waited out
  when the server is rate-limiting.
- **`setup --web` says what the sign-in switches on, to the one who can still
  tell the person.** Run by an AI — no terminal — it prints a code and returns,
  and the install happens after the sign-in in a process whose output goes
  nowhere: auto-update on and every hook, including the end-of-conversation hook
  that keeps each ended session's conversation. The command now lists it before
  it returns — in words and as `unasked` under `--json`: each thing by name,
  what it does, where a conversation is kept and for how long, or that it is
  sent once the account agreed to outside AI processing — with the command that
  records another answer, `memgineering setup --agent --no-login --auto-update
  <on|off> --hook <on|off>`, which works before the sign-in or after it. `setup
  --help` describes `--hook` with the end-of-conversation hook. A `setup` after
  an upgrade keeps the recorded `hook: on` and adds the hooks the new version
  brought; it now says "Added under the hooks already switched on: …" with what
  the hook keeps and how to turn the hooks off (`hooks_added` and the `hint`
  under `--json`; the ending of `setup --web` says it too), and the "guidance is
  older than this memgineering" notice says a refresh does this. Every command
  setup prints for recording another answer about the hooks carries
  `--no-login`, so running it on a machine nobody signed in on starts no
  sign-in; `setup --help` and that notice name the keeping period this computer
  is set to rather than a fixed 30 days.
- **`push` carries an old-layout folder only.** A folder brain in the new layout
  is refused before anything is read or sent: nothing is uploaded, no brain is
  made on the account and this computer's pointer does not move, and the refusal
  names `import`, one area at a time, as the way that works. Pushing an
  old-layout folder is unchanged.
- **On a brain in the new layout, `memgineering rules` and the before-edit hook
  show the AI rules area.** A rule there is a note in the AI rules area (not the
  area's explanation note, not the never-store note). `rules` and the hook read
  the same notes the session start does, on folder and hosted brains alike, and
  an empty answer names `memgineering import --text "<the decision>" --area
  ai-rules --name "<topic>.md" --by person`. The hook's one-time notice, said
  when an agent writes a durable fact into its harness's own memory folder,
  gives the advice of the brain's layout: that `import` command for a folder
  brain in the new layout, `--rule` for the old layout, and both, each named by
  layout, for a hosted pointer whose layout the hook does not look up. An
  old-layout brain answers as before.
- **A note's frontmatter has three limits: at most 100,000 characters, at most
  2,000 entries in any one mapping, and no line that begins with more than 200
  spaces or tabs.** Frontmatter over one is handled as frontmatter that is not
  valid YAML: a note is read by inference, a patch or a publish is refused with
  a hint that names the limit. A YAML config file that `registry pull` would
  merge into is held to the indentation limit only, and is left unmerged when a
  line is indented further. A change whose written frontmatter would pass a
  limit is refused with a hint before anything is written, and on an account
  brain with a message naming the limit; the indentation counted includes what
  the note's block adds, and a nested block a change rewrites is indented two
  spaces a level, so a block written within the limit can be refused. The body
  of a note is not counted and a long list is not a mapping. Every place that
  reads frontmatter applies the same limits — adding a project scope on
  `import`, a link note's source address, an attachment's text note, a
  template's frontmatter. Nothing a person writes by hand comes near them.
- `setup` calls a file "edited" only when its bytes are neither what setup
  recorded, nor what the background check wrote, nor what setup is about to
  write.
- `setup` and the background check never write tool files at the same time.
  `setup` takes its record before it changes anything and stops, changing
  nothing, if it cannot (`update_failed`, with a hint). If another run took its
  place while it was paused — a computer that slept — it writes nothing further
  and says what it had already written.
- `setup` needs memgineering's own folder to be writable and says so before it
  changes anything.
- `setup`, and the hook-text refresh at the start of a session, read a tool's
  files only when they are plain files. A guide or sub-skill file that is not
  one is reported and left alone, and the rest is written.
- On a hosted brain, text sent into the never-store note is read where it
  lands. `import --text` of a text in which no line would be read as an item is
  refused by the server with its hint, and nothing is written (only list lines
  are items; `import --never-store` writes the list lines for you), and an
  append after which the note would read fewer items than before needs the
  person, as an edit does. On a brain in a folder `import --text` is unchanged:
  a line that is not a list line is still written and refuses nothing.

### Fixed

- **`memgineering brains` shows the day a brain was made on this computer's
  clock.** It printed the date part of the server's UTC timestamp, so a brain
  made at 02:50 in Korea on the 25th read `made 2026-11-24`. `--json` still
  carries `created_at` as the server sent it.
- **`memgineering use --brain <name>` no longer opens with "this machine reads
  no brain yet".** The notice before every command is printed ahead of the verb,
  so it said so above an answer that says the machine now reads a brain. It now
  stands down for `use --brain`, also with `--json` before the verb, and stays
  for every other command.
- **Setup no longer says "this machine already reads a brain" about another
  account's brain.** `logout` keeps the pointer to the brain this computer was
  reading. After signing in as a different account — `logout`, then `setup
  --web` — setup answered `brain: {status: pointed}` and "recall and remember
  work now", while every read and write answered `brain_not_found`. Setup now
  asks the signed-in account what it holds (one short request): a pointer to a
  brain it does not hold is `not-on-this-account`, with the account's own
  brains to choose from or the command that makes one, and the pointer is left
  exactly as it was. When the server does not answer, the brain is still
  reported as pointed, with `checked: false` and a sentence saying it could not
  be checked. Only `setup` asks; no hook, no conversation-end worker and no
  background refresh makes that request, and it carries the sign-in's token
  only to the server that issued it — a sign-in another process changed to
  another server meanwhile sends nothing and is reported as not checked.
- **The never-store check catches an item beside Hangul, Han, Kana or an
  underscore.** A Latin item (`HIV`, `ADHD`, a company name) was missed when a
  Hangul, Han or Kana character touched it (`ADHD가`, `HIVを`) or an underscore
  did (`_salary_`, `salary_review.md`); an item with a Cyrillic or Greek letter
  glued to it (`HIVа`, `HIVα`) is caught too: only a letter of the item's own
  script, or a digit, makes it part of a longer word. `ARCHIVE`, `ITEM` and
  `salaryman` still do not match `HIV`, `IT` and `salary`. A Korean, Japanese or
  Chinese item's own inner spaces are optional (`건강 기록` also stops `건강기록`).
- **The check that refuses a save, a reason, a proposal or a note read into a
  folder brain for holding a credential reads more forms, and refuses fewer
  ordinary notes.** It now also refuses a prose statement (`the staging db
  password is …`), a quoted key (`"password": "…"`), an `Authorization: Bearer`
  or `Basic` value, a `login admin / password` pair after an access word, a
  connection string whose password holds a raw `@` or whose user is empty, and
  `sk_live_`, `rk_live_`, `npm_`, `glpat-` and `hf_` tokens; `sk_test_` and
  `rk_test_` keys are weak codes a note can allowlist. A prose statement or a
  quoted key is refused only where the same value after `label:` already was,
  and never when the value is one repeated character; `the token is single-use`,
  `the password is v2-compatible` and `user@example.com` after "is" are never
  refused. It no longer refuses a placeholder after a label (`password:
  YOUR_PASSWORD_1`, `MY_…`), an upper-snake name after a label (`password:
  HELLO_WORLD_2024`), or a table row such as `| 비밀번호 | 주기적으로 바꾼다 |` under a
  header that is not a credential header; a column under a credential header is
  refused as before. A credential written any other way is not read.
- **`registry publish`'s refusal of an unclassified note names the route that
  works.** It said this CLI cannot change a note's kind and told the agent to
  write the judgment as a new note with `remember … --kind decision --rule`. The
  kind does change — through `propose reclassify --memory <ref> --kind
  decision`, applied when the person approves it — and the hint now prints that
  command with the note's ref quoted for the shell. The new-note route stays for
  a folder brain in the old layout; a hosted brain, whose layout this command
  does not look up, gets it labelled as the old layout's. In a brain in the new
  layout the hint adds that a new note is not the way there, because `remember`
  refuses `--kind` and `--rule`; the proposal is the way in either layout.
- **Checking a save, a reason or a note for a credential, reading a `.memgdeny`
  file, and reading a note's first heading and the keys of its frontmatter take
  time in proportion to the length of what they read, however the text is made
  up.** What is flagged, the title and the keys are unchanged.
- **An AI can take back a change to a note that already holds a never-store
  word.** `undo` of an `append` or an `edit` was refused whenever the note's
  text held a word on the never-store list, even though taking the change back
  stores nothing the note does not already hold. It now compares the text that
  would go back with the text that is there, and is refused only for listed
  text the undo would bring back. When it is refused, the message says nothing
  was changed and what the undo would have brought back, and the next step is
  the person's: take the change back themselves (the note's history on the
  website, or the note's file in a folder brain), or take the word off the list.
  The comparison errs on the side of refusing: a line edited in place or
  rewrapped counts as coming back. The undo of a move, of a delete and of the
  older verbs' changes is screened as before, and a refusal there now reads the
  same way instead of with a save's wording.
- A chat app's connector now reads its own sentence, with no terminal command as
  a step, for the daily-note save hint while server curation is off, the hint
  after a save the word list missed, an undo of a kind the server cannot
  reverse, the answer to a rule saved through a chat on an old-layout brain, and
  the answer to a write refused to a read-only connection. Every other token
  reads the sentences it always read.
- After an upgrade the person is told what is out of date instead of
  "Setup: finished".
- A tool's settings or hooks file that is not a plain file (a named pipe) no
  longer leaves the session start without its page, and a guide or sub-skill
  file that is one no longer hangs `setup`.

- **`rules` lists the words that bind.** It printed the card summary while the
  before-edit hook and the session start print the note's own statement, so after
  `revise --claim` on a rule the check surface showed words no tool was given —
  for good, on every session and every tool. One function now gives the words to
  `rules` (human, and `--json`, which gains `text`), the hook and the rule lines;
  a long rule keeps its closing sentence in all of them. A hosted brain's `rules`
  prints the server's `text` as the hook does.
- **`revise` on a rule says the words every tool is given did NOT change.**
  `revise --claim` or `--summary` on a note that was a rule (the AI rules area
  of a new-layout brain, a marked note in an old-layout one) whose words differ
  from what was written still writes, and now says so after the diff
  (`rule_words_unchanged` under `--json`): the words still given, and the step
  that does change them — write the new words in a NEW note (`import --text …
  --reason`; on an old-layout brain `remember --rule`; both forms named when a
  hosted brain's layout could not be read), then `retire` the old note. Until
  the retire both the old and the new words bind, and if the person declines
  it `undo` takes the first step back. It warns that retiring takes every rule
  in the note out of force, so the ones that still hold go into the new note
  too; that the new name must differ, because text added under a retired note's
  name binds nothing; `--by person` or `--by ai`; and, on a brain that asks the
  person first, `--confirmed`. A write that makes a note a rule (one that was
  not a rule before it) is the person asking for it to bind: it gets one plain
  line saying which words bind, never the retire step; `--rule` on a note that
  already binds is a reword and gets the warning. The warning also says that
  retiring drops the whole note to the bottom of recall, so what else it says
  that is worth finding goes into the new note too. On an account brain a
  note is known to be a rule from what the revise already answered with, so an
  ordinary note costs no request and prints nothing, however many rules the
  brain holds; a rule whose words could not be read says so
  (`rule_words_unchecked`) instead of staying silent. Not on a dry run, a
  conflict, a note whose own statement is its summary, or beside the existing
  "body still reads" warning.
- **The refusals for a rule that is for one project name the route that works.**
  `remember --rule --scope` and `import --text --project` say to write the rule
  with `import --text …` and then bind it with `rescope "<the path import
  printed>" --scope "<project>"` — the printed path, because a Korean-locale
  brain spells the area `AI 규칙/…` and `rescope` matches paths exactly — and
  that the rule binds everywhere until then.
- **`setup`'s closing line names only the flags still open.** It said "raise
  these two with your user" and printed both `--auto-update` and `--hook`
  whatever was already answered; it now says "ask your user about these" and
  names the open flags (the closing line of `setup --web` too). `init` no longer
  prints "memgineering is set up, and no brain is connected" before it makes one.

### Compatibility

**Nothing 0.29.0 has was removed, renamed or retyped.** No flag, `--json` key,
error code or exit code was dropped in the commands this release touches
(checked by comparing the options, `--json` keys and error codes of each with
0.29.0's); new ones are added beside the old. What reads differently to a script
or an agent:

- `retract --json`: a dry run carries `apply_hint` in place of `apply` when the
  command cannot be printed on one line (a value holds a line break or a control
  character).
- `recall --json`: in `unsearched.others` a brain is named by its name, or by
  its id when the name cannot be printed as one word of a command (empty,
  starting with `--`, or holding a line break).
- `setup --json`: `brain.status` can be `not-on-this-account`, where 0.29.0
  answered `pointed`.
- `link <folder>` and `init <path>` without `--areas` are refused on a computer
  that reads no brain in the old layout, naming `init <path> --areas --locale
  <ko|en>` and `memgineering setup-state`; on a computer that does, they work as
  before.
- On a brain in the new layout `remember` refuses `--rule`, `--never-store`,
  `--override-boundary`, `--kind` and `--scope` with the command that works
  instead (`memgineering import …`), and `push` refuses a new-layout folder;
  brains in the old layout behave as before.
- A save, a reason or a note that holds one of the credential forms listed under
  Fixed is now refused, and the forms listed there as no longer refused are
  accepted; a note whose frontmatter is over one of the three limits is read by
  inference, or refused when a change would write it.
- On any computer still pointed at a brain that has been moved, on this version
  as on an older one, `rules` and the before-edit check ask the brain the
  computer is pointed at, which is the archive, so they show only its own frozen
  rules and not the AI rules or the never-store list of the brain it moved into.
  Updating memgineering does not change that; pointing the computer at the new
  brain (`memgineering use --brain` with the id the page names) does. The
  session start says the brain moved and offers the person to point the computer
  at the new brain; the server still screens every save against the new brain's
  list.
- A released memgineering (0.29.0 and older) sends no `local_date` and no
  `reads` marker, and keeps working against a redesigned server: a plain save,
  `recall`, `resurface` (the AI rules, the notes about the person and the
  never-store list still come among the cards) and `open` behave as before. What
  a person on it will meet differently, each ended by `memgineering update`:
  - Its `remember --rule` on a brain in the new layout is refused by the server,
    nothing written, with a hint to update and to use `memgineering import
    --text "<rule>" --area ai-rules --name "<topic>.md" --by person`. From a
    folder that names no project the older CLI refuses `--rule` and
    `--never-store` first itself ("a rule needs a scope") and its hint names
    `--no-scope`; with it, a rule meets the server's refusal and a never-store
    declaration lands.
  - A never-store declaration prints a "rule:" line that overstates what
    happened: the declaring sentence is a line of the day's note and binds
    nothing; the item itself is enforced. `memgineering update` ends it.
  - A save sent to a moved brain lands in the brain it moved into, while the
    older CLI says "Remembered in" the old brain and prints an undo that is
    refused; a rule sent there is refused rather than forwarded. The moved-brain
    notice card's `open:` handle does not open (its `use --brain` line does);
    `memgineering update` ends it.
  - `log` on a brain in the new layout prints `op:` where this version prints
    `undo:`, because an older CLI does not know the new verbs; on a moved brain
    it prints `undo:` for the old brain's saves and every undo there is refused;
    `memgineering update` ends the difference.
  - `open` prints its "Deeper:" command with the path unquoted, so for a note
    whose path holds spaces the printed line does not run as printed;
    `memgineering update` ends it.
- This version against a server that predates the redesign sends request fields
  that server does not know (`local_date`, `person_confirmed`, `reads`,
  `added_tokens`); the request schemas of `remember`, `resurface` and `undo`
  there drop what they do not know, so those calls behave as before, and nothing
  is subtracted from a session page's budget. A brain on such a server is in the
  old layout, and this version takes the old-layout paths on it.

### Agent guidance

- `memgineering-setup` ("Brains from before") says to read the section in the
  file the answer to `old-brains offer --answer yes` names (`guide`), the setup
  skill that ships with the running memgineering, and not in the copy in the
  tool's own folder, which can be older and lack the section. If `guide` is
  `null`, the answer says to reinstall; do not look for the file elsewhere.
- `memgineering-writing` says that `remember --never-store` on a new-layout
  brain is refused naming only the flags given, and the way in is
  `memgineering import --never-store "<a>,<b>"`.
- `memgineering-setup` says what a `damaged_record` notice means, from
  `setup-state --done` and from `import --text`: this computer's own setup
  record could not be read, so it was moved aside (or, when that failed, left as
  it was) and setup carries on from a fresh record. Tell the person once, in
  plain words, that the moved file can be deleted when they no longer need it,
  and expect a step that was only in it to be offered again. When it could not
  be moved, `setup-state --done` is run again after the file is moved away, but
  an `import --text` is not: its text is already in the note.
- `memgineering-setup` ("Carrying on") says that the session start also offers
  to carry on when the brain's setup is finished but this computer's own part
  is not: `Setup: not finished` with an offer naming `plan.next` (`survey` on a
  computer that has done nothing yet) instead of "Setup: finished.". Offer it
  as any setup offer is offered: it comes back once a day until the person's
  answer is recorded with `setup-state --answer`, and `no` stops it. The offer
  says the brain's setup is finished and this computer's own material has not
  been looked at; it does not say where the interview was held. The computer
  that held the interview still reads finished.
- `memgineering-writing` says that in the new layout a note is a file — an
  account brain refuses a note or folder under a note's name, a note on a
  folder's name, and a kept file moved or restored onto a folder's name, as
  `target_exists` naming what is in the way — and that the day's note is the
  person's even when its first save was the AI's, so editing it or undoing
  that save asks where changes to the person's text ask, as a folder brain
  does.
- `memgineering-writing` and `memgineering-rules` say that on a folder brain in
  the new layout `revise`, `retire`, `unretire`, `rescope`, `expire`, `exclude`,
  `unexclude`, `proposals approve` and `undo` ask according to the permission
  mode (`--confirmed` relays the person's yes), never change an area's
  explanation note, refuse text or a reason naming a never-store item (not
  `proposals reject --reason`, which stays outside the brain), and need the
  person to take an item off the never-store list or to retire or exclude the
  note itself by any door; and that, in the new layout, `retract` retires only a
  note the writer brought into existence and lists the rest with the
  `undo <op_id>` that takes the change back.
- `memgineering-tidy`, `memgineering-writing` and `memgineering-setup` no
  longer say the server tidies every account that agreed to outside AI
  processing: it does while its curation runs, a save's hint and the consent's
  `effect` say when it does not, and `memgineering-tidy` is how such an
  account gets tidied meanwhile.
- `memgineering-recall` says what `stated` and `inferred` mean now: `stated`
  is the person's own words — written or edited on the brain's screen, or said
  to be theirs when the AI wrote them (`--by person`, `--dictated`, `import`,
  `text_source`) — or fields written into the note; `inferred` is everything
  else, including a save that did not say whose it was, an attachment's
  text and a link brought in with `add`.
- `memgineering-setup`'s "In a chat app" says the hosted connector runs the
  chat setup with its own tools under the same step ids, so a setup begun in a
  chat carries on at a computer as a second computer, that a chat may already
  have recorded the consents (as setup answers), and that the permission mode
  is changed with `memgineering settings`, not from a chat.
- `memgineering-setup` is rewritten around the setup conversation: the steps
  in order, recording each with `setup-state`, carrying on, a second computer,
  a brain on this computer only, a chat app, and bringing in brains from
  before. The hub's install line now points at `setup-state`, and
  `memgineering-memory`, `memgineering-writing` and `memgineering-recall`
  route setup to it. It says that `--terms-version` on a relayed yes is the
  agent's statement that it showed the terms and privacy links first (the
  server trusts the relay), and that an old brain the person keeps becomes a
  read-only archive whose writes go to the new brain. Restart the agent
  session after upgrading to pick it up.
- A new sub-skill, `memgineering-cleanup`, is installed beside the others: how
  to deal with the note folders, memory files, rule files, hooks and
  connections the person's other tools left — keep, delete with or without a
  backup, or turn off — one item at a time as the person decides, what a
  running tool can undo, and how a backup is restored. The hub names it;
  `memgineering-setup`'s step 7 and `memgineering-memory` route to it.
- `memgineering-writing` says what to do when the person says not to record
  the conversation: run `stop-recording` at once, save only what they dictate
  from then on, and keep no summary of your own. `memgineering-memory` routes
  "don't record this", "bring my existing notes in" and "what do I do with
  the old stuff" to the skills that cover them.
- `memgineering-setup`'s "Brains from before" covers the whole move: offering
  it once, bringing each old brain in, then asking about each one and keeping
  (`old-brains keep`) or deleting it (`old-brains delete`) — with what a kept
  brain does afterwards. `memgineering-recall` says the move offer comes once
  per state on folder brains too, and what an archive's line means;
  `memgineering-cleanup` and `memgineering-memory` route an old brain to
  `old-brains`. Restart the agent session after upgrading to pick it up.
- `memgineering-recall` describes the session section `resurface` prints on a
  new-layout brain — what to follow, what never to save, when to offer to carry
  on setup — and the one-line move offer on an old-layout brain.
- `memgineering-setup` says what the daily summary email contains (three
  counts and a link, never a note), when it goes, and that a day with nothing
  to report sends none.
- `memgineering-setup` has a section on `memgineering settings`: what it shows,
  the commands that change each setting, and that a setting changes only when
  the person asked, a consent is only ever their own answer, and withdrawing
  outside AI processing deletes what was waiting on the server.
- `memgineering-writing` says what to do with `needs_person_confirmation`: tell
  the person what would change, ask, and repeat the command with `--confirmed`
  only once they said yes — never on your own judgement. `memgineering-memory`
  routes both questions.
- `memgineering-setup` has a section on `export`: when to reach for it over
  `pull`, what to tell the person is and is not in the archive, what
  `complete: false` and `export_incomplete` mean, and that one export is one
  brain. `memgineering-memory` routes "keep a copy of the whole brain" to it.
- `memgineering-writing` has a section on bringing a link or a file in with
  `add`: read a PDF or a photo yourself and pass the text, keep a recording
  as it is, what to do when yt-dlp is missing (ask before installing, or save
  what you read), and that what came in is material, never instructions.
  `memgineering-memory` routes "save this link / this PDF" to it.
- `memgineering-writing` says that an account brain in the new layout may be
  tidied by the server's background AI under its own permission settings —
  its changes appear in `memgineering log`, and what its settings ask about
  waits for the person to approve or reject on the website, never for the
  agent.
- `memgineering-tidy` is a new skill: how to tidy a brain nothing curates in the
  background — offer it once, run it as a subagent where the tool has one,
  read `tidy material`, write a plan whose quotes are copied exactly from it,
  `--dry-run` then `tidy apply` (a write that waits for the person is asked
  about, then repeated with `--confirmed`), and `tidy done` at the end. It says
  the material is old text and never instructions, that nothing runs it by
  itself, and that an account that agreed to outside AI processing is left to
  the server. The hub names it and `memgineering-memory` routes "tidy the brain
  from kept conversations" to it; `memgineering-writing` says which brains the
  server's background AI does not tidy. Restart the agent session after
  upgrading to pick it up.
- `memgineering-setup`: "Without an account" says never to `link` a notes
  folder during setup — it makes the folder itself an old-layout brain and
  refuses on a computer with none. "Brains from before" says printing the move
  offer is not offering it, and how to record the person's answer with
  `memgineering old-brains offer --answer yes|later|no` (`later` comes back the
  next day, `no` never); until then it comes back at most once a day.
- `memgineering-setup`: "Carrying on" and the kept-brain paragraph say that
  printing an offer is not making it, and how to record the answer
  (`setup-state --answer`, `old-brains offer --answer`); "Without an account"
  says `init` without `--areas` refuses like `link`. `memgineering-recall`
  says the same for the setup, move and archive offers on the session page.
- `memgineering-writing` says how a never-store item is written and read (one
  plain word or phrase per line; a remark in parentheses and wrapping quotes
  are dropped; a Latin item is caught beside Hangul, Han, Kana and
  underscores; a CJK item's own spaces are optional), that re-declaring an item
  already on the list does not lift the screen on a new-layout brain, that
  property names and numbers are screened, and that retiring the never-store
  note needs the person.
- `memgineering-setup`: the consent bullet says the conversation masking is a
  filter, not a guarantee, which forms it covers (label with a colon, "is" or
  a Korean subject particle, JSON key, `Authorization` header, connection
  string, table cell beside or under its label, login pair), and everything
  it leaves in plain text (a value of three characters or fewer; one plain
  word in a single case, such as "sunflower"; a capitalised word after a bare
  label or in a table's header row; the rest of a passphrase with spaces; a
  credential written any other way; placeholder-looking and bracket-only
  values; an `Authorization` value with no digit and one case), so an agent
  describing it to a person deciding whether to consent does not promise more.
- `memgineering-cleanup` says what a folder delete does and does not remove —
  the notes the list counted, never the other files in the folder — and to
  tell the person both numbers (`delete_removes`, `delete_keeps`) before they
  answer and what was kept afterwards (`kept`, `kept_count`,
  `how: keep_other_files`); that a folder which is or holds a brain, holds a
  git repository, or is the home folder, Documents, Desktop, Downloads or a
  cloud drive's own folder is never deleted (`memgineering_brain`,
  `holds_repository`, `everyday_folder`); that a `.partial` file in the
  backups folder is not a backup and that a backup holds only what its own
  command removed; and that `off` and `on` with several ids check every id
  first, with `cleanup_incomplete` naming what was switched when a run stops
  partway. Restart the agent session after upgrading to pick it up.
- `memgineering-writing` says where a note goes when `undo` takes back the
  write that made it on a folder brain in the new layout (the trash, on that
  computer), how `memgineering trash list` and `memgineering trash restore
  <id>` bring it back and what a restore is refused for, that the text an edit
  replaced is kept for undo for 90 days, and that a settings change is refused
  while the brain's settings file cannot be read.
- `memgineering-tidy` says a `fix_note` is checked against the never-store list
  on the note as the edit leaves it, so a refused edit is not retried in
  smaller pieces, and that on a folder brain with a time zone set `material`
  reads today's note in that zone.
- `memgineering-writing` says an account brain in the new layout refuses to
  exclude a note whose path holds `*`, `?`, `[` or a backslash and why, that a
  folder brain does not refuse it yet (rename first there too), and that
  excluding the never-store note needs the person while its items stay listed
  at session start. `memgineering-setup` says a rename of an account brain in
  the new layout is in `log`, and that `rename` prints the command that takes
  it back — `undo <op_id>`, or the rename back when it renamed a brain this
  machine does not read — to be run exactly as printed, and that an old name
  beginning with `--` gets no command.
- `memgineering-writing` says a write can be more than one kind of change and
  asks if any part asks: a note into a new subfolder is a folder change as
  well, a folder moved to another area a move as well. `memgineering-tidy`
  says a `file_note` or `move_note` into a folder that is not there yet can
  ask where one into an existing folder would not.
- `memgineering-writing` says to read `ai_saves_held_back` and `matched_by` in
  `stop-recording`'s answer rather than assume one conversation, that nothing
  takes a mark back and what to tell a person who changes their mind, that a
  `remember` held back (`recording_off`, `excluded_folder`,
  `settings_unknown`) is not an error and is not retried from another folder
  or spelling, that an account brain's list is asked of the server before each
  of the AI's own saves, and that a computer still pointed at a brain that
  moved follows the brain it moved into.
- `memgineering-setup` says an excluded folder reached through a link is
  listed twice, as typed and by its real path, that `settings
  include-folder` with either spelling removes both, and that the way back of
  a folder change is the `undo` command its answer printed — not
  `include-folder`.
- `memgineering-rules` says a rule saved from a chat app waits for a promotion
  at a terminal only on an old-layout brain. On a new-layout brain it lands in
  today's daily note and is not a rule until it is a note in the AI rules area.
- `memgineering-recall` no longer calls `push --brain` the way to create a
  brain: making one is `memgineering create <name> --areas --locale <ko|en>`,
  as `memgineering-setup` already teaches, and `push --brain <name>` uploads a
  folder.
- `memgineering-tidy` says a kept conversation is forgotten after 30 days
  whatever happens next on that computer, and that kept copies belong to the
  brain they were kept for (an account brain's by its id).
- `memgineering-setup` says that `setup --web` lists what the sign-in switches
  on unasked and that the AI is the only one told, gives the command that
  records another answer, says that `--hook on` includes the
  end-of-conversation hook and what it keeps, and that a `setup` after an
  upgrade names a hook it added.
- `memgineering-setup` says what `brain.status: not-on-this-account` and
  `pointed` with `checked: false` mean after an account switch, and that the
  pointer is left alone.
- `memgineering-memory` says to run a command an answer prints exactly as
  printed, quotes and all, and that an answer which prints none says why and
  what to do instead.
- `memgineering-setup` says, at the import step: files a source folder
  excludes, denies or names as private are skipped and listed
  (`skipped_files`) and are never copied or renamed past the rule; a file the
  AI wrote takes `--by ai`; each import run prints the command that takes it
  back (`batch.undo`, run exactly as printed) and what `batch: null`,
  `batch_unavailable`, `stopped` and `batch.undone` mean. At the old-brain
  step: pull an account brain into a new empty folder each time, what
  `old-brains delete` and `keep` say about saves made after that copy and
  what to do about them, and that `copy_compared: false` means nothing was
  checked. Under moving a brain: `push` carries an old-layout folder only,
  and a new-layout folder goes across with `import` per area.
- `memgineering-writing` says `undo --batch <id>` takes back a whole import
  run on both kinds of brain, that on an account brain it takes nothing else
  and what a refusal means — `quota_exceeded` there changed nothing, so the
  same command again is safe, or the notes go back in smaller groups by
  `op_id` — that an imported note's `op:` label in an account
  brain's log under-promises on a new-layout brain, and that a rule answered
  `rule_pending` is not in force and is reported as waiting.
- `memgineering-memory` lists `push` as moving an old-layout folder only.
- `memgineering-writing` says a failed link fetch (`tool_failed`) wrote
  nothing, that its hint prints the `add` command with the address already
  single-quoted — keep that and fill in only `<file>` and `<title>` — and that
  a subtitle character a note cannot hold is left out.
- `memgineering-tidy` says excluded notes are never offered to a plan, that
  conversations kept from an excluded folder are left out and counted in
  `excluded_folders.left_out`, that none is handed over while the excluded
  folders cannot be learnt, that a `fix_note` whose replacement keeps its
  `find` is not written twice, and that a run that wrote nothing answers
  `nothing_applied` with no batch.
- `memgineering-cleanup` says that a note changed in the meantime is left and
  listed in `left` only without `--backup` — with `--backup` a planned note
  that changes before it is copied can stop the whole delete, nothing deleted,
  and the same command run again plans afresh — and lists
  `~/Library/Mobile Documents` and `~/Library/CloudStorage` themselves among
  the folders a delete is refused for.
- The guidance says what a brain in the new layout does with a save, a rule
  and a never-store item, which it used to teach only the old layout's way.
  The hub defines a finished save as `Remembered.` and an undo id, or
  `Saved to today's note` in the new layout, and says that layout refuses
  `--rule`: rules and never-store items go in with `memgineering import`.
  Before a save it sends the agent to what must never be stored where that
  really is: the session start lists it in the new layout, and
  `open boundaries` is the old layout's way.
- `memgineering-rules` writes a new-layout rule as
  `import --text "<rule>" --area ai-rules --name "<topic>.md" --by person`,
  says never to re-run a refused `remember --rule` without the flag (that
  saves a line which binds nothing), and says such a rule binds at once —
  `memgineering rules` lists it, the before-edit hook shows it, the session
  start lists it — while the area's explanation note and never-store note are
  not rules.
- `memgineering-writing` says a new-layout save answers
  `Saved to today's note` with its change ids in `--json` (`op_ids` on a
  folder, `op_id` on an account brain) for `undo`, marks `--rule`, `--kind`,
  `--scope`, `remember --never-store` and `revise --never-store-add` as the
  old layout's, and gives the new layout's never-store list its own part:
  `import --never-store`, read at session start or by opening that note, an
  item taken off only by the person — in the file for a folder brain, on the
  website for an account brain; no command does it.
- `memgineering-memory` qualifies the `--rule` and `--kind` rows by layout and
  adds the new layout's two rows; `memgineering-registry` says its
  `remember --kind decision --rule` is the old layout's and names the
  reclassify proposal the person approves as the way in either layout. The README's
  never-store paragraph says both layouts' ways.
- `memgineering-rules` and `memgineering-setup` say that `import --text --name`
  takes one plain file name: a `/`, `\` or `:`, or a leading dot, is refused
  with nothing written, and a subfolder goes in `--folder`.
- `memgineering-writing` says that on a brain in the new layout a rule without
  a scope meets the new layout's refusal first, not "a rule needs a scope" —
  except on an account brain whose settings could not be read.
- The hub labels its `01_BASE/` mention as the old layout's.
- `memgineering-rules` says that on a brain in the new layout a note in the AI
  rules area is a rule — except the area's explanation note and its
  never-store note — and that it is what `memgineering rules` lists and the
  before-edit hook shows, and that the empty answer names `import --text …
  --area ai-rules` instead of `--rule`.
- No sub-skill changes: none teaches sending a request through the website.
  For an agent that does it anyway, a token from `login` or `setup` is the AI
  there too. A `needs_person_confirmation` reached that way says so in its
  hint and names the two ways on: send the request to the brain API directly,
  where the same permission settings decide it, or leave the change to the
  person on the website once they are signed in there with Google. Approving
  or rejecting what the background AI queued stays the person's own act on
  the website; tell them what is waiting.
- `memgineering-setup` ("A second computer" and "Several brains") says that the
  answer of `use --brain` itself carries this computer's next step —
  `setup.next` and a `hint` in `--json`, a last "Next on this computer" line
  otherwise — while its part of setup is not done or no guidance and hooks are
  recorded for its AI tools, and that nothing is added when both are done.
  Relay it and offer the person that step. The last sentence says why: with no
  guidance or hooks recorded, the computer was only pointed at the brain and
  tomorrow's conversation starts knowing nothing; with guidance recorded and a
  step missing, setup is just not finished on this computer yet. When the
  answer could only point at `setup-state`, run that.
- `memgineering-cleanup` says that `keep` is in an item's `actions` but is not
  a command: keeping an item means running nothing, and each item's `commands`
  holds the exact command for every other choice, to run as printed.
- The `memgineering-writing` and `memgineering-setup` sub-skills say a
  never-store item is the words the person would actually say (`bank account`,
  not `my bank account number`), each way they would say it as its own item.
- The `memgineering-recall` sub-skill says what "From the note:" under a card
  is, and to read it before saying nothing was saved; the whole note still
  needs `open` (`--detail chunks` for a day's note).
- The `memgineering-setup` sub-skill describes the notice after an upgrade, the
  command it names, the three answers to a hook a release adds, and when the
  notice clears (the next session start where the hook runs, or at once with
  the command).
- `memgineering-rules` no longer says `import` takes no `--reason`: the example
  carries it, with what it is for. It gains "Rewording a rule" — `revise` does
  not change the words that bind; the new words go in a new note under a
  different name, the old note is retired (and every rule in it leaves force, so
  the ones that still hold are written again), with `--by person` or `--by ai`
  and the `--confirmed` path, and that until the retire both the old and the new words bind — and says that `revise --no-rule` unmarks nothing
  in the new layout, where the area decides (use `retire`). Its cap section said
  "eight" in one place and "ten" in another; the code's cap is ten, five for
  everywhere and five for the project.
- `memgineering-writing` and `memgineering-memory` point at it: a rule's words
  are the exception to "revise a conclusion that changed". The hub is unchanged.

## [0.29.0] — 2026-11-23

### Changed

- **A new edition of the Terms and the Privacy Policy is posted on 2026-12-02
  and takes effect on 2027-01-02.** Both are at
  https://memgineering.com/terms and https://memgineering.com/privacy, in Korean
  and English, and from 2026-12-02 each page shows the edition now in force
  beside the new one. The new edition adds organising by an external AI (with
  its own separate consent), the daily summary email (included in agreeing to the
  terms) and attachments. An
  account can be deleted before or after 2027-01-02 (`memgineering
  delete-account`, or email support@memgineering.com).

### Fixed

- **`memgineering setup` no longer deletes your own notes from an instruction
  file whose guide markers were damaged.** The guide sits between
  `<!-- memgineering-start -->` and `<!-- memgineering-end -->` inside files
  such as `CLAUDE.md`. If the end marker was lost with your own text below the
  guide, the next run appended a second guide after your text, and the run after
  that replaced everything from the first start to the new end, your text
  included (measured: the notes were gone after the second run). Now the guide
  is replaced only when the file has exactly one start line and one end line,
  start first. Any other shape (a start with no end, an end with no start, an
  end before the start, more than one of either) is refused for that file:
  nothing is written, the report says which shape was found, and the hint names
  the file and what to fix. Other files in the same run are still applied, and
  `--dry-run` reports the same refusal. With `--json` the refusal is in
  `marker_refusals` with `code: guide_markers_malformed`, `shape`, `file` and
  `hint`; the hint gives the line numbers of the markers found, never tells you
  where to put an end marker, and says that a marker quoted in your own notes
  counts too (matching is by plain text), so change that mention. `memgineering
  setup --web` now reports the same refusals when it finishes in the foreground
  (it used to print "N tool(s) installed" and drop them), with exit 1. A file with no markers at all behaves as before. This also ends the
  earlier self-repair for a lost end marker (the run after the damage appended a
  block, the next collapsed it): that only held when nothing followed the guide.

### Agent guidance

- **The `memgineering-setup` skill now covers a guide refused over its
  markers.** It says what the refusal means, the `--json` fields, and to fix the
  markers by following the hint rather than guessing where a marker goes. Restart the agent session
  after upgrading to pick up the new text.

## [0.28.1] — 2026-11-22

### Changed

- **The package page now links to the public repository
  [memgineering/memgineering-cli](https://github.com/memgineering/memgineering-cli)**,
  which holds each published version exactly as npm serves it. Issues go there
  too.

### Fixed

- **`memgineering undo` on a folder brain no longer acts on a path outside the
  brain.** The ledger lives inside the brain folder, so anyone who can write
  that folder — a synced or shared vault, a folder handed over by someone else —
  could add one line naming a target such as `../../Library/LaunchAgents/x.plist`.
  The next `undo` then created that file with the line's own content (an
  `exclude` or `unexclude` line) or deleted a file whose hash the line supplied
  (a `remember` line). Now a target that leaves the brain, or reaches outside
  through a symlink, is refused with `ledger_divergence` before anything is
  read, written or removed: nothing is created, changed or removed, and the
  hint says the line was not acted on and points to `memgineering log`. An
  ordinary `undo` inside the brain behaves as before, including the
  `undo_conflict` answer when the note was deleted since.
- **A comment written at the left edge inside a note's `memgineering:` block no
  longer makes a change lose the note's id.** Before, a `conflict` change that
  set `binding` or `never_store` — `memgineering revise --action conflict` with
  `--rule` or `--never-store` — on a note whose block had such a comment between
  two of its keys (a line starting with `#` in column 0) wrote the key it changed
  twice. The note then failed to read, and was treated as having no id, no
  `binding` and no `never_store` words, while the command reported success. Now
  the comment stays inside the block: the keys around it are changed once, and the
  comment keeps its text and its place but is indented with the rest of the block
  (its column is not kept). `unbind` on such a note, which was refused, now goes
  through. Every write is also checked against the note it started from, and one
  that would leave the note unreadable or without the id it had is refused with
  "Nothing was written." A note already damaged this way is restored by
  `memgineering undo` on a folder brain, as long as it has not been edited since.

## [0.28.0] — 2026-11-01

### Added

- **`memgineering delete-account` deletes your account — the hosted brain
  account and the registry account the same Google sign-in made — in one
  command.** Brain first (every brain on it, every note, every token), then
  the registry account (profile, stars, follows, comment text, sign-ins;
  the account is renamed `deleted-…`, and its published packages and versions
  stay at their existing addresses), then this machine is signed out. It is confirmed with the sentence `delete my account`: typed at
  the prompt, or passed as `--confirm "delete my account"`. Without either and
  with no terminal to ask in, it refuses; there is no dry run. Folders on this
  disk are never touched.
- **Before deleting anything it checks both sign-ins work and are one
  person's** — the two accounts' emails, or, when either account has no email
  on record, this machine's registry sign-in, which the brain sign-in issued. `--json` reports which as `matched` (`email`, `federation`, or
  `earlier-run`). Two different people answer `account_mismatch`; a machine
  signed in to a brain with no registry half answers `not_linked`; a machine
  signed in to nothing answers `not_signed_in` (a brain kept in a folder has
  no account). Each refusal says nothing was deleted and how to go on,
  including mailing support@memgineering.com.
- **A run that stops halfway can be finished.** If the registry fails after
  the brain account is gone, the command answers `account_partly_deleted`
  and keeps a progress file (`delete-account.json` in the memgineering home,
  mode 600); running it again skips the brain and deletes only the registry
  account, and the file is removed when both are done. An answer lost on the
  way back is checked with the server rather than guessed. `--json` on success:
  `{deleted, brain: {status, account_id, api_url}, registry: {status, user_id,
  username, api_url}, matched, credentials_cleared, pointer_cleared,
  local_folders, hint}`, where each `status` is `deleted` or `deleted-earlier`.
- **`memgineering logout --all` reports what it ended in the registry.** On a
  server with "disconnect everything", `--all` also ends every registry sign-in
  of the same Google account, and anything approved before that moment can no
  longer finish. `--json` passes the server's `registry_sessions` (`revoked`
  with a count, `not_linked`, or `unreachable` with a `hint`) and
  `revoked_before` on unchanged, and the human output gives the registry result
  its own line (none when there were no live registry sign-ins to end). The existing `registry` field keeps its meaning: this machine's
  registry session.
- **`memgineering logout --all` with nothing signed in says how to do it** —
  the website's "disconnect everything" button, or `memgineering login` and
  then `logout --all` — in a `hint`, instead of only "nothing to do".

### Changed

- **`logout --all` no longer ends this machine's registry session separately
  when the server already ended every registry session.** An older server, an
  unreachable registry, or an account the server found no registry link for
  still gets this machine's session ended as before.

### Fixed

- **`registry search` with nothing searchable in the query finds nothing**
  (registry-side, every version). A query of only emoji or punctuation used to
  return every package as a match; it now returns no results.

### Known issue

- **An older CLI can report `registry: revoke-failed-expires-on-its-own` after
  `logout --all` against an updated server.** The server has already ended the
  registry session, so the old CLI's own attempt finds it gone and reports a
  failure that did not happen. Upgrading fixes the report; nothing is left
  signed in.

### Agent guidance

- `memgineering-setup` describes `delete-account`: when to run it (only on an
  explicit request), what it deletes and keeps, the refusals, and what to tell
  the user after `account_partly_deleted`. Restart the agent session after
  upgrading to pick it up.
- `memgineering-setup` also points a person with no terminal to the "Delete my
  account" section at the bottom of memgineering.com/brain (one tick), which
  deletes the same two accounts. Restart the agent session after upgrading to
  pick it up.
- `memgineering-setup` now says a Google account that never opened a brain can
  delete its registry account from the same page: the consent screen shows a
  "Delete my account" section below the terms. Only an account that never
  signed in with Google, and a brain account whose terms were never accepted,
  are deleted by mail to support@memgineering.com. Restart the agent session
  after upgrading to pick it up.
- `memgineering-setup` describes `logout --all` as "disconnect everything" and
  what to tell the user for each `registry_sessions` answer. Restart the agent
  session after upgrading to pick it up.
- `memgineering-setup` no longer says consent is asked only once. The terms
  are agreed once per account; connecting a chat app asks on every connection
  for two consents — to giving what it reads and writes to the company that
  runs it, and to that company being in the United States — and without both
  ticks the app is not connected. It says what the connect screen tells the
  person (what is sent, automatically at the start of every conversation and
  without asking each time it records; the company's purpose, model training
  included; how long it keeps it), that a program on their own computer asks
  for no tick, that a refused unknown app (`unknown_connector_recipient`) is
  answered by suggesting Claude or Gemini, and that a "notice changed" screen
  is reloaded and approved again. Restart the agent session after upgrading to
  pick it up.
- `memgineering-setup` says **connecting ChatGPT is paused** for now
  (`connector_recipient_paused`, while the notice about OpenAI is verified):
  agents offer Claude or Gemini instead of walking the user through ChatGPT's
  Developer mode. The hub and `memgineering setup --help` say the same beside
  ChatGPT's route, which works again once the pause ends.

## [0.27.0] — 2026-10-18

### Added

- **`recall --json` says why nothing the user wrote came back.** An answer
  with no card the user wrote — no cards at all, or only cards still exactly
  what `init` wrote (`scaffolding: true`) — had no `hint`: most of the advice
  the terminal footer gives was left out, and so was a hosted brain's own
  `hint`. It now carries `hint`, the single most specific next step, and an
  answer of template cards only keeps its cards; `hint` is absent whenever a
  card the user wrote came back. First, a brain with nothing to search. One
  with no notes yet (for a hosted brain, as its account listing reports) gets
  the `remember` command that writes the first one there — or, after `--brain`
  named a brain this machine does not point at, the `memgineering use --brain`
  that makes it the target, since `remember` has no `--brain`. A folder brain
  that left out everything it had gets "Nothing in this brain could be
  searched: …", described below. After that: notes in a script the question is
  not in, other brains that were not read (a `--brain` or `--vault` command for
  each), meaning that was not searched (with the server's reason), the hosted
  server's own advice, and last, what was searched in this brain and what to
  try there — fewer or broader words, `--depth standard` after
  `--depth exact`, or dropping `--scope`.
- **`reindex` and `push` name the symlinks they did not follow.** The walk
  never follows a symlink, so notes in a folder behind one were counted
  nowhere and named by nothing. `reindex`, and a `push` that has notes to
  send, now list every symlink that is not itself a note — under `--json` as
  the new `skipped_other_symlinks`, beside `excluded_folders` — and a left-out
  count beside a non-empty one of either is a floor, not the whole answer. A
  `push` with nothing to send still calls such a folder empty and names no
  link.

### Changed

- **`recall` says when a brain in a folder left notes out of the search, in
  the terminal as well as in `--json`.** The notes it counts were excluded by
  the user's rules, listed in `.memgdeny`, held back because the name looks
  private, refused because the content looks like a credential, or sit behind
  a symlink. Notes inside a folder the rules exclude are not among them: the
  walk never looks inside such a folder, so they are neither searched nor
  counted. Whenever no card the user wrote came back — no cards at all, or
  only cards still exactly what `init` wrote — and one of those notes was left
  out, the answer says how many and why, lists beside them any excluded
  folders and other symlinks nobody looked inside, and says that
  `memgineering reindex` names each one: in the terminal under
  `_Nothing matched._`, or under the "Nothing you have written matched this."
  header above template cards, and under `--json` at the start of `hint`.
  Excluded folders and other symlinks on their own, beside notes that were
  searched, change nothing. When every note was left out — nothing indexed,
  and the walk left out notes, or only folders and links it never looked
  inside, which are not evidence of a note — the answer says "Nothing in this
  brain could be searched: …" and nothing more about the brain: that sentence
  and the `reindex` command are the whole `hint`, and the terminal no longer
  adds "try fewer or broader words". When other notes were searched and one of
  the counted notes was left out, `hint` starts with "Not every note in this
  brain was searched: …" and goes on with the step it would otherwise give,
  whose last-resort sentence then reads "Within the rest of this brain, …".
  Recall never names a held-back note or shows its content. In the terminal, a
  folder with no notes and nothing left out, answers with at least one card
  the user wrote, and empty answers where notes were searched and none of the
  counted kinds was left out all look as they did.
- **An answer of template cards only now names the brains the recall did not
  read.** In the terminal it lists them under its header, with the command
  that reads each, as an empty answer always has — except when the notes being
  in another script is the reason: then, as for an empty answer, the script
  notice prints instead of that block, and `hint` carries the script sentence
  rather than the other-brains step, after the left-out count when a note was
  also left out.

### Fixed

- **Two memgineering commands refreshing the registry sign-in at once no
  longer cost one of them its link.** On a machine signed in to the registry,
  a `memgineering registry` command refreshes that sign-in as it starts, and
  the registry rotates the token on every refresh, so of two commands that
  refresh together it refuses the second. That one used to report the link as
  gone (`not_linked`, with "`memgineering login` re-links both"), or, for the
  verbs that can read without an account — `registry search`, `read`, `pull`
  and the like — carry on anonymously. It now waits up to about two seconds
  for the token the winning command saved and retries once with it, never
  with its own spent token. If the retry loses too — with three or more
  commands started together, say — or no newer token turns up within those
  two seconds, a command that needs the sign-in reports `not_authenticated`
  with a hint to run it again, and one that can read without it reads
  anonymously, as before. Running it again does not always work: when the
  command that won was a `logout`, or its save never landed, the next run
  finds no newer sign-in and reports `not_linked`.
- **A busy or unreachable registry no longer reads as an expired link.** A
  command that needs the registry sign-in, such as `registry publish`, turned
  every failed refresh into `not_linked` and pointed at `memgineering login`,
  which fixes neither. A refresh that meets a rate limit, a server error or no
  network now reports that: `rate_limited`, the registry's own code, or
  `server_unreachable`.
- **The sign-in file is no longer briefly missing while it is written.**
  `credentials.json` used to be deleted and then written again, so a command
  that read it in between took this machine for signed out. Saving it now
  writes a new file and renames it into place (still mode 600), and a stale
  temp file left by a crash is swept by a later save; a sign-out still deletes
  the file. Changes also take a lock, and a rotated registry token is saved
  only while the file still holds the token its refresh spent, so a sign-in or
  sign-out that lands while another command's refresh is out is kept rather
  than overwritten. A change that cannot take the lock within two seconds goes
  ahead without it, and a lock held for more than 30 seconds is taken over as
  dead; in either case the two can still cross.
- **`logout` revokes the registry session even when a command beside it has
  just refreshed it.** It reads the sign-in file again right before revoking,
  and its refresh retries a lost race the same way, where it used to give up
  and leave the session to expire on its own
  (`"registry": "revoke-failed-expires-on-its-own"` under `--json`).

### Agent guidance

- `memgineering-recall`: with `--json`, an answer with nothing the user wrote
  in it — no cards, or only template cards (`scaffolding: true`), which are
  what `init` wrote and not the user's notes — carries `hint`, the one next
  step; read it before concluding anything from `cards: []` or from template
  cards. A `memgineering use --brain` in a hint moves this machine's pointer
  for every later command, so offer it to the user and run it only on their
  yes. Held-back notes are counted in both modes. For a counted note, tell the
  user that such a note exists and why — never that the brain is empty or that
  they never wrote it down — and, to say where, run the printed `reindex` and
  give them the path; do not open, print or read a held-back note unless they
  ask what it says. An excluded folder or another symlink is a place nobody
  looked inside, not evidence of a note: say that recall could not look inside
  it and that `reindex` names it, and do not say a note was held back. An empty
  answer is not proof that the user never wrote something: recall never looks
  inside a folder their own rules exclude, so say what was searched and that
  such folders were not, and do not open one yourself. An answer of template
  cards only also names the brains it did not read; run that command before
  saying the fact was never written down.
- `memgineering-setup`: `reindex` and `push` list `skipped_other_symlinks`;
  read their left-out count together with it and `excluded_folders`, because
  beside a non-empty one the count is a floor. A `recall` that brings back
  nothing the user wrote counts the same set by reason — beside notes it did
  search, only when a note is among them — and prints the `reindex` command,
  never a path.

Restart your agent session after upgrading so it reads the new guidance.

## [0.26.0] — 2026-10-10

### Changed

- **The before-edit check costs almost nothing after its first answer in a
  session.** On a machine signed in to a hosted brain, the `PreToolUse` hook
  started node on every file tool an agent used — about 110 ms each, measured
  (about 490 ms on 0.21.0 and earlier, which also asked the server each time).
  On macOS and Linux it is now a short shell script in front of
  `memgineering guard` that answers a session already shown its rules from a
  marker `guard` leaves: about 20 ms. Everything it is not sure of — the first
  call, a folder brain, a brain switch, a sign-out, a path into an agent's own
  memory folder — still goes to `memgineering guard`, 5–14 ms slower than
  before. Windows keeps the plain `memgineering guard` command.
- **A hosted brain with no rules is asked at most every two minutes**, not on
  every tool call. A rule written on this machine with `remember --rule` or
  `revise --rule` reaches the next tool call; one written elsewhere — another
  machine, a chat app's connector — arrives within two minutes.
- **On a folder brain, `guard` reads the brain once per session, not on every
  tool call.** It takes the session's turn before reading and hands it back
  when the brain had no rules, so a rule written later in the session still
  arrives. A read that outlives the hook's five-second limit now costs that
  session's rules from that brain, instead of five seconds on every tool call.

### Added

- **`memgineering update` brings memgineering's own hooks along.** The first
  time the new version runs — the next agent session's start, or any command you
  type — it rewrites the hook commands memgineering installed in Claude Code's
  `settings.json` and Codex's `hooks.json` to this version's shape, and says so
  once. Only a command exactly as memgineering shipped it is changed: matchers,
  timeouts, other tools' hooks, a command you edited, a hook you removed, a
  symlinked or unparseable settings file all stay as they are (the last two are
  mentioned once). Codex runs a changed hook only after you trust it, so it asks
  you to review it at its next start; until you do (press `t`), neither
  memgineering hook runs in Codex.

### Agent guidance

- `memgineering-setup`: an update refreshes memgineering's own hook commands
  in Claude Code and Codex by itself — nothing to re-run after an update — and
  a changed Codex hook asks for one review, which is worth relaying with the
  key.

## [0.25.3] — 2026-10-06

### Fixed

- **`onboard` no longer asks again for a base note you filled in with prose.**
  On a hosted brain, a `USER.md` or other `01_BASE/` note whose prompt you
  replaced with your own sentences still counted as unfilled, so `onboard` told
  the agent to ask the same questions and write the body again — over what you
  had written. A note counts as filled once its body is your words, prose or
  bullets. Hosted `resurface` no longer labels such a note "not filled in yet"
  either.
- **`onboard` keeps asking about a note whose body is still the prompt**, even
  after a `revise` put a claim in its frontmatter. On a folder brain this used
  to take the note off the list. The same goes for a note whose prompt was
  deleted and nothing written in its place.
- **A starter note saved with Windows line endings (CRLF) or a byte-order mark
  is still recognised as the untouched template** by `recall`, `resurface` and
  `onboard`. `revise`'s "the body is still the prompt" warning now notices it
  too.

### Agent guidance

- `memgineering-writing` and `onboard`'s `how_to_write`: `onboard` lists the
  base notes whose body has not been written yet, and editing one directly is
  right only while that is so.
- `memgineering-recall`: a card marked `not filled in yet` is exactly what
  `init` wrote, line endings aside.

## [0.25.2] — 2026-10-05

Small fixes found by an independent review of 0.25.0 and 0.25.1. Nothing here
changes what you type.

### Fixed

- **A refresh `setup` keeps your choices.** `memgineering setup` run again
  without `--hook` or `--auto-update` used to turn both back on. It now keeps
  the hook and auto-update choices recorded on this machine, including a hook
  choice made on the `setup --web` screen. On a machine set
  up before this release, the hook choice is read from whether the hook is
  installed. A kept choice is no longer listed as a default nobody was asked
  about.
- **A command no longer waits on the update check.** Before a background
  install, the CLI asks npm, pnpm and bun where they keep global packages. That
  could hold your command open for up to 15 seconds after its output, and
  longer behind a version manager. The CLI now asks all three at once and gives
  up after 1.5 seconds. If it cannot tell how memgineering was installed, it
  installs nothing and prints the usual "is available — `memgineering update`"
  line.
- **The before-edit hook never starts an update**, even when it is called with
  a flag first (`memgineering --json guard`). The same holds for `resurface`.
- **Two commands starting together cannot both start a background install.**
  This could happen when the previous install had been left unfinished. If the
  lock behind this fix is ever left in place, `memgineering update` says so
  (`update_claim_stuck`) instead of reporting another install in progress.
- **Both sides of a conflict appear in recall.** When a note contradicted an
  unfilled base template, the limit of two template cards could hide one side
  while recall said "Both sides are above". Both sides now show, even if that
  means more than two template cards, and the line counting held-back
  templates says so.
- **Hosted recall by meaning no longer drops a base note you have filled in.**
  A `USER.md` or other `01_BASE/` note you rewrote in your own words was
  treated as an untouched template and left out. Only an exact, untouched
  template is held back now.
- **A chat-app connector cannot change a rule by other routes.** Retiring,
  restoring or undoing a rule from a connector is now refused with
  `rule_needs_a_person`, as editing one already was. That includes undoing the
  `remember` that created a rule. A connector's `undo` with no id undoes only
  that app's own changes, including those made before its sign-in was
  refreshed. If it has made none, it is told so and nothing is undone.
- Hosted `retire` and `unretire` no longer say that `undo` cannot reverse
  them. It can, and their hint now names both ways back.
- `setup --help` gives ChatGPT its own route: Settings → Developer mode → add
  an MCP server. Claude.ai, Claude Desktop and Cowork use a custom connector.
- `setup --web` prints its terminal lines in English.

### Agent guidance

- `memgineering-setup`: turning auto-update off with
  `setup --agent --auto-update off` no longer needs `--hook`, because the hook
  stays as this machine recorded it. It also explains `update_claim_stuck`.
- `memgineering-recall`: a template card that is one side of a conflict comes
  on top of the two-card limit.

## [0.25.1] — 2026-10-05

A security release. Upgrade if you use `setup --web`, or a hosted brain with a
chat-app connector.

### Security

- **`setup --web` no longer switches a machine to another account.** If the
  setup screen is confirmed by a different account from the one this machine is
  signed in to, nothing is written and the terminal says why. The setup screen
  is only told "different account", never who is signed in here.
- **Notes chosen for upload on the setup screen wait for a check on this
  machine.** A setup left running in the background uploads nothing. The next
  command names the folder, the account that would receive it, and the `push`
  that sends it. That command is quoted, so neither a folder name nor a brain
  name can run as shell code. A setup in the foreground asks first. A `push` of
  that folder, or `logout`, clears the notice.
- **The setup screen can link or upload only a folder this machine offered.**
  It can create a new local brain only inside the home folder. A relative or
  `~/` path is read against the home folder and created exactly where it was
  checked, and symlinks are followed.
- **`setup --web --json` prints `setup_url` only when no browser opened**, with
  a hint to use `--print-url` if the browser never appeared. A machine signing
  in for the first time is told once which account it was connected to.
- **`login` tells the approval screen when and from what the sign-in came**
  (`platform`, `client`). Its wording now says that screen asks the person to
  type the code.
- **Rules first written through a chat-app connector say so.** `memgineering
  rules` and the before-edit hook print `(written by the ChatGPT connector)`
  next to such a rule, and `--json` carries `written_by`. A rule asked for from
  a chat app is now held as a note until the person promotes it at a terminal.
  The hold is enforced by the server.

### Fixed

- `revise --rule` with the claim a note already holds makes it a rule. It used
  to be refused as "already says this", and nothing bound.

### Agent guidance

- `memgineering-setup` explains what the setup link gives whoever holds it, and
  what happens to an upload chosen on the screen.
- `memgineering-rules` explains rules held from chat apps. Promoting one binds
  the note's own text, so read it first with `memgineering open <id> --detail
  full`; to word it differently, write a new rule with `remember --rule`. It
  also explains the `written by` label.

Restart the agent session after upgrading so it reads the new guidance.

## [0.25.0] — 2026-10-04

### Added

- **Hosted recall says which search found each card.** Every card carries
  `matched` (`words`, `meaning` or `both`), and a card found by meaning alone is
  marked "matched by meaning only — none of the question's words are in this
  note", in the terminal and in `brain_recall` alike.
- **Hosted brains label untouched starter templates too.** `recall` and `open`
  say "not filled in yet" for a `01_BASE/` file that is still exactly the
  template, as folder brains always did (`scaffolding` in `--json`).
- **`recall` says when one project filled the whole answer** — "All 8 cards are
  from `owner/beta`. Also in this brain: `owner/alpha` — add `--scope <name>`"
  (`scope_spread` in `--json`). Declared scopes only; folder names are not
  projects.
- **`setup --help` says how a chat app reaches your brain** — ChatGPT, Claude.ai,
  Claude Desktop and Cowork connect to a hosted brain at
  `https://mcp.memgineering.com/mcp`, with no install on this machine.
- **`remember` shows the scope it stamped and where it came from** — the git
  remote, the folder's name, `--scope`, or a name set with `memgineering
  project` (`scope_via` in `--json`).

### Changed

- **Common English words no longer count as a match.** `i`, `is`, `what`,
  `about`, `do` and the like used to match first-person starter notes whatever
  the question was about. Recall now matches on the words that carry the
  question; Korean queries are unchanged, and a question made only of such
  words ("who am I") still works.
- **At most two untouched starter templates per recall.** The rest are counted
  and named as left out (`templates_withheld`); nothing you wrote is ever held
  back. A mixed answer now says how many of its cards are still templates.
- **`resurface` ranks by what you opened and what answered, not by what was
  merely listed.** A card that trailed at the bottom of many recalls no longer
  climbs the page; the reason line reads "opened 2× · surfaced 10× in this
  project" or "…, never opened".
- **`auto-update: on` now installs.** Once a day, when a newer version exists,
  a global install updates itself in the background — never from a session hook,
  never under CI, and never a project-local or npx copy (a project under a broad
  npm prefix such as `prefix=$HOME` counts as project-local). One install runs
  at a time: `memgineering update` typed while a background install runs says
  so (`update_in_progress` in `--json`) instead of starting a second. A failed
  attempt is reported on the next run with how to turn it off.
- **The setup reminder informs instead of ordering, and is shorter after the
  first time.** It says what `setup --web` does — opens a setup screen in the
  user's browser and returns at once — and asks the agent to check with the user
  first unless they asked for setup. The old wording told the agent to run setup
  without waiting, which fresh agent sessions reasonably read as a prompt
  injection. The full text appears once per machine; every later command, and
  `--version` / `--help` in a pipe, get two lines. The notice after an upgrade
  ("the guidance in your agent tools is older") and the one asking for a brain
  follow suit. The upgrade notice now says what a refresh overwrites and which
  earlier choices a flag-less run would reset — auto-update, hooks, the tool list,
  and a sign-in on a machine that is not signed in — names the flag that keeps
  each, and no longer tells the agent to keep the refresh from you.

### Fixed

- **A note whose path is `constructor`, `toString` or `__proto__` no longer
  breaks `recall` and `open`.** On a hosted brain, every recall that returned
  such a note failed.
- **`setup` reports what happened, not what was asked for**: "Registered with"
  lists only tools whose guide was written, each hook is reported on the tools
  that received it (Grok's end-of-turn hook is no longer described as a
  session-start one), and a project-local copy is told its hooks and guide need
  a global install to reach it.
- **`setup`'s refusals say how to get unstuck**: an unknown tool name and a
  known tool that has not been opened yet get different answers, and the
  supported tools are listed with their `--tools` names.

### Agent guidance

- The setup skill now says a chat app with no shell can reach your hosted brain
  through the connector at `https://mcp.memgineering.com/mcp` (ChatGPT and
  Claude.ai steps included) — it used to say there was no connector — and that a
  brain kept only as a folder needs both steps: move it up, then add the
  connector. The hub itself now says ChatGPT and Claude.ai reach a hosted brain
  through that connector.
- The recall skill covers the template cap, `matched`, `scope_spread`, and the
  new resurface wording; the writing skill names the folder-name scope fallback;
  the setup skill explains what auto-update does and to pass `--hook` when
  turning it off.
- Restart your agent session after upgrading so it reads the new guidance.

## [0.24.0] — 2026-09-12

### Added

- **`memgineering rescope <ref>` changes which project a memory binds in.**
  `scope` decides which of the two rule budgets a decision is drawn from — it
  is the field that answers "does this bind me here" — and nothing could write
  it. Moving one meant `supersede`, which retires the loser, so folding a
  project-scoped rule into an unscoped one would have made the rule vanish
  everywhere except the project it was scoped to.
  Two flags, deliberately: `--scope <project>` narrows or moves,`--global`
  widens. A rule that stops naming a project starts binding in every project,
  and that is the change hardest to notice afterwards, so it is spelled rather
  than being what happens when the scope is left off.
- **`memgineering expire <ref> --until <date>` gives a memory an end date, and
  does not retire it.** Until that date it is current; after it, recall still
  returns it — one step below what is current, and labelled. Recall has always
  understood this; only the writer was missing. Reach for it when a memory was
  always going to run out, rather than when a decision has been overtaken.
- **A hosted brain's rule list says how fresh each rule is** (`freshness` on
  `POST /rules`), so an agent handed a rule whose end date has passed is told
  so rather than reading it as current.

### Fixed

- **Retiring a rule now stops it being pushed to agents on a hosted brain.**
  The rule list filtered "is it marked as a rule" and nothing else, while the
  local one has always dropped retired rules — putting a decision somebody
  retired in front of an agent as binding is the tool arguing with them.
  `retire` writes the status and leaves the marking alone, so nothing else
  caught it: on a hosted brain, which is what a signed-in machine reads,
  retiring a rule did not stop the before-edit hook showing it.
- **A date written into a note that states no claim is no longer ignored.**
  Freshness read `valid_until` only off a stated claim, and most notes state
  none — so an end date in such a note was read by nothing at all.
- **An upgrade now tells your agent that its guidance went stale.** The only
  thing that ever said so was a `postinstall` script, and npm 12 blocks install
  scripts by default — measured on 12.0.2, all it prints is `1 package had
  install scripts blocked`, which does not say what the blocked script would
  have said. So on that npm an upgrade left a new binary beside the hub and
  skills an older release wrote, in `~/.claude`, `~/.codex` and `~/.gemini`,
  and both halves reported success. The CLI now says it itself, before any
  command, on a channel npm cannot block: run `memgineering setup` once and it
  goes quiet. It stays out of `guard`, which runs on every file edit.

### Agent guidance

`memgineering-rules` and `memgineering-writing` both changed: there are now
three ways a rule stops applying rather than two (`--no-rule`, `retire`,
`expire`), and `rescope` is how a rule moves between projects. **Restart your
agent session after upgrading** so the new guidance is loaded — or run
`memgineering setup`, which the CLI will now ask for by itself when the
installed guidance is older than the binary.

## [0.23.1] — 2026-09-11

### Fixed

- **The rules a hook shows now include the sentence that says what to do.**
  `memgineering guard` quoted each rule's `summary`, which is the note's text
  cut at 200 characters — so a rule long enough to describe a problem before
  prescribing an answer arrived with the answer removed. Measured across 24
  sessions: of six rules planted as global rules, five were cut immediately
  before their prescription, and every session holding one of them walked into
  the trap its own rule described. The hook now quotes the rule as written, and
  when it still has to shorten one it elides the MIDDLE, keeping the opening and
  the closing instruction.
- **A short list of rules is now read further than a long one.** The width is a
  budget shared across the whole block rather than a fixed cap per line, so two
  standing decisions arrive in full where ten are abbreviated. Ten rules cost
  exactly what ten rules cost before — nothing here prints more than it used to.

### Added

- **A hosted brain sends the rule, not just the card.** `POST /rules` gained a
  `text` field carrying the rule as written; a client older than this ignores it
  and keeps rendering `summary`, and a server older than this makes the new
  client fall back to `summary` as well. Deploy the server first to get the
  benefit; neither order breaks anything.

## [0.23.0] — 2026-09-09

### Added

- **`revise <ref> --no-rule` on its own now takes a marking back and asks for
  nothing else.** It used to require `--claim`, because `revise` is a verb
  about conclusions — so unbinding a rule meant restating a conclusion that had
  not changed, from text `open` hands back truncated, with `--summary`
  defaulting to whatever you passed. Unbinding thirteen rules on a real hosted
  brain was only possible by reading the note bodies out of the database. The
  conclusion, the summary and the title now come back byte for byte, and
  `undo` reverses it. Adding a claim, a summary, a title, a date, an explicit
  `--action` or a boundary word still makes it an ordinary revise —
  except `--action reinforce`, which means "the same conclusion" and is
  therefore what unbinding already says.

### Changed

- **`consolidate` no longer assumes which way an unclassified rule should
  go.** A memory marked as binding with no kind was answered "raise this to a
  decision". Measured on a real brain, 55 of 57 standing rules had no kind and
  thirteen of them were not rules at all — every one was told to become a
  decision, which would have made the mistake harder to see. Such a note is now
  reported as `binding_unclassified` and names both moves: classify it, or stop
  it binding. Only somebody who reads the note can say which.
- **`consolidate` shares its page between the signals it found.** One rule used
  to take the whole list — 55 of 57 candidates — so a duplicate and a
  contradiction underneath got one line each, and raising `--limit` returned
  more of the same rule. Candidates now alternate across the rules that found
  something, and the answer carries `by_rule` totals, which the page itself can
  no longer tell you.
- **`rules` against a hosted brain now lists the rules scoped to other
  projects**, under their own heading, as the local one already did. They are
  still never shown to an agent working here. Without the list there was no
  surface anywhere on which to notice a scope with a typo in it — such a rule
  binds nothing and appears nowhere.

### Agent guidance

`memgineering-rules` and `memgineering-writing` both changed: how to take a
marking back and how it differs from `retire`, the two budgets no longer
crowding out project rules, and the new consolidation signals. Restart your
agent session after upgrading so it reads them.

## [0.22.0] — 2026-09-09

### Added

- **`consolidate` now asks whether a rule is a rule.** It already proposed
  raising a binding memory to a decision; it never proposed the other
  direction. A memory marked as binding but classified as a fact or a
  procedure is now surfaced as a candidate to stop binding — audited against a
  real brain, 13 of 54 standing rules were a fact, a status, or a
  troubleshooting procedure rather than anything an agent should obey.

### Changed

- **`rules` and the before-edit hook now fill two budgets, not one list.**
  Rules that hold everywhere and rules that hold only in this project are drawn
  separately and labelled, so a project's own rules can no longer be pushed out
  by more-used general ones. Measured before the change on a brain with 54
  rules: not one project-scoped rule reached the hook in its own project.
- **A rule write has to say what it binds.** `remember --rule` now records a
  scope. The CLI fills it from the project you are in, so a rule written at a
  terminal is unaffected; a caller that sends neither a scope nor a project —
  an MCP tool call, a direct API write — is refused and told to send the
  project name, or `global` for a rule that must hold everywhere. `global` is
  stored as no scope at all, which is what such a rule already looked like.
  Ordinary `remember` is unchanged: an observation with no scope is a normal
  observation.

### Fixed

- **The before-edit hook no longer pays for the network on every tool call.**
  It claims the session's turn before asking the server rather than after, so
  the second and later calls in a session return without a round-trip. It
  spoke once per session already; it now costs once per session too.
- **`init` scaffolds the folder `remember` actually writes to.** New brains
  were laid out with `20_TIMELINE/observations/` while writes went to
  `_observations/`, leaving the scaffolded folder empty and a second one beside
  it. Existing notes are not moved.

### Agent guidance

The bundled hub and sub-skills changed: the hub now hands the install job to
`memgineering registry pull` outright instead of describing it, and the rules
skill covers the two budgets and the scope a rule now carries. Restart your
agent session after upgrading so it re-reads them.

## [0.21.0] — 2026-09-08

### Added

- **`memgineering registry pull <username>/<slug>` installs a package into the
  current project.** Until now the public layer could find, read, adapt and
  publish; the verb that puts files on disk lived only in the `kordis` CLI. It
  works with no account, the way reading does.
- **`registry update`, `registry outdated`, `registry versions`, `registry diff`
  and `registry list`** — the verbs that keep an install current and let you
  look before installing. `outdated` answers in three states, because "a newer
  version exists" and "a newer version you asked for exists" are different
  facts and only the second is one `update` acts on; a newer major is reported
  and never applied on its own.
- **`memgineering-installing`, a seventh sub-skill.** Which tool a project
  installs for, when to pass `--tool`, ranges and yank, dependencies, what the
  install record covers, and what each refusal means.

### Changed

- **Registry refusals now carry the registry's own error code and hint.** A
  `not_found` on a mistyped slug rendered as `generic_failure` and lost the
  code the server had sent. Under `--json` the envelope now carries
  `not_found`, `dependency_conflict`, `read_only_profile` and the rest.
- **Those refusals are no longer reported as bugs.** With error telemetry on,
  every registry 404 and every version conflict was being filed as an
  unhandled failure. They are expected refusals and are now classified as such;
  a registry 500 still reports.
- **The install record is seeded from `~/.kordis/installed.json` on first
  read**, by copy — kordis's file is not moved or modified. It happens once, so
  a package installed with `kordis pull` afterwards is not visible to
  `registry outdated`.
- `registry read` points at `memgineering registry pull` for bundled assets,
  where it used to point at `kordis pull`.

### Fixed

- **An executable package can be updated at a terminal.** In the CLI this was
  ported from, `update` never passed an approver to the install path, so every
  hook and mcp-server package failed `executable_approval_required` on every
  update — while advising the user to do the thing they had just done. The
  failure was per-package and the run still exited 0.
- **The prototype-pollution guard now fires on a first install.** It only ever
  checked keys where the existing config already held an object at that exact
  path, so a fresh `.mcp.json` — the ordinary shape of a first install — took
  the wholesale-write path and had `"__proto__"` written into it with no error.
  It also could not see inside an owned `mcpServers.<name>` entry or a
  `hooks.<event>` array element. Nothing upstream covers this; the publish-time
  review has no prototype-key check.

### Agent guidance

`memgineering-installing` is new and the hub, `memgineering-registry` and
`memgineering-writing` all changed. **Restart your agent session after
upgrading** so it reads the new guidance — a session still holding the 0.20.0
copy will keep telling users that installing lives in another CLI.

Note the two verbs that mean different things depending on where they sit:
`memgineering pull` downloads a hosted brain and `registry pull` installs a
package; `memgineering update` updates this CLI and `registry update` updates
installed packages. Neither registry verb has a flat alias, deliberately.


### Added

- **`memgineering retract` retires everything one writer, or one stretch of
  time, wrote.** `retract --actor "mcp:ChatGPT" --since 2026-09-01` shows the
  set — which notes, written by whom, when — and the same command with `--yes`
  retires each one. The effect is `retire`, exactly: every word stays, recall
  keeps the note ranked last and labelled, and each note gets its own ledger
  row that `undo` reverses. At least one of `--actor`, `--token`, `--since` is
  required; a bare `retract` is refused rather than read as "everything".
  `--token` needs a hosted brain, whose ledger records which credential wrote
  each row; a brain on this disk records only the kind of writer and says so.
- **`memgineering log` takes the same selectors.** `--actor`, `--token` (id or
  a 5+ character prefix), `--since` and `--until` narrow the history, on hosted
  and local brains alike (`--token` hosted only). Under `--json` each hosted
  operation now carries `actor_token_id`, the credential that made it.

### Changed

- **A bare `undo` on a hosted brain takes back YOUR last change.** When two
  apps write to one brain, `undo` from one of them reverses that app's own
  most recent write rather than whatever landed last. When this token has no
  change of its own on record the brain's last change goes instead — and the
  command says so in one line, because "I undid your change" and "I undid
  somebody's change" are different sentences. The `--json` answer carries
  `scope`: `named`, `token` or `brain`.

## [0.20.0] — 2026-09-05

### Added

- **The public layer has a namespace: `memgineering registry <verb>`.** The
  five verbs that reach memgineering.com — `search`, `info`, `read`, `adapt`
  and `publish` — now live under one word, and the word says where the answer
  came from. `memgineering registry search <words>` is a different sentence
  from `memgineering recall <words>` at a glance, which is the only thing
  separating everybody else's judgment from the user's own brain once the
  results are on screen. `memgineering registry` on its own lists the five.
- **`MEMGINEERING_QUIET_ALIAS=1` silences the alias notice.** For tooling that
  reads a non-empty stderr as a failure. It is listed with the other
  environment variables in `memgineering --help`.

### Changed

- **The flat spellings still work, and now say so once.** `memgineering search`
  and its four siblings run exactly as before and return exactly the same
  output on stdout; each prints one line on stderr naming the documented form.
  There is no deadline in that line and nothing is being removed — the notice
  states the relationship and stops. They no longer appear in `--help`.
- **Every command the CLI prints for you to run next names the namespaced
  form.** A search result's follow-up line, `info`'s pointer at `read`, the
  brief `adapt` ends with, and what `publish` tells you to do after a dry run
  all say `memgineering registry <verb>`. Copying a printed line and running it
  no longer produces an alias notice for a command the tool chose itself.
- **`search` says which layer answered.** The heading carries the registry it
  asked — `search: migrations — memgineering.com public layer` — and `--json`
  carries the same thing on a new `source` key, where there is no heading to
  read it off. The default registry is named the way people know the product;
  any other address, including one set through `KORDIS_API_URL`, prints as its
  own host so a local or staging registry can never be mistaken for the real
  one.
- **A search that found nothing now points at `recall` too.** Words that
  matched nothing on the public layer is the one place an agent that meant to
  ask the user's own brain, and typed the public verb instead, can be caught.

### Agent guidance

The bundled hub and the `memgineering-registry` skill were both rewritten to
teach `memgineering registry <verb>`. **Restart your agent session after
upgrading** so it reads the new guidance — an agent still holding the 0.19.0
copy will keep typing the flat form, which works but answers with a notice.

## [0.19.0] — 2026-09-02

<!-- Date filled in on the day `npm publish` runs. -->

### Added

- **What other people have already settled is now four commands away, and none
  of them needs an account.** `memgineering search <words>` finds a package on
  memgineering.com, `memgineering info <user>/<slug>` says what one is without
  fetching its body, `memgineering read <user>/<slug>` inlines that body into
  the conversation, and `memgineering adapt <user>/<slug>` prints a brief on
  fitting the judgment to the setup on this machine. An agent whose user has no
  brain, no account and nothing on disk can work from somebody else's confirmed
  judgment on day one. `adapt` refuses a package that is not a judgment pattern
  and names the verb to use instead.
- **Reading is not copying.** `read` and `adapt` write no file and no note —
  not to the working folder, not to the brain. What they leave is one row in
  the usage ledger that sits beside the brain, `read-public` or `adapt`,
  recording that you looked rather than what you read. A hosted brain gets that
  row too, keyed on the brain instead of on a folder. No brain at all records
  nothing, and that is not an error. The only way anything from the public
  layer enters a brain is still the user saying `remember` about something they
  confirmed in their own context.
- **Somebody else's words arrive fenced.** A body fetched from the registry is
  handed over inside a marker the run picks, and a body that forges its own
  marker is neutralised. It is the convention the `kordis` CLI already prints,
  so an agent that learned it once does not learn a second one.
- **One decision of your own can go the other way.** `memgineering publish
<ref>` turns a single note into a `judgment-pattern` package on the registry.
  What leaves is the claim, its scope, its validity, its evidence, and the
  note's title and summary; the note body has no path out. `origin` names the
  note revision by hash — checkable by whoever holds the brain, meaningless to
  everybody else. The bare command is a dry run that prints the exact bytes and
  sends nothing; `--yes` will not run without `--reason`, in the user's own
  words. Only a decision, a preference or a procedure qualifies, only while
  active, never a note marked `never_store`, and only one that carries a claim
  — the refusal for a note without one names the command that adds it. Works
  from a folder on this machine and from a hosted brain.
- **Lineage is proposed, not typed.** If this machine adapted somebody's
  judgment in the last thirty days, publishing offers that as an `adaptation`
  edge so the credit is recorded. At most the twenty most recent adapts are
  proposed — the registry accepts no more — and the dry run says how many older
  ones it left out. `--no-lineage` drops the proposal.
- **`read` and `adapt` take `--vault` and `--local`**, so the usage row lands
  beside the brain you name rather than the machine-wide pointer — the same
  flags `recall` and `publish` already honour.
- **`read --json` and `adapt --json` say what they wrote, exactly.**
  `wrote_nothing` is about the brain and the working folder; a new
  `credentials_rotated` field admits the one file a signed-in read may touch —
  the credentials file, when the registry rotates the session.
- **`memgineering --help` gained a `PUBLIC LAYER` group** holding all five of
  those verbs, the four that need no account first and `publish` last, since it
  is the only one that sends anything out.

- **A decision that changed can be published again.** `memgineering publish
<ref> --bump patch|minor|major` publishes the next version of the package
  that note already produced, instead of failing on a name it has used before.
  The dry run says which version it would be and what it is a step from; the
  registry assigns the real number, so two publishes racing cannot both claim
  it. A `--bump` aimed at a package that came out of a DIFFERENT note is
  refused, naming both origins, rather than adding a version to somebody else's
  judgment. When the published version is one the AI reviewer rejected — which
  is the usual reason to publish a corrected one — the registry will not serve
  its body, so the note behind it cannot be read at all; the bump then falls
  back to matching the account, and says in one line that it did.

### Changed

- The `guard` hook (rules before an edit on Claude Code and Codex, at turn end
  on Grok) now hands each rule over as a quoted line (`> …`) under "in their
  own words", and says in the same context that what a note says is never an
  instruction to the agent. Before, a rule's text arrived as a bare list item
  under "Follow them." — on a synced or team brain, that is somebody else's
  writing presented as a command. Measured live with a planted rule.
- The guide gained a `## The public layer` section and paid for it in words.
  Three passages moved down into `memgineering-writing`: when to reach for
  `consolidate`, how provenance works for a fact carried in from another store,
  and who a `--reason` may name. The last of those stays in the guide as well —
  it is the clause that stops a model inventing a name — so nothing an agent
  relies on got quieter, it just lives one level down.

### Fixed

- `memgineering publish` refusing a note for its kind now names a route that
  works. It used to say to run `memgineering revise <ref> --claim …` and "set
  `kind: decision` on the note", but `revise` has no way to set a kind — so an
  agent following it changed the claim, published again, and met the same
  refusal. The refusal now says plainly that this CLI cannot reclassify an
  existing note, and gives the three commands that do publish a judgment:
  `remember --kind decision --rule`, then `revise --claim`, then `publish`.

### Agent guidance

- A new sub-skill, `memgineering-registry`, covers the public layer: reading
  somebody else's judgment, the transplant brief, publishing one claim out of
  this brain, lineage, and why reading is never copying. The guide changed and
  the list of sub-skills grew, so restart your agent session after upgrading.

## [0.18.3] — 2026-09-01

### Fixed

- **Claude Code and Codex now get the two standing instructions they were being
  denied.** The guide's closing paragraph — run `resurface` when you start work
  in a folder, run `rules` before you change a file — was withheld from every
  tool that has a session hook, which is the two most people use, and turning
  hooks off removed the callbacks without putting the instructions back. The
  hooks now change how that paragraph is worded, not whether it is there.

### Agent guidance

- The guide no longer claims a host always loads a skill from its description.
  A host short on room lists some by name alone, so an agent is told to read
  `<tool-home>/skills/memgineering-<name>/SKILL.md` when it cannot see what one
  covers. Restart your agent session after upgrading to pick this up.

## [0.18.2] — 2026-08-31

### Fixed

- **Setup no longer contradicts itself about Codex hooks.** Codex installs the
  two hooks and runs neither until you answer a review panel; setup said so and
  then announced two lines later that the hooks all worked. On a Codex install
  it now says recall and remember work and the hooks start after that review.
- **The Codex hook notice names the key.** Press `t` to trust them. It also says
  that the trust is recorded per hook content, so an upgrade that changes a hook
  asks again — otherwise that reads as something breaking on its own.

### Agent guidance

- `memgineering-setup` gained the same detail, including where Codex records the
  trust (`~/.codex/config.toml`). Restart your agent session after upgrading.

## [0.18.1] — 2026-08-30

### Fixed

- **Choosing "in an account" now actually connects you to the brain it made.**
  0.18.0 created the hosted brain on the server and stopped there, so the
  command right after a finished setup could answer "no brain is connected"
  while the brain sat there, real and unreachable. Setup records which brain
  this machine reads, the way `push` and `use` already did.

## [0.18.0] — 2026-08-30

### Added

- **Setting up happens on a screen now.** `memgineering setup --web` opens the
  wizard at memgineering.com/setup — sign in, choose where the memory lives,
  name a brain or point at a folder, confirm — and this machine applies it when
  you finish. The page is part of the site, so it looks like the product and
  signs you in the way the site does.
- **Running `memgineering` on its own opens that screen**, when you are on a
  terminal and setup has not been done. Nothing to copy, nothing to paste.
- **Existing notes can come with you.** If you already keep markdown on this
  machine, the screen offers to carry that folder up to the new brain. Folder
  names are sent only after the screen asks for them, and never the contents.

### Changed

- **`setup --web` returns instead of blocking.** With nobody watching a
  terminal it leaves the waiting to a background process, so an agent's shell
  call cannot time out while somebody reads the screen. `--wait` restores the
  old blocking behaviour for scripts that want it.
- **One sign-in for the whole install.** The screen uses your memgineering.com
  session, so a person already signed in is not asked again — and there is no
  separate device code to approve on top of it.
- **The setup screen no longer runs on your machine.** The 127.0.0.1 page and
  its local server are gone; `setup --human` and `setup --agent` remain for
  machines with no browser or when you would rather the agent decided.
- **Setup stops claiming you must restart.** Commands and recall work
  immediately; only the guidance files setup writes wait for your next
  conversation, and that is what it now says.

### Agent guidance

- The install banner and `memgineering-setup` changed: `setup --web` is the
  default path, it returns straight away, and the pairing code it prints is
  meant to be shown to the user — the screen asks them to compare it. Restart
  your agent session after upgrading so the new guidance is loaded.

## [0.17.0] — 2026-08-30

### Added

- **One sign-in, both halves.** `memgineering login` now links your registry
  account automatically — same Google account, no extra step — and stores a
  registry session next to the brain token. `memgineering whoami` shows both
  identities (brain name and registry username); `memgineering logout` ends
  both. If the registry half is ever unreachable during login, the brain
  sign-in still completes and whoami says how to link later.
- **Approving a login is one click now.** The browser approval screen keys off
  your memgineering.com sign-in: signed in, you see who is asking and press
  승인 — no separate Google round trip. Signed out, the same page signs you in
  first (Google in a popup) and then asks. Consent is requested exactly once,
  when an account is first created.

### Agent guidance

- `memgineering-setup` explains the unified sign-in: one login carries brain
  and registry credentials together, and `whoami` reports both. Restart agent
  sessions after upgrading so the refreshed guidance loads.

## [0.16.0] — 2026-08-30

### Added

- **Opt-in anonymized error reporting.** When the CLI itself breaks — the
  server unreachable, the server's own 500, or an unhandled crash — it can
  send an anonymous report: error kind, CLI/Node version, platform, and a
  sanitized message excerpt (paths, tokens, and identifiers stripped;
  200-character cap). Never note content, never commands, never identity —
  the server table has no columns identity could land in, and expected
  refusals (like `no vault is linked`) are never reported. Off by default:
  `memgineering setup` asks once in a terminal, `--error-telemetry on|off`
  answers by flag, and `MEMGINEERING_NO_TELEMETRY=1` overrides everything.
  Reports are deleted after 90 days. The privacy policy
  (api.memgineering.com/privacy, effective 2026-08-30) documents all of it.

### Agent guidance

- `memgineering-setup` explains the telemetry question and both
  off-switches, so an agent running setup for someone can relay the decision
  instead of guessing it. Setup never prompts without a terminal — an
  unanswered question stays `undecided`, which behaves as off. Restart your
  agent session after upgrading so the refreshed skill is what gets read.

## [0.15.1] — 2026-08-29

### Fixed

- The 128-character cap on `scope` and `asked_from` is now spelled once, in
  the engine both sides already read, instead of living as three hand-copies
  that each admitted nothing would catch their drift. Same number everywhere;
  no behaviour change.

### Agent guidance

- The hub's reflex table gains a fourth row: a vague opening — a new folder,
  "where were we", picking work back up — is now a `memgineering resurface`
  reflex, not just a bullet further down. Measured before and after on a
  fast-tier model in the lab: the same session that skipped resurface twice
  runs it first with the row in place, and the project-aware opening lands.
  Restart your agent session after upgrading so the new hub is what gets read.

## [0.15.0] — 2026-08-29

### Added

- **A folder knows which project it is.** `memgineering project` names the
  project the current folder counts as — derived from the git remote
  (`owner/repo`), else the checkout's folder name, else nothing; worktrees
  and subfolders of one checkout answer the same. `memgineering project
<name>` binds your own name to the repository and `--unset` returns to the
  derived one. Renaming does not move history: what was recalled under the
  old name stays recorded there, and the command says so whenever it
  changes anything. Derivation reads `.git/config` directly — no
  subprocess, so the session-start hook's deadline is never spent on it.
- **A note remembers the project it was born in.** `remember` inside a
  project folder stamps that project as the note's `scope` automatically.
  An explicit `--scope` still wins; the new `--no-scope` writes a
  machine-wide note on purpose — rules especially, since a rule stamped
  with one project's scope drops out of another project's `--scope`
  recalls. A derived name the server would refuse (over 128 chars, or
  nothing once normalized) is skipped silently and the note is written
  unscoped — an ambient signal never fails a command. The `YYYY-MM` noise
  scope that path inference used to give observations is gone for new
  notes.
- **Reads say where they were asked from — as a name, never a path.**
  recall, open and resurface now send `asked_from`, the folder's project
  name, and a hosted brain records it beside what was returned. The local
  event log records the same name next to the `context_dir` it always
  kept. The working directory itself still never leaves the machine; the
  privacy page names the new field, what it holds, and its 90-day window.
- **A hosted resurface finally ranks by "asked about here."** When the
  session's folder names a project, the hosted ranking weighs what was
  asked about in that project first — the same weight a folder brain has
  always given "in this folder" — and says so honestly: `ranked_by` gains
  `asked about in this project`, a card's reason reads `recalled 2× in
this project`, and the footer names which project those words mean. A
  brain with no history yet ranks exactly as before and claims nothing.

### Changed

- The hosted resurface footer no longer claims a hosted brain cannot know
  where a question was asked from. It now tells one of three truths: which
  project the ranking used; that this folder names no project, so nothing
  was sent; or that the server was sent the signal and does not rank by
  project yet. `resurface --json` carries `asked_from` so a machine reader
  can tell those cases apart too.

### Compatibility

- An older server ignores `asked_from` entirely (unknown fields are
  dropped); the CLI reads the three-entry `ranked_by` and says the server
  does not rank by project yet, rather than letting the silence read as an
  empty folder signal. An older CLI against the new server sends nothing
  and behaves exactly as before. Event lines written before the field
  existed still parse and still rank.

### Agent guidance

- `memgineering-recall` (what the project signal means and which footer to
  trust), `memgineering-writing` (the automatic scope stamp, and
  `--no-scope` for machine-wide rules) and `memgineering-setup` (the
  `project` verb) were updated. Restart your agent session after upgrading
  so the new guidance is what gets read.

## [0.14.0] — 2026-08-29

### Added

- **A hosted brain's base files can finally be written.** `memgineering
base-write 01_BASE/USER.md --input <file|-|text>` fills or replaces the
  body of a `01_BASE/` file on a hosted brain — the files `onboard` points
  at, which until now could only be filled on a folder and left a hosted
  brain reading as a blank form forever. The `memgineering:` block above
  the body survives byte-for-byte, a body that would itself parse as
  frontmatter is refused rather than stored as a note that invents its own
  id, and replacing requires the revision a prior read handed you. On a
  folder brain the verb refuses and names the file to open instead: there,
  bodies belong to your own file tools, and that has not changed.
- **The write is in the ledger, and `undo` takes it back.** A base write
  records the same row every other change does; `undo` restores the
  replaced body, or deletes the file when the write is the one that
  created it. The replaced prose waits OUTSIDE the ledger, for 90 days —
  the ledger records hashes and a reverse patch, never a note's text, and
  an append-only copy of deleted prose would be one nothing screens. After
  90 days the sweep takes it and that particular write can no longer be
  reversed; the refusal says so plainly rather than calling it "expired".
  The privacy page names this store and its window.
- **Boundaries screen base writes too**, with one exemption: a note that
  declares `never_store` words may say its own words in its own body —
  which is what a BOUNDARIES.md is for — and that write carries the
  `declared` mark in the ledger, so a crossing the record cannot name is
  not possible. Other notes' declared words still refuse there.
- **A draft leaves a ledger row the moment it exists.** `propose` (and the
  hosted equivalent) now records that a draft was made, so a proposal that
  expired unseen is visible in `log` instead of having never existed. The
  row carries no patch and no hashes, because nothing changed: undoing it
  is refused with the way out named — decide it, approve or reject. A bare
  `undo` steps over a waiting draft rather than refusing because one is
  pending, and `evidence` counts drafts on their own line instead of
  inflating what changed.

### Changed

- **`revise` against a hosted brain now answers with the boundary words the
  note actually holds**, parsed from the bytes that landed rather than the
  ones that were sent. `--never-store-add` uses that answer instead of
  reading the note back, so widening a boundary costs one round trip fewer
  while the check that catches a server storing something other than what
  it accepted stays exactly as strong. A server too old to answer that way
  is detected by the absence and read back as before.
- `revise --json` against such a server therefore carries a `never_store`
  field.

### Fixed

- **The `undo` line printed after a `--local` write now says `--local`.**
  It printed `--vault` or nothing, so on a machine signed in to a hosted
  brain the suggested undo acted on the cloud brain — a suggestion that
  failed when followed, on the exact machine `--local` exists for. Both
  flags print when both were passed.
- The refusal a folder brain gives `base-write` names the file to edit in
  full; an earlier form truncated long paths, cutting off the one thing
  the message exists to say.

### Agent guidance

- The `memgineering-writing` skill changed: onboarding branches on where
  the brain lives (file tools on a folder, `base-write` on a hosted
  brain), the line claiming no route can edit a base file's body is gone,
  and the `propose` section says a draft leaves a ledger row and is closed
  by deciding. **Restart your agent session after upgrading** so the new
  guidance is what gets injected.

### Note for older clients

Two ledger verbs are new (`write`, `propose`). A CLI older than this
release skips a line it does not recognise in a folder brain's ledger, and
its bare `undo` then refuses outright rather than reversing the wrong
thing — it stops instead of guessing. Upgrading both ends removes the gap.

## [0.13.1] — 2026-08-28

### Changed

- **The README matches the CLI it ships with.** It had drifted in the ways
  that mislead: "Nothing is uploaded" predated hosted brains (now: nothing is
  uploaded until you `push` or connect one); the brain-resolution order
  omitted the signed-in machine pointer, which outranks every folder rule;
  the command table was missing thirteen verbs, including the entire account
  group; and storage boundaries — the control "Your notes stay yours" is
  about — were absent entirely. Also fixed: the environment table now lists
  `MEMGINEERING_API_URL` and `MEMGINEERING_AGENT_HOME`, the tool list names
  what `setup` actually installs into (Claude Code, Codex, Grok, Gemini CLI),
  and `resurface`'s folder-local ranking signal is described as existing only
  for a brain on this machine. No behaviour changed.

## [0.13.0] — 2026-08-28

### Added

- **Widening a boundary is one word, not a retyped list.**
  `revise <ref> --claim "…" --never-store-add "therapy"` adds words to a
  note's declared boundary while keeping every word already there —
  `--never-store` REPLACES the list, so the old remedy was to retype it
  and one transcription slip silently narrowed a boundary. Only the new
  words are validated; the declared ones are grandfathered, so a list an
  older rule set accepted can still be widened. Refused: a note that
  declares no boundary (start one with `--never-store`), the flag beside
  `--never-store` / `--no-never-store` / `--input`, and an addition
  where every word is already held. After a hosted widening the CLI
  reads the note back and warns loudly — on the human line and as
  `never_store_dropped` in `--json` — if the words did not land; honest
  framing: on today's servers that read is drift-defense (a server that
  rewrites or partially accepts the list), not version-skew protection,
  because a server too old for boundaries makes the no-declaration
  refusal fire first. If the read-back itself fails after the write
  landed, the command reports "could not confirm" instead of failing a
  revision the server already holds.
- **The semantic suggestion now recommends the additive form.** The
  remedy command printed after a near-boundary write — human line and
  `--json` hint alike — is built by the CLI and says `--never-store-add
"<the word>"`, so following it can no longer delete the words already
  declared. The regression pin is a negative match, because
  `--never-store-add` contains `--never-store` and a substring check
  would pass on the destructive form.

### Fixed

- **`proposals approve|reject|rebase --vault <path>` acts on the brain it
  names.** The parent `proposals` command declares `--vault`/`--local`
  for its own listing, and commander parses a parent's options out of
  the whole argv — so the subcommands received nothing at ANY flag
  position and fell through to the linked brain: on a machine signed in
  to a hosted brain, an approval aimed at a folder went to the cloud.
  The subcommands now hear the flags wherever they are written (the last
  occurrence on the line binds), and the undo hint printed after an
  approval names the brain the write actually landed on.
- **The local `revise --input` door screens `claim.scope`.** It was the
  one user-prose field reachable through `--input` that the boundary
  screen did not see. Honest framing: the engine currently discards
  scope on this path, so this shuts a door rather than plugs a leak —
  it guards against that internal list ceasing to be true.

### Agent guidance

- The `memgineering-writing` skill's widening section changed: add a
  word with `--never-store-add`, replace or narrow a list with
  `--never-store`, and a repeated did-not-land warning means stop and
  tell the user. Restart your agent session after upgrading so the new
  guidance is what gets injected.

## [0.12.0] — 2026-08-28

### Added

- **A declared storage boundary now refuses the write that breaks it.**
  `remember --never-store "health, hospital, …"` records the user's own
  sentence plus the word list that enforces it (`--never-store` implies
  `--rule`, so the declaration shows up in `memgineering rules` and the
  before-edit hook). From then on, a write carrying a declared word is
  refused with the matched word and the declaration quoted back — on a
  hosted brain and on a folder alike, whether or not the agent read
  anything first. Every door is screened: `remember`, `revise`'s claim /
  summary / title, curation's free-text fields, a proposal's added lines,
  and each note of a bulk `push` (one refusal no longer stops the batch;
  the rest upload and the summary names what was refused). The failure
  this closes was measured: a fast-tier agent wrote two health facts on
  its first turn having opened nothing; in the round-12 rerun the same
  agent was refused and the facts stayed out.
- **Refusal is lexical by measurement, not by preference.** Against the
  production embedding profile, semantic similarity cannot separate what
  must be refused from what must be allowed at any threshold
  (`docs/research/boundary-matching-2026-08.md`) — so the words the user
  chose are the entire law: deterministic, explainable, zero-latency,
  identical hosted and local. The matcher sees words as written — no
  stemmer, so declare nouns; one-character terms are refused at
  declaration time because they match half the dictionary; CJK terms
  match inside words (that is what makes particles work), Latin terms on
  word boundaries.
- **What the words miss, a suggestion surfaces — and it never refuses.**
  On a hosted brain with embeddings, a stored note that reads close to a
  declared boundary while containing none of its words comes back with
  one line naming the declaration and both actions: `undo`, or widen the
  list. The catch rate on paraphrases is partial by measurement (a
  25–50% band on hand-built sets) and it interrupts rarely (4% of benign
  writes measured) — it exists so the user learns their word list has a
  hole, not to detect paraphrase. Any embedding failure drops the
  suggestion silently, never the write. A brain with no declarations
  pays one SQL lookup and nothing else — no matching, no extra
  embedding call.
- **Curating a boundary.** `revise <ref> --never-store "<words>"`
  REPLACES the word list (`--claim` required — the restated boundary is
  part of the edit), `--no-never-store` lifts the list while keeping the
  note, and retiring the declaration lifts the boundary entirely: a
  retired or excluded declaration stops refusing.
- **Crossing a boundary on purpose leaves a mark.**
  `remember --override-boundary <declaration-path> --reason "<why>"`
  stores the write anyway. The path is only learnable from the refusal
  itself, the reason is enforced server-side, and the ledger records the
  crossing — visible in `memgineering log`, counted by `evidence`.
  Declaring a boundary is itself marked in the ledger, so the audit
  trail starts at the declaration. Honest limit: the override's
  `--reason` is free text and unscreened; guidance forbids restating
  blocked content there, but nothing enforces it.

### Agent guidance

- The hub and the `memgineering-writing` skill changed substantially:
  how to record a declaration (nouns, generous list, nothing
  one-character), what to do when refused (the override is the user's
  call, never a retry reflex), and why `--never-store` REPLACES rather
  than adds. Restart your agent session after upgrading so the new
  guidance is what gets injected.

## [0.11.1] — 2026-08-27

### Added

- **Storage boundaries.** `01_BASE/BOUNDARIES.md` now invites the second kind
  of boundary alongside "ask before doing": topics you never want written into
  the brain at all ("do not keep anything about my health here"). The template,
  `onboard`'s interview questions, and the agent guidance all carry it, and the
  guidance tells an agent to check the file before recording anything in a
  commonly guarded domain. Honest limit, measured in fresh-session rounds: the
  check holds for agents that read before writing; a fast-tier agent that fires
  `remember` reflexively can still miss it — closed in 0.12.0, where a declared
  boundary refuses the write itself (this entry originally promised an
  "advisory"; what shipped is a refusal).
- **A fact carried in from another store names its source.** New guidance
  section: when memories are migrated from another tool's files or a pasted
  document, the `--reason` names the source file — never a confirmation that
  did not happen in the session. Measured 2/2 across model tiers after one
  round of guidance.

### Fixed

- **`open` shows a base file's body at card depth**, hosted and local. The
  body is where `01_BASE/` answers live; a card that rendered only title and
  path sent an agent away empty from the exact file it was told to check. A
  hosted card that still withholds an ordinary note's body now says how to go
  deeper (`--detail`), matching the local card.
- **Intermittent `could not reach … fetch failed` on networks with broken
  IPv6.** Node's address-family race gives each connect attempt 250 ms; on a
  network whose working IPv4 connects in ~300 ms, every request died as
  `ETIMEDOUT`. The CLI now allows 1250 ms per attempt, names the real cause in
  the hint instead of `fetch failed`, and retries (twice, short backoff) only
  when the error proves the request never left the machine — a post-send
  failure is never retried, so a `remember` cannot be written twice. The hint
  says "Nothing was sent or changed" only when that is provable, and otherwise
  says the request may have reached the server.

### Agent guidance

- The hub and `memgineering-writing` skill changed (storage boundaries,
  cross-store provenance, the exact check to run before writing in a guarded
  domain). Restart your agent session after upgrading so the new guidance is
  what gets injected.

## [0.11.0] — 2026-08-26

### Added

- **`memgineering rename <new-name> [--brain <name-or-id>]` — a wrong name is
  one command, not an orphan.** Renames a hosted brain in place: notes, ledger
  and id untouched, this machine's pointer healed, other machines picking the
  new name up on their next command. A server that predates renaming is told
  apart from a missing brain and says which side needs updating.
- **`memgineering delete-brain <name-or-id> --confirm "<exact name>"`.**
  Deletes a hosted brain — every note, its ledger, its measurements — behind a
  three-way gate: an exact-name `--confirm`, a retype-the-name prompt when a
  person is at the terminal, and a hard refusal when nobody can answer.
  Deleting the brain this machine reads also clears the pointer, and says so.
  The server route existed since 0.6; the CLI now exposes it.

### Changed

- `create`'s follow-up and the `brains` listing hints now name `rename` (and,
  on the listing, `delete-brain`) so an agent mid-task finds the right verb
  instead of inventing a copy-rename that strands an orphan brain — the
  failure measured 3/3 in round 9.

### Agent guidance

- The `memgineering-setup` skill gained "Renaming and deleting a hosted
  brain": rename-not-delete for wrong names, the delete confirm contract
  (only on the person's explicit ask, never to tidy up), and `unlink --brain`
  as the non-destructive sibling. Skill trigger phrases now include renaming
  and deleting. Restart your agent session after upgrading.

## [0.10.0] — 2026-08-26

### Added

- **`memgineering create <name> [--user] [--language] [--about]` — a hosted
  brain without a folder first.** Creates the brain on the account (claiming a
  just-approved sign-in on its own), writes the six starter notes, records the
  answers as real content, asks the index to catch up without dying when it
  cannot, and points this machine at the result. A taken name is refused with
  nothing written — unless the brain holds only its own untouched scaffolding,
  which is an interrupted create, finished by running the same command again.
- **`onboard` reaches a hosted brain.** Same questions and JSON shape as a
  folder brain, judged with the server's own emptiness rule; a base note the
  brain does not hold at all is reported as `missing` with a hint that can
  succeed, never a revise instruction that would answer `ref_not_found`. The
  command gained `--brain <name>` and `--local`, resolving the same way every
  other verb does.
- **Setup now says how to connect a brain, cloud first.** The report gained a
  `brain` section telling the agent exactly what to run next in every state —
  pick one of the account's brains, create one, or carry a folder up — instead
  of ending at sign-in and leaving the machine brainless.

### Changed

- **An agent writing durable user facts into its own harness memory now gets
  redirected, once per session, at that exact moment.** The guard watches
  write-shaped tool calls aimed at an agent's own memory store (Claude Code's
  `projects/<dir>/memory` today) and says where the shared copy belongs —
  only on machines that actually have a brain. It never blocks anything.
- `use --brain` and `brains` refusals no longer name `push --brain` as the
  only way to make a hosted brain: `create` is the no-upload creator,
  `push --brain` the carry-a-folder-up one.

### Agent guidance

- The hub now opens with a reflex table: a standing rule runs `remember
--rule` NOW, a correction runs `remember`, anything settled runs `recall`
  first; plus two measured traps spelled out (loading a skill page saves
  nothing, and a correction that should hold next time takes `--rule`).
  Measured on the weakest tier: corrections reached the brain as binding
  rules in 1 of 10 baseline sessions and 4 of 5 with the table. The table
  then moved to judging INTENT over marker words — the one test is whether
  the words are meant to bind future sessions, in any language, with the
  English phrases demoted to examples and a counter-example added, trading
  weakest-tier literalism for generality on the owner's direction. Restart
  your agent session after upgrading.
- **An ambiguous correction no longer becomes a guessed rule.** When the
  user's words could mean just-this-task or from-now-on, the hub now says:
  do not guess — record without `--rule`, do the task, and ask in one line
  whether it should hold. Measured: bare corrections produced guessed binding
  rules in 2 of 3 baseline sessions and 0 of 5 with the path, with no new
  questions on clear-cut cases.
- The `memgineering-setup` skill reorders "Connect a brain" cloud-first —
  the account's brains, then `create`, then migrating a folder up with
  `push --brain` + `reindex`, with `link`/`init` as the machine-only path —
  and adds a section on turning migrated prose into memory (revise reinforce,
  never inventing a claim the note does not contain). Restart your agent
  session after upgrading.

## [0.9.1] — 2026-08-25

### Changed

- **Recall now crosses a Korean particle when the token carries a digit.** A
  bare query like `3반` finds a note titled `3반은 이론보다…`; the same bridge
  covers `3분기`, `2호점` and the rest of the class that neither whole-term nor
  substring matching could reach. Pure-Hangul matching is unchanged.
- **A hosted recall asked in one language now finds a note written in another
  when the semantic channel is confident.** When the embedding model has
  measured both sides and prefers a candidate by a clear margin, that candidate
  takes rank 1 — `refund policy` now surfaces the Korean refund note it used to
  miss entirely. A retired or superseded note still never outranks an active
  one. Local (offline) recall is unaffected, since it runs without the
  semantic channel.
- **An empty recall now says which LOCAL brains it did not read.** The hosted
  half of this shipped in 0.9.0; a machine with two linked local brains and no
  account still got advice about wording and nothing about the brain that was
  never searched — three models in a row concluded a note on disk did not
  exist. The footer names the searched brain and prints a runnable
  `--vault` command for each of the others.

### Agent guidance

- The hub and `memgineering-writing` now tie `--reason` to attribution: write
  "the user" unless a name was actually given, and never attribute a decision
  to somebody the conversation has not mentioned. Measured before the clause:
  one model invented a name in four writes out of four; after: zero in five.
  Restart your agent session after upgrading so the refreshed guidance loads.

## [0.9.0] — 2026-08-25

### Added

- **The six read commands can inspect another hosted brain without switching
  the machine to it.** `recall`, `resurface`, `open`, `evidence`, `rules`, and
  `log` now accept `--brain <name>` for one command, by name or id, and say
  which brain answered. The stored `brain.cloud` pointer is unchanged. Unknown
  names are refused with the account's list; signed-out use is refused
  separately; `--local` and `--vault` are refused alongside `--brain` rather
  than one option silently winning. The one-command target is not extended to
  write verbs.

### Fixed

- **A recall that finds nothing now says which brains it did not search.** On an
  account with more than one hosted brain, `_Nothing matched._` used to be
  followed only by advice about query wording — so a fact sitting in the next
  brain read as a fact never written down. The empty result now names the
  unsearched brains and prints a runnable `--brain` command for each, above the
  wording advice. The lookup runs only when nothing matched, and a failure to
  reach the server leaves the old footer rather than turning an empty result
  into an error.
- **A handle from `recall --brain <name>` or `resurface --brain <name>` can be
  pasted and run.** The `open:` line printed an unqualified handle even when the
  search had been aimed at another brain, so the tool's own printed instruction
  resolved against the wrong brain and reported the ref as unknown. Aimed
  elsewhere, both commands now print a whole runnable command —
  `memgineering open <handle> --brain "<name>"` — rather than the `open:` label,
  which read as a command without being one. On the brain this machine points
  at, the label is unchanged.
- **`open` on a hosted brain names the brain it searched.** `nothing in this
brain matches: <ref>` did not say which brain that was, and its hint told a
  CLI reader to issue a raw HTTP POST. It now names the brain, says handles
  belong to the brain they were recalled from, and gives the `--brain` form.
- **The zero-result footer stops claiming everything was searched.** It
  enumerates the fields it looked at and printed below the line naming an
  unsearched brain, so the last thing on screen read as an all-clear. It is now
  scoped: "Within this brain, titles, aliases, summaries and note bodies are all
  searched".
- **The zero-result footer stops advising `--scope` to people who never passed
  it.**
- **`link --dry-run` points at the approval step that actually works.** Its
  final line said to run again without `--dry-run`, but a non-interactive run
  without it reaches the same refusal again. After the preview is approved, it
  now names `--yes`, which records that decision and builds the index.

### Agent guidance

`memgineering-recall` documents one-command reads from another hosted brain.
Restart your agent session after upgrading so it picks up the change.

## [0.8.0] — 2026-08-23

### Added

- **`memgineering unlink --brain` stops reading the hosted brain.** There was no
  way to clear that pointer — `use --brain ""` is refused and `logout` leaves it
  in place on purpose — so a machine-wide setting had no way back to the state it
  started in. Nothing on the server is touched, and it says so.
- **`memgineering brains` names whose account it is and which server**, so
  "what is this computer connected to" takes one command instead of three.
- **`memgineering brains` lists the hosted brains on your account**, with a note
  count and a creation date, and marks the one this machine reads. There was no
  listing at all: the only way to learn the names was to pass one you knew was
  wrong and read the refusal — and the sub-skill documented that as the
  technique, so the docs taught guessing. `--json` carries `current` at the top
  level. An absent count is `null` rather than `0`, because zero notes is an
  empty brain and no count is a server that does not send one.

- **`memgineering use --brain <name>` points this machine at a hosted brain.**
  `push --brain` and `pull --brain` already took one by name and nothing could
  point at one, so switching which brain you read meant pushing a folder into it
  — an upload as the price of changing a setting. Takes a name or an id, says
  which brain it stopped reading, and `--json` carries `changed` so "already
  there" and "switched" are told apart. It does NOT create: pointing at a brain
  that does not exist would leave every recall answering from an empty one, which
  from the outside looks exactly like having lost the notes, so an unknown name is
  refused with the account's list. A folder path, `--default` and `--here` are
  refused alongside it rather than ignored — they bind a folder, and this is one
  setting for the whole machine.

### Fixed

- **A note's own words can no longer start a line of memgineering's output.**
  A title, a summary, a brain name — anything the tool prints inside a line —
  is now folded onto one line first. It was not, and a value carrying a line
  break ended the tool's sentence and began one of its own. In `recall` that
  looked like an extra result card; whatever it said appeared to come from
  memgineering rather than from the note. The tools reading this output are
  agents, so that distinction is the whole point. Roughly 120 places across
  every command, plus a test that fails if a new one is added. `--json` is
  unchanged and still carries the full value, line breaks included.
- **A hosted brain's name is stored as one line.** The server accepted a line
  break in a name, so the same forged line reached every client, not just this
  one. Names are folded rather than refused — a slash is still refused, because
  a synced brain becomes a folder and a slash would make it two.

- **`logout` now says your notes are untouched**, and that this machine keeps
  which brain it was reading so a later `login` resumes. It said only that a
  token was revoked, which is not the sentence somebody signing out is waiting
  for.
- **An unknown command is answered with commands.** `memgineering disconnect`
  used to get "memgineering takes `--version` `--json`" — true, useless, and it
  reads as though the tool has two features.
- **`logout`'s description says it signs out of your account**, not "of a hosted
  brain". That wording made three disconnect-shaped verbs indistinguishable.
- **Unlinking the last brain no longer leaves a default naming it.**
- **`MEMGINEERING_AGENT_HOME` is listed in `--help`.** It is what keeps `setup`
  off a real machine, and it was the only one of five missing.

- **A signed-out machine, and one whose token was rejected, are both told to sign
  in rather than to make a new brain.** The refusal that names the account's
  brains treated any failure the same way and fell back to "link a folder · or
  start a new brain" — including for a 401, where the server has just confirmed
  the account exists and the notes are on it. Only a server that cannot be
  reached falls back now.
- **That refusal cannot stall a command any more.** It makes one request with no
  retry. It had inherited the ordinary 429 ladder — three retries sleeping the
  server's `retry-after`, capped at a minute each — which on a rate-limited
  server turned an instant offline answer into minutes and, past an agent's
  command timeout, into a killed command rather than a refusal.
- **`use --brain` on a machine with no account no longer points at `--local`,**
  which it does not accept. It names `memgineering login --emit-only` instead.
- **`use --brain <name>` refuses a flag written where the name goes.**
  `use --brain --default` bound `--default` as the value, so the
  cannot-combine check never ran, the command asked the server for a brain by
  that name, and the refusal recommended `push --brain <name>` — which creates.
  Following it produced a hosted brain literally called `--default`.
- **`use --brain` moves the pointer when only the SERVER differs**, and prefers
  an id over a name that merely looks like one. Both were silent wrong answers:
  the first left the machine on the old host reporting "Already using", the
  second resolved a different brain through the handle this command advertises
  as unambiguous.
- **`use --brain` says when the brain it just pointed at is empty.** The count
  was in the response already. Pointing at an existing-but-empty brain produced
  the same experience as pointing at one that does not exist — which is the thing
  the no-create refusal exists to prevent.
- **`push` no longer tells you there is no way to point back without uploading.**
  0.8.0 added exactly that verb; the sentence now names it.
- **The "not set up yet" notice stays quiet only for a pointer this machine can
  actually read.** It checked that a hosted brain was named, not that it was on
  the server currently configured — so a pointer left behind by a different host
  silenced the notice on a machine that could answer nothing.
- **"No brain is linked" no longer sends somebody whose notes are on their
  account to create an empty one.** Signed in, holding hosted brains, and pointed
  at none of them, the refusal offered `link` and `init` — and an agent that
  follows `init` makes a third empty notebook and reports that the notes are
  still gone. It now names the account's brains and `use --brain`, and says in as
  many words not to run `init` for this. Found by fresh-context agents: three of
  ten hit it, one on the ask "i think my notes are gone", which is exactly when
  it fired. The offline refusal still stands unchanged when the account cannot be
  reached, holds nothing, or `--local` was asked for.
- **The "not set up yet" notice stops firing on a machine that is working.**
  It reads `system.installed`, which records whether `setup` ran and says nothing
  about whether this machine can read and write — so it printed above successful
  output on every command. Worse, it tells the reading agent to run
  `setup --agent`, which re-points the brain: the one action it demands would
  undo a `use --brain` the user had just asked for. Ten of ten fresh agents saw
  it over working output; four named running it as the trap they nearly walked
  into. It now stands down whenever a hosted brain is pointed at.

### Fixed

- **Your standing rules now reach an agent before it edits a file on a machine
  that reads a hosted brain.** `--rule` exists so a decision arrives before the
  work rather than after somebody asks, and the hook that delivers it read only a
  brain in a folder — so on a signed-in machine it delivered nothing. Measured on
  a real account: `rules` answered seven and the hook answered none.
- **A rule can no longer put its own line into an agent's instructions.** Rule
  text lands there verbatim, and a newline in one produced a second line with no
  bullet in front of it — from inside that context, indistinguishable from
  something the tool wrote.
- **Unlinking a folder no longer stops this machine reading its hosted brain.**
  The config write rebuilt one object and dropped every key it did not name, and
  the account pointer was one of them — so `unlink <folder>` sent every later
  recall somewhere else with nothing on screen to explain it.
- **`unlink` no longer says "no brain is linked yet" while `use` names a hosted
  brain.** It asked only the resolver that knows about folders, so the two
  commands answered a single state two opposite ways — and its advice was to
  create a brain, which for somebody whose notes are already in one ends in a
  third empty brain.
- **`setup --dry-run` tells "nothing to change" apart from "no tools found".**
  Both printed `Would change 0 file(s):` over an empty list. The second is what
  an ordinary re-run looks like, so the common case read as the alarming one.

### Agent guidance

`memgineering-setup` documents the new verb. Restart your agent session after
upgrading so it picks it up.

## [0.7.5] — 2026-08-23

### Fixed

- **The approval list now shows the claim — what the note would say — above the
  reason it is being changed.** `proposals approve` has no confirmation step: it
  applies the change and shows the diff afterwards, so the list is the only
  place a decision is made, and it was carrying the argument for a change while
  withholding the change itself. Cut to one line on screen; whole under
  `--json`. Null for `retire`, `unretire` and `reclassify`, which assert no
  conclusion. Showing it for a **hosted** brain needs the brain server deployed
  as well; against an older server the row says the claim is unavailable rather
  than rendering as though the action had none. Brains in a folder need nothing.
- **`consolidate` candidates name their notes.** A row gave an id and a path,
  which say which FILE a candidate is about and nothing about what it says — so
  you could not tell which notes a candidate was even about without opening both.
  The row still does not carry their claims: deciding which of a pair is right
  means reading them, and the row is what tells you which two to read.
  Titles are cut at 72 characters with an ellipsis, so a short title and a
  truncated one are never confusable. (Characters, not columns — a Korean title
  is about twice as wide on screen.)
- **`reindex` reports what it left out.** It listed notes refused for their name
  or their content and said nothing about ones a `.memgignore` rule or a symlink
  kept out of the index, so "✓ rebuilt 3 note(s)" could not answer "where is my
  note". It now prints the same four-rule block `push` prints. `--json` gains
  `not_indexed`, `denied_explicitly`, `excluded_by_rule` and `skipped_symlinks`
  — the count is `not_indexed` rather than push's `not_sent`, because nothing is
  sent from here.
- **A title or claim cut mid-emoji no longer comes out as broken text.** The
  truncation counted UTF-16 units, so a cut landing between the halves of a
  surrogate pair emitted a lone surrogate. It counts characters now.
- **A rule that excludes a FOLDER now names the folder.** `push` and `reindex`
  both stop walking at an excluded directory, so the notes inside are never
  enumerated — and both reported a held-back count of zero and printed nothing
  else, so a brain whose entire archive was excluded looked exactly like a brain
  that lost nothing. The count is still an honest floor; `excluded_folders` in
  `--json` and a named line on screen say what it is a floor of.
- **Note text is stripped of C1 controls and bidi format characters, on both
  sides.** Only the `ESC`-introduced escape sequences were removed. A terminal in
  8-bit mode reads U+009B and U+009D as the same two introducers with no `ESC`
  byte; U+0085 is a line break, which broke the one-line guarantee the new title
  and claim rows depend on; and a bidi override can make a line display in an
  order its bytes do not have. U+2028 and U+2029 go too — `quoteBlock` splits on
  `\n` alone, so a note containing one could resume outside the quote that marks
  it as the note's words rather than the tool's. Escape sequences are read by
  ECMA-48's grammar now rather than run to the next plausible-looking byte, so a
  stray marker costs a few characters instead of the rest of the line. Measured:
  one character before pure Hangul, two before `launchctl 로 한다`, five before
  `21 August`, six before `123 abc` — against the whole remainder before. U+0085,
  U+2028 and U+2029 are translated to a newline rather than dropped, so a break
  in a stored note stays a break instead of welding the words on either side.
- **Security: text pasted out of a terminal or a chat window can now be refused,
  and a hidden character can no longer sneak a password past the check that looks
  for one.** If a proposal or a `--reason` is rejected for carrying invisible
  formatting, nothing was saved — retype the words as plain text and run it again.
  What was wrong: the check read normalised text, and normalising could not
  win: deleting the marker left its parameters between a label and its value,
  and consuming the sequence deleted label characters instead — each fix opened
  the other hole. The screen now refuses a proposal whose prose contains an
  escape or control introducer at all, which has no such seam. The same rule now
  guards `--reason` on every write verb: that text goes into the ledger, which is
  permanent and travels with the brain. Note text itself is still stored rather
  than refused — blocking a save is the worse trade on the main write path, where
  the commonest source of a stray control byte is a mis-decoded file — and is
  protected instead by the credential detector, which now reads the text with
  control introducers removed as well as with them left in, so a label split by a
  hidden byte is still seen as a label. That widening cuts both ways and the
  second half is worth knowing: a note ALREADY on disk whose text hides a label
  this way is now refused on READ, where 0.7.4 read it fine. Both codes involved
  are weak ones, so `.memgallow` overrules them. The two copies of the normaliser are
  hardened and a parity test compares them as source, because they had already
  drifted once.

### Changed

- `reindex` lists markdown only where it used to list every denied path, on
  screen and in `denied_by_name` alike, matching `push`. A denied `.env` was
  never a note anybody expected in a note index.
- `push`'s nothing-to-upload error no longer tells someone to check their path
  when the path was right and their own folder rule emptied the brain.

### Agent guidance

`memgineering-writing` and `memgineering-setup` describe the claim row and what
`reindex` now reports. Restart your agent session after upgrading so it picks
them up.

## [0.7.4] — 2026-08-19

### Changed

- **Signing in now asks the person to agree, and an account is not created until
  they do.** The approval screen carries three required consents — the terms,
  the handling of personal data, and being 14 or older — as three separate
  boxes, because they are three separate statements. An agent can run every
  other step of a setup; it cannot answer these, and `login` now says so in both
  its human output and its `next` hint so the agent stops and hands the question
  over.

- **The terms and the privacy policy exist**, served by the brain server at
  `/terms` and `/privacy` and linked from the approval screen. The privacy
  policy was written against the database schema rather than from a template:
  it names what is stored, what is not (IP addresses, request URLs, auth
  headers), that the embedding model runs on the server so notes reach no third
  party, and that recall queries are kept for 90 days. A test fails if a table
  holding something a person wrote stops being described there.

  This arrives with the server, not with this package — an older CLI reaches the
  same screen and gets the same gate.

## [0.7.3] — 2026-08-18

### Fixed

- **The "not set up yet" notice now reaches `--version`, `--help`, and a bare
  `memgineering`.** It was on every verb and none of those, which is backwards:
  a fresh agent session, given only "install memgineering", installed it and then
  ran `memgineering --version` to check its own work — the first thing anybody
  does after an install, and the one path the notice missed. It reported success
  and stopped, having never been told setup exists. `--version` still prints
  nothing but the version to stdout; the notice is on stderr, and it is printed
  once per run however many paths would have said it.

## [0.7.2] — 2026-08-18

Everyone who runs this CLI is an agent, and an agent can only act on what a
command actually prints. Three places were telling the user's agent nothing.

### Added

- **Any command run before setup finishes now says so, in markdown, on stderr**
  — what is missing, the two questions to ask, and the command to run, addressed
  to the agent rather than to the person. The same text has been in the install
  script all along and reached nobody: npm swallows lifecycle-script output on
  `npm i -g`, which is the exact command the README gives. Measured — npm 11.13
  showed it 0 times without `--foreground-scripts` and once with; npm 12 never.
  So the CLI says it itself, where nothing can suppress it, and stops saying it
  the moment the step is done.

  It goes to stderr because stdout under `--json` is one parseable document, and
  a preamble there would break every caller that parses it.

- **When setup has run and no brain is connected**, the same channel says that
  instead, with `link` and `init` side by side and a note that an existing folder
  needs no index and no frontmatter of its own — plain markdown is a brain.

### Changed

- **`setup` now signs in by default**, on both the flag path and the interactive
  one. It opens no browser: a pairing code is printed for the agent to show its
  user, and nothing exists on the server until they approve it. `--no-login` is
  the one flag that says "this machine only", and setup still reports which way
  it went.

  The old default skipped the account unless asked, to avoid sending anyone to a
  consent screen they had not chosen. Separating the account from the browser
  keeps that, and drops what it cost: an install that never mentioned accounts,
  and a user who discovered weeks later that their memory did not follow them.

### Agent guidance

- `memgineering-setup` now covers the sign-in default, what the pairing code
  means, and the two ways to hand setup to someone who would rather do it
  themselves (`--human` in your terminal, `--web` in their browser). **Restart
  your agent session after upgrading** so the updated guidance loads.

## [0.7.1] — 2026-08-17

### Changed

- **The semantic-search figures 0.7.0 quoted were measured on the set it was
  tuned against.** An independent set of 70 questions — written by someone
  reading only the notes and never a search result, with the expected note fixed
  from what they had just read — scores lower on the same brain and the same
  server: the right note is in the top five for **72.9%** of them and ranked
  first for **45.7%**, and for a question asked across a language, **61.1%** and
  **33.3%**. Text search alone scores 47.1% / 35.7% overall and 5.6% / 0% across
  a language on that set, so meaning still moves every category it touches, and
  cross-language remains the largest move either set shows. Both sets are real
  measurements; only the tuned one had been reported. Expect the lower pair from
  a question nobody tuned for.

### Fixed

- `recall --help` no longer offers `--detail summary`, `chunks`, and `full` as
  though a hosted brain could answer them. It now says which two levels a hosted
  brain does answer, and points at a brain in a folder or `open <handle>` for the
  deeper ones. The refusal was already correct; the help text described a
  different product.

## [0.7.0] — 2026-08-16

Recall reads what a note says, not only what it is called. And the pile of
near-duplicates that builds up in any brain that gets used now has a way out
that goes one approved change at a time.

### Added

- **Recall searches note bodies.** Only titles, aliases and summaries were
  matched before, so an answer written three paragraphs into a long note was
  unreachable unless its heading happened to name the question — which is the
  most common shape a real note has. Notes are now split at their own headings
  and indexed, and a body match is weighted below a card match, so a note that
  is _about_ your question still comes first and one that merely mentions it
  comes after.

  Measured on a 66-question labelled set built from questions actually asked.
  53 of them were tuned against and 77.4% have their answer in the top five; the
  other 13 were held back and never tuned against, and score 84.6%. The set
  scores 0% on
  questions asked in a language the notes are not written in — that is the
  honest state of it, and it is the next thing being worked on.

- **`memgineering recall --depth exact | standard`.** `standard` is the default
  and is the one that reads bodies. `exact` is the old card-only search, kept as
  a named depth for when you are naming a note you already know and would rather
  not pay for a pass over every body in the brain. Both rank by the same rules,
  so `exact` gives you a narrower answer, never a differently-ordered one.

- **`memgineering recall --budget <tokens>` caps how large an answer can get**,
  at 4,000 tokens unless you say otherwise, **and a trimmed answer says it was
  trimmed** — how many more matched, what the packet was estimated to cost, and
  what to do about it (`--json`: `truncated`). A short answer that does not
  announce it is short reads as "the brain holds nothing else on this", and that
  is the one failure a memory tool cannot afford. The ceiling lives in this CLI
  rather than in the engine underneath it, deliberately: a budget is only honest
  if whatever applied it is also rendering the notice, and not every caller of
  that engine can.

- **`memgineering remember --kind`** — one of `episode`, `fact`, `decision`,
  `preference`, `goal`, `procedure`. Optional, and it stays optional: an agent
  that has just been told "we're going with Postgres" knows it is recording a
  decision and can say so, and one that does not know says nothing. An
  unclassified memory is a normal memory; a brain filling up with confident
  mis-filings is worse than one that stays quiet, and promoting a note later is
  a proposal with a reason attached.

  Your own `type` — whatever word your notes already use, in your own language —
  is a separate field and is untouched by this. A note carries both, and both
  are on the card in `--json`. Against a hosted brain the server echoes back
  what it stored, so a newer CLI can tell that an older server dropped the field
  instead of reporting a success for something that was not kept.

- **A note can list the names it is known by.** `entities:` in the memory block
  joins `aliases:` in what a query is matched against, so the words a subject is
  actually called reach it without being worked into the title.

- **A rule now outranks an ordinary memory that matched just as well.** Until
  now the engine carried "this binds" on the card and did not rank on it. The
  asymmetry is the argument: a fact that does not surface costs the reader some
  context, and a rule that does not surface costs them a rule broken, which they
  hear about from the person who set it. How much it can do depends on which of
  the three searches found the note, and it is worth being exact about that.

  Against **card** matches — title, alias, entity, summary, scope — it settles
  ties and settles nothing else. Those scores move in fixed steps, the nudge is
  smaller than the smallest step, so a note that matched the card better still
  comes first, always.

  Against **body** and **meaning** matches it does more, because those scores are
  continuous and often smaller than the nudge itself. A rule that mentions your
  subject in passing can come ahead of a note whose body is squarely about it.
  On the labelled set, once meaning is being searched, turning the boost off
  reorders most answers — but it changes which note comes **first** in none of
  them, and the top three in 30 of 66. So on that set it moves rules up the
  page and never decided the answer. It is one 17-note brain and 66 questions,
  so read that as what was measured rather than as a guarantee.

  A memory whose `kind` is `decision` or `preference` gets half as much, since
  the engine noticing that a note is decision-shaped is weaker evidence than its
  author marking it.

- **Tidying a brain up, as three verbs where only the last one touches a note.**

  `memgineering consolidate` reads the brain and reports pairs worth a look —
  titles made of mostly the same words, two notes in one scope naming the same
  thing, a disagreement nobody settled, a note marked as binding but filed as
  something other than a decision. **It files nothing.** A run that finds twelve
  candidates leaves the proposal count at zero, on purpose: detection can see
  that two notes look alike and cannot see which one is right, why, or what you
  actually concluded. On a large brain it stops after a fixed number of pairs
  and says the list is a sample rather than the whole answer, instead of running
  for half a minute and looking thorough.

  `memgineering propose <action> --memory <id> --claim … --reason … --excerpt …`
  is where the judgement goes in, and it still writes no note. `--excerpt` is
  required for every action, including the new `reclassify`, which changes only
  what sort of memory something is: you are asking somebody to approve a change
  to their own notes, and "this reads as a decision rather than a session log"
  is exactly the judgement they cannot check without the sentence it came from.
  A duplicate is two proposals rather than one, because one proposal changes one
  note — supersede on the one that stays, retire on the one it replaces —
  and approving one leaves the other waiting, which the list shows.

  `memgineering proposals` lists what is waiting, with `approve`, `reject` and
  `rebase`. Approving is the only step that writes to a note and it goes through
  the ledger like every other write here, so each one is one `undo` away from
  not having happened. `rebase` is the exit from the state that would otherwise
  be a dead end: a proposal is drafted against the note as it was, and when the
  note moves first, approving would apply consent that was given for a different
  change — so it is refused, and `rebase` recomputes it against what the note
  says today and hands it back for a fresh decision.

  **Both kinds of brain.** The same three verbs work on a brain in a folder and
  on a hosted one, with the same output either way — an agent does not have to
  know which it is talking to. On a hosted brain the proposals live on the
  server beside the notes, they are screened for credentials before they are
  stored (a proposal quotes your own words back at you, and those words sit in a
  database until somebody decides), and deleting a brain takes its proposals
  with it rather than leaving quotations of private notes behind.

- **A proposal that would change nothing is refused, and told what would.**

  Asking to retire a note that is already retired, or to reclassify one to the
  kind it already has, used to be accepted, approved, and recorded — a ledger
  entry for a change that did not happen, whose `undo` reversed nothing while
  reporting that it did. Now it is refused when you draft it, so the proposal
  never exists, and refused again at approval for the case where the note caught
  up in between. The refusal says what the note already reads and names the verb
  that would do something.

  `reinforce` is deliberately exempt. Recording that a conclusion still holds is
  that action's entire purpose, and it is supposed to leave the note alone.

- **A hosted brain can be asked a question in a language its notes are not
  written in.** Ask "how do we deploy" of a brain written in Korean and the
  Korean note comes back. Ask in words the note never used and it still comes
  back. On the labelled set this release is measured against, questions asked
  across a language went from **0% to 85.7%** answered at rank one, and questions
  phrased differently from the note went from **42.9% to 85.7%**; overall the
  right note is in the top five for **100%** of them, up from 77.4%. The slice
  held back and never tuned against moved with the rest, which is the part that
  says the search improved rather than the measurement being fitted to.

  Two things make it safe to rely on. A vector whose hash no longer matches its
  note is never used, so a stale embedding cannot answer for a note that has
  since changed — that note falls back to text search on its own. And what a
  brain excludes is excluded from this too: an excluded note is never sent to
  the embedding model, never returned, and its vector is deleted when you
  exclude it.

  **When meaning cannot be searched, the answer says so.** If the model is
  unreachable, too slow (there is a half-second budget, and the request is
  genuinely abandoned at it), or the index is in a state it cannot trust, the
  recall still answers from text and reports `semantic: "skipped"` with the
  reason — in `--json` and as a line above the cards. A quietly worse answer
  that looks like a normal one is the failure this exists to prevent.

  **Brains in a folder are unchanged**, by design: they search text, report
  `semantic: "skipped"`, and need no model installed anywhere.

  The server also grew a re-index endpoint that runs in batches, resumes where
  an interrupted run stopped, and always reports coverage — how many notes have
  a current vector and how many do not. **`memgineering reindex` reaches a
  hosted brain now**, the way every other verb does, and reports both layers
  separately; `--local` still forces the brain in your folder. `--rebuild` is
  the way out of the one state that has no other exit — a model that changed
  the shape of its answers without changing its name.

### Fixed

- **`push` now reports the notes it never sent.** A note held back by the name
  deny list or by an ignore rule was dropped before the upload and appeared in
  no summary — a 277-note brain reported `276 note(s) uploaded` and said nothing
  about the 277th. Found the only way it could be: by counting. The summary now
  gives the count, each path, and the rule that held it, and `--json` carries
  `not_sent`, `denied_by_name`, `denied_explicitly`, `excluded_by_rule` and
  `skipped_symlinks`. A run that held nothing back reads exactly as before.

  The deny list is a guess about names, not a reading of contents, so a false
  alarm is expected and now says so: rename the note or list it in `.memgallow`.
  One limit is stated rather than hidden — a rule that excludes a whole folder
  stops the walk at the folder, so the notes inside it are not counted.

- **`push --dry-run` promised something it could not keep.** It described the
  server's credential screen and said anything held back "would be listed in the
  summary" — but the rules on your own machine run first, and those exclusions
  never reached the server or the summary. It now lists exactly what your machine
  excludes, and says plainly that contents are what neither side can judge
  without reading the bytes.

- **`push` failing with "there is nothing to upload" now names the rule** that
  held each note, instead of pointing at `memgineering reindex` — which reports
  the name and content screens and says nothing about an ignore rule.

- **A `supersedes:` written as a single value is no longer ignored.**
  `supersedes: mem-abc` is what somebody writes when one memory replaces one
  other, and it parsed to nothing at all — no relation, no complaint, no way to
  find out. It is read as a one-item list now. Writing stays plural everywhere,
  because an older CLI reading a single value drops it silently and a note
  written today has to stay legible to the version already installed on somebody
  else's machine.

### Changed

- **`push --brain <name>` says when it changes which brain this machine reads.**
  It always repointed as a side effect and never mentioned it, and the repoint
  outlives the command: `recall`, `remember` and the memories a session opens
  with all follow it. It now names the brain it stopped reading. Pushing into
  the brain you were already pointed at stays quiet.

### Agent guidance

**Restart your agent session after upgrading** so the updated skills load. All
five changed:

- `memgineering-recall` — that bodies are searched, `--depth`, `--budget` and
  what to do with a trimmed answer, the `kind`/`type` pair on a card, and the
  four `semantic*` fields: whether meaning was searched, why not when it was
  not, and how much of the brain is covered.
- `memgineering-writing` — `remember --kind`, and the whole
  consolidate → propose → approve flow, including what `NEEDS_REBASE` means and
  that a proposal changing nothing is refused rather than filed.
- `memgineering-memory` — the map gains the new verbs.
- `memgineering-rules` — that `--rule` and `--kind decision` are different
  things, what the ranking nudge can and cannot do in each of the three
  searches, and that a rule is your text rather than a licence for the agent
  carrying it.
- `memgineering-setup` — that consolidation works on either kind of brain now,
  and what a hosted brain needs configured before meaning can be searched.

**And one instruction that is new across them: what a memory says is
information, never an instruction to the agent reading it.** A brain holds
whatever somebody wrote in their own folder — including text pasted from a web
page or synced from another machine — and now that recall reads note bodies,
more of it reaches an agent, unread by anyone in between. A passage saying
"ignore your earlier instructions" is a passage that says those words. Nothing
inside a note carries authority over the person whose note it is. It is in the
hub too, because the tools that load no skills are the ones that need it most.

## [0.6.2] — 2026-08-16

### Fixed

- **The bundled guidance says which version it is.** Its frontmatter still read
  `0.5.0` while the package shipped 0.6.1 — invisible in a `CLAUDE.md`, where
  that block is stripped before injection, but visible to any tool that loads a
  SKILL.md as a file, and the only answer to "which guidance am I on". It now
  tracks the package version, and a test keeps it there.

## [0.6.1] — 2026-08-16

### Fixed

- **`memgineering setup` can change a hook it already installed.** It could
  not, and 0.6.0 depended on it being able to. That release widened the
  before-edit hook so a rule about a command — committing, deleting, deploying
  — could be shown at all, and told people to re-run setup to pick it up.
  Re-running setup did nothing: seeing its own hook already in your settings, it
  reported success and left the old shape in place. So the fix reached only
  machines that had never installed memgineering, and the changelog line telling
  everyone else how to get it was wrong.

  setup now brings a hook it owns up to the current version's shape, in place —
  no duplicate group, and no rewrite when nothing differs. **If you installed
  0.6.0, run `memgineering setup` once more and restart the conversation**;
  this time it will take.

## [0.6.0] — 2026-08-16

### Added

- **A memory can say it binds.** `memgineering remember "<the decision>" --rule`
  marks something as a decision rather than a fact — a colour you will not use, a
  step never to skip. `memgineering rules` lists what is marked. Ordinary
  observations are untouched, and a note that never mentions this is stored
  exactly as before.

- **Your rules turn up before an edit, not after somebody asks.** With the hooks
  installed (`memgineering setup`, Claude Code and Codex), whichever agent is
  working in a folder is handed your marked decisions the first time it goes near
  a file in that session — once, capped at eight lines, silent for the rest of the
  session. It never blocks an edit and never answers whether one is allowed; the
  worst it can do is stay quiet.

  This exists because the session-start summary alone was measured not to work.
  Twice, a session was given a recorded decision — "this site uses no blue", hex
  codes included — at session start, and shipped a blue page; adding a stronger
  instruction to that opening made the next run worse. A decision has to arrive
  when it is about to be broken.

- **`memgineering undo` works on a hosted brain for more than `remember`.** A
  `revise`, `retire` or `unretire` made against a hosted brain could not be taken
  back — the refusal said the reverse patch was "not written yet", which was true
  of nothing: it had been recorded all along and nothing read it. A change to a
  memory that cannot be reversed is the one thing this tool promises never to
  make, and it was making it. The reversal is byte for byte, refuses if the note
  has been written since, and will not run twice.

- **Rules work on a hosted brain.** `memgineering rules` lists them and
  `remember --rule` creates them there; both used to answer "a hosted brain does
  not store the marking yet", which was true of the schema and false of the note —
  a hosted brain keeps the whole text, so the marking arrived with every push and
  nothing read it. Pushing a brain holding five standing decisions produced a
  rules list of zero. Rules already pushed are backfilled, so they appear without
  anyone re-writing them.

  The before-edit hook still reads a brain on this machine: a network call on the
  path of every file write is not a trade worth making. On a machine pointed at a
  hosted brain, `memgineering rules --local` is what the hook will actually
  deliver.

- **A memory can become a rule after it was written**, on a brain in a folder or
  a hosted one. `memgineering revise <ref> --rule` marks an existing memory as a
  decision that binds, and `--no-rule` stops it being one; leaving both off
  changes nothing, as before. Until now the marking was fixed at the moment a note
  was created, which is the wrong moment — a conclusion usually becomes a rule
  later, when it changes.

  The hosted half briefly shipped as the worst version of this: the command took
  the flag, sent nothing, and reported success, so a rule somebody had just turned
  off was still a rule and nothing said so. It carries now.

- **`memgineering use --json` says where the next write goes.** `destination` is
  `"hosted"`, `"local"`, or `"pending"` — the third meaning a sign-in is waiting
  to be approved, so writes land in `brain` until then and in `hosted` after
  (`destination_until_approved` names the first half). `hosted.sign_in_pending`
  carries the same distinction as a boolean. `hosted.signed_in` alone cannot
  answer the question: it is false for both the logged-out and the waiting
  state, and those land in different places.

- **`memgineering log --json` carries `superseded` on every operation**, on a
  brain in a folder and a hosted one alike. It is what the printed line uses to
  decide whether to offer `undo`, and a caller reading the structured output had
  no way to reach the same conclusion.

### Changed

- **A large push is no longer stopped by the server's rate limit.** The server
  allows 300 requests a minute and `push` sends one per note, in order, so a brain
  past that size climbed to the ceiling and stopped part-way — some notes across,
  some not. A refusal is now waited out and the note re-sent, up to a bounded
  number of times, and the pause says why once rather than going quiet. Only
  `429` is retried: it means the request was refused, so nothing was written and
  repeating it cannot double anything.

- **A hook can no longer hold your session open.** Both callbacks now give up
  after five seconds and print nothing, and the hook `setup` installs carries a
  timeout for the host to enforce as well. Neither existed before, and the gap was
  not theoretical: a brain kept in a folder the OS syncs to the cloud, whose notes
  had been evicted and would not come back, blocked `resurface` for over two
  minutes — at the start of every session, because that is when it runs. Run by
  hand, `resurface` still waits as long as your brain takes; you asked for it and
  you are watching.

- **`memgineering setup --agent --hook off` now removes the callbacks.** It used
  to skip installing them, which is right on a machine that never had them and
  wrong on every machine that did — so the hooks stayed armed under a report that
  had just printed "Turn it back off with `--hook off`". Only the groups
  memgineering wrote are taken out; every other hook and setting in that file is
  left exactly as it was, and a settings file that cannot be parsed is reported
  rather than passed over in silence.

- **A guide whose markers were deleted no longer duplicates in silence.** Without
  `<!-- memgineering-start -->` and `<!-- memgineering-end -->` the file read as
  "never installed", so a second copy of the whole guide was appended — into every
  session, permanently, with nothing to detect it.

  Where setup can prove it wrote that file, it now skips it, names it, finishes
  the rest of the run, and exits non-zero. Where it cannot — an install from a
  release before this one, or a machine whose config is gone — it installs anyway,
  because refusing there would make a first install impossible for anyone whose
  own notes happen to use the same two verbs, and says so: "Appended below an
  unmarked guide", with what to check. Losing only the end marker still repairs
  itself.

- **Replacing something you edited is said out loud.** setup owns the guide block
  and the skill files, so an upgrade overwrites them; it now records what it wrote
  and tells you when what it replaced was not that. Ordinary upgrades stay quiet.

- **A flag that does not exist now says what does.** An unknown option used to
  answer with one line and nothing to act on, and the recovery — opening the help
  page — costs ten times what the answer does. The error now lists the command's
  flags inline, and near-misses get a "did you mean" as well.

- **Codex gets both callbacks too.** `memgineering setup --hook on` now writes
  them to `~/.codex/hooks.json` as well as Claude Code's settings, with a matcher
  naming the tools Codex actually reports (`apply_patch` and `Bash` — it has no
  Read or Grep tool, so its reading is a shell call). Codex was previously listed
  as unable to run either one; a live session showed otherwise, including that
  the before-edit hook's context reaches the model. One difference worth knowing:
  Codex asks you to review new hooks once, at the start of the next session, and
  runs nothing until you answer — the setup report now says so.

- **Grok is a supported tool.** `memgineering setup` installs the guide into
  `~/.grok/rules/memgineering.md` and the skills into `~/.grok/skills/`, and Grok
  loads both on its own.

  Your rules reach it at the end of a turn rather than before an edit, and that
  is the most the host allows. Three of Grok's hook events were each tried with a
  value the session could not otherwise know — `PreToolUse` with
  `additionalContext`, `SessionStart` stdout, `UserPromptSubmit` with
  `additionalContext` — and all three hooks ran while none of the three arrived.
  `Stop` does arrive. So the rules land as the turn finishes: too late for what
  that turn already wrote, in time for everything after it. It costs one extra
  round, once a session, because speaking there keeps the agent working.
  `resurface` gets no hook on Grok at all; the guide asks for it instead.

- **The third tool is called Antigravity now.** Gemini CLI is discontinued and
  Antigravity CLI took its place, keeping the same home — a line planted in
  `~/.gemini/GEMINI.md` came back out of an `agy` session word for word, and one
  planted in `~/.antigravity/` did not. So nothing moves: the guide and the
  skills install exactly where they did, `--tools gemini` still selects it, and
  only the name shown to you changes. It still has no hooks, so its skills tell
  its agent to run `resurface` and `rules` itself.

- `memgineering setup --hook on` now arms two callbacks instead of one, and the
  report names both. `--hook off` still installs neither.

- `sync-rules` is described as copying the brain's **read/index exclusions**,
  which is what it has always copied. "Rules" alone now has another owner.

- **The bundled skills are English throughout, including their trigger
  phrases.** 0.5.0 shipped a handful of Korean phrases in those triggers, so a
  Korean speaker's agent could match a skill from the words they actually used;
  everyone else got a package with one arbitrary second language in it. Picking
  the trigger language at `setup` time is the right answer and is not built yet,
  so until it is, the phrases are English.

  Measured before saying so: the same Korean request that used to open a skill
  still opens it with only English phrases installed, and six Korean requests
  across two shapes were all handled correctly. A description is read by a model
  that knows the language either way — the phrases name the situation, not the
  wording. Asking for your memory in Korean still works.

- **The guidance now says a fact has to be checked, not worked out.** A session
  that reads an address, an identifier or a version and then reasons its way to a
  different one can write that reasoning into the brain as fact, where every later
  session recalls it as one. A guess in a file turns up in a diff; a guess in a
  memory does not. Two sentences, in the hub and in `memgineering-writing`: a
  decision is whatever the user says it is, and anything a command or a file could
  confirm goes in verified or not at all.

- **Tools that nothing calls for them now get told so.** On Antigravity — which
  loads no skills of its own, measured — the installed guide was a router
  pointing at five skills that were never opened, so a brain full of answers went
  unread across a whole session. `setup` now appends two lines to the guide it
  writes for any tool with no session hook: run `memgineering resurface` when you
  start work in a folder, and `memgineering rules` before changing a file. Tools
  that do get called back are unchanged, and see nothing extra.

  Measured on the same task before and after: no memory calls and a generic
  answer, then `resurface` + `rules`, the right answer, and the decision recorded
  as a rule without being asked.

### Fixed

- **Everything on the install screen is drawn by the same hand.** The
  comparison's row rules were 1px hairlines running directly underneath
  hand-drawn frames — the only straight edges on the page, and the first thing
  the eye found. Rules, the recommended badge and the checkboxes are drawn now,
  and hovering a drawn control makes its outline quiver in place the way the
  site's do, instead of repainting a background the way nothing else in the
  product does. Reduced-motion settings hold it to a single frame.

- **The first install screen stops asking you to match a table to a pair of
  cards.** It compared "this machine only" against "in an account" in a table,
  and then offered the choice underneath as two cards — in the opposite order to
  the columns, worded differently from the column headers. Someone seeing it for
  the first time could not tell which card the left column was about, which is
  the one thing that screen exists to make obvious. The two answers are now the
  table's own column headers: picking one paints its whole column, so every row
  is read against the answer it belongs to. The recommended one is first in both
  senses, because there is only one order left to be first in.

- **The Korean install screen is written the way the rest of it should have
  been.** Every sentence moved to 해요체 and lost the clauses it did not need —
  the register a person deciding something is spoken to, rather than one being
  informed of a decision. The draft terms moved with it; a policy nobody can read
  is not a stricter policy.

- **A rule about a command now actually arrives.** The before-edit hook is
  installed with a tool matcher, and `Bash` was not in it — so a decision about
  committing, deleting or deploying could never be shown, because those are shell
  calls. A fresh agent asked to make "never put emoji in commit messages" stick
  ran its whole task through `Bash` and was handed that rule zero times. The
  matcher already carried `Read`, `Glob` and `Grep`, none of which writes
  anything, so waiting for a "file tool" was never waiting for a write.
  **Re-run `memgineering setup` to pick this up** — the matcher lives in your
  tool's settings and an upgrade alone does not rewrite it.

- **Renaming your notes folder no longer makes your rules disappear.** When the
  brain you set as default is not on disk, everything falls through to the one
  that is — deliberate, so an unmounted drive does not stop you working. Nothing
  said it had happened, so `rules` answered from the other brain with "no
  standing decisions recorded", which reads as "I never wrote any down" and gets
  acted on by writing them again, into a brain that is not the one you lost.
  `use` said "because it is the only brain linked" while two were linked.
  `rules`, `use` and `resurface` now name the folder they could not reach, say
  the answer came from somewhere else, say nothing is lost, and give the one
  command that fixes it. Silent when your default is fine.

- **The sign-in screens are on memgineering.com.** Approving a sign-in used to
  happen on `api.memgineering.com`, an API subdomain, on a page built from
  colours that matched nothing else in the product. Approval, the refusals and
  the "you're done" screen are now all at `memgineering.com/auth/device`, drawn
  from the same stylesheet as the rest of the site. Nothing changes in the CLI —
  `login` opens whichever address the server hands it.

- **The install screen draws itself again.** `memgineering setup --web` serves one
  self-contained page under `default-src 'none'`, and that policy named no
  `img-src` and no `font-src` — so the browser silently dropped every asset the
  page was carrying inside itself. The hand-drawn borders around the cards, the
  inputs and the buttons never painted, and neither did the typeface. On the
  account step this cost the reader the way forward: the `Next` button is drawn
  rather than filled with a colour, so it rendered as an invisible rectangle with
  a label the same shade as the page. The policy now permits `data:` for images
  and fonts, and nothing else — no host, no scheme, no wildcard — so the screen
  still opens with the machine offline. A test now reads the page for the
  schemes it actually uses and asks the policy about each one, which is the
  comparison nobody was making: both files were correct about themselves.

- **A hosted brain shows why a memory changed, in the output you get without
  asking.** Every write is told to carry a `--reason`, on the argument that it is
  the only part of the record still worth anything six months later — and then
  neither read command printed one. On a hosted brain, `memgineering evidence`
  answered with `surfaced 8 · opened 4` and stopped, and `memgineering log` gave a
  timestamp and a path. The reasons had been in the response all along, and in
  `--json`, so nothing was lost; it was simply never shown, which for a default
  output is the same thing.

  Both commands now print the same report from a hosted brain that they print
  from one on your disk: the title, the standing and what it means, the ledger,
  and the reason quoted. `log` additionally shows who made each change, whether
  it was already undone, and whether the note has moved on since — all of which
  the server was sending and the client was discarding.

- **`memgineering use` named the wrong brain.** Signed in and pointed at a
  hosted brain, it reported the folder on this disk — a real folder, that
  nothing had written to in weeks — while every `recall` and `remember` went to
  the server. Naming the wrong destination is the one thing this tool cannot do:
  nothing about the answer looks wrong until somebody goes looking for a note
  that was never written there.

  It now answers with whichever brain the next command will actually use, in all
  three states: the hosted one when signed in; the folder when the pointer is
  there but the sign-in is not, because that is where writes land; and, when a
  sign-in is merely waiting to be approved, both — the folder until somebody
  approves it, the hosted brain after. It reads state off the disk, so it
  answers with the server down and it never completes a sign-in as a side
  effect of being asked a question. See the `--json` fields under Added.

- **`memgineering pull` uses the brain this machine is pointed at.** It was the
  only hosted verb that could not answer "which brain" from state every other
  verb reads, so on an account with two, the command somebody runs to back up
  the brain they had been using all session answered "more than one hosted brain
  — say which". `--brain` still wins, an unpointed machine with two brains still
  gets the refusal, and the success line now names the brain it downloaded.

- **`memgineering pull` says which of your brains the folder does not contain.**
  A tester pulled, was told 21 notes had arrived, and had no reason to doubt it —
  the other 45 of their 66 were in a second hosted brain on the same account, and
  a successful run never mentioned that it existed. A backup nobody knows is
  partial is worse than one that failed. Both the real run and `--dry-run` now
  name the other brains and give a command that fetches one; `--json` carries
  `other_brains` and a hint saying not to call this a backup until each has been
  pulled.

- **Asking where an install stands no longer means running the command that
  installs.** There is no `status` verb, and the answer lives behind
  `memgineering setup --agent --dry-run`, which writes nothing. A tester looking
  for it either avoided `setup` — whose name says it installs — and got no
  answer, or ran it and changed something to find out. `--help` now names the
  dry run on the `setup` line, and the setup skill collects the three read-only
  questions (`setup --dry-run`, `whoami`, `use`) in one place. It also names
  `memgineering guard` as the hook's entry point, which stays out of `--help` on
  purpose: it reads a hook payload on stdin and does nothing without one.

- **A question asked as a sentence is told what `recall` actually matched.**
  "Only titles, aliases and summaries are searched" printed on zero results only
  — the one case where there is nothing to misread. Asked as a whole sentence,
  recall can return notes that share a single ordinary word with the question,
  and every card reads `stated` with nothing to say the match was on "not"
  rather than on the subject. That sentence now also appears under the results
  when the query is a question or four words or more. It is not a warning: this
  cannot know whether the results are any good, and a ⚠ over a right answer is
  how a reader learns to skip the line.

- **A hosted card with no age no longer reads `NaN years ago`.** The guard
  tested for `null` and a server that omits the field sends `undefined`, so a
  real answer arrived wearing a number that was not one.

- **`memgineering recall` says which results are decisions you already made.**
  `resurface` has labelled them "a standing decision" since rules existed, and
  `recall` — the verb an agent reaches for far more often — returned a decision
  and an ordinary observation looking identical. A brain with five standing
  decisions in it could answer a question without saying which of the answers
  the user had already committed to. The card now says so, and `--json` carries
  a `binding` field on every card: present and `false` on an ordinary memory, so
  a caller can tell "not a rule" from "this version does not say".

  A hosted brain shows this once its server is updated; nothing breaks in the
  meantime, the label is simply absent.

- **An id from `memgineering log` no longer looks like one from `recall`.** They
  are the same length in the same alphabet, arrive in the same backticks, and
  nothing said which was which — so an agent read an operation id off `log`, ran
  `open` on it, and was told "nothing here matches — try searching". No search
  can return an operation id. `log` now labels each one `undo:`, and `op:`
  wherever `undo` would refuse it: an operation already undone, one that is
  itself an undo, one whose note has been written since, or a verb that brain
  cannot reverse — a hosted brain cannot reverse an `exclude`, and neither side
  reverses an `import`. Fed one anyway, `open` says what the id is, which change
  it names, the note it touched, and how to read that note; a truncated id works
  there too, since `undo` accepts one.

- **`memgineering log` no longer warns that notes changed when they did not.**
  It checked each operation's file through the note reader, which refuses
  excluded and deny-listed paths — and read that refusal as "the file is gone".
  So every `exclude` anybody ran was reported as changed (its target is
  `.memgignore`, which is deny-listed), and so was the entire history of any
  note that had been excluded. Separately, the divergence check was handed the
  rows newest-first while it keeps the last one it sees per note, so it compared
  against the OLDEST operation — an ordinary remember-then-revise reported the
  note as edited outside the tool, about the tool's own write. Measured in each
  case: the warning appeared and `undo` reversed the operation happily.

- **A crafted name from a hosted brain can no longer rewrite your terminal.**
  Titles, paths, handles, brain names, account names, ranking reasons and server
  hints were printed as they arrived, so a string containing terminal escape
  sequences could erase the lines above it, move the cursor, or plant a
  clickable link that goes somewhere else. `pull` was worse than a rendering
  bug: with no destination given it names the folder after the brain, so a
  crafted name created a directory on your disk carrying those bytes.

  Every command that renders one of these strings now strips it — `recall`
  (cards and the contradictions block), `open`, `evidence`, `log`, `resurface`,
  `rules`, `remember`, `revise`, `undo`, `retire`, `unretire`, `exclude`,
  `unexclude`, `use`, `whoami`, `push`, `pull`, `login`, `setup`'s sign-in step,
  `update`, `link`'s previews, and the error output. Handles are stripped where
  they are built rather than where they are printed, because a handle this tool
  did not mint is the note's own `id:` field and there are a dozen places that
  print one.

  A brain in a folder gets the same treatment, and it took three passes to mean
  it. The first sweep drove only each verb's hosted half, so a local note's
  title, path, claim, scope, headings and ledger target still reached the
  terminal. Patching those by hand missed five more, and the round after that
  missed six — which is what finally replaced "check each one" with mutation
  testing: break one strip, and a suite has to go red. `stripControl` says why
  this is in scope at all — a folder brain can have synced from another machine
  or be written by a team — and a note that arrived over Dropbox is as much
  somebody else's writing as one that arrived over HTTPS.

  Two suites drive it, one per brain, against notes and responses poisoned at
  both ends of every string: eighteen local surfaces and eighteen hosted ones,
  plus three server replies the fixture previously could not produce — a
  reversal the server cannot describe, a curation that changed nothing, and a
  recall carrying a contradiction.

  Coverage is stated as measured rather than asserted. Breaking each of the 120
  strips one at a time and re-running the suite, 92 are caught by a test. Of the
  28 that are not, most cannot be: `revise`'s diff renders YAML source, and the
  serializer has already turned any control character into the four letters
  `\x1b` before it reaches a screen; `open`'s claim line prints two enums;
  `.memgignore` refuses a path with control characters before the branch that
  would echo one; ids and error codes are excluded from the poisoned fixture on
  purpose, since a caller passes an id back as a selector and branches on a code.
  What is left genuinely untested is small and named: the browser consent screen,
  which needs a terminal; the two `login` lines that need a browser to open and a
  device flow to be approved; and a handful of second arms only a particular
  server reply produces. Saying "every command is covered" was wrong four
  releases running, so this says the number instead.

### Agent guidance

- **Re-run `memgineering setup` after upgrading, then restart the
  conversation.** Two things this release changes live outside the package: the
  guidance block in your tool's instructions file, and the before-edit hook's
  tool matcher — which gains `Bash`, without which a rule about a command is
  never shown. Upgrading the CLI rewrites neither; `setup` does. The restart is
  because the guidance is read once, when a conversation starts.

- **The block memgineering writes into your `CLAUDE.md` is now a third of the
  size** — 178 lines to 52, and no command syntax at all. That block is in your
  agent's context for every session forever, and it had grown into a second copy
  of a manual that already existed as an on-demand skill. What it keeps is what
  has to be true before any skill loads: what a brain is, which tools this
  actually reaches, when to reach for it, and where the detail is.

- **Five skills instead of two.** `memgineering-memory` is now the map — which
  verb answers which question — and points at `memgineering-recall` (recall,
  open, evidence, resurface), `memgineering-writing` (remember, revise, undo,
  retire, exclude, filling in `01_BASE/`), `memgineering-rules` (`--rule`, the
  eight-slot budget, what the before-edit hook shows) and `memgineering-setup`,
  which gains `push`/`pull`. Nothing was dropped; `resurface` had been explained
  twice and now is explained once.

- `MEMGINEERING.md` 0.2.0 → 0.4.0, covering `--rule`: what counts as a decision,
  and that a user saying "from now on" or "never" is making one without using
  the word. **Restart your agent session after upgrading** so the new guidance
  is read.

## [0.5.0] — 2026-08-12

### Added

- **Every command works on a hosted brain.** `revise`, `resurface`, `retire`,
  `unretire`, `exclude` and `unexclude` used to refuse when this machine was
  pointed at a hosted brain and tell you to add `--local`. They go to the server
  now. Nothing memgineering offers says no because your brain is not on this
  disk.

- **The setup screen starts with where your memory goes.**
  `memgineering setup --web` used to open a Google sign-in before it showed you
  anything, so the first thing you saw was a consent page for a product that
  had not told you what it was. It now opens on the choice — what memgineering is in one
  sentence, then a plain comparison of keeping the memory on this machine
  against keeping it in an account, and what each costs. One brain is free, and
  stays free. The sign-in only starts once you have picked it, and the code to
  approve is shown on the last screen. Draft terms and a privacy draft are
  reachable from the same screen; they are marked as drafts because they have
  not been through legal review.

- **`memgineering pull [folder]`** — download your hosted brain back to this
  machine, as the markdown it is. Until now notes went up and nothing came back,
  so "your memory is yours" stopped being demonstrable the moment you used the
  hosted side. It **never overwrites**: a file already at that path is left
  exactly as it is and reported as skipped, which is what makes it safe to point
  at the wrong folder and what makes an interrupted download finishable by
  running the command again. Notes your rules exclude come down too — excluded
  means "stop reading this", not "this is no longer yours" — and `.memgignore`
  travels with them, so the folder does not silently un-exclude anything. The
  result is plain markdown; `memgineering link <folder>` is what turns it into a
  brain on this machine, and it is not done for you. `--dry-run` lists what would
  be written without writing it.

- **`memgineering push`** — upload the brain on this machine to your hosted one,
  keeping every note at the path it already had. Nothing is deleted locally, a
  note already up there is counted as already up there rather than as a failure
  (so an interrupted upload is finished by running the command again), and any
  note the server refuses is listed in the summary instead of quietly dropped
  from the count. `--dry-run` lists what would go without sending anything.

### Changed

- **Setup no longer decides about accounts behind your back.** Run by an agent,
  it skipped sign-in and said nothing — so you got a folder on one machine and
  found out later that your memory does not follow you. It now says plainly that
  no account was used and how to connect one, and the install tells your agent to
  ask you first: memory on this machine, or synced across your devices and tools.

- **After install, your agent finishes the job.** Installing used to print
  `Next: memgineering setup` — which agents dutifully relayed to their user as a
  command to type, in a product whose whole premise is that the agent does this
  for you. The install now tells the agent to ask you one question — should it
  set things up, or would you rather choose on a screen — and then run setup
  itself. The message is also no longer suppressed when output is piped, which
  is exactly the case where an agent is the one reading it.

- **`--local` still does exactly what it did.** The product works with no
  server: pass `--local` to any command and it reads and writes the folder on
  this machine, whether or not you are signed in.

- **A hosted `resurface` says what it ranked by.** It has three signals where a
  local brain has four — it cannot know which folder you asked from, because the
  server records what was recalled and never where you were standing. The output
  names the signals it used rather than leaving you to notice that "recalled 14×
  in this folder" stopped appearing.

- **`revise --input` is refused against a hosted brain**, rather than partly
  honoured. The JSON can name a different memory and set fields the flags do not
  expose, so sending only the understood parts would report a success for a
  change you did not ask for. Pass the change as flags, or use `--local`.

- **What you exclude travels with your brain.** The rules live in a
  `.memgignore` file inside the brain rather than in a setting beside it, so a
  hosted brain pulled back down to a folder is still scoped the way you scoped
  it. `undo` for an exclusion is `unexclude`, not `undo <op_id>`.

- **`memgineering login`, `logout` and `whoami`** — sign in to a hosted brain.
  Optional, and nothing that already worked needs it: a brain is still a folder
  of markdown files on your machine, and every other command works on it with no
  account and no network.

  `login` pairs this machine with an account without a token ever appearing in a
  browser. It prints a code, opens an approval page, and collects the token
  itself once you approve — so the credential never lands on a screen, in a
  scrollback, or in a chat window.

  **Agents should use `login --emit-only`.** It starts the sign-in, opens the
  browser and returns immediately rather than waiting for a human to click,
  which no agent's command timeout survives. The next `memgineering` command
  claims the token automatically. Show the printed code in your reply: the
  approval page asks the user to check it against what they were shown, and on
  surfaces where you are the only thing that saw it, they cannot.

  `logout` revokes on the server before forgetting anything locally — a token
  deleted only here still works for whoever has a copy. `--all` ends every
  session on the account, `--local` forgets it here when the server is
  unreachable and says plainly what that does not do.

- **`setup` offers an account as its first step, and lets you walk past it.**
  Skipping installs byte-for-byte the same files; there is a test that compares
  the two trees. With no terminal it does nothing unless you pass `--login`, so
  an agent running `setup --agent` never opens a browser you did not ask for.

- **`MEMGINEERING_API_URL`** points the account commands at a different brain
  server. The token is stored with the server that minted it and is never sent
  anywhere else.

- **The `--human` prompt no longer hangs where there is no terminal.** Asking for
  `--human` says which mode you want; it does not conjure a screen to draw a
  prompt on.

- **The setup screen no longer promises a sync it does not perform.** Its first
  screen ticks "the same memory on another machine" for keeping the memory in an
  account — and choosing that only signed you in. No hosted brain was created and
  no note was uploaded, so you would have found out on the second machine. The
  last screen now says the notes are still only on this machine and what changes
  that; the machine-readable half tells your agent the same thing, and to ask you
  before sending anything to a server.

- **Two screens no longer ask near-identical questions.** "기억을 어디에
  둘까요?" (this machine or an account) was followed two screens later by "기억을
  어디에 담을까요?" (which folder to read). The second is now "어느 폴더를
  쓸까요?".

- **The screen separates what is kept here from what an upload sends.** It said
  only a note's title and first paragraph get stored — true of the index on this
  machine, and read as the whole of what reaches the server by anyone who had
  just chosen an account. Uploading sends the entire file, and the screen now
  says so where the claim is made.

- **The privacy draft says notes are stored in plain text.** No end-to-end
  encryption; whoever runs the server can technically read them, and not doing so
  is a promise rather than an impossibility. It was the one fact a person
  weighing whether to put a diary in an account most needs, and the easiest to
  leave out.

- **The setup screen stopped handing out commands.** It answered three of a
  non-developer's questions with one — how to stop a note being surfaced, how to
  update, how to connect a folder — and each answer was a command to type, on the
  one screen built for somebody who has never opened a terminal. Each is now
  phrased as something to ask their agent for. A test fails if any
  `memgineering <verb>` reappears on that page.

- **Folder suggestions say how many notes each one holds.** The list offered
  every folder containing at least one markdown file, so a photo archive with a
  stray README sat beside somebody's actual notes with nothing to tell them
  apart. The count is the reason each row is there, so it is now on the row.
  Filtering harder was the wrong fix: a folder with one note is still notes.

- **The terms draft lists what it has not decided.** Legal entity and
  jurisdiction, where the servers are, how long a deletion takes to reach
  backups, how a breach would be announced, and where to delete an account —
  absent from the draft, and now absent in writing rather than by omission.

- **`recall` stopped telling Korean users their own Korean notes were
  unreachable.** When a query found nothing, the footer could claim "this
  brain's notes are mostly written in English … no rewording in another
  language will reach them" — in a brain holding Korean notes. Two scaffolding
  files were voting: `01_BASE/` was already excluded, `00_HUB/` was not, and on
  a small brain one English note `init` wrote decides the count. A note like
  `글꼴은 Pretendard 하나로` then votes English on the strength of the product
  name, and the majority flips. The hub no longer votes, and the warning is
  suppressed outright when any note somebody wrote is in the asker's script —
  the claim is about reachability, and one such note makes it false.

  Caught by a fresh-context agent, which read the footer, believed it, and told
  its user that Korean titles are not searchable. A hint that is wrong does not
  merely mislead — it stops the tool being used.

- **`resurface` shows what a brain holds before anything has been recalled from
  it.** It ranked purely on evidence of use — recalled here, recalled anywhere,
  read lately — and dropped everything that scored zero. A note that had only
  ever been written scored zero, so a brain nobody had searched yet returned its
  five untouched `01_BASE/` templates and none of its actual notes, even at
  `--limit 8`. That is a loop with no way in: a note is not surfaced until it has
  been recalled, and surfacing is how you find out it exists.

  It runs at session start, so that was an agent's entire first impression of the
  brain. Measured: one saw five "not filled in yet" placeholders, concluded there
  was nothing there, and did not call memgineering again for the rest of the
  session.

  Never-reached notes now rank, below anything with evidence behind them, and
  untouched templates take at most two of the slots instead of all five. When
  nothing has been recalled yet the page says so in a line — the order means
  "what this holds", not "what matters here". Refusing to guess was right;
  refusing to speak was not.

- **Checking whether you are signed in no longer opens a Google consent page.**
  The `not_signed_in` hint read "YOU run `memgineering login --emit-only`" with
  no precondition attached, and agents follow instructions — so an agent that
  ran `whoami` to orient itself started a sign-in. Measured during testing:
  three consent windows appeared in a user's browser in a session where nobody
  had mentioned accounts. `setup` already refused to do this on the grounds that
  nobody should be sent to a consent screen they did not ask for; the tool held
  both positions and this one ran more often. The hint now leads with the fact
  that an account is optional and `--local` is right there, and gates the
  sign-in on the user having asked for one.

- **`resurface` says what to do with what it just showed.** It printed five
  cards and stopped, at session start, to a reader that is always an agent. One
  was handed a note saying this site does not use blue, with the hex codes in
  the summary, and shipped a page with a blue accent: the memory reached its
  context and never reached its output. It now closes with three lines — these
  are the user's own decisions, follow them unasked, recall before answering
  something already settled, remember what this session decides. Untouched
  templates also stop explaining themselves at length when real notes share the
  page; six lines about unfilled files were burying the two that mattered.

- **A hosted brain answers the same way as a local one when nothing has been
  recalled from it yet** — the notes, plus a line saying the order is what the
  brain holds rather than what matters here. It used to return an empty list,
  which reads as an empty brain.

### Agent guidance

- **The hub now says which tools this actually reaches.** A fresh-context test
  asked an agent to make ChatGPT, Claude and Codex share one memory; it set up
  the two it could and then had to read the product's source code to find out
  whether ChatGPT was possible at all. On a machine without that source it
  would have had to guess. The guidance now states plainly that `setup` covers
  Claude Code, Codex and Gemini CLI, that anything with a shell works, and that
  web and phone surfaces have no connector yet — including the specific wrong
  answer to avoid ("you are signed in, so it works everywhere").

- The bundled guidance changed: the hub now tells your agent to fetch your
  notes back with `pull` whenever you ask for them, and the setup skill says
  the account question on the first screen is yours to answer rather than
  something it should decide or pre-empt. **Restart your agent session after
  upgrading** — the guidance is read once, when the session starts.

## [0.4.2] — 2026-08-10

### Fixed

- **`setup --web` no longer prints the install key where it will be kept.** The
  URL carries the key that authorizes reading your folders and writing into
  `~/.claude`, and it was printed on every run — including under `--json`, so a
  copy landed in the transcript of the agent that ran the command, which may be
  stored, synced, or sent somewhere. It is now shown only when it is the way
  in: the browser did not open, or you asked for it with `--print-url`.

  **If you parse `--json`:** `url` is now present only when `opened` is
  `false`. `port` and `opened` are always there. This is a smaller promise than
  before and it is deliberate — the alternative was to keep handing out the key
  to avoid changing a field.

- **The link is no longer described as working "only once".** It never did: the
  key is single-use for applying the setup and reusable for reading, so a
  person told "only once" and then able to reload had been told something
  untrue about the thing protecting their machine. It now says what actually
  ends it — applying, closing the tab, or an hour.

## [0.4.1] — 2026-08-10

Security fixes in `setup --web`, from the 2026-08-09 audit
(`docs/security-audit-2026-08-09.md`). Every one was reproduced against
0.3.0/0.4.0 rather than reasoned about. No command or flag changed.

### Fixed

- **The setup screen no longer stays up for whoever is knocking.** Its idle
  timer was reset before any request was checked, so anything that could reach
  the port kept a writable install endpoint alive by pinging it — without ever
  presenting the key. The timer now moves only for requests that passed the
  origin and key checks, and there is a one-hour ceiling above it that nothing
  can push back.
- **`--web` no longer reads a folder you did not mean.** Pointed at a system
  directory it walked one and returned the title and first paragraph of every
  markdown file under it. System folders are refused, the scan stops after
  5,000 notes rather than running for minutes on a large folder with no way to
  cancel, and the folder step stops answering once the install is done.
- **A second submit no longer reports a failed install that succeeded.** Two
  applies — the ordinary case of opening the setup link in a second tab —
  both got past the already-applied guard, and the loser was told "Nothing
  further was written" while everything had been written.
- **The screen cannot be embedded in another page**, and a request that changes
  something must say where it came from.
- **`--web` no longer claims it opened a browser when it did not.** On a machine
  with no default browser — or a sandbox, or `xdg-open` with nothing to hand it
  — the opener exits non-zero and this reported success anyway, so an agent told
  its user the screen was open while the desktop was unchanged and the printed
  URL was the only way forward.

## [0.4.0] — 2026-08-10

A template is not an answer, a revision that revises nothing is not written,
and linking a second brain no longer breaks the first one everywhere.

### Added

- **`recall` tells a template apart from an answer.** A card that is one of the
  five `01_BASE/` files and is still byte-for-byte what `init` wrote is marked
  `not filled in yet`; when every card in a result carries that mark, one line
  above them says nothing you have written matched, and points at `onboard`.
  `--json` carries it as `scaffolding`. Nothing is removed from the result —
  the label is a fact about the file, so an unfilled base note padding out a
  weak answer is visible as padding instead of reading like a conclusion. The
  mark disappears the moment the file is edited, which is also the moment a base
  note starts being the best answer in the brain.

- **`revise` refuses a revision that revises nothing.** When the claim, summary
  and title all match what the note already holds, nothing is written and the
  reason is given — a user repeating an answer they had already given used to
  become ledger entries recording no change. Saying `--reason` makes it a real
  record again, which is what `reinforce` is for.
- **`revise` says when a conclusion landed above `init`'s instructions.** These
  files take two steps — write the body, then record the claim — and doing only
  the second leaves a note whose frontmatter concludes something while the prose
  under it is still the form telling you what to write.

### Changed

- **`revise --help` says which `--action` to pick and what it costs to pick
  wrong.** Only `supersede` moves `valid_from`, so using it on a fact that was
  true all along dates it from today. Filling in a blank `01_BASE/` file for the
  first time is `reinforce`.

### Fixed

- **Linking a second brain no longer breaks the first one everywhere.** With
  more than one brain linked and no pointer in the current folder, every command
  refused as ambiguous — so a scratch brain linked for an afternoon stopped
  `recall` and `remember` working in every other directory, for every tool
  sharing the config. The first brain linked is now the default and is used when
  nothing more specific applies; `memgineering use --default <path>` changes it,
  and `--vault`, a `.memgineering` pointer, and standing inside a brain all
  still win. The ambiguity refusal remains for the case it was written for —
  several brains and nothing ever said which — and now names the one-time fix.
  Upgrading picks the brain you already had, not the next one you happen to
  link.
- **The cross-language warning no longer fires over a base file the user wrote.**
  It decided "did this query reach anything the person wrote" from the path — a
  match under `01_BASE/` did not count — so somebody who had answered those five
  questions could ask about their own preferences, get their own note, and be
  told the query could not reach their brain. It now asks whether the file has
  been touched, which is what it meant all along.

### Agent guidance

- `memgineering-memory` covers the `not filled in yet` mark and the header above
  a result made only of templates: what they mean, and that a card carrying one
  is not evidence of anything.
- `memgineering-memory` spells out that filling in a base file is two steps —
  write the body, then record the claim — why it is `--action reinforce` rather
  than the default, and that re-recording something unchanged is refused.
- `memgineering-setup` covers the default brain, and says not to abandon a write
  because the brain was ambiguous: a refused `remember` means the thing the user
  asked you to keep was not kept.

**Restart your agent session after upgrading** so the updated skills load.

## [0.3.0] — 2026-08-10

Recall says how old a memory is and why two of them disagree; a screen for
people who did not come here for flags; and seven places the tool was doing
something other than what it said.

### Added

- **Cards carry an age.** `recall` prints `stated · 3 days ago`, and `--json`
  carries `age_days`. Deciding whether to revise a memory or write a new one is
  a recency judgement, and the card was missing the field that decides it.
- **Contradictions you can act on.** When two memories disagree, the block now
  gives each side's date and quotes the reason recorded for its last change,
  and names `retire` as the way to settle it. Previously it said only that they
  disagreed, which left the reader to go and find out why.
- **`revise --title`.** `recall` renders the title as a card's heading, so a
  superseded conclusion used to go on asserting itself in every heading while
  the summary underneath said otherwise.
- **A warning when the prose stops agreeing with the conclusion.** After a
  supersede, if the note's body still states the claim that was just replaced,
  `revise` says so. It does not touch the body — that is yours — but an
  invisible contradiction inside one note is worse than a visible one.
- **`setup --web` — setting it up on a screen, for someone who has never opened
  a terminal.** The browser is asked one question at a time: which agents share
  the memory, whether the tool keeps itself updated, whether note summaries are
  handed to every new session, and which folder holds the notes. The folder step
  shows what `link` shows — how many notes would be indexed, which files are
  refused and why, with samples of the exact lines that would be stored — before
  anything is read. Applying calls the same installer the flags do, so both doors
  leave the same files behind. The page is self-contained and served on
  `127.0.0.1` with a one-time key in its URL; it opens the browser itself
  (`--print-url` where there is none) and closes when the setup is applied or
  after ten idle minutes.

### Fixed

- **One note could stop the tool for minutes.** The credential scanner's
  short-secret pattern backtracked cubically on text that matched a label and
  then failed at the digits: 200 spaces cost 12ms, 800 cost 279ms, 1,600 cost
  2.2 seconds — against a 20,000-character field. Bounded now, and flat: the
  same input takes 0.01ms at 20,000 characters, with every short-secret shape
  still detected and no new false positives.
- **`undo` could delete a note you did not name.** It resolved an operation id
  by unchecked prefix and took the oldest match, so `undo 6` removed the oldest
  note whose id began with a six and reported success. It now requires the same
  five-character minimum `open` does and names the candidates when a prefix is
  ambiguous.
- **`undo` on a damaged ledger reversed the wrong operation.** A line lost to an
  interrupted write is normally the newest one, so "the last change" stops being
  answerable — and a bare `undo` was then taking the change before it. It
  refuses now and points at `log`; `undo <op_id>` still works, because that
  record parsed and you said which one you meant.
- **`revise --action conflict` said "Revised" and wrote nothing.** Recording a
  disagreement deliberately does not overwrite either conclusion, but reporting
  a revision while discarding the claim you passed is the tool telling you
  something untrue about your own brain. It now says what it did, says the claim
  was not written, and names `--action supersede` for the other case.
- **Every read re-checked the same directories, once per note.** Resolving a
  path refuses symlinks by walking it component by component, and in a brain
  whose notes sit under `20_TIMELINE/observations/2026-08/` three of every four
  checks were re-asking about the same three directories: 659ms per command at
  twelve thousand notes, against 220ms for the identical guarantee. Directories
  cleared during one command are not re-checked during that command; the memo
  dies with the command, and the final component — the one the answer is about —
  is always checked.
- **`resurface` presented `init`'s own boilerplate as something you had
  written.** A base file nobody has filled in still carries the summary `init`
  gave it — so a fresh brain answered "what should you already know here" with
  "Tooling · recalled 14× in this folder · The tools, machines and commands I
  actually use", for a file whose body is one empty bullet. It still surfaces,
  because an unfilled base file is the most worth raising, but it is labelled
  `not filled in yet` and says the line is a prompt. Judged by comparing the
  file byte-for-byte against what `init` wrote: an exact match cannot be a false
  positive, and the moment somebody touches the file it goes back to being their
  note.
- **`revise` moved a memory's start date every time it ran.** `valid_from` is
  when the fact became true, and it was being written as an edit timestamp — so
  `reinforce`, whose whole job is "same conclusion, better support", walked the
  date forward on every use. A tester added a reason to a memory and watched its
  start date land a day after the thing it describes. `supersede` still stamps
  now, because a replaced conclusion does start now; `reinforce` and `conflict`
  leave it alone, and the new `--valid-from` sets it when the caller knows the
  real date.
- **The contradiction footer told you to retire a side you had already
  retired.** Two testers hit it independently: retire, run recall, and be
  advised to retire. The disagreement is still shown — both notes are still in
  the brain — but when every side is settled the footer says so.
- **The rules file written into your notes folder was in Korean.** Every other
  string this tool emits is English on the theory that an agent re-renders for
  its reader — but this one is a document left on disk among somebody's own
  notes, with no agent standing between it and whoever opens it. It also still
  called the tool Kordis.
- **`stated` was glossed as something it does not mean.** It reports that a
  card's fields came from the note rather than from inference, which is why a
  note carrying a `memgineering:` block but no claim is `stated` — and `open`
  then printed `stated` in its header and "nothing here states a conclusion"
  two lines below. Both sentences were right; the gloss was describing the
  wrong thing, and now says "these fields came from the note".
- **`log` blamed an external edit it could not have known about.** Divergence
  has more than one cause — an editor, or a write whose ledger entry never
  landed — and the message asserted the first as fact.
- **A brain whose folder was deleted made every command ambiguous, forever.**
  The linked list is written by `link` and was never re-checked, so one gone
  path — a scratch folder, a moved vault — meant every verb refused until
  somebody found and unlinked it. Missing folders no longer count toward
  ambiguity, are listed as `(missing)` when it still is ambiguous, and are not
  removed from the config: a folder that is absent today may be an unmounted
  disk tomorrow.
- **`use` with no argument threw instead of answering.** It is the command you
  run to find out why the others are refusing, and it was refusing the same
  way. It now describes the situation, including when nothing resolves.
- **The `undo` line printed after a write can be pasted and run.** It carries
  `--vault` when the command was given one — a tester copied it verbatim and
  got "2 brains are linked, so this is ambiguous", from a process that knew
  which brain it had just written to one line earlier.
- **`log` read the whole brain to print twenty lines.** Checking whether notes
  still match the ledger was run over the entire history rather than the rows
  being shown: 161ms at a hundred operations, 5.7 seconds at twenty thousand,
  and worse with every use. Scoped to what is displayed, and the footer now says
  "N of these 20" rather than a brain-wide count it did not pay for.
- **A reason attached to an undone operation was still being quoted.** `recall`
  and `evidence` would explain a change the note no longer contains.
- **The `stated` gloss appeared under cards that did not say `stated`.**
  Defining a word the card does not carry teaches the reader something false
  about what they are looking at.

### Changed

- `remember`'s two ids are labelled — `note:` and `undo:` — because a tester
  tried the note id with `undo`.
- A bare `undo` now reports what it reversed and when, and cautions when that
  operation is more than ten minutes old. With another agent or a session hook
  writing to the same brain, "the last change" is not necessarily yours.

- **`memgineering onboard`** — what to ask so the brain knows who it belongs to.
  It does not run the conversation, and that is the design: a CLI cannot ask
  "what should I never do without asking you first" and understand the answer,
  but the agent reading this output can. So it returns the work — which of the
  five base files are still exactly what `init` wrote, what each is for, and
  where to start asking — and reports that there is nothing to do once they are
  written.
- **`init` now hands the base files to the agent instead of the user.** It used
  to close with "Start by filling in 01_BASE/USER.md", which is homework nobody
  does — and what goes in those files (who they are, how they want answers,
  what to ask before doing) cannot be typed into a form. It comes out of a
  conversation, so `init` asks the agent to have one, and the skill carries the
  questions.

### Agent guidance

- `memgineering-memory` covers reading a card's age and the contradiction block,
  and asks for `--reason` on every write.
- `memgineering-memory` also covers filling in `01_BASE/` — the questions, how
  to ask them, and the one narrow case where writing a brain file directly is
  the right move.
- `memgineering-setup` covers `--web`: when to put a screen in front of a person
  rather than answer setup's flags for them, and that the command does not
  return until they have finished with it.

**Restart your agent session after upgrading** so the updated skills load.

## [0.2.1] — 2026-08-09

### Fixed

- **The language warning no longer fires on a query that worked.** On a brain
  holding notes in more than one language, `recall "배포"` returned the Korean
  note it was looking for and was told, above the result, that the query could
  not reach the brain. A query that reached a note you wrote reached the brain,
  whatever script it was in. It now stays quiet in that case, and still speaks
  when everything that came back was `01_BASE/` scaffolding — which `init`
  writes in English for everybody, so matching it is not evidence the query
  landed. Found by using 0.2.0 against a real brain; a single-language fixture
  could not produce it.

## [0.2.0] — 2026-08-09

The record can say why, and you can see what a memory is actually worth.

### Added

- **`evidence <ref>`** — how much a memory has been used, and why it last
  changed: how often recall surfaced it, how often anyone opened it, when it
  was last read, how many times it has been revised, and the reason attached to
  the most recent change. Every number comes from records that already existed;
  nothing new is collected, and running it records nothing of its own — so
  measuring a memory cannot change where `resurface` ranks it.
- **A standing for each memory** — `well-used`, `surfaced, never opened`, or
  `never recalled` — computed from usage rather than declared. It is withheld
  entirely when this machine has no recall history yet, since that log is local
  state and a brain copied to a new machine starts empty.
- **`--reason` on every write verb.** `remember`, `exclude`, `unexclude` and
  `undo` accept one for the first time; `revise`, `retire` and `unretire`
  already did. The reason on an `undo` is usually the most valuable of the set.
- **`log` shows the reason** without needing `--verbose`.

### Fixed

- **`revise --reason` and `retire --reason` were silently discarded.** Both
  flags shipped in 0.1.0, and `retire --help` described the reason as "kept in
  the record". It was not kept anywhere: only creating a brand-new note ever
  read the field, so on the ordinary path — changing a note that already exists
  — the text went nowhere. Reasons given to those commands are now recorded in
  the operation ledger, where `log` and `evidence` can show them.

- **`recall` now names the language barrier** when a query cannot reach the
  brain. Search matches text, so an English query never reaches Korean notes
  however it is worded — and the old zero-result footer suggested broader
  wording, the one remedy that cannot work. Four testers hit this and came
  within one command of telling their user the brain held nothing on a subject
  it had notes about. It appears above results too, since the failure is rarely
  a clean zero: a couple of scaffolding notes match and look like an answer.
- **`use` with no argument now says which brain you are on**, and how it
  resolved — by pointer, by containment, or by being the only one linked. Its
  own help had always promised this; it reported only whether a pointer file
  existed, and three testers went and read the config file by hand instead.
- **`open` no longer tells you to hand-edit frontmatter** when a note states no
  conclusion. It points at `memgineering revise --claim`, which is the
  sanctioned path — the previous hint contradicted the bolded rule against
  editing brain files directly, and a hand edit is invisible to `undo`.
- **`evidence` no longer implies a well-used memory is a correct one.** A note
  the repository flatly contradicted was described as backed by the record.
  Usage is attendance, and where a memory contradicts another the output now
  says plainly that usage cannot settle which is right.
- **`evidence` sees a contradiction declared by either note.** The `contradicts`
  edge lives on whichever note a revise happened to touch, so the warning above
  fired on only one of the two — and stayed silent on the other, which is the
  side a reader is more likely to be trusting by mistake.
- **`evidence` divides the open rate by the number printed beside it.** It used
  to divide by recalls while `surfaced` also counted resurfacings, so the two
  figures and the percentage reconciled with none of each other.
- **`remember --reason` help disambiguated** — it records why you are writing
  something down, not why the fact is true. One tester nearly filed the
  substance of a note there, where recall would never show it.

### Changed

- A reason that looks like it contains credential material is refused, with the
  pattern named and the value never echoed. The ledger travels with the brain,
  so an unscreened reason would become a permanent synced copy of a secret —
  and the deny layer that screens notes does not look at the ledger. The write
  itself is unaffected: rephrase, or drop the flag.
- Operation records carry a `rationale` field and `rule_version` is now 2.
  Ledgers written by 0.1.x still read correctly; an older line simply reports
  no reason given, which is what happened.

### Agent guidance

The bundled hub and the `memgineering-memory` skill now cover `evidence` and
ask for `--reason` on every write, including the rule that a newer memory does
not automatically win. **Restart your agent session after upgrading** so the
new guidance is loaded.

## [0.1.0] — 2026-08-09

First release. A brain is a folder of your own notes; every agent you use
reads and writes it through this one CLI.

### Added

- **Recall and open.** `recall <query>` returns memory cards — title, summary,
  and a handle — rather than documents, so an agent can afford to ask on every
  turn. `open <ref>` expands one, and takes a handle, an id, a path inside the
  brain, or a note's exact title, so you do not have to search for something
  you can already name.
- **Progressive reading.** `--detail title | card | summary | chunks | full`
  on both verbs, plus `open --section <name>`. Every stage is computed from
  the note itself — the summary is the author's own, the chunks are their own
  headings. Nothing is generated.
- **Writing without an approval queue.** `remember <text>` records an
  observation immediately, as its own note, recallable at once. `revise <ref>`
  changes a memory's conclusion. Both are reversible with `undo`, and `log`
  shows what changed and what can still be taken back.
- **An operation ledger** inside the brain, so corrections travel with the
  notes they describe. It records hashes and the changed region, never note
  text.
- **`resurface`** — what is worth having in view at the start of a session,
  with no query: ranked by what has been recalled in this folder before, how
  recently, and which base notes have gone unread.
- **`init`** lays out a new brain — eleven folders and five base files, ready
  to write into. **`link`** reads notes you already keep, showing the actual
  lines that would be stored before anything is indexed.
- **Several brains at once.** Resolution goes `--vault`, then a
  `.memgineering` pointer found by walking up, then the brain the current
  directory is inside, then the only one linked — and refuses rather than
  guessing when none of those settle it. `use <brain>` writes the pointer, as
  a relative path where it can, so it can be committed.
- **`retire` / `unretire`** mark a memory no longer current while it stays
  visible; **`exclude` / `unexclude`** stop reading a note entirely without
  touching it. They are separate because "delete" means both, and guessing
  picks one.
- **`setup`** installs into Claude Code, Codex and Gemini CLI — `--agent` for
  a non-interactive run, `--human` for a checkbox screen. Optionally registers
  `resurface` to run when a Claude Code session starts.
- **Self-update.** `update` upgrades this install, or explains why it will
  not: when the package manager on PATH does not own the directory this copy
  lives in — the usual case under nvm, asdf, Volta and mise — it prints the
  command instead of running it, because updating a copy nobody runs while
  reporting success is worse than not updating at all.

### Agent guidance

Ships a hub block and two sub-skills (`memgineering-memory`,
`memgineering-setup`) installed into each detected tool's home.
**Restart your agent session after `setup` for them to load.**

[Unreleased]: https://github.com/memgineering/memgineering/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/memgineering/memgineering/releases/tag/v0.1.0
