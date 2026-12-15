# Mail dashboard

Sorts college mail into urgent items, deadlines, to-dos and files, and passes quiz, exam and class dates to the [College dashboard](https://sknmims.github.io/college-dashboard/).

**See it with sample mail:** https://sknmims.github.io/mail-dashboard/#demo

It reads Outlook through Claude, so it only shows real mail when it runs as an artifact in Claude with the Microsoft 365 connector. The hosted copy can't sign in to Outlook. To use it with your own mail, ask Claude to publish `index.html` as an artifact for you.

Your settings and mail aren't in this repository. Tests: `node check.mjs`.
