'use strict';
// Plain CommonJS with nothing newer than Node 12 syntax: it has to run on a Node too old for the bundle, to say so.
// Exit 69 = no usable Node.js (the launcher's code for it); exit 70 = the copy inside the plugin started and then failed;
// every other code is the command's own and passes through unchanged.
var major = Number(process.versions.node.split('.')[0]);
if (!(major >= 20)) {
  process.stderr.write(
    "memgineering needs Node.js 20 or newer; this machine's node is v" +
      process.versions.node +
      '. Install Node.js 20 or newer (https://nodejs.org), then start a new session.\n',
  );
  process.exit(69);
}
import('./dist/index.js').catch(function (e) {
  var first = String((e && e.message) || e).split('\n')[0];
  process.stderr.write(
    "memgineering's copy inside the plugin started and then failed: " +
      first +
      '. Run ' +
      __dirname.replace(/[\\/]runtime$/, '') +
      '/bin/memgineering --version once more; if it fails again, reinstalling the plugin in this tool mends it.\n',
  );
  process.exit(70);
});
