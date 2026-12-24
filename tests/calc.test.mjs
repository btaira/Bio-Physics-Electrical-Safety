/* Run with: node --test
   Expected values are worked by hand or come from physical identities and
   numerical integration, never from repeating the formula under test. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import vm from 'node:vm';

const file = path => new URL('../' + path, import.meta.url);
const html = readFileSync(file('index.html'), 'utf8');
const block = id => html.match(new RegExp(`<script id="${id}">([\\s\\S]*?)</script>`))[1];
const context = vm.createContext({});
vm.runInContext(block('calc'), context);
const Calc = vm.runInContext('Calc', context);

const close = (actual, expected, rel = 1e-6) =>
  assert.ok(Math.abs(actual - expected) <= rel * Math.max(Math.abs(expected), 1e-12), `${actual} is not ${expected} within ${rel}`);

/* Fourth-order Runge-Kutta for dy/dt = f(t, y) */
function rk4(f, y, tEnd, steps = 4000) {
  const h = tEnd / steps;
  for (let i = 0, t = 0; i < steps; i++, t = i * h) {
    const a = f(t, y), b = f(t + h / 2, y + h / 2 * a), c = f(t + h / 2, y + h / 2 * b), d = f(t + h, y + h * c);
    y += h / 6 * (a + 2 * b + 2 * c + d);
  }
  return y;
}
/* Discharge simulated from i = V/R, dV/dt = -i/C. Returns [charge, energy in Rb] over 40 time constants */
function dischargeTotals(C, V, R, Rb) {
  const tEnd = 40 * R * C, steps = 200000, h = tEnd / steps;
  let v = V, q = 0, e = 0;
  for (let i = 0; i < steps; i++) {
    const k = x => -x / (R * C);
    const a = k(v), b = k(v + h / 2 * a), c = k(v + h / 2 * b), d = k(v + h * c);
    const mid = (v + h / 2 * b) / R, next = v + h / 6 * (a + 2 * b + 2 * c + d);
    q += h / 6 * (v / R + 4 * mid + next / R);
    e += h / 6 * Rb * ((v / R) ** 2 + 4 * mid ** 2 + (next / R) ** 2);
    v = next;
  }
  return [q, e];
}

/* ---------- strength-duration ---------- */
test('exponential RC threshold: hand value, limits and membrane identity', () => {
  close(Calc.rcThreshold(5e-3, 1e-3, 1e-3), 7.909883534e-3, 1e-9); // 5 / 0.6321205588
  close(Calc.rcThreshold(5e-3, 1e-3, 1), 5e-3, 1e-12);             // long pulse: rheobase
  close(Calc.rcThreshold(5e-3, 1e-3, 1e-9) * 1e-9, 5e-6, 1e-5);    // short pulse: charge = Irh * tau
  // Driving the leaky membrane at that current reaches threshold (Irh, normalised) at the end of the pulse
  for (const T of [2e-4, 1e-3, 3e-3]) {
    const I = Calc.rcThreshold(5e-3, 1e-3, T);
    close(rk4((t, v) => (I - v) / 1e-3, 0, T), 5e-3, 1e-9);
  }
});
test('chronaxie: twice rheobase in both models', () => {
  const tc = Calc.rcChronaxie(1e-3);
  close(tc, 6.931471806e-4, 1e-9);
  close(Calc.rcThreshold(5e-3, 1e-3, tc), 10e-3, 1e-12);
  close(Calc.weissThreshold(5e-3, tc, tc), 10e-3, 1e-12);
});
test('Weiss threshold: hand values, limits and linear charge law', () => {
  close(Calc.weissThreshold(5e-3, 0.7e-3, 1e-3), 8.5e-3, 1e-12);
  close(Calc.weissThreshold(5e-3, 0.7e-3, 1e6), 5e-3, 1e-8);
  const q = T => Calc.weissThreshold(5e-3, 0.7e-3, T) * T; // Q = Irh*T + Irh*Tc: a straight line
  close(q(3e-3) - q(2e-3), q(2e-3) - q(1e-3), 1e-9);
  close(q(1e-12), 3.5e-6, 1e-6);
});

