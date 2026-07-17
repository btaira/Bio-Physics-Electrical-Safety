"use client";

import { useEffect, useMemo, useState } from "react";
import { BlockMath, InlineMath } from "react-katex";
import "katex/dist/katex.min.css";

type Session = {
  id: number;
  kicker: string;
  title: string;
  thesis: string;
  outcomes: string[];
  timeline: { time: string; label: string }[];
};

const sessions: Session[] = [
  {
    id: 1,
    kicker: "FOUNDATIONS / 60 MIN",
    title: "Energy models & hazard classification",
    thesis: "A voltage is not a hazard model. Injury requires a source, a transfer mechanism, and a susceptible body part.",
    outcomes: ["Build a three-block energy model", "Separate endpoints from source classes", "Locate safeguards in the transfer chain"],
    timeline: [{time:"00–08",label:"Failure vignette"},{time:"08–20",label:"Three-block model"},{time:"20–32",label:"IEC classes"},{time:"32–43",label:"Path dependence"},{time:"43–55",label:"Classification lab"},{time:"55–60",label:"Retrieval check"}],
  },
  {
    id: 2,
    kicker: "ELECTROPHYSIOLOGY / 60 MIN",
    title: "Lapicque, Dalziel & tissue impedance",
    thesis: "The body is a nonlinear, frequency-dependent network coupled to excitable membranes—not a fixed resistor.",
    outcomes: ["Derive strength–duration behavior", "Interpret let-go data correctly", "Model skin and internal tissue impedance"],
    timeline: [{time:"00–10",label:"Leaky membrane"},{time:"10–22",label:"Weiss–Lapicque"},{time:"22–36",label:"Dalziel critique"},{time:"36–48",label:"Skin impedance"},{time:"48–57",label:"Sensitivity lab"},{time:"57–60",label:"Exit question"}],
  },
  {
    id: 3,
    kicker: "TRANSIENTS / 60 MIN",
    title: "Capacitor discharge dynamics",
    thesis: "Stored joules, peak current, charge, and pulse duration are distinct variables; tissue filters the waveform in time.",
    outcomes: ["Derive capacitor energy and discharge", "Couple source and membrane time constants", "Size and fault-check a bleeder"],
    timeline: [{time:"00–10",label:"Energy derivation"},{time:"10–22",label:"Discharge physics"},{time:"22–38",label:"Tissue coupling"},{time:"38–48",label:"Nonidealities"},{time:"48–57",label:"Bleeder design"},{time:"57–60",label:"Concept check"}],
  },
  {
    id: 4,
    kicker: "SAFEGUARDS / 60 MIN",
    title: "Attenuate, divert, disconnect, envelope",
    thesis: "A safeguard is a testable claim about energy transfer under specified operating and fault states.",
    outcomes: ["Map four safeguard functions", "Expose common-cause failure", "Build a claim–evidence matrix"],
    timeline: [{time:"00–10",label:"Safety functions"},{time:"10–28",label:"Four mechanisms"},{time:"28–40",label:"Independence"},{time:"40–54",label:"Capstone review"},{time:"54–60",label:"Synthesis"}],
  },
];

function NumberField({ label, value, unit, onChange, min = 0 }: { label: string; value: number; unit: string; onChange: (n: number) => void; min?: number }) {
  return <label className="field"><span>{label}</span><div><input type="number" min={min} value={value} onChange={(e) => onChange(Number(e.target.value))}/><em>{unit}</em></div></label>;
}

function Metric({ label, value, unit }: { label: string; value: string; unit?: string }) {
  return <div className="metric"><span>{label}</span><strong>{value}</strong>{unit && <small>{unit}</small>}</div>;
}

function HazardModel() {
  const [guarded, setGuarded] = useState(false);
  return <div className="model-wrap">
    <div className="model-chain" aria-label="Three block energy transfer model">
      <div className="model-block source"><span>01</span><strong>ENERGY SOURCE</strong><small>Vₛ(t), Zₛ, E<sub>stored</sub></small></div>
      <div className="transfer-line"><i></i><b>{guarded ? "CONTROLLED" : "TRANSFER"}</b></div>
      {guarded ? <div className="model-block guard"><span>G</span><strong>SAFEGUARD</strong><small>reduces transfer</small></div> : <div className="model-block path"><span>02</span><strong>PATH</strong><small>contact · duration · route</small></div>}
      <div className="transfer-line"><i></i><b>{guarded ? "ATTENUATED" : "EXPOSURE"}</b></div>
      <div className={`model-block body ${guarded ? "safe" : ""}`}><span>03</span><strong>BODY PART</strong><small>endpoint specific</small></div>
    </div>
    <button className="switch" onClick={() => setGuarded(!guarded)} aria-pressed={guarded}><span></span>{guarded ? "Remove safeguard" : "Insert safeguard"}</button>
  </div>;
}

