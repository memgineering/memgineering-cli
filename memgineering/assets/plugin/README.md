# memgineering plugin

The plugin form of memgineering for Claude Code and Codex: the nine `memgineering-*` skills, the
hooks and the guide, installed the way plugins are installed. Version 0.33.0; it is generated from
the same files the `memgineering` command ships. It carries its own copy of that command, so nothing
else has to be installed but Node.js 20 or newer.

## Install

1. Claude Code: `/plugin marketplace add memgineering/memgineering-cli`, then
   `/plugin install memgineering@memgineering` (shell: `claude plugin marketplace add …`,
   `claude plugin install memgineering@memgineering`).
2. Codex: `codex plugin marketplace add memgineering/memgineering-cli`, then
   `codex plugin add memgineering@memgineering`.
   **Then start `codex` and trust the plugin's hooks** on the screen it shows first ("Hooks need review"), or
   open `/hooks` in Codex and trust the plugin's hooks there. Until you do, Codex runs none of them: no guide and
   no session notes. Codex asks again after every plugin update.
   A non-interactive run (`codex exec`) shows no review prompt, so without an earlier review none of the hooks
   and none of the guide run there. The tenth skill, `memgineering:memgineering`, is a fallback an agent may load;
   it is not the always-on guide.

A `memgineering` command that the tool's own PATH already finds (one installed with `npm i -g memgineering`)
is used instead of the carried copy, at every call; the carried copy runs only where there is none.

## Who allows a save in Codex

Codex runs your AI's commands without the network and without writing outside the folder you work in, unless a
command is allowed to. Saving a note needs that, and with a brain on your account reading one does too.

Who allows it depends on your version of Codex and on your settings: Codex asks you, or a reviewer of its own
decides without asking you. With an OpenAI sign-in and nothing set, codex-cli 0.180.0 did the second when we ran it.
To be asked, type `/permissions` in Codex and choose "Ask for approval"; in codex-cli 0.180.0 that holds for the
one session. To be asked in every session, set `approvals_reviewer = "user"` in `~/.codex/config.toml`, above the
first line that begins with `[`: if a line there already begins with `approvals_reviewer`, change that line; only
if there is none, add it at the very top. With two such lines Codex does not start.

When Codex asks and you choose not to be asked again, memgineering may run that one command without asking from
then on, also after it updates itself and while the plugin is switched off. Allowing `remember` allows it with any
of its options, also one that names another brain. Allowing the path alone allows every memgineering command.
To take an answer back, delete the line that names memgineering in `~/.codex/rules/default.rules`.

If the path of your Codex folder holds a space or another special character, Codex asks before every save and
cannot remember your answer, where it is you that it asks.

## What happens to a conversation

The plugin's end-of-conversation hook is on as soon as the plugin is installed (on Codex, once you trust its hooks).
`memgineering setup` can add a second copy of the hook to a tool, at a terminal when you answer its hook
question yes, and without asking when an AI agent runs it or `setup --web` runs with nobody to ask. When a
conversation ends, the hook reduces it to what you said and the answer each turn ended with, with secrets
masked. In a folder brain, and in an account brain whose account has not agreed to processing by an outside AI,
that text stays on this computer for 30 days by default and is never searched. Only when the brain is an account
brain in the new layout and the account has separately agreed to outside AI processing (no answer counts as no) is
the text sent to the hosted brain; if the agreement cannot be checked or sending fails, it stays here. On the
hosted brain it is kept for organising only, never shown by recall or at session start, and deleted after 30 days.
It may be organised by an outside AI service only while the server's organising is running; where it is not, the
text is deleted without being processed. Nothing is kept for a folder you excluded, for a conversation in which you
told your AI "don't record this" (it runs `memgineering stop-recording`), or for a brain still in the old layout.
To exclude a folder, run `memgineering settings exclude-folder <path>`; to take the agreement back,
`memgineering settings consent outside-ai withdraw`. To remove the hook itself, remove each copy: uninstalling
the plugin (see "Taking it back" below) removes the plugin's and leaves `setup`'s, and
`memgineering setup --agent --no-login --hook off` removes the hooks `setup` added and leaves the plugin's.

## Windows

Windows uses `memgineering setup`, not this plugin. The hooks here are written for a POSIX shell and
have not been run on Windows.

## Keeping it current

The copy of the command that the plugin carries is updated with the plugin and never by itself.

- Claude Code: `claude plugin marketplace update memgineering`, then
  `claude plugin update memgineering@memgineering`; a new session applies it.