/* ---------- capacitor discharge ---------- */
test('stored energy, charge, initial current and time constant: hand values', () => {
  close(Calc.capEnergy(470e-6, 400), 37.6, 1e-12);
  close(Calc.capEnergy(470e-6, 440) / Calc.capEnergy(470e-6, 400), 1.21, 1e-12);
  close(Calc.capCharge(470e-6, 400), 0.188, 1e-12);
  close(Calc.peakCurrent(400, 10000), 0.04, 1e-12);
  close(Calc.tau(10000, 470e-6), 4.7, 1e-12);
});
test('stored energy equals the work of charging, integral of v dq', () => {
  const C = 470e-6, Q = Calc.capCharge(C, 400), n = 1000;
  let w = 0;
  for (let i = 0; i < n; i++) w += (i + 0.5) * Q / n / C * Q / n;
  close(Calc.capEnergy(C, 400), w, 1e-9);
});
test('residual voltage matches the integrated discharge ODE', () => {
  for (const [V0, R, C, t] of [[400, 2243, 470e-6, 2], [400, 10000, 470e-6, 2], [1500, 2000, 1e-6, 5e-3]])
    close(Calc.residual(V0, R, C, t), rk4((_, v) => -v / (R * C), V0, t), 1e-9);
  assert.equal(Calc.residual(400, 2243, 470e-6, 0), 400);
});
test('charge and body energy match the integrated current', () => {
  const [C, V, R, Rb] = [1e-6, 1500, 3000, 1000];
  const [q, e] = dischargeTotals(C, V, R, Rb);
  close(Calc.capCharge(C, V), q, 1e-6);
  close(Calc.bodyEnergy(C, V, Rb, R), e, 1e-6);
  close(Calc.bodyEnergy(C, V, R, R), Calc.capEnergy(C, V), 1e-12); // all of it, when the body is the only resistance
  assert.equal(Calc.bodyEnergy(C, V, 0, R), 0);
  assert.equal(Calc.bodyEnergy(C, V, 4000, 3000), null);           // body cannot exceed the total
});

/* ---------- bleeder ---------- */
test('bleeder: reference design', () => {
  const R = Calc.bleederMax(470e-6, 400, 60, 2);
  close(R, 2243, 5e-4);
  close(Calc.peakCurrent(400, R), 0.178, 3e-3);
  close(Calc.bleederPower(400, R), 71.3, 1e-3);
  close(Calc.residual(400, R * 1.05, 470e-6 * 1.2, 2), 88.7, 1e-3);
  const Rtol = Calc.bleederMax(470e-6, 400, 60, 2, 0.2, 0.05);
  close(Rtol, 1780, 5e-4);
  close(Calc.bleederPower(400, Rtol), 89.9, 1e-3);
});
test('bleeder: lands on the target when put back through the discharge', () => {
  for (const [C, V0, Vt, t, tc, tr] of [[470e-6, 400, 60, 2, 0, 0], [470e-6, 400, 60, 2, 0.2, 0.05], [1e-6, 1500, 42, 0.5, 0.1, 0.01]]) {
    const R = Calc.bleederMax(C, V0, Vt, t, tc, tr);
    close(Calc.residual(V0, R * (1 + tr), C * (1 + tc), t), Vt, 1e-12);
    close(rk4((_, v) => -v / (R * (1 + tr) * C * (1 + tc)), V0, t), Vt, 1e-9);
  }
  assert.equal(Calc.bleederMax(1e-6, 60, 60, 1), null);
  assert.equal(Calc.bleederMax(1e-6, 60, 400, 1), null);
});
test('bleeder power equals V times I', () => {
  close(Calc.bleederPower(400, 2000), 80, 1e-12);
  close(Calc.bleederPower(400, 2200), 400 * Calc.peakCurrent(400, 2200), 1e-12);
});

