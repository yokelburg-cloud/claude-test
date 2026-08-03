# Lead Gen Launchpad build rules

This repository generates client packs for The Wealthy Advisers Club. The output goes
to paying clients in UK regulated financial services. Read this file before doing
anything, and treat every rule below as non negotiable.

## The single most important rule

**Never invent anything a client did not tell us.** If the intake is blank, the pack
says so in a visible red flag. It does not guess, fill, infer or improve.

That applies especially to:
- approved regulatory wording, legal entity names and FCA reference numbers
- booking and enquiry links
- brand colours, fonts and logos
- anything that could be read as advice, a recommendation, a rate or a return

A pack that ships with a guessed FCA number is a serious incident. A pack that ships
with a visible "to be supplied" flag is doing its job. `npm run qa` fails the build if
an FCA reference appears that was not in that client's own intake.

## Source of truth

Typeform is the source of truth for every client detail. Where the main intake and the
website brief conflict, the later submission wins and the conflict is flagged in the
pack rather than silently resolved. Never take client details from the delivery
tracker, from Drive, or from a previous version of a pack.

## House style

- British English throughout. No em dashes anywhere, ever.
- Warm, direct, plain. No jargon, no filler, no decorative statistics.
- Audits open with a plain English paragraph, not a machine log. No [EVIDENCE],
  [INFERENCE] or [UNAVAILABLE] tags.
- Every email plan leads with the service that client chose in "Which service should
  we promote first?" Not mortgages by default.
- Every audit carries the how-to appendix, so a non technical broker can act on it,
  and the websites@thewealthyadvisersclub.com line.
- Where a fix needs a web developer, give the client the exact message to send them.

## Evidence

Audits are written from evidence, not assumption. `npm run evidence` fetches each
client's live site and records word count, language setting, analytics presence,
schema and headings. If a site could not be reached, the audit says so plainly rather
than pretending the review happened.

## What must never be automated

Do not push, publish, email or upload anything to a client. This repository builds
files and stops. Sending is a human decision, every time.

## Definition of done

`npm run qa` exits zero, and the QA report shows: all documents valid, zero em dashes,
zero American spellings, no unverified FCA references, every audit carrying its how-to
appendix, and every email plan matching its client's chosen lead service.
