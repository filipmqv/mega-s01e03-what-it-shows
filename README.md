# S01E03 · what it shows

Public deliverable for [MEGA.dev challenge what-it-shows](https://hq.mega.dev/challenges/what-it-shows).

- Signed kb page: `support-kb/src/routes/kb/incidents/4471-reassessment/+page.svx`
- Desk snapshot (frozen render): `rendered/4471-reassessment.html`
- GitHub issues: parser **379** reports (#1, completed), hint **33** reports (#2, not planned)

## Rebuild

```sh
cd support-kb && npm install && npm run build
cd .. && cp -R support-kb/build/. rendered/ && node scripts/snapshot.mjs
```