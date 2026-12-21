#!/bin/sh
# memgineering-plugin-launcher (stub)   <- the marker: a launcher's walk skips a file whose first five lines carry it.
# It is also how the hook and the command's own hint know this file for ours (codex-tail.sh), so a later version keeps the line as it is.
#
# The memgineering command on Codex, under a path that stays. Codex puts the plugin in a folder named after its version and deletes that folder
# at every update, so a path printed in one session, or allowed by the person, would be dead in the next. The plugin's session-start hook
# (codex-tail.sh) copies this file into the plugin's data folder, which Codex keeps; it runs the newest version that is installed.
f=$0
while [ -L "$f" ]; do
  l=$(readlink "$f") || break
  case "$l" in /*) f=$l ;; *) f=$(dirname -- "$f")/$l ;; esac
done
here=$(CDPATH= cd -P -- "$(dirname -- "$f")" 2> /dev/null && pwd -P) || here=
market=${here##*/memgineering-} # the data folder is named <plugin>-<marketplace>
pick() { # best = the folder of the highest version that holds a command; a folder not named as a version only when there is no other
  best=; b1=-1; b2=-1; b3=-1
  d=$(CDPATH= cd -P -- "$here/../../cache/$market/memgineering" 2> /dev/null && pwd -P) || return 0
  for v in "$d"/*; do
    [ -x "$v/bin/memgineering" ] || continue
    n=${v##*/}; n=${n%%[-+]*}
    x1=${n%%.*}; r=${n#*.}; x2=${r%%.*}; x3=${r#*.}
    case "$x1.$x2.$x3" in *[!0-9.]* | .* | *..* | *.) [ -n "$best" ] || best=$v; continue ;; esac
    if [ "$x1" -gt "$b1" ] || { [ "$x1" -eq "$b1" ] && { [ "$x2" -gt "$b2" ] || { [ "$x2" -eq "$b2" ] && [ "$x3" -gt "$b3" ]; }; }; }; then
      best=$v; b1=$x1; b2=$x2; b3=$x3
    fi
  done
}
pick
[ -n "$best" ] && [ -x "$best/bin/memgineering" ] || { sleep 1; pick; } # Codex may be replacing the version folder right now
[ -n "$best" ] && [ -x "$best/bin/memgineering" ] && exec "$best/bin/memgineering" "$@"
echo "The memgineering plugin was not found in Codex, so there is no command here to run. If Codex is updating it, run this again in a moment. Otherwise: codex plugin add memgineering@$market." >&2
exit 66
