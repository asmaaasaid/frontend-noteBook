// Generate index.html for every folder that has none (needed for GitHub Pages).
// Run from the repo root:  node gen_indexes.js
const fs = require('fs');
const path = require('path');

const SKIP = new Set(['.git', '.github', 'node_modules', 'webfonts', 'images', 'img', 'assets', 'fonts', 'thumbs', 'js']);
const ROOT = process.cwd();
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const TPL = (title, name, items) => `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title}</title>
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700;800&display=swap" rel="stylesheet">
<style>
:root{--bg:#f4f8fb;--ink:#12263f;--muted:#5b6f86;--teal:#14a3a0;--line:#dce7f0}
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:"Cairo",sans-serif;background:var(--bg);color:var(--ink);line-height:1.7}
header{padding:48px 20px 24px;text-align:center;background:linear-gradient(180deg,#e6f5f4,var(--bg))}
header h1{font-size:clamp(1.6rem,4vw,2.4rem);font-weight:800;direction:ltr}
header a{color:var(--teal);font-weight:700;text-decoration:none;cursor:pointer}
ul{list-style:none;width:min(100% - 2rem,800px);margin:20px auto 50px;display:grid;gap:12px}
li a{display:flex;justify-content:space-between;gap:12px;background:#fff;border:1px solid var(--line);border-radius:14px;padding:14px 20px;color:inherit;text-decoration:none;cursor:pointer;transition:transform .2s,box-shadow .2s}
li a:hover{transform:translateY(-3px);box-shadow:0 10px 24px rgba(18,38,63,.1)}
li span{direction:ltr;font-weight:600;overflow-wrap:anywhere}
li small{color:var(--muted);white-space:nowrap}
footer{text-align:center;padding:24px;color:var(--muted);border-top:1px solid var(--line);direction:ltr}
</style>
</head>
<body>
<header><small>REPO</small><h1>${name}/</h1><br><a href="../">&larr; رجوع</a></header>
<ul>
${items}
</ul>
<footer>By : Asmaa Said | Frontend Developer</footer>
</body>
</html>
`;

const visible = n => !SKIP.has(n) && !n.startsWith('.');
const dirs = [];
(function walk(d) {
  dirs.push(d);
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (e.isDirectory() && visible(e.name)) walk(path.join(d, e.name));
  }
})(ROOT);

// folders that already had an index.html before we start
const orig = new Set(dirs.filter(d => fs.existsSync(path.join(d, 'index.html'))));
const made = [];

for (const d of dirs) {
  if (d === ROOT || orig.has(d)) continue;
  // skip folders inside a real site (an ancestor already had index.html), root excluded
  let inside = false;
  for (let p = path.dirname(d); p !== ROOT && p.length > ROOT.length; p = path.dirname(p)) {
    if (orig.has(p)) { inside = true; break; }
  }
  if (inside) continue;

  const entries = fs.readdirSync(d, { withFileTypes: true });
  const rows = [];
  for (const e of entries.filter(e => e.isDirectory() && visible(e.name))) rows.push([e.name + '/', 'فولدر']);
  for (const e of entries.filter(e => e.isFile() && !e.name.startsWith('.') && e.name !== 'index.html')) {
    const label = e.name.endsWith('.html') ? 'ملف HTML' : /^readme/i.test(e.name) ? 'README' : 'ملف';
    rows.push([e.name, label]);
  }
  if (!rows.length) continue;
  const items = rows.map(([n, l]) => `<li><a href="${esc(n)}"><span>${esc(n)}</span><small>${l}</small></a></li>`).join('\n');
  const rel = path.relative(ROOT, d).split(path.sep).join('/');
  fs.writeFileSync(path.join(d, 'index.html'), TPL(esc(path.basename(d)), esc(rel), items), 'utf8');
  made.push(rel);
}
console.log('created index.html in:');
made.forEach(m => console.log(' - ' + m));