/* ---------- source-tissue coupling ---------- */
test('membrane response matches the integrated membrane ODE', () => {
  const tauM = 1e-3;
  for (const ratio of [0.05, 0.5, 1, 1 + 1e-7, 1 + 1e-5, 2, 20])
    for (const t of [0.2e-3, 1e-3, 4e-3])
      close(Calc.membrane(t, ratio * tauM, tauM), rk4((x, v) => (Math.exp(-x / (ratio * tauM)) - v) / tauM, 0, t, 20000), 1e-6); // Calc treats ratios within 1e-6 of 1 as matched
  assert.equal(Calc.membrane(0, 2, 1), 0);
});
test('membrane peak time agrees with a dense search', () => {
  for (const [s, m] of [[0.05, 1], [0.5, 1], [1, 1], [3, 1], [20, 1], [3e-3, 1e-3]]) {
    const step = m / 5000;
    let best = 0, at = 0;
    for (let t = 0; t < 6 * m; t += step) { const v = Calc.membrane(t, s, m); if (v > best) { best = v; at = t; } }
    assert.ok(Math.abs(at - Calc.membranePeakTime(s, m)) <= step, `ratio ${s / m}`);
  }
});
test('matched time constants: finite, continuous, peak of 1/e at tau', () => {
  close(Calc.membranePeakTime(1, 1), 1, 1e-12);
  close(Calc.membrane(1, 1, 1), 0.3678794412, 1e-9);
  for (const d of [1e-7, 0.99e-6, 1.01e-6, 1e-5]) for (const s of [1 - d, 1 + d]) {
    close(Calc.membrane(1.7, s, 1), Calc.membrane(1.7, 1, 1), 1e-4);
    close(Calc.membranePeakTime(s, 1), 1, 1e-4);
  }
});
test('page claim: at fixed energy and resistance the peak response is largest when matched', () => {
  // E = C V^2/2 and tauS = R C, so I0 is proportional to 1/sqrt(tauS)
  const peak = r => Calc.membrane(Calc.membranePeakTime(r, 1), r, 1) / Math.sqrt(r);
  for (const r of [0.05, 0.3, 0.9, 1.1, 3, 20]) assert.ok(peak(r) < peak(1), `ratio ${r}`);
});
test('summative reference numbers', () => {
  const [C, V, R, Rb] = [1e-6, 1500, 3000, 1000];
  close(Calc.capEnergy(C, V), 1.125, 1e-12);
  close(Calc.peakCurrent(V, R), 0.5, 1e-12);
  close(Calc.tau(R, C), 3e-3, 1e-12);
  close(Calc.capCharge(C, V), 1.5e-3, 1e-12);
  close(Calc.bodyEnergy(C, V, Rb, R), 0.375, 1e-12);
  close(Calc.membranePeakTime(3e-3, 1e-3), 1.648e-3, 3e-4);
});

/* ---------- impedance ---------- */
test('body impedance: DC, high-frequency and corner limits', () => {
  const [Rsc, Csc, Ri] = [100e3, 20e-9, 1000];
  close(Calc.bodyImpedance(Rsc, Csc, Ri, 0).mag, 201000, 1e-12);
  close(Calc.bodyImpedance(Rsc, Csc, Ri, 1e12).mag, 1000, 1e-9);
  const fc = Calc.cornerFrequency(Rsc, Csc);
  close(fc, 79.57747, 1e-6); // 1 / (2 pi * 2 ms)
  const z = Calc.bodyImpedance(Rsc, Csc, 0, fc); // at the corner re = -im = Rsc for two contacts
  close(z.re, 100e3, 1e-9);
  close(z.im, -100e3, 1e-9);
  assert.equal(Calc.bodyImpedance(Rsc, 0, Ri, 50).mag, 201000); // no capacitance: resistive
});
test('body impedance matches independent admittance arithmetic', () => {
  for (const f of [10, 50, 1000, 1e5]) {
    const [Rsc, Csc, Ri] = [40e3, 33e-9, 650];
    const g = 1 / Rsc, b = 2 * Math.PI * f * Csc, y2 = g * g + b * b; // 1/(g + jb) = (g - jb)/y2
    const z = Calc.bodyImpedance(Rsc, Csc, Ri, f);
    close(z.re, 2 * g / y2 + Ri, 1e-10);
    close(z.im, -2 * b / y2, 1e-10);
    close(z.mag ** 2, z.re ** 2 + z.im ** 2, 1e-12);
  }
});
test('limiting resistor holds the current through |R + Z|', () => {
  assert.equal(Calc.limitingResistor(5, 1, { re: 0, im: -3 }), 4); // 3-4-5 triangle
  const z = Calc.bodyImpedance(10e3, 20e-9, 500, 1000);
  const R = Calc.limitingResistor(230, 0.5e-3, z);
  assert.ok(R > 0);
  close(230 / Math.hypot(R + z.re, z.im), 0.5e-3, 1e-12);
  assert.equal(Calc.limitingResistor(1, 1, z), 0); // the body impedance already limits enough
  assert.equal(Calc.limitingResistor(1, 1, null), null);
});

