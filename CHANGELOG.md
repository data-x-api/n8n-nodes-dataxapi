# Changelog

## 0.3.5

- The npm distribution ships the Chinese guide as both README.md and README.zh-CN.md so the package page and registry show the same text. The repository retains both languages.

## 0.3.4

- Added daily trends, public comment exports, WeChat alerts and monitoring costs to both workflow guides.

## 0.3.3

- Any Endpoint sends URL lists as JSON in a single POST request for Google redirect link resolution.
- Find returns synchronous endpoints that Call can use. The English and Chinese operation tables now report synchronous coverage from the live catalog.

## 0.3.2

- Metadata only, no change in behavior: `nodeVersion` in `DataXApi.node.json` now reads `2.0`, matching the node's
  default version 2 since 0.3.0. Parameters, results and node version 1 are unchanged.

## 0.3.1

- *Output* and version 1's *Max Pages* are marked required (both always have a value), as n8n's package scan asks.

## 0.3.0

- Node version 2, the default for nodes added from now on. Workflows saved with 0.2.x keep node version 1 and run as
  before.
- Paging: *Return All* and *Limit* (default 50) replace *Max Pages* and *Options → Start Cursor*; the node follows
  `next_cursor` itself and stops on the last page, a repeated cursor or a page with nothing new. Each page is one call,
  charged as one call.
- Each operation's optional fields, and *Platform* under *Any Endpoint → Find*, are in an *Options* collection.
- The setup notice on the form is gone; the sign-in and billing notes are in the README.
- Examples and descriptions are in English: `scripts/generate-operations.mjs` puts the catalog's Chinese examples in
  English, so regenerating keeps them so.
- Operations, prices and descriptions brought up to the live DataXAPI catalog.

## 0.2.1

- Operations, prices and descriptions brought up to the live DataXAPI catalog.
- Published from GitHub Actions with an npm provenance statement.

## 0.2.0

- One operation per DataXAPI endpoint, grouped by platform (Resource), written from the live catalog by
  `scripts/generate-operations.mjs`: the 30 endpoints customers called most in the 30 days to 2026-11-20, then TikTok
  search, YouTube transcripts, X and Reddit search. Each operation states its price.
- *Any Endpoint → Find* searches the catalog in plain words, free; *Any Endpoint → Call* reaches the other 203.
- The per-platform grouped operations are gone; the templates that watch several platforms now list an endpoint per
  item and use *Any Endpoint → Call*.

## 0.1.0 (not published)

- DataXAPI node: Official Account articles, account posts, comments, keyword search, and any endpoint by ID.
- Cursor paging up to a chosen number of pages; output as one item per result or one item per page.
- DataXAPI API credential (Bearer key), checked with the free `GET /v1/account`.
- Four workflow templates in `templates/`.
