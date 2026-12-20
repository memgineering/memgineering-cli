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
        'Nothing is connected: there is no brain to read, and the agent tools on this',
        'machine have no memgineering guidance yet. Setup is one command:',
        '',
        '  memgineering setup --web',
        '',
        'It does NOT wait for them. It returns in a few seconds — measured — and leaves',
        'a setup screen open in their browser at memgineering.com, where they sign in.',
        'Nothing is installed until they have, and this machine picks it up on its own.',
        '',
        'If they have not already asked you to set it up, ask them first — it opens a',
        'browser window on their computer. Once you run it, tell them in their language',
        'that the setup screen is open. It prints a short code first: show it to them,',
        'because the screen asks them to compare it.',
        '',
        'No browser on this machine (a server, a container, a sandbox)? Run',
        '`memgineering setup --web --print-url` and give them the link to open on the',
        'computer they are actually sitting at.',
        '',
        '`setup --agent` answers every setup question on their behalf, and',
        '`--no-login` answers the biggest one — no account, so the memory cannot follow',
        'them to another machine. Use it only when they have said they would rather you',
        'decided, or when this machine cannot reach a browser and `--print-url` is no',
        'use to them either.',
        '',
        "Setup's output then says how to connect their brain — create one, pick one, or",
        'move existing notes up.',
        '',
        'The `memgineering-setup` skill covers what comes after.',
        '',
      ].join('\n'),
    );
  }
}