/* ---------- invalid input ---------- */
test('every function returns null for bad values in any position', () => {
  const valid = {
    rcThreshold: [1, 1, 1], rcChronaxie: [1], weissThreshold: [1, 1, 1], capEnergy: [1, 1], capCharge: [1, 1],
    peakCurrent: [1, 1], tau: [1, 1], timeToFivePercent: [1, 1], residual: [1, 1, 1, 1], bodyEnergy: [1, 1, 1, 2], bleederMax: [1, 2, 1, 1, 0.1, 0.1],
    bleederPower: [1, 1], membrane: [1, 1, 2], membranePeakTime: [1, 2], bodyImpedance: [1, 1, 1, 1],
    storedEnergyLimit: [400], capClass: [1, 1], es1Current: [50],
    cornerFrequency: [1, 1], faultSplit: [24, 4, 0.2, 1000], limitingResistor: [1, 1, { re: 1, im: 0 }],
  };
  assert.deepEqual(Object.keys(valid).sort(), [...Object.keys(Calc)].sort());
  for (const [name, args] of Object.entries(valid)) {
    assert.notEqual(Calc[name](...args), null, name);
    args.forEach((arg, i) => {
      if (typeof arg !== 'number') return;
      for (const bad of [NaN, Infinity, -1, null, '1'])
        assert.equal(Calc[name](...args.with(i, bad)), null, `${name} argument ${i} = ${bad}`);
    });
  }
  // Zero is outside the domain wherever it would divide
  for (const r of [Calc.rcThreshold(1, 0, 1), Calc.rcThreshold(1, 1, 0), Calc.weissThreshold(1, 1, 0), Calc.peakCurrent(1, 0),
    Calc.residual(1, 0, 1, 1), Calc.bleederPower(1, 0), Calc.membrane(1, 0, 1), Calc.cornerFrequency(1, 0), Calc.limitingResistor(1, 0, { re: 1, im: 0 })])
    assert.equal(r, null);
});

