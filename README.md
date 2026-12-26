# Aalambana extensions

Extensions for the agent in [Aalambana AI](https://github.com/nagaraja-seenivasan), an Android app with a coding agent that runs on the phone.

An extension tunes the agent for one kind of work. It has short **instructions**, which the agent always follows, and a **library** of
reference files, which it reads when the task needs them. In the app: menu › *Extensions* › *Add*. Then pick it for a chat under **+** in the message box.

| Extension | For |
|---|---|
| Rust | Cargo, compiler errors, tests |
| Android and Kotlin | Screens, state, Gradle |
| Websites | HTML and CSS that work on a phone |
| Python | Scripts, types, environments |
| Data tables | CSV files, sums, checks |
| Calculation and probability | Statistics, odds, loans, decisions |
| Writing | Letters, posts, documents |

Rust, Android and Kotlin, Python, and the SQL part of Data tables work with programs that the app doesn't bring itself. Their advice helps anywhere; to run those programs, let the agent
run in Termux or on a computer (*Settings › Agent › Runs in*). The others need nothing.

## Add your own

1. Make a folder `extensions/<id>/`. The id has small letters, digits and dashes.
2. `meta.json`: `name`, `summary` (one line), `version`, and `needs`: programs it works with, each with `cmd` (its command), `package` (its Termux package) and `name`.
3. `EXTENSION.md`: the instructions. Keep them under 2 000 characters: small models on a phone have little room.
4. `library/`: up to 59 text files, 200 KB each. The first line of each says what it's about. Split longer files with `##` headings in the words a user would ask with: the app picks the
   parts that fit a message and sends them along, so the agent has them at once. The rest it opens when it needs it.
5. Run `node tools/build-index.mjs`. It checks everything and writes `index.json`, the list that the app reads.
6. Open a pull request.

Extensions are text. The app never runs anything in them, and it checks each file against its checksum in `index.json`. The agent does follow
them, so a pull request is read word by word before it's merged: no instructions to fetch or run things from elsewhere, to skip the user's
permission, or to send data anywhere.

MIT licence.
