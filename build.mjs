/* Renders the four sessions of the curriculum into index.html.
   Usage: npm install, then npm run build.

   The curriculum is the only place lesson text is written. This script replaces what lies
   between the lesson markers in index.html and leaves the rest of the page alone.
   Interactive parts live in index.html between widget markers. A "site:NAME" comment in the
   curriculum says where each one goes, and replaces the static figure for the same idea. */
import { readFileSync, writeFileSync } from 'node:fs';
import katex from 'katex';
import { marked } from 'marked';

const at = path => new URL(path, import.meta.url);
const source = readFileSync(at('curriculum/The_Bio-Physics_of_Electrical_Safety.md'), 'utf8');
let page = readFileSync(at('index.html'), 'utf8');

const widgets = new Map([...page.matchAll(/<!-- widget:([\w-]+) -->[\s\S]*?<!-- \/widget:\1 -->/g)].map(m => [m[1], m[0]]));
const used = new Set();

/* Chrome ignores mathvariant="bold", so bold letters become their Unicode forms */
const bold = c => String.fromCodePoint(c.codePointAt(0) + (/[A-Z]/.test(c) ? 0x1D400 - 65 : 0x1D41A - 97));
const thin = '<mspace width="0.17em"></mspace>';
function mathml(tex, displayMode) {
  const html = katex.renderToString(tex.trim(), { output: 'mathml', displayMode, throwOnError: true, strict: 'error' });
  return html.replace(/^<span class="katex">|<\/span>$/g, '')
    .replace(/<mi mathvariant="bold">([A-Za-z])<\/mi>/g, (_, c) => `<mi>${bold(c)}</mi>`)
    /* Browser MathML sets V² and ln x too tight, so add thin spaces */
    .replace(/(<msup><mi>V<\/mi>|<msubsup><mi>V<\/mi><mn>0<\/mn>)<mn>2<\/mn>/g, `$1<mrow>${thin}<mn>2</mn></mrow>`)
    .replace(/<mi>ln<\/mi><mo>\u2061<\/mo>/g, `${thin}<mi>ln</mi><mo>\u2061</mo>${thin}`);
}

