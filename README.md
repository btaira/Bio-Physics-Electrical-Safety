# The Bio-Physics of Electrical Safety

A four-hour graduate intensive on energy-based electrical hazards: hazard models, electrophysiology, capacitor discharge and safeguard design. It is for engineering graduate students and product-safety engineers, and for the people who teach them.

- `index.html`: the interactive page, with four sessions, four calculators and three live figures.
- `curriculum/`: the full instructor text.

**Safety boundary.** No intentional human-current demonstrations. Use simulation, isolated low-energy instrumentation, or passive phantoms.

**Limits.** This is teaching material, not a compliance tool. The calculators evaluate idealized models. They do not classify energy sources, set limits, or show that a product is safe. Use the governing edition of each standard for that. The 60 V in 2 s bleeder target is a design example.

## Use it

Open `index.html` in a current browser. There is nothing to install or build, and it works offline. Progress is stored only in your browser.

Run the tests with Node 22 or later, from the repository root:

```sh
node --test
```

(On Node 22, `node --test tests/` fails because Node treats the folder as a module.)

## Layout

| Path | Contents |
|---|---|
| `index.html` | Page, styles and three scripts: `calc` (the maths, SI units), `figures` (SVG strings), `app` (navigation, unit conversion, display) |
| `curriculum/The_Bio-Physics_of_Electrical_Safety.md` | Full module text |
| `curriculum/answer-key.md` | Worked answers, for instructors. Anyone with access to the repository can read them |
| `curriculum/figures/` | Static copies of the figures at their default values |
| `tests/calc.test.mjs` | Tests of the maths, the figures, the calculator wiring and the page itself |

## Edit equations

Equations are native MathML. Each one keeps its TeX source in an `<annotation>` element. To change one, edit the TeX, convert it, and replace the whole `<math>` element with the `<math>` element in this output (leave out the `<span>` around it):

```sh
echo '\tau_m=R_mC_m' | npx katex --format mathml --display-mode
```

Leave out `--display-mode` for inline equations. Chrome ignores KaTeX's `mathvariant="bold"`, so write bold letters as Unicode, for example `<mi>𝐄</mi>`.

## Edit figures

Change the `figures` script in `index.html`, then rewrite the static copies. A test fails if they differ.

```sh
node -e 'const fs=require("fs"),vm=require("vm"),h=fs.readFileSync("index.html","utf8"),c=vm.createContext({});for(const id of ["calc","figures"])vm.runInContext(h.split(`<script id="${id}">`)[1].split("</script>")[0],c);fs.mkdirSync("curriculum/figures",{recursive:true});for(const n of ["2A","3B","3D"])fs.writeFileSync(`curriculum/figures/figure-${n}.svg`,vm.runInContext(`Figures.fig${n}()`,c)+"\n")'
```

## Status

**Goal:** the simplest portable version of the course that a teacher can open, check and edit.

**Done means:** `index.html` opens from disk with no network requests; `node --test` passes; no sideways page scrolling at 360 px; every figure specified in the curriculum exists.

**Decisions**

- One static file. The earlier app did not build from this repository and needed a server for content that never changes.
- MathML instead of a maths library, so there is no runtime dependency.
- Strength–duration curves are named by form (exponential RC, hyperbolic Weiss), because sources disagree on which one is “Lapicque”.

**Verified:** the calculator maths, against hand-worked values, physical identities and numerical integration; the IEC 62368-1:2023 link.

**Not verified:** some curriculum citations (see “Citation status” in the curriculum). The answer key's numbers were recomputed independently on 2026-12-23 but are not covered by the automated tests. Dalziel's frequency data has not been digitized from the original paper, so no curve is drawn for it.

**Next:** build the remaining 10 figures specified in the curriculum, then check the unverified citations.

**Changes**

- v0.2.0: static page, corrected content, worked answers, bleeder calculator, figures 2A, 3B and 3D, tests.
- v0.1.0: original curriculum and ChatGPT Sites app (commit `9e37e9e`).