/* ---------- figures ---------- */
const hasFigures = block('figures').includes('Figures');
if (hasFigures) vm.runInContext(block('figures'), context);
const Figures = hasFigures ? vm.runInContext('Figures', context) : null;
const checkSvg = (svg, name) => {
  assert.match(svg, /^\s*<svg\b[^>]*\bviewBox="/, name);
  assert.match(svg, /<\/svg>\s*$/, name);
  assert.doesNotMatch(svg, /NaN|Infinity|undefined/, name);
};
test('figures return clean SVG for default and extreme input', { skip: !hasFigures }, () => {
  const cases = {
    fig2A: [{}, ...[1e-9, 0.01, 0.6931, 1, 100, 1e9].map(TOverTau => ({ TOverTau }))],
    fig3B: [{}, ...[0.05, 0.1, 1, 1.0000001, 10, 20].map(ratio => ({ ratio }))],
    fig3D: [{}, { R: 1 }, { R: 1e12 }, { C: 1e-12 }, { C: 10 }, { t: 1e-6 }, { t: 1e6 }, { Vtarget: 1e-6 }, { Vtarget: 399.99 }, { V0: 1e6 }, { tolC: 0, tolR: 0 }, { tolC: 5, tolR: 5 }],
  };
  for (const [name, list] of Object.entries(cases)) {
    checkSvg(Figures[name](), name);
    for (const args of list) checkSvg(Figures[name](args), `${name} ${JSON.stringify(args)}`);
  }
});
for (const id of ['2A', '3B', '3D']) {
  const path = `curriculum/figures/figure-${id}.svg`;
  test(`${path} is the default figure`, { skip: !hasFigures }, () =>
    assert.equal(readFileSync(file(path), 'utf8').trim(), Figures['fig' + id]().trim()));
}

/* ---------- page integrity ---------- */
const markup = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '');
const attr = name => [...markup.matchAll(new RegExp(`\\s${name}="([^"]*)"`, 'g'))].map(m => m[1]);
test('page loads nothing external', () => {
  assert.deepEqual(attr('src'), []);
  const embedded = /url\("data:image\/jpeg;base64,([A-Za-z0-9+/=]+)"\)/g;
  const photos = [...html.matchAll(embedded)];
  assert.equal(photos.length, 1);
  const jpeg = Buffer.from(photos[0][1], 'base64');
  assert.equal(jpeg.readUInt16BE(0), 0xffd8);
  assert.equal(jpeg.readUInt16BE(jpeg.length - 2), 0xffd9);
  assert.doesNotMatch(html.replace(embedded, ''), /<script[^>]*\ssrc=|@import|url\(|<(?:iframe|img|object|embed)\b/i);
  for (const [tag] of markup.matchAll(/<link\b[^>]*>/g)) assert.match(tag, /href="data:/);
});
test('ids are unique and every reference resolves', () => {
  const ids = attr('id');
  assert.equal(new Set(ids).size, ids.length);
  const refs = [...attr('for'),
    ...['aria-labelledby', 'aria-describedby', 'aria-controls'].flatMap(attr).flatMap(v => v.split(/\s+/)),
    ...attr('href').filter(h => h.startsWith('#')).map(h => h.slice(1))];
  assert.ok(refs.length > 20);
  for (const ref of refs) assert.ok(ids.includes(ref), ref);
});
test('every input has a label', () => {
  const labelled = new Set(attr('for'));
  for (const [tag] of markup.matchAll(/<input\b[^>]*>/g)) assert.ok(labelled.has(tag.match(/\bid="([^"]+)"/)[1]), tag);
});
test('links: correct IEC record, rel on new tabs, local targets exist', () => {
  assert.ok(html.includes('https://webstore.iec.ch/en/publication/69308'));
  assert.ok(!markup.includes('63372'));
  for (const [tag] of markup.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) assert.match(tag, /rel="noopener"/);
  for (const h of attr('href')) if (!/^(#|https:|data:)/.test(h)) assert.ok(existsSync(file(h)), h);
  assert.ok(!html.includes('answer-key'));
});
test('the historical DC example and edition warning stay together in all teaching materials', () => {
  for (const source of [markup.replace(/\u00a0/g, ' '), ...['The_Bio-Physics_of_Electrical_Safety.md', 'answer-key.md']
    .map(name => readFileSync(file('curriculum/' + name), 'utf8'))]) {
    assert.match(source, /May 2023/);
    assert.match(source, /August 2025 correction updates Table 4/);
    for (const resistance of [46, 22]) {
      const current = 72 / (resistance + 2);
      assert.ok(source.includes(`72 V / (${resistance} kΩ + 2 kΩ) = ${current} mA`));
    }
    assert.match(source, /IEC TS 60479-2:2007 §1 covers single impulses/);
    assert.match(source, /2019 also addresses multiple successive impulses/);
  }
});
test('equations keep their TeX source', () => {
  const maths = markup.match(/<math\b/g).length;
  assert.equal(markup.match(/<annotation encoding="application\/x-tex">/g).length, maths);
});

test('figures show the reference values and verdicts', () => {
  const text = n => vm.runInContext(`Figures.fig${n}()`, context).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  for (const v of ['1.582', '1.693']) assert.ok(text('2A').includes(v), v);
  /* peaks for ratios 0.1, 1 and 10: r^(1/(1-r)) */
  for (const v of ['0.0774', '0.368', '0.774']) assert.ok(text('3B').includes(v), v);
  /* 400 V exp(-2 s / RC): nominal; RC x 1.26; RC x 2.52 with one of two branches open */
  assert.match(text('3D'), /57\.8 V at\/below.*86\.2 V above.*186 V above/);
});

/* Runs the app script against a minimal DOM built from the inputs in index.html */
function runApp(changes = {}) {
  const els = new Map(), attr = (tag, name) => tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];
  const make = id => ({
    id, textContent: '', innerHTML: '', value: '', dataset: {}, style: { setProperty() {} }, listeners: {},
    classList: { toggle() {} }, labels: [{ textContent: id }], firstElementChild: {},
    setAttribute() {}, removeAttribute() {}, matches: () => false, focus() {},
    addEventListener(type, f) { this.listeners[type] = f; },
    closest: () => ({ classList: { toggle() {} } }),
    querySelector: () => null,
    querySelectorAll(sel) {
      const prefix = id.replace('lab-', '') + '-';
      return [...els.values()].filter(e => e.tag === sel && e.id.startsWith(prefix));
    },
  });
  const get = id => { if (!els.has(id)) els.set(id, make(id)); return els.get(id); };
  for (const [tag, name] of html.matchAll(/<(input|output)\b[^>]*>/g)) {
    const id = attr(tag, 'id');
    Object.assign(get(id), { tag: name, value: String(changes[id] ?? attr(tag, 'value') ?? ''), dataset: { si: attr(tag, 'data-si'), rule: attr(tag, 'data-rule') } });
  }
  const c = vm.createContext({
    document: { getElementById: get, querySelectorAll: () => [], documentElement: {}, addEventListener() {} },
    location: { hash: '' }, localStorage: { getItem: () => null }, addEventListener() {},
  });
  for (const id of ['calc', 'figures', 'app']) vm.runInContext(block(id), c);
  return id => get(id).textContent;
}

test('calculators: default inputs give the hand-worked outputs in displayed units', () => {
  const out = runApp();
  const expected = {
    'sd-rc': 7.910, 'sd-weiss': 8.466, 'sd-tc': 0.6931,
    'z-mag': 170.2, 'z-fc': 79.58, 'z-i': 0.2938,
    'cap-e': 37.6, 'cap-i': 40, 'cap-tau': 4.7, 'cap-vt': 261.4, 'cap-q': 188,
    'bl-max': 2243, 'bl-maxtol': 1780, 'bl-p': 72.73, 'bl-res': 86.17,
  };
  for (const [id, v] of Object.entries(expected)) assert.equal(Number(out(id)), v, id);
  assert.match(out('bl-verdict'), /misses the design target by 26\.17 V/);
});

test('calculators: verdict and bad input', () => {
  assert.match(runApp({ 'bl-r': 1700 })('bl-verdict'), /meets the design target/);
  for (const bad of ['', 0, -1]) {
    const out = runApp({ 'cap-r': bad });
    assert.equal(out('cap-i'), '—');
    assert.match(out('cap-msg'), /greater than zero/);
  }
});

test('protective path and body share voltage, not the total current', () => {
  const closed = Calc.faultSplit(24, 4, .2, 1000);
  const open = Calc.faultSplit(24, 4, .2, 1000, true);
  for (const s of [closed, open]) {
    close(s.total, s.bond + s.body, 1e-12);
    close(s.touch, s.body * 1000, 1e-12);
    close(24, s.total * 4 + s.touch, 1e-12);
  }
  close(closed.touch, closed.bond * .2, 1e-12);
  assert.equal(open.bond, 0);
  assert.ok(open.body > closed.body && open.total < closed.total);
  assert.equal(runApp()('bond-touch'), '1.143');
  // Equal return paths expose the factor-of-two error in using total current.
  assert.equal(Calc.faultSplit(12, 1, 2, 2).touch, 6);
});

test('bleeder power uses low R and the open fault uses one surviving 2R branch', () => {
  const out = runApp({ 'bl-r': 1700 });
  assert.equal(out('bl-hot'), '99.07');
  assert.equal(out('bl-res'), '54.86');
  assert.equal(out('bl-open'), '148.1');
  assert.match(out('bl-verdict'), /One open branch misses/);
  const redundant = runApp({ 'bl-r': 845 });
  assert.equal(redundant('bl-open'), '54.22');
  assert.match(redundant('bl-verdict'), /even with one branch open/);
  const invalid = runApp({ 'bl-tolr': 100 });
  assert.match(invalid('bl-msg'), /below 100%/);
  assert.equal(invalid('bl-verdict'), '');
  assert.equal(invalid('bl-hot'), '—');
});

test('switched 680 Ω survivor and summative discharge example', () => {
  close(Calc.residual(400, 714, 564e-6, 2), 2.7869252572, 1e-9);
  close(Calc.bleederPower(400, 646), 247.6780186, 1e-8);
  close(Calc.bodyEnergy(1e-6, 1500, 1000, 3000), .375, 1e-12);
  const pk = Calc.membranePeakTime(.003, .001);
  close(pk, .0015 * Math.log(3), 1e-12);
  close(.5 * Calc.membrane(pk, .003, .001), .5 / Math.sqrt(3), 1e-12);
});

test('series resistor rejects invalid complex impedances', () => {
  for (const z of [{}, { re: -1, im: 0 }, { re: 1, im: NaN }])
    assert.equal(Calc.limitingResistor(12, .005, z), null);
});

test('IEC 60479-2 §3.9 uses 5% of peak current, independently of elapsed time', () => {
  const t = Calc.timeToFivePercent(3000, 1e-6);
  close(t, 0.00898719682066, 1e-10);
  close(Calc.residual(1500, 3000, 1e-6, t) / 3000, .025, 1e-11);
  assert.equal(Calc.timeToFivePercent(0, 1), null);
  assert.equal(Calc.timeToFivePercent(1, 0), null);
  const assessment = runApp({'cap-c': 1, 'cap-r': 3000, 'cap-v': 1500, 'cap-t': 0});
  assert.equal(assessment('cap-t5'), '8.987');
  assert.match(assessment('cap-explain'), /within/);
  assert.match(runApp()('cap-explain'), /outside/);
  assert.equal(runApp({'cap-v': 0})('cap-t5'), 'N/A');
  assert.equal(runApp({'cap-c': ''})('cap-t5'), '—');
});

test('connector comparison and design verdict use distinct criteria', () => {
  const example = runApp({'bl-r': 1700});
  assert.ok(+example('bl-res') < 60);
  assert.ok(+example('bl-open') > 120);
  const margin = runApp({'bl-r': 1300});
  assert.ok(+margin('bl-open') > 60 && +margin('bl-open') < 120);
  assert.match(margin('bl-verdict'), /One open branch misses/);
});

/* ---- The curriculum and the page carry the same lessons ---- */
const curriculum = readFileSync(file('curriculum/The_Bio-Physics_of_Electrical_Safety.md'), 'utf8');
const lessons = [...curriculum.matchAll(/^# Session (\d) — (.+)\n([\s\S]*?)(?=^---$)/gm)].map(([, n, title, body]) => {
  const rows = [...body.matchAll(/^\| (\d\.\d) \| ([^|]+) \| ([^|]+) \|$/gm)].map(m => m.slice(1).map(x => x.trim()));
  const sections = body.split(/^### /m).slice(1).map(p => {
    const [, id, name, text] = p.match(/^(\d\.\d) (.+)\n([\s\S]*)$/);
    return { id, name, text };
  });
  return { n, title, rows, sections };
});
const decode = s => s.replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(d)).replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const inner = s => decode(s.replace(/<[^>]+>/g, '')).trim();

test('each overview lists exactly the sections that follow, in order', () => {
  assert.equal(lessons.length, 4);
  for (const { n, rows, sections } of lessons) {
    assert.deepEqual(rows.map(r => [r[0], r[1]]), sections.map(s => [s.id, s.name]), `curriculum session ${n}`);
    const region = html.match(new RegExp(`<!-- lesson:${n} -->[\\s\\S]*<!-- /lesson:${n} -->`))[0];
    const table = [...region.split('</tbody>')[0].matchAll(/<tr><td>([\s\S]*?)<\/td><\/tr>/g)].map(m => m[1].split('</td><td>').map(inner));
    assert.deepEqual(table, rows, `page overview, session ${n}`);
    const headings = [...region.matchAll(/<h3 id="hs(\d)-(\d)">([\s\S]*?)<\/h3>/g)].map(m => [`${m[1]}.${m[2]}`, inner(m[3])]);
    assert.deepEqual(headings, sections.map(s => [s.id, s.name]), `page headings, session ${n}`);
  }
});

test('the page carries the full text of every curriculum section', () => {
  const letters = s => s.replace(/[^\p{L}\p{N}]+/gu, '');
  for (const { sections } of lessons) for (const s of sections) {
    const written = letters(s.text
      .replace(/^> \*\*Instructor\.\*\*.*$/gm, '')
      .replace(/<!-- site:[\s\S]*?<!-- \/site -->/g, '')
      .replace(/\$\$[\s\S]+?\$\$/g, '').replace(/\$[^$\n]+\$/g, '')
      .replace(/\]\([^)\s]+\)/g, ']').replace(/<[^>]+>/g, '').replace(/^\d+\. /gm, ''));
    const shown = html.match(new RegExp(`<section [^>]*id="s${s.id.replace('.', '-')}"[\\s\\S]*?</section>`))[0]
      .replace(/<p class="tag">[\s\S]*?<\/h3>/, '').replace(/<p class="back">[\s\S]*?<\/p>/, '')
      .replace(/<!-- widget:([\w-]+) -->[\s\S]*?<!-- \/widget:\1 -->/g, '')
      .replace(/<math[\s\S]*?<\/math>/g, '');
    assert.ok(written.length > 200, s.id);
    assert.equal(letters(decode(shown.replace(/<[^>]+>/g, ''))), written, `section ${s.id}: run "npm run build"`);
  }
  assert.doesNotMatch(markup, /Instructor\./);
});