- Codex installs a new version by itself when a session starts, and then asks you to review the hooks again.
  To do it at once: `codex plugin marketplace upgrade memgineering`, then
  `codex plugin add memgineering@memgineering`.

A `memgineering` installed with `npm i -g memgineering` is updated with that command, and by itself only where `memgineering setup`
installed it. When plugin and command differ, the first lines of a session name the one to update.

## Taking it back

Taking the plugin back removes nothing of the lists below, and never touches the notes you kept with it.

**Claude Code:** `claude plugin uninstall memgineering@memgineering`, then `claude plugin marketplace remove memgineering`.
What stays on the computer:

<!-- stays:begin -->
- the CLI home (`MEMGINEERING_HOME`, or `~/.memgineering`): settings, a computer id, notices, an index of notes, conversation records, and the sign-in file once you sign in
- the plugin's cache folder in the tool's own folder (`plugins/cache/memgineering`): the copy of the plugin the tool downloaded; the tool marks it as orphaned and removes it when it cleans up
- the tool's own plugin records (`plugins/installed_plugins.json`, `plugins/known_marketplaces.json`) and the two keys `enabledPlugins` and `extraKnownMarketplaces` of its settings file: the memgineering entries are removed; the records and the two keys stay, empty when nothing else is in them
- the folders where your notes and brains live (a brain folder you chose, notes you kept): never removed or changed by the plugin or by taking it back; they are yours
- a small temporary folder named `memgineering-guide.*` in the temp folder of the computer: left only when the tool cut the guide hook off before it finished; it holds a note of at most a few lines and can be deleted
- the `.memgineering` file that `memgineering use <folder>` leaves in a project folder: written only by that command; it records which brain the folder uses, and can be deleted
- `~/.kordis/installed.json`: the record of packages installed with `memgineering registry pull`, written only by that command
<!-- stays:end -->

**Codex:** `codex plugin remove memgineering@memgineering`, then `codex plugin marketplace remove memgineering`.
What stays on the computer:

<!-- stays-codex:begin -->
- the CLI home (`MEMGINEERING_HOME`, or `~/.memgineering`): settings, a computer id, notices, an index of notes, conversation records, and the sign-in file once you sign in
- the plugin's data folder in the tool's own folder (`plugins/data/memgineering-memgineering`): one small file, the memgineering command under a path that stays the same after an update; without the plugin it only says that the plugin was not found, and the folder can be deleted
- the tool's records of the hooks you trusted (`[hooks.state]` in `config.toml`, files in `.hook-trust`) and an empty `plugins/cache/memgineering`: left by Codex; they do nothing without the plugin
- the lines in `rules/default.rules` that name memgineering, if you chose not to be asked again: your answers to Codex; delete those lines to take them back
- the folders where your notes and brains live (a brain folder you chose, notes you kept): never removed or changed by the plugin or by taking it back; they are yours
- a small temporary folder named `memgineering-guide.*` in the temp folder of the computer: left only when the tool cut the guide hook off before it finished; it holds a note of at most a few lines and can be deleted
- the `.memgineering` file that `memgineering use <folder>` leaves in a project folder: written only by that command; it records which brain the folder uses, and can be deleted
- `~/.kordis/installed.json`: the record of packages installed with `memgineering registry pull`, written only by that command
<!-- stays-codex:end -->

## Together with `memgineering setup`

Either one is enough for a tool. With both, one copy of the session-start hook prints the page per firing as
a rule, and at the end of a conversation both copies run and the conversation is kept once. The first session
after the plugin is installed next to `setup`, and the first after a long gap in using that tool, may show the
page twice. The plugin
prints its guide only while setup's guide block is exactly what `setup` writes now; with an older block,
an edited one or one written with the hooks off, both guides are shown. The skill list shows both sets of
skills.

To keep only the plugin for a tool, by hand, in the folder `setup` wrote into (your home folder unless
`setup`'s answer names another): delete the memgineering block (the lines between its two marker lines)
from the tool's instruction file, delete the `memgineering-*` folders under its skills folder, and remove
the memgineering hook entries (the lines under "hooks" whose command runs memgineering) from its hooks file,
leaving the plugin's own lines there (Claude Code keeps "enabledPlugins" and "extraKnownMarketplaces" in the
same file; they are what keeps the plugin on). To keep only `setup`: uninstall the
plugin (`claude plugin uninstall memgineering@memgineering`,
`codex plugin remove memgineering@memgineering`).

A hook that runs past its host's time limit is dropped without a word, on both hosts: that session has no
guide and nothing says why. A new session is the remedy.

## Account

`memgineering login` signs in without writing anything into your tools.
