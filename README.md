# WAC Lead Gen Launchpad pack generator

Builds the client packs for the Lead Gen Launchpad programme from the Typeform intake.

## What it does

1. `npm run intake` pulls every completed response from the Typeform API into `data/`.
2. `npm run evidence` fetches each client's live website and records what is actually
   there, so audits are written from evidence rather than assumption.
3. `npm run build` generates the documents into `out/`.
4. `npm run qa` runs the quality gate and writes `out/QA-REPORT.md`. Non zero exit
   means something must be fixed before anything is delivered.
5. `npm run package` seals the ZIPs.

`npm run all` runs the lot.

## Setup

You need Node 20 or later, plus two command line tools that the pipeline shells out to:
`pandoc`, which `npm run qa` uses to read the text back out of every document, and
`zip`, which `npm run package` uses to seal the pack. Without pandoc the quality gate
cannot read a single document and fails every one of them.

```bash
sudo apt-get install -y pandoc zip   # on Debian or Ubuntu
npm install
cp .env.example .env     # add your Typeform token
npm run all
```

`npm run intake` needs a real `TYPEFORM_TOKEN`. There is no offline fallback and there
should not be one, because Typeform is the source of truth and inventing intake data is
the one thing this repository must never do.

## Running it overnight

See `docs/overnight.md`. Two workflows are included: a nightly scheduled build, and
an on demand one you trigger by tagging @claude in a GitHub issue.

## Adding a client

Client content lives in `src/clients/`. Each client is a data object describing their
audit and email plan. `src/lib.js` turns that into documents and `src/howto.js` adds
the plain English how-to appendix automatically, selecting only the sections that
client actually needs.

## The rules

Read `CLAUDE.md` before changing anything. The short version: never invent a detail a
client did not give us, and never let this repository send anything to anyone.
