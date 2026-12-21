#!/bin/sh
# The Codex part of the plugin's session-start hook: keeps the small command in the plugin's data folder current (codex-stub.sh says why
# it exists), then prints where the memgineering command is. $1 = the plugin's version folder. Prints to stdout only; never fails the hook.
LC_ALL=C
r=$1
[ -x "$r/bin/memgineering" ] || exit 0 # no command to name: the hook has said what is wrong
D=${PLUGIN_DATA:-}
# Codex names this folder and does not make it. Links are resolved, because the command itself names its file that way in an approval.
if [ -n "$D" ] && mkdir -p "$D" 2> /dev/null; then D=$(CDPATH= cd -P -- "$D" 2> /dev/null && pwd -P) || D=; else D=; fi
s=$D/memgineering
if [ -n "$D" ]; then
  if [ ! -L "$s" ] && [ -f "$s" ] && cmp -s "$r/hooks/codex-stub.sh" "$s" 2> /dev/null && [ -x "$s" ]; then rm -f "$s".new.* 2> /dev/null # left by a run that was cut off
  elif [ ! -d "$s" ]; then { cp "$r/hooks/codex-stub.sh" "$s.new.$$" && chmod 755 "$s.new.$$" && mv -f "$s.new.$$" "$s"; } 2> /dev/null; fi
fi
# Named only when the file is ours; otherwise the version folder's own command is. The same rule stands in src/lib/sandbox-hint.ts, which offers a
# lasting approval for this path: a real file that can run, with the stub's marker (not its bytes: an update may leave an older one, and it works),
# in a folder that leads back to THIS plugin. src/plugin-codex-named-path.test.ts drives both through one table.
ours() {
  [ -n "$D" ] && [ ! -L "$s" ] && [ -f "$s" ] && [ -x "$s" ] &&
    head -n 5 "$s" 2> /dev/null | grep -q '^# memgineering-plugin-launcher (stub)' &&
    [ "$D/../../cache/${D##*/memgineering-}/memgineering" -ef "$r/.." ]
}
ours || s=$r/bin/memgineering
t=codex-tail.txt
case "$s" in *[!A-Za-z0-9_./-]*) t=codex-tail-quoted.txt; s="'$(printf '%s' "$s" | sed "s/'/'\\\\''/g")'" ;; esac
printf '\n\nOn Codex the memgineering command is: %s\n' "$s"
cat "$r/hooks/$t"
exit 0
