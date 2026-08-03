# Running this overnight

## What you actually want automated

Most of this pipeline is deterministic. Pulling the intake, fetching site evidence,
generating documents from client data, running the quality gate and sealing the ZIPs
are all ordinary scripts. They do not need a model and they should not use one, because
a script produces the same result every night and costs nothing.

What genuinely benefits from Claude is the judgement: writing a new client's audit
from their intake and site evidence, spotting that an answer contradicts another
answer, and deciding what to flag rather than fill.

So the split is:

- **Nightly, no model:** `nightly-build.yml` runs the scripts on a cron, uploads the
  packs as an artifact, and opens a GitHub issue if the quality gate fails.
- **On demand, with Claude:** open an issue describing the work, tag `@claude`, and
  `claude.yml` runs Claude Code headless in the runner. It reads `CLAUDE.md`, does the
  work, and opens a pull request you review in the morning.

## Setting it up

1. Push this repository to GitHub, private.
2. Add two repository secrets: `TYPEFORM_TOKEN` and `ANTHROPIC_API_KEY`.
3. Install the Claude GitHub App on the repository.
4. Open an issue to test it, for example: "@claude add a new client from the latest
   Typeform intake and open a PR."

## Why the output is a pull request, not a delivery

Because these are regulated financial services documents going to paying clients. A
pull request means you approve the work before anything reaches anyone. Nothing in
this repository sends an email, uploads to Drive, or contacts a client, and nothing
should be added that does.

## Cost and guardrails

- `--max-turns` caps a runaway session.
- The quality gate fails the build rather than shipping a problem.
- Keep `CLAUDE.md` short and blunt. It is the policy file and it is read every run.

## Reference

- Claude Code GitHub Actions: https://code.claude.com/docs/en/github-actions
- The action itself: https://github.com/anthropics/claude-code-action