function StrengthDurationLab() {
  const [irh, setIrh] = useState(5);
  const [tau, setTau] = useState(1);
  const [pulse, setPulse] = useState(1);
  const exponential = irh / (1 - Math.exp(-pulse / tau));
  const chronaxie = tau * Math.log(2);
  const lapicque = irh * (1 + chronaxie / pulse);
  return <div className="lab-grid">
    <div className="controls"><NumberField label="Rheobase" value={irh} unit="mA" onChange={setIrh}/><NumberField label="Membrane τ" value={tau} unit="ms" onChange={setTau}/><NumberField label="Pulse width" value={pulse} unit="ms" onChange={setPulse}/></div>
    <div className="results"><Metric label="RC threshold" value={exponential.toFixed(2)} unit="mA"/><Metric label="Lapicque estimate" value={lapicque.toFixed(2)} unit="mA"/><Metric label="RC chronaxie" value={chronaxie.toFixed(3)} unit="ms"/></div>
    <div className="equation-wide"><BlockMath math={String.raw`I_{th}(T)=\frac{I_{rh}}{1-e^{-T/\tau_m}},\qquad T_c=\tau_m\ln 2`}/></div>
  </div>;
}

function CapacitorLab() {
  const [c, setC] = useState(470);
  const [v, setV] = useState(400);
  const [r, setR] = useState(10000);
  const [t, setT] = useState(2);
  const farads = c * 1e-6;
  const energy = .5 * farads * v * v;
  const tau = r * farads;
  const residual = v * Math.exp(-t / tau);
  const i0 = v / r;
  const charge = farads * v;
  return <div className="lab-grid">
    <div className="controls"><NumberField label="Capacitance" value={c} unit="µF" onChange={setC}/><NumberField label="Initial voltage" value={v} unit="V" onChange={setV}/><NumberField label="Total resistance" value={r} unit="Ω" onChange={setR}/><NumberField label="Elapsed time" value={t} unit="s" onChange={setT}/></div>
    <div className="results"><Metric label="Stored energy" value={energy.toFixed(2)} unit="J"/><Metric label="Initial current" value={(i0 * 1000).toFixed(1)} unit="mA"/><Metric label="Time constant" value={tau.toFixed(3)} unit="s"/><Metric label={`Voltage at ${t}s`} value={residual.toFixed(1)} unit="V"/><Metric label="Total charge" value={(charge * 1000).toFixed(1)} unit="mC"/></div>
    <div className="decay"><div className="decay-fill" style={{width:`${Math.max(0, Math.min(100, residual / v * 100))}%`}}></div><span>{v.toFixed(0)} V</span><b>{residual.toFixed(1)} V</b></div>
    <div className="equation-wide"><BlockMath math={String.raw`E_0=\frac12CV_0^2,\quad i(t)=\frac{V_0}{R_\Sigma}e^{-t/R_\Sigma C}`}/></div>
  </div>;
}

function ImpedanceLab() {
  const [rsc, setRsc] = useState(100);
  const [csc, setCsc] = useState(20);
  const [rint, setRint] = useState(1);
  const [f, setF] = useState(50);
  const r = rsc * 1000, cap = csc * 1e-9, ri = rint * 1000;
  const wrc = 2 * Math.PI * f * r * cap;
  const re = r/(1+wrc*wrc), im = -r*wrc/(1+wrc*wrc);
  const mag = Math.sqrt((2*re+ri)**2 + (2*im)**2);
  const fc = 1/(2*Math.PI*r*cap);
  return <div className="lab-grid">
    <div className="controls"><NumberField label="Skin resistance" value={rsc} unit="kΩ" onChange={setRsc}/><NumberField label="Skin capacitance" value={csc} unit="nF" onChange={setCsc}/><NumberField label="Internal path" value={rint} unit="kΩ" onChange={setRint}/><NumberField label="Frequency" value={f} unit="Hz" onChange={setF}/></div>
    <div className="results"><Metric label="Two-contact |Zᵦ|" value={(mag/1000).toFixed(2)} unit="kΩ"/><Metric label="Skin corner frequency" value={fc.toFixed(1)} unit="Hz"/><Metric label="Indicative current at 50 V" value={(50/mag*1000).toFixed(2)} unit="mA"/></div>
    <div className="equation-wide"><BlockMath math={String.raw`Z_b(\omega)=2\left(R_{sc}^{-1}+j\omega C_{sc}\right)^{-1}+R_{int}`}/></div>
  </div>;
}

