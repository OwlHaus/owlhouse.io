# owlhouse.io

The Owlhouse website. Plain HTML and CSS: no framework, cookies, tracking or outside resources.

- `scripts/build.mjs` holds the page text and writes the HTML files. Run it after any change:
  `node scripts/build.mjs`
- The privacy policy comes from the app: edit `src/constants/privacy.ts` and
  `store/privacy-policy.md` in `../patch-me-through`, then run the build here.
- To look at it: `python3 -m http.server 8000`, then open http://localhost:8000

Hosted on GitHub Pages from the `main` branch: pushing publishes. `CNAME` holds the domain.
