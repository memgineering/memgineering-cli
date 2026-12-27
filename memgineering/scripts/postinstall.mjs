#!/usr/bin/env node
/**
 * What a global install says, and to whom.
 *
 * This used to print `memgineering installed. Next: memgineering setup` and
 * gate it on `process.stdout.isTTY`. Both were wrong, and a first-run test with
 * Codex showed exactly how: the agent installed the package and then reported
 * to its user "초기 설정 명령: memgineering setup" — handing a terminal command
 * to a non-developer and stopping. The person is left holding an instruction
 * they did not ask for and cannot act on, in a product whose entire premise is
 * that their agent does this for them.
 *
 * The TTY gate made it worse. An agent running `npm i -g` has a PIPE, not a
 * terminal, so the guidance was suppressed in precisely the case it exists for
 * and printed only for the developer who least needed it.
 *
 * So there are two readers, and each is told only what is theirs:
 *
 * - A pipe is an agent. It gets the setup notes below, addressed to it, and
 *   nothing addressed to its user: whatever an agent is handed, it relays. A
 *   line telling the person "tell your AI to set it up" would reach them from
 *   the AI itself, and the AI's own next step — setting it up — would be lost
 *   on the way, which is the Codex case above over again.
 * - A terminal is a person who installed it by hand. They get one line: what to
 *   say to their AI. Setting up happens in that conversation, and a terminal
 *   command is exactly what this product does not hand to people. It is the one
 *   piece of output in the CLI that is not English: it is for a person, not for
 *   an agent that re-renders it, so it follows their terminal's language the
 *   way the website follows their browser's.
 *
 * The global check stays — a dependency pulled into somebody's project still
 * has no business printing instructions.
 *
 * Setup is NOT run from here, and nothing is written, for either reader: the
 * install changes none of the person's AI tools. Setup asks which tools to
 * install into and whether the tool may update itself, and answering those from
 * a package manager running unattended would be inventing consent.
 *
 * The agent's notes are English, per the CLI-output rule: the agent re-renders
 * them in whatever language its user speaks. They are `FINISH_SETUP` in
 * `src/lib/next-step.ts` word for word, and the person's line and its locale
 * rule are `PERSON_SETUP_LINE` and `personSetupLine` there — the CLI shows the
 * same line on a bare run, which npm cannot hide. The drift pairs in
 * `next-step.test.ts` check both copies.
 */

/** The terminal's language, the POSIX way: `LC_ALL`, then `LC_MESSAGES`, then `LANG`. */
function locale(env) {
  return (
    env['LC_ALL'] ||
    env['LC_MESSAGES'] ||
    env['LANG'] ||
    Intl.DateTimeFormat().resolvedOptions().locale ||
    ''
  );
}

/** The one line for a person: what to say to their AI. `personSetupLine` in next-step.ts. */
function personLine(env) {
  return /^ko(?:[_.@-]|$)/i.test(locale(env))
    ? 'AI에게 「memgineering 설치하고 세팅해 줘」라고 말하세요'
    : 'Tell your AI: “install and set up memgineering”';
}

if (process.env['npm_config_global'] === 'true') {
  if (process.stdout.isTTY === true) {
    process.stdout.write(`\n${personLine(process.env)}\n\n`);
  } else {
    process.stdout.write(
      [
        '',
        'memgineering is installed, but not set up yet.',
        '',
        "Three answers it needs are the user's, and being asked to set it up does not give",
        'them. They fit in one message, sent before anything is set up, with the names of the',
        'AI tools and settings files it would write into (`memgineering setup --agent --no-login --dry-run --hook on`',
        'lists them all and writes nothing):',
        '',
        '1. Where the memory lives: on an account, so that it follows them to other',
        '   computers (they sign in in a browser), or on this computer only.',
        '2. Whether memgineering may update itself and add hooks to their AI tools. The',
        '   hooks bring their notes and rules into every session, and keep each ended',
        '   conversation on this computer for 30 days, or send it to their account brain',
        '   once the account agreed to outside AI processing. What they say no to, or',
        '   were not asked about, stays off.',
        '3. One thing worth remembering about them, in their own words.',
        '',
        'A setup run on guesses leaves them with a memory in a place they did not choose',
        'and nothing of theirs in it. If they have not asked for setup at all, whether to',
        'set it up is the first question. Until it is, nothing is connected: there is no',
        'brain to read, and the agent tools on this machine have no memgineering guidance.',
        '',
        'With their answers it is two commands. On an account, setup starts with the sign-in:',
        '',
        '  memgineering setup --web --hook <on|off> --auto-update <on|off>',
        '',
        'It does NOT wait for them. It returns in a few seconds — measured — and leaves',
        'a setup screen open in their browser at memgineering.com, where they sign in.',
        'Nothing is installed until they have, and this machine picks it up on its own.',
        'It prints a short code first: show it to them, because the screen asks them to',
        'compare it. No browser on this machine (a server, a container, a sandbox)?',
        'Add `--print-url` and give them the link to open on the computer they are',
        'actually sitting at. Once they say they signed in:',
        '',
        '  memgineering setup --agent --brain "<name>" --locale <ko|en> --first "<their words>"',
        '',
        'On this computer only, there is no sign-in and one command:',
        '',
        '  memgineering setup --agent --no-login --folder <new folder> --locale <ko|en> --hook <on|off> --auto-update <on|off> --first "<their words>"',
        '',
        '`--tools claude,codex` leaves the others out. `memgineering setup --check` says',
        'whether it works, and `memgineering setup --undo` takes it back. The `memgineering-setup` skill covers what comes after.',
        '',
      ].join('\n'),
    );
  }
}
