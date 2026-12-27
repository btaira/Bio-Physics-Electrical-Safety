# The Bio-Physics of Electrical Safety

A graduate intensive in four sessions on energy-based electrical hazards: hazard models, electrophysiology, capacitor discharge and safeguard design. It is for engineering graduate students and product-safety engineers, and for the people who teach them.

- `index.html`: the course site. It carries the full lesson text, with four calculators, three live plots and interactive diagrams.
- `curriculum/`: the same lessons in Markdown, plus instructor notes, answer key and sources. The site’s lessons are generated from it.

**Safety boundary.** No intentional human-current demonstrations. Use simulation, isolated low-energy instrumentation, or passive phantoms.

**Limits.** This is teaching material, not a compliance tool. The calculators evaluate idealized models and compare the results with published limits. That comparison is for learning: it does not classify a real energy source or show that a product is safe. Use the governing edition of each standard for that. The 60 V in 2 s bleeder target is a design example.

**Teaching editions.** The examples use IEC 62368-1:2023 as published in May 2023, IEC TS 60479-1:2005+AMD1:2016 and IEC TS 60479-2:2007.

**Edition gap.** The August 2025 correction updates Table 4. The revised entries were unavailable for comparison. Check the governing edition before using any limit for compliance. The review covered selected provisions of IEC 60479-1:2018 and IEC 60479-2:2019. A full comparison with those editions remains open.

## Use it

Open the [live site](https://btaira.github.io/Bio-Physics-Electrical-Safety/), or open `index.html` in a current browser. There is nothing to install, and it works offline. Progress is stored only in your browser.

Run the tests with Node 22 or later, from the repository root:

```sh
node --test
```

(On Node 22, `node --test tests/` fails because Node treats the folder as a module.)

## Layout

| Path | Contents |
|---|---|
| `index.html` | Lessons, styles, interactive parts and three scripts: `calc` (the maths, SI units), `figures` (SVG strings), `app` (navigation, unit conversion, display) |
| `curriculum/The_Bio-Physics_of_Electrical_Safety.md` | The lessons, instructor notes and sources. **Edit lesson text here** |
| `curriculum/answer-key.md` | Worked answers, for instructors. Anyone with access to the repository can read them |
| `curriculum/figure-specifications.md` | Briefs for the course figures, drawn and proposed |
| `curriculum/figures/` | Static copies of the figures at their default values |
| `build.mjs`, `package.json` | Render the curriculum into `index.html`. Not needed to use the site |
| `tests/calc.test.mjs` | Tests of the maths, the figures, the calculator wiring and the page itself |

## Edit the lessons

Edit `curriculum/The_Bio-Physics_of_Electrical_Safety.md`, then rebuild the site’s copy:

```sh
npm install
npm run build
node --test
```

- Each session has an overview table. Every row must match a section heading below it, in number, title and order. The build stops if they differ, and a test checks the published page too.
- Every judgment (“safe,” “too high,” “misses”) states the value, the limit, its source and why crossing it matters. The limits are collected in Section 1.3.
- Write equations as `$...$` or `$$...$$`. The build converts them to MathML.
- A blockquote that starts with `**Instructor.**` stays in the Markdown and off the site.
- `<!-- site:NAME -->` places an interactive part. The parts themselves are in `index.html` between `widget:NAME` comments, so edit them there. Anything else between the `lesson:N` comments is overwritten.

## Edit figures

Change the `figures` script in `index.html`, then rewrite the static copies. A test fails if they differ.

```sh
node -e 'const fs=require("fs"),vm=require("vm"),h=fs.readFileSync("index.html","utf8"),c=vm.createContext({});for(const id of ["calc","figures"])vm.runInContext(h.split(`<script id="${id}">`)[1].split("</script>")[0],c);fs.mkdirSync("curriculum/figures",{recursive:true});for(const n of ["2A","3B","3D"])fs.writeFileSync(`curriculum/figures/figure-${n}.svg`,vm.runInContext(`Figures.fig${n}()`,c)+"\n")'
```

## Status

**Goal:** the simplest portable version of the course that a teacher can open, check and edit.

**Done means:** `index.html` opens from disk with no network requests; `node --test` passes; no sideways page scrolling at 360 px; each overview matches its sections and the site carries the full lesson text (both tested); every figure specified in the curriculum exists.

**Decisions**

- One source for the lessons. The site’s text is generated from the curriculum, because two hand-kept copies had already drifted apart. This adds a build step and two development packages (`katex`, `marked`) for editors. The published page still has no dependencies.
- One static file. The four light session illustrations share one embedded JPEG so the page stays portable. They are decorative, not wiring or anatomical references. The earlier app did not build from this repository and needed a server for content that never changes.
- MathML instead of a maths library, so there is no runtime dependency.
- Strength–duration curves are named by form (exponential RC, hyperbolic Weiss), because sources disagree on which one is “Lapicque”.

**Verified** — The test suite checks calculations against worked values, physical identities and numerical integration, including bonding and the open-branch fault. The steady DC example uses the original Table 4, note c. The corrected foreword confirms the scope of the update. The curriculum records the specific clauses reviewed in four supplied IEC documents, including the historical editions of IEC TS 60479. The 2019 capacitor shock-duration definition was checked separately.

**Not verified:** some curriculum citations (see “Citation status” in the curriculum). The answer key's numbers were recomputed independently on 2026-12-23 and selected answers now have regression tests. Dalziel's frequency data has not been digitized from the original paper, so no curve is drawn for it. Product-specific national deviations remain outside this review.

**Next review.** Compare the licensed corrected Table 4 against the 72 V example, then check the later IEC 60479 clauses before extending the impulse model. Check original historical sources before plotting volunteer data.

**Changes**

- v0.5.2 (2026-12-24) — Reread every cited IEC 62368-1:2023 clause and flagged a likely misprint in Table 4.
- v0.5.1 (2026-12-24) — Checked the stored-energy thresholds against NFPA 70E-2018, corrected the clause citations and added its capacitor-discharge rule.
- v0.5.0 (2026-12-24) — Every judgment now has a limit, a source and a reason, including why 37.6 J at 400 V is unsafe. Added a limits table and limit checks in the calculators. Removed all timing.
- v0.4.0 (2026-12-24) — Rewrote the curriculum so every timed section contains the material to teach, matched each overview to its sections, and put the full lessons on the site.
- v0.3.2 (2026-12-23) — Based the lessons on the supplied IEC editions, added a steady DC example and documented the correction and pulse-train gaps.
- v0.3.1 (2026-12-23) — Verified selected IEC clauses, distinguished connector discharge from internal access, added the 5% current time and corrected the assessment duration.
- v0.3.0 (2026-12-23) — Light illustrated sessions, interactive bonding example, separate thermal and discharge tolerance cases, clarified scope and common-cause assumptions.
- v0.2.0: static page, corrected content, worked answers, bleeder calculator, figures 2A, 3B and 3D, tests.
- v0.1.0: original curriculum and ChatGPT Sites app (commit `9e37e9e`).

## Versions

The row at the top of the page shows the version, when the lessons were last reviewed, what is still unchecked, and the next refresh. Its text is in `index.html`, so an old cached script cannot leave it empty. Update the version there and in the footer on every change.

- **Minor (v1.0 → v1.1):** a content refresh, a fix, or a small change.
- **Major (v1.x → v2.0):** a redesign, or a section added or removed.

The [commit history](https://github.com/btaira/Bio-Physics-Electrical-Safety/commits/main/) is the changelog: one commit per version, titled `v1.1: what changed`. The header links to all sites and to this repository, and its Light / Dark / Auto choice is shared by every btaira.github.io page.
