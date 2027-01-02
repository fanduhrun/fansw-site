# Fan SW, LLC Website (`fansw.dev`)

Public company website, app overview pages, family/educator guides, support pages, and privacy policies for **Fan SW, LLC**, served via GitHub Pages at <https://fansw.dev>.

## Apps Documented

- **Word Quest** (`word-quest*.html`) — supplemental SSAT, ISEE, PSAT, SAT, and ACT vocabulary and reading prep (`fanduhrun/SSATPrep`).
- **Libretto** (`libretto*.html`, in progress) — classical music portfolio, repertoire, recordings, and festival manager (`fanduhrun/student-musician-manager`).
- **APlusPractice** (`apluspractice.html`) — daily music practice tracker (`carafan08/APlusPractice`).

## Local Preview & Validation

```sh
node scripts/check-site.mjs
python3 -m http.server 8000
```

`node scripts/check-site.mjs` checks every HTML page for:
- Valid `CNAME` (`fansw.dev`) and `.nojekyll`
- Required `<title>` and `<meta name="description">`
- Zero broken local `href` / `src` references or missing screenshots
- Zero external third-party tracking scripts
- Zero leaked placeholder/dev strings (`TODO`, `TBD`, `localhost`, `127.0.0.1`)

## Important Rules

- **Public repo:** Only synthetic Tour/demo screenshots and public information belong here. Never commit personal student/family data.
- **Keep claims accurate:** Match each app's actual spec and privacy policy before publishing to `main`. See [`AGENTS.md`](AGENTS.md).