const functionCards = [
  {letter:"A",name:"ATTENUATE",desc:"Reduce source magnitude, stored energy, available current, or slew.",examples:"series impedance · current limiting · discharge"},
  {letter:"D",name:"DIVERT",desc:"Provide a lower-impedance route away from the susceptible body path.",examples:"bonding · shielding · controlled return"},
  {letter:"D",name:"DISCONNECT",desc:"Sense and interrupt before the exposure trajectory crosses its boundary.",examples:"RCD/GFCI · interlock · contactor"},
  {letter:"E",name:"ENVELOPE",desc:"Prevent access and preserve electrical separation through the lifecycle.",examples:"insulation · enclosure · spacing"},
];

function SessionContent({ id }: { id: number }) {
  if (id === 1) return <>
    <section className="chapter"><div className="section-tag">1.1 / PHYSICAL MODEL</div><h2>Injury is an energy-transfer event.</h2><p>Begin every analysis by naming the source, the path, and the endpoint. The source includes impedance, waveform, persistence, and stored energy. The path includes accessibility, two-point contact, moisture, pressure, and duration.</p><HazardModel/><div className="formula-row"><div><span>CHARGE</span><BlockMath math={String.raw`Q=\int i(t)\,dt`}/></div><div><span>BODY ENERGY</span><BlockMath math={String.raw`W_b=\int_0^T v_b(t)i_b(t)\,dt`}/></div><div><span>POWER DENSITY</span><BlockMath math={String.raw`p(\mathbf r,t)=\mathbf J\cdot\mathbf E`}/></div></div><aside className="note"><b>Model boundary</b><p>No one scalar is a universal electrical “dose.” Excitation, heating, and fibrillation are different endpoints.</p></aside></section>
    <section className="chapter"><div className="section-tag">1.2 / IEC OVERLAY</div><h2>Classify the source. Then test the safeguard.</h2><div className="class-grid"><article><b>ES1</b><strong>Detectable</strong><p>Not painful under the standard’s stated conditions.</p></article><article><b>ES2</b><strong>Painful</strong><p>Painful, but not expected to cause injury.</p></article><article><b>ES3</b><strong>Injurious</strong><p>Requires protection appropriate to person and state.</p></article></div><p className="fine">Teaching summary only. Use the governing edition’s normative tables and measurement networks for classification.</p></section>
    <section className="chapter exercise"><div className="section-tag">DESIGN EXERCISE</div><h2>The unplugged DC link</h2><p>A <InlineMath math="470\,\mu\mathrm F"/> capacitor remains at <InlineMath math="400\,\mathrm V"/> after power removal.</p><BlockMath math={String.raw`E_0=\frac12(470\times10^{-6})(400)^2=37.6\,\mathrm J`}/><p>What else must you know before classifying the source? Identify the contact state, source resistance, residual voltage versus time, body path, accessible person, and fault condition.</p></section>
  </>;
  if (id === 2) return <>
    <section className="chapter"><div className="section-tag">2.1 / LEAKY INTEGRATOR</div><h2>Excitable tissue integrates—and leaks.</h2><BlockMath math={String.raw`C_m\frac{dv_m}{dt}+\frac{v_m}{R_m}=kI(t),\qquad \tau_m=R_mC_m`}/><p>For a rectangular pulse, threshold follows from the membrane approaching its steady polarization exponentially. Long pulses approach rheobase; short pulses approach a constant-charge regime.</p><StrengthDurationLab/><details><summary>Show the derivation</summary><div><BlockMath math={String.raw`v_m(t)=kR_mI_0\left(1-e^{-t/\tau_m}\right)`}/><BlockMath math={String.raw`v_m(T)=V_{th}\Rightarrow I_{th}(T)=\frac{V_{th}}{kR_m(1-e^{-T/\tau_m})}`}/><p>At <InlineMath math="I_{th}=2I_{rh}"/>, the exponential model yields <InlineMath math="T_c=\tau_m\ln 2"/>.</p></div></details></section>
    <section className="chapter"><div className="section-tag">2.2 / DALZIEL</div><h2>Let-go is an escape endpoint.</h2><div className="dalziel"><div className="frequency-axis"><span>LOW f</span><i></i><mark>50–60 Hz<br/><small>high sensitivity</small></mark><i></i><span>HIGH f</span></div><p>Dalziel’s experiments addressed <b>conducted contact current</b>, not general RF field exposure. Neuromuscular sensitivity is high around ordinary power frequencies; the let-go current generally rises at sufficiently higher frequencies. This does not make high frequency safe—thermal injury and changed coupling remain.</p></div><aside className="warning"><b>Do not conflate</b><p>Perception ≠ let-go ≠ respiratory interference ≠ fibrillation ≠ burn threshold.</p></aside></section>
    <section className="chapter"><div className="section-tag">2.3 / IMPEDANCE LAB</div><h2>Skin is a dispersive boundary layer.</h2><p>The stratum corneum contributes a large parallel resistance-capacitance term. Internal tissue is comparatively conductive. Hydration, area, pressure, voltage, frequency, and individual state move the result.</p><ImpedanceLab/></section>
  </>;
  if (id === 3) return <>
    <section className="chapter"><div className="section-tag">3.1 / STORED ENERGY</div><h2>Voltage enters quadratically.</h2><BlockMath math={String.raw`W=\int_0^Q\frac{q}{C}\,dq=\frac{Q^2}{2C}=\frac12CV^2`}/><p>A 10% increase in voltage raises stored energy by 21% when capacitance is fixed. But equal joules do not imply equal current, charge, duration, contact breakdown, or tissue response.</p><CapacitorLab/></section>
    <section className="chapter"><div className="section-tag">3.2 / SOURCE–TISSUE COUPLING</div><h2>Two time constants decide the pulse shape.</h2><BlockMath math={String.raw`v_m(t)=kR_mI_0\frac{\tau_s}{\tau_s-\tau_m}\left(e^{-t/\tau_s}-e^{-t/\tau_m}\right)`}/><BlockMath math={String.raw`t_{pk}=\frac{\tau_s\tau_m}{\tau_s-\tau_m}\ln\left(\frac{\tau_s}{\tau_m}\right)`}/><div className="ratio-grid"><article><b>τₛ ≪ τₘ</b><p>Large, brief current. Limited membrane integration.</p></article><article><b>τₛ ≈ τₘ</b><p>Efficient coupling in the one-pole model.</p></article><article><b>τₛ ≫ τₘ</b><p>Quasi-steady drive and sustained exposure.</p></article></div></section>
    <section className="chapter exercise"><div className="section-tag">BLEEDER DESIGN</div><h2>Meet discharge time—and survive the fault.</h2><BlockMath math={String.raw`R_d\le-\frac{t_d}{C\ln(V_{safe}/V_0)},\qquad P_d=\frac{V_0^2}{R_d}`}/><p>Check tolerance, voltage rating, dielectric rebound, temperature, measurement loading, and an open bleeder. A nominal calculation is not an independent safeguard claim.</p></section>
  </>;
  return <>
    <section className="chapter"><div className="section-tag">4.1 / DESIGN TAXONOMY</div><h2>Four ways to break the transfer chain.</h2><p className="fine">These are course design functions mapped onto IEC safeguard logic; they are not four named IEC safeguard categories.</p><div className="function-grid">{functionCards.map((x,i)=><article key={i}><span>{x.letter}</span><h3>{x.name}</h3><p>{x.desc}</p><small>{x.examples}</small></article>)}</div></section>
    <section className="chapter"><div className="section-tag">4.2 / INDEPENDENCE</div><h2>Redundancy fails when causes are shared.</h2><div className="probability"><div><span>IDEALIZED INDEPENDENCE</span><BlockMath math={String.raw`P_{both}=P_1P_2`}/></div><div><span>WITH COMMON CAUSE</span><BlockMath math={String.raw`P_{haz}\approx P_{CCF}+(1-P_{CCF})P_1P_2`}/></div></div><p>Look for a shared connector, contaminant path, power rail, clock, enclosure fastener, thermal stress, or manufacturing operation.</p></section>
    <section className="chapter exercise"><div className="section-tag">CAPSTONE REVIEW</div><h2>Defend the instrument.</h2><p>A benchtop instrument contains mains, a <InlineMath math="400\,\mathrm V"/> DC link, metal enclosure, user-accessible BNC, service door, and conductive dust ingress.</p><ol className="capstone"><li>Inventory sources in normal, abnormal, and single-fault states.</li><li>Trace two hand–hand or hand–foot transfer paths.</li><li>Assign all four safeguard functions.</li><li>Calculate residual voltage with tolerance.</li><li>Name one common-cause defeat.</li><li>Define stimulus, observable, acceptance source, and uncertainty.</li></ol></section>
  </>;
}

