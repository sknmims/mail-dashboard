# Mail dashboard

Sorts college mail into urgent items, deadlines, to-dos and files, and passes quiz, exam and class dates to the [College dashboard](https://sknmims.github.io/college-dashboard/).

**Open it:** https://sknmims.github.io/mail-dashboard/ (or [look around with sample mail](https://sknmims.github.io/mail-dashboard/#demo))

## How it works

- **Connect once on each device.** Claude reads Outlook through its Microsoft 365 connector, on a private page in your own Claude account. This app keeps the link to that page and opens it for you. It can't show mail by itself, because other sites aren't allowed to sign in to Claude.
- **Sorting uses no AI.** Course, date and urgency come from fixed rules, so they can miss oddly worded mail. Open a mail to check its details.
- **Claude is extra.** Checking the sorting, briefings, the weekly plan and sending dates to College run when you press their buttons, unless you turn on "By itself" in Settings.

No page of your own yet? [SETUP-WITH-CLAUDE.md](SETUP-WITH-CLAUDE.md) tells Claude how to make one.

Your settings and mail aren't in this repository. Tests: `node check.mjs`.
