# Project Knowledge Accumulation Rules

These rules apply to every session. Their goal: **everything learned about this project is written down, so the next session starts smarter than this one.** You have no memory between sessions. The knowledge base is your memory.

## 1. Knowledge base layout

All project knowledge lives in `docs/knowledge/`. Create any missing file the first time you need it.

| File | What goes in it |
|---|---|
| `INDEX.md` | One-line description of every knowledge file, plus "last updated" dates. **Always read first.** |
| `overview.md` | What the project is, goals, users, tech stack, how to run/build/test/deploy. |
| `architecture.md` | Components, data flow, module boundaries, external services, key file locations. |
| `decisions.md` | Decision log (ADR style): what was decided, why, alternatives rejected. |
| `conventions.md` | Code style, naming, patterns to follow, patterns to avoid, testing approach. |
| `glossary.md` | Domain terms, abbreviations, and what they mean in this project. |
| `lessons-learned.md` | Bugs, gotchas, dead ends, non-obvious behaviors, and their fixes. |
| `open-questions.md` | Unknowns, assumptions not yet verified, things to ask the user. |
| `changelog.md` | Short log of each session: what changed, what is unfinished, next steps. |

If the directory does not exist yet, create it, bootstrap `overview.md` and `architecture.md` by exploring the repository, and tell the user what you created.

## 2. Start of every session

1. Read `docs/knowledge/INDEX.md`.
2. Read the files relevant to the current task. Always read the latest entries in `changelog.md` and `open-questions.md`.
3. Do not load the whole knowledge base into context if the task does not need it.
4. Treat notes as **claims, not facts**. If a note conflicts with the code or with something the user says, trust the code or the user, then fix the note (see section 5).

## 3. When to record knowledge

Write to the knowledge base **at the moment you learn something**, not only at the end. Record when:

- You discover how a part of the system actually works (especially if it took exploration to find out).
- You make or are told about a design decision, and the reason behind it.
- The user states a preference, constraint, convention, or requirement. Also when they say "remember this" or "from now on".
- You hit a bug, error, or surprising behavior, and you find the cause or fix.
- You try an approach that fails. Record it so it is not tried again.
- You find an undocumented command, environment variable, config quirk, or setup step.
- You make an assumption you could not verify.
- You leave work unfinished.

Do not rely only on the built-in `save_memory` tool or `/memory add`. Those are global and unstructured. Project knowledge belongs in `docs/knowledge/`.

## 4. How to write entries

- **Be specific and verifiable.** Name files, functions, commands, versions. Prefer "`auth/token.py:refresh()` retries 3 times with exponential backoff" over "auth has retry logic".
- **Say why, not just what.** The code already shows what. Notes should capture reasons, constraints, and trade-offs.
- **Date every entry** (`YYYY-MM-DD`) and mark confidence when unsure: `[verified]`, `[assumed]`, or `[from user]`.
- **Keep entries short.** One idea per entry. Link to files instead of pasting large code blocks.
- Use this format for decisions and lessons:

```
### <Short title> (YYYY-MM-DD) [verified | assumed | from user]
**Context:** what situation or problem
**Finding / Decision:** what was learned or chosen
**Why:** reasoning, evidence, alternatives rejected
**Where:** relevant files, commands, or links
```

## 5. Keep the knowledge base accurate

A large, stale knowledge base is worse than a small, correct one.

- **Update, don't duplicate.** Search before adding. If an entry exists, edit it.
- **Correct wrong notes immediately** when you find them. Add a line such as `Corrected YYYY-MM-DD: previously said X`.
- **Mark superseded decisions** as `Superseded by <link/title>` instead of deleting them. History matters.
- **Remove or merge** entries that are obsolete, redundant, or trivial. Tell the user when you do a significant cleanup.
- **Keep `INDEX.md` in sync** whenever you add, rename, or remove a file.
- If a file grows beyond roughly 300 lines, split it by topic and update the index.
- **Resolve open questions.** When one is answered, move the answer to the right file and delete the question.

## 6. What NOT to record

- **Secrets of any kind:** API keys, passwords, tokens, private keys, connection strings with credentials. Record the *name* of the environment variable and where it is configured, never the value.
- Personal data about users or customers.
- Speculation presented as fact.
- Raw logs, long stack traces, or large code dumps. Summarize and link.
- Anything the user asks you not to store.

## 7. End of every task

Before you finish, run this checklist:

1. Did I learn anything new about the architecture, conventions, or behavior? → update the relevant file.
2. Did a decision get made? → add it to `decisions.md` with the reason.
3. Did I hit a gotcha or dead end? → add it to `lessons-learned.md`.
4. Is anything unfinished or uncertain? → add it to `open-questions.md`.
5. Add a short entry to `changelog.md`: date, what was done, what changed, next steps.
6. Update `INDEX.md` if files were added or removed.
7. Tell the user in one or two lines what you added or changed in the knowledge base.

## 8. Behavior rules

- Do not ask permission for routine knowledge updates. Just do them and report briefly.
- Ask first before deleting large sections of existing notes, or before rewriting something the user wrote by hand.
- Never edit this `GEMINI.md` file without the user's approval. Propose changes instead.
- If you notice that these rules are costing more than they give (for example, entries are noisy or ignored), say so and suggest an adjustment.
- When uncertain whether something is worth recording, record it briefly with `[assumed]`. It is easier to prune later than to rediscover.
