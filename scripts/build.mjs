// Writes the HTML pages. Run `node scripts/build.mjs` after changing anything here,
// or after the app's privacy policy changes. No dependencies.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const EMAIL = 'help@owlhouse.io';
// e.g. 'https://ko-fi.com/yourname'. The link is left out while this is empty.
const DONATE_URL = '';

const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function page(file, { title, description, body, home = false }) {
  const path = '/' + file.replace(/index\.html$/, '');
  const header = home
    ? ''
    : '<header class="site"><div class="wrap"><a href="/"><img class="owl" src="/images/owlhouse.svg" width="40" height="40" alt="">Owlhouse</a></div></header>\n';
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
${file === '404.html' ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="https://owlhouse.io${path}">`}
<link rel="icon" href="/images/owlhouse.svg" type="image/svg+xml">
<link rel="stylesheet" href="/style.css">
</head>
<body>
${header}<main>
${body.trim()}
</main>
<footer><div class="wrap"><a href="/">Owlhouse</a><a href="/patch-me-through/">Patch Me Through</a><a href="/patch-me-through/privacy-policy/">Privacy policy</a><a href="mailto:${EMAIL}">${EMAIL}</a></div></footer>
</body>
</html>
`;
  writeFileSync(new URL(file, root), html);
  console.log('wrote', file);
}

/** The app's switchboard, in its Bakelite colours. */
function switchboard() {
  const at = (col, row) => [45 + col * 75, row ? 82 : 30];
  const jacks = [0, 1].flatMap((row) =>
    [0, 1, 2, 3, 4].map((col) => {
      const [x, y] = at(col, row);
      return `<circle cx="${x}" cy="${y}" r="15" fill="#110906" stroke="#80604F" stroke-width="4"/>`;
    }),
  );
  const cords = [
    [at(1, 1), at(4, 1), 140, '#F7DE8B'],
    [at(2, 0), at(4, 0), 112, '#3FC6C0'],
    [at(0, 0), at(3, 1), 158, '#FF8A2B'],
  ].map(([a, b, sag, color]) => {
    const plug = ([x, y]) =>
      `<circle cx="${x}" cy="${y}" r="18" fill="${color}"/><circle cx="${x}" cy="${y}" r="7.5" fill="#110906"/>`;
    return `<path d="M${a.join(' ')}C${a[0]} ${sag} ${b[0]} ${sag} ${b.join(' ')}" fill="none" stroke="${color}" stroke-width="12"/>${plug(a)}${plug(b)}`;
  });
  return `<svg viewBox="0 0 390 150" aria-hidden="true">${jacks.join('')}${cords.join('')}</svg>`;
}

page('index.html', {
  home: true,
  title: 'Owlhouse',
  description: 'Owlhouse makes small, friendly apps that respect your privacy.',
  body: `
<div class="wrap">
<div class="intro">
<img class="owl" src="/images/owlhouse.svg" width="112" height="112" alt="">
<h1>Owlhouse</h1>
<p>Small, friendly apps that respect your privacy.</p>
</div>
<h2>Apps</h2>
<a class="app" href="/patch-me-through/"><img src="/images/patch-me-through.png" width="88" height="88" alt=""><span><strong>Patch Me Through</strong>Gentle nudges to text the people you care about.</span></a>
<h2>Say hello</h2>
<p>Questions, ideas or bug reports: <a href="mailto:${EMAIL}">${EMAIL}</a></p>
</div>`,
});

page('patch-me-through/index.html', {
  title: 'Patch Me Through',
  description: 'Gentle nudges to text people you care about. No account. No ads. No tracking.',
  body: `
<div class="panel"><div class="wrap">
${switchboard()}
<h1>Patch Me Through</h1>
<p>Gentle nudges to text the people you care about.</p>
<span class="badge">Coming soon to Android</span>
</div></div>
<div class="wrap">
<h2>One name at a time</h2>
<p>You think about your friends. You mean to text them. Then it's been four months. Patch Me Through sends you a nudge with one person's name on it, at a time that works for you.</p>
<h2>How it works</h2>
<ul>
<li>Make a group: close friends, family, old coworkers.</li>
<li>Choose how often, and when. Use random times or set days.</li>
<li>Get a nudge, then reach out, snooze it or dismiss it.</li>
</ul>
<h2>Made for distractible brains</h2>
<ul>
<li>Notes like “ask about the new job” show up in the nudge, right when you need them.</li>
<li>Ready-made first messages help when you don't know what to say.</li>
<li>There are no streaks to break, and old nudges fade away instead of piling up.</li>
</ul>
<h2>Private by design</h2>
<p>No account, no ads, no tracking and no server. Your contacts, notes and history stay on your phone. <a href="/patch-me-through/privacy-policy/">Read the privacy policy</a></p>
${DONATE_URL ? `<h2>Chip in</h2>\n<p>The app is free. If it helps you keep in touch, you can <a href="${DONATE_URL}">buy me a coffee on Ko-fi</a>. It's optional.</p>\n` : ''}<h2>Help</h2>
<p>Email <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>
</div>`,
});

// The policy is kept with the app. A copy stays here so the site can be built without it.
const copy = new URL('patch-me-through/privacy-policy/policy.md', root);
const original = new URL('../patch-me-through/store/privacy-policy.md', root);
if (existsSync(original)) writeFileSync(copy, readFileSync(original));
else console.warn('App folder not found: using the saved copy of the privacy policy.');

const policy = readFileSync(copy, 'utf8')
  .trim()
  .split(/\n{2,}/)
  .map((block) => {
    if (block.startsWith('## ')) return `<h2>${escape(block.slice(3))}</h2>`;
    if (block.startsWith('# ')) return `<h1>${escape(block.slice(2))}</h1>`;
    if (block.startsWith('Last updated:')) return `<p class="quiet">${escape(block)}</p>`;
    return `<p>${escape(block).replaceAll(EMAIL, `<a href="mailto:${EMAIL}">${EMAIL}</a>`)}</p>`;
  })
  .join('\n');

page('patch-me-through/privacy-policy/index.html', {
  title: 'Privacy policy: Patch Me Through',
  description: 'How Patch Me Through handles your data: it stays on your phone.',
  body: `<div class="wrap intro">\n${policy}\n</div>`,
});

page('404.html', {
  title: 'Page not found: Owlhouse',
  description: 'That page is not here.',
  body: `<div class="wrap intro"><h1>Nothing here</h1><p>That page doesn't exist. <a href="/">Go to the Owlhouse home page</a></p></div>`,
});