test('the site gives no session or section timing', () => {
  // Durations inside the lessons (a 2 min bond test, a 2 s discharge) are engineering, so look only at labels
  const labels = [...html.matchAll(/<p class="(?:tag|eyebrow)">[\s\S]*?<\/p>|<div class="course-meta">[\s\S]*?<\/div>/g)].map(m => m[0]).join(' ');
  assert.ok(labels.length > 500);
  assert.doesNotMatch(labels, /\d\s*(?:min|minutes|hours?)\b/i);
  assert.doesNotMatch(html, /<th>Minutes/);
});

test('limits: stored energy, capacitor class and ES1 current', () => {
  assert.deepEqual([0, 99.9, 100, 399, 400, 1500].map(Calc.storedEnergyLimit), [100, 100, 1, 1, 0.25, 0.25]);
  assert.equal(Calc.storedEnergyLimit(-1), null);
  assert.deepEqual([60, 60.1, 120, 120.1].map(V => Calc.capClass(470e-6, V)), [1, 2, 2, 3]);
  assert.equal(Calc.capClass(300e-9, 400), 3);
  assert.equal(Calc.capClass(299e-9, 400), null);
  close(Calc.es1Current(0), 2e-3); close(Calc.es1Current(50), 0.5e-3); close(Calc.es1Current(1000), 0.5e-3);
  close(Calc.es1Current(1e4), 5e-3); close(Calc.es1Current(1e5), 50e-3); close(Calc.es1Current(1e6), 50e-3);
});

