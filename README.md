# ExcuseMe: Parrot Snoozed My Alarm

[![make.fun](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61.svg)](https://make.fun/c/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61)
[![rank](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61/vansouthrace/late-excuse-dec18/rank.svg)](https://make.fun/c/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61)
[![reward](https://make.fun/badge/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61/vansouthrace/late-excuse-dec18/reward.svg)](https://make.fun/c/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61)

Entry for the make.fun bounty [One Line: The Funniest Excuse for Being Late to Work](https://make.fun/c/u-lively-pika-32-2693-one-line-the-funniest-excuse-f6f37e61).

> ExcuseMe writes a boss-ready late excuse in seconds: pick a tone, tap copy — 'My neighbor's parrot learned my alarm and snoozed it in my voice.' Download free.

## Why it works

The line reads as a real App Store description: it opens with what the app does, names the core benefit in the first clause ("boss-ready late excuse in seconds"), shows concrete actions (pick a tone, tap copy), and closes with a download invite, all in 159 characters on one line. The app name is itself the apology. The example excuse carries the joke: a neighbor's parrot that learned the alarm and snoozed it in the owner's own voice is specific and visual, and unlike a generic traffic jam it explains the exact causal chain of the oversleep, with the voice-mimicry betrayal as the punchline.

## How it works

`main.ts` is a dependency-free Node TypeScript program. It stores the entry line in a constant, creates the `/output` directory recursively, and writes the line followed by a newline to `/output/entry.txt` as UTF-8 text.