export default function Home() {
  const [active, setActive] = useState(1);
  const [complete, setComplete] = useState<number[]>([]);
  useEffect(() => { const saved = localStorage.getItem("biosafety-progress"); if (saved) setComplete(JSON.parse(saved)); }, []);
  useEffect(() => { localStorage.setItem("biosafety-progress", JSON.stringify(complete)); }, [complete]);
  const session = sessions[active-1];
  const progress = complete.length * 25;
  const toggleComplete = () => setComplete(x => x.includes(active) ? x.filter(n=>n!==active) : [...x,active]);
  const next = () => setActive(active === 4 ? 1 : active + 1);
  const progressStyle = useMemo(()=>({"--progress":`${progress}%`} as React.CSSProperties),[progress]);
  return <main>
    <header className="topbar"><a className="brand" href="#top"><span className="brand-mark">Φ</span><div><strong>BIO·PHYSICS</strong><small>ELECTRICAL SAFETY LAB</small></div></a><div className="course-meta"><span>GRADUATE INTENSIVE</span><b>04:00:00</b></div><button className="progress-ring" style={progressStyle} aria-label={`${progress}% complete`}><span>{progress}%</span></button></header>
    <div className="shell" id="top">
      <aside className="sidebar"><div className="side-label">COURSE SEQUENCE</div><nav>{sessions.map(s=><button key={s.id} onClick={()=>setActive(s.id)} className={`${active===s.id?"active":""} ${complete.includes(s.id)?"done":""}`}><span>0{s.id}</span><div><small>{s.kicker.split(" / ")[0]}</small><strong>{s.title}</strong></div><i>{complete.includes(s.id)?"✓":""}</i></button>)}</nav><div className="safety-card"><b>⚠ SAFETY BOUNDARY</b><p>No intentional human-current demonstrations. Use simulation, isolated low-energy instrumentation, or passive phantoms.</p></div></aside>
      <div className="workspace">
        <section className="hero"><div className="hero-grid"></div><div className="eyebrow"><span>SESSION 0{session.id}</span><i></i><small>{session.kicker}</small></div><h1>{session.title}</h1><p>{session.thesis}</p><div className="outcomes">{session.outcomes.map((x,i)=><div key={x}><span>0{i+1}</span>{x}</div>)}</div></section>
        <section className="timeline" aria-label="Session timeline">{session.timeline.map(x=><div key={x.time}><span>{x.time}</span><i></i><small>{x.label}</small></div>)}</section>
        <SessionContent id={active}/>
        <section className="references"><div className="section-tag">CORE SOURCES</div><div><a href="https://webstore.iec.ch/en/publication/63372" target="_blank">IEC 62368-1</a><a href="https://webstore.iec.ch/en/publication/63392" target="_blank">IEC 60479-2</a><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2957463/" target="_blank">Boinagrov et al.</a><a href="https://stacks.cdc.gov/view/cdc/234772/cdc_234772_DS1.pdf" target="_blank">Dalziel archive</a></div></section>
        <footer className="session-footer"><button className={complete.includes(active)?"complete is-complete":"complete"} onClick={toggleComplete}>{complete.includes(active)?"✓ Session complete":"Mark session complete"}</button><button className="next" onClick={next}>Next session <span>→</span></button></footer>
      </div>
    </div>
  </main>;
}