test('calculators judge against a named limit and say why', () => {
  assert.match(runApp()('cap-judge'), /above 0\.25 J.*150\.4 times the threshold.*reflex.*over the 120 V.*ES3: capable of injury/);
  assert.match(runApp({ 'cap-v': 48, 'cap-c': 32600 })('cap-judge'), /above 100 J.*under the threshold.*within the 60 V ES1/);
  assert.match(runApp()('z-judge'), /within the 0\.5 mA ES1 limit/);
  assert.match(runApp({ 'z-f': 10000 })('z-judge'), /over the 5 mA ES1 limit/);
  assert.match(runApp()('bl-verdict'), /over the 120 V ES2 ceiling/);
});

test('the 37.6 J case and the limits table use consistent numbers', () => {
  const E = Calc.capEnergy(470e-6, 400);
  close(E / Calc.storedEnergyLimit(400), 150.4, 1e-9);
  close(2 * E / 48 ** 2, 32.64e-3, 1e-3);
  close(Calc.capEnergy(470e-6, Calc.residual(400, 2200, 470e-6, 1)), 5.434, 1e-3);
  close(0.4 / Math.sqrt(6), 0.1633, 1e-3);
  close(Calc.faultSplit(230, 4, 0.2, 1000, false).touch, 10.95, 1e-3);
  close(Calc.faultSplit(230, 4, 0.2, 1000, true).body, 0.2291, 1e-3);
});