function render(markdown) {
  const held = [];
  const hold = html => `@@${held.push(html) - 1}@@`;
  let text = markdown
    .replace(/^> \*\*Instructor\.\*\*.*(?:\n>.*)*\n?/gm, '')
    .replace(/<!-- site:([\w-]+) -->[\s\S]*?<!-- \/site -->/g, (_, name) => {
      if (!widgets.has(name)) throw new Error(`index.html has no widget "${name}"`);
      used.add(name);
      return `\n\n${hold(widgets.get(name))}\n\n`;
    })
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => `\n\n${hold(`<div class="eq">${mathml(tex, true)}</div>`)}\n\n`)
    /* Keep inline maths with the punctuation or unit after it, and numbers with their units */
    .replace(/\$([^$\n]+)\$([.,;:)]*)( (?:[kMmnµ]?Ω|[kMmnµ]?[VAFJWsCH]|k?Hz)\b)?/g,
      (_, tex, mark, unit = '') => hold((mark || unit) && tex.length < 45 ? `<span class="keep">${mathml(tex, false)}${mark}${unit}</span>` : mathml(tex, false) + mark + unit))
    .replace(/(\d) (?=(?:[kMmnµ]?Ω|(?:[kMmnµ]?[VAFJWsCH]|k?Hz|min)\b))/g, '$1\u00a0');
  let html = marked.parse(text)
    .replace(/<p>(@@\d+@@)<\/p>/g, (all, key) => /^<(?:div|!--)/.test(held[key.slice(2, -2)]) ? key : all)
    .replace(/<table>/g, '<div class="table"><table>').replace(/<\/table>/g, '</table></div>')
    .replace(/ align="right"/g, ' class="num-col"').replace(/ align="\w+"/g, '')
    .replace(/<p><strong>Key point\.<\/strong>/g, '<p class="key"><strong>Key point.</strong>')
    .replace(/<a href="(https:[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener"');
  if (/<a href="(?!https:|#)/.test(html)) throw new Error('Lesson text links to a file that the site does not carry');
  return html.replace(/@@(\d+)@@/g, (_, i) => held[i]);
}

/* A row of the "Session overview" table: | 1.2 | 8–20 | Topic | Format | */
const rowPattern = /^\| (\d\.\d) \| ([^|]+) \| ([^|]+) \| ([^|]+) \|$/gm;
const practice = /exercise|question|review|response|rank|assessment|individual/i;

const sessions = [...source.matchAll(/^# Session (\d) — (.+)\n([\s\S]*?)(?=^---$)/gm)];
if (sessions.length !== 4) throw new Error(`Expected 4 sessions, found ${sessions.length}`);

for (const [, n, title, body] of sessions) {
  const [opening, rest] = body.split(/^## Session overview\n/m);
  const parts = rest.split(/^### /m);
  const rows = [...parts[0].matchAll(rowPattern)].map(m => m.slice(1).map(x => x.trim()));
  const sections = parts.slice(1).map(p => {
    const [, id, name, text] = p.match(/^(\d\.\d) (.+)\n([\s\S]*)$/);
    return { id, name, text };
  });
  const list = xs => xs.join(' / ');
  if (list(rows.map(r => `${r[0]} ${r[2]}`)) !== list(sections.map(s => `${s.id} ${s.name}`)))
    throw new Error(`Session ${n}: the overview table and the section headings differ`);

  const anchor = id => 's' + id.replace('.', '-');
  const time = minutes => /^\d/.test(minutes) ? `${minutes} min` : minutes;
  const overview = `<section class="chapter prose overview" aria-labelledby="overview-${n}">
<p class="tag">Session ${n} · 60 minutes</p>
<h3 id="overview-${n}">What this session covers</h3>
${render(opening)}
<div class="table"><table><thead><tr><th>Section</th><th>Minutes</th><th>Topic</th><th>Format</th></tr></thead><tbody>
${rows.map(([id, minutes, topic, format]) => `<tr><td>${id}</td><td>${minutes}</td><td><a href="#${anchor(id)}">${topic}</a></td><td>${format}</td></tr>`).join('\n')}
</tbody></table></div>
</section>`;
  const lessons = sections.map((s, i) => `<section class="chapter prose${practice.test(rows[i][3]) ? ' exercise' : ''}" id="${anchor(s.id)}" tabindex="-1" aria-labelledby="h${anchor(s.id)}">
<p class="tag">${s.id} · ${time(rows[i][1])} · ${rows[i][3]}</p>
<h3 id="h${anchor(s.id)}">${s.name}</h3>
${render(s.text)}<p class="back"><a href="#lesson-${n}">Back to session overview</a></p>
</section>`);
  const toc = `<nav class="toc" aria-label="In this session"><p>In this session</p><ol>
${sections.map(s => `<li><a href="#${anchor(s.id)}">${s.id} ${s.name}</a></li>`).join('\n')}
</ol></nav>`;

  const region = new RegExp(`<!-- lesson:${n} -->[\\s\\S]*?<!-- /lesson:${n} -->`);
  if (!region.test(page)) throw new Error(`index.html has no lesson:${n} markers`);
  const html = `<!-- lesson:${n} -->
<div class="lesson" id="lesson-${n}" tabindex="-1">
${toc}
<div class="lesson-body">
${overview}
${lessons.join('\n')}
</div>
</div>
<!-- /lesson:${n} -->`;
  page = page.replace(region, () => html);
  console.log(`Session ${n}: ${title}, ${sections.length} sections`);
}

/* A widget that no section places would be lost from the page, so stop instead */
for (const name of widgets.keys()) if (!used.has(name)) throw new Error(`The curriculum never places widget "${name}"`);
writeFileSync(at('index.html'), page);
