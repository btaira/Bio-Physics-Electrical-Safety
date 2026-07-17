# The Bio-Physics of Electrical Safety: Energy-Based Hazards and Standards

## Graduate intensive module — 4 contact hours

### Module premise

Electrical injury is not determined by voltage alone. It is a coupled source–path–body problem in which source impedance, waveform, contact state, current path, exposure time, excitation dynamics, and safeguard reliability determine whether energy reaches susceptible tissue. This module connects the hazard-based safety engineering logic of IEC 62368-1 with classical electrophysiology, human shock data, and transient-circuit physics.

IEC 62368-1 is used here as the organizing product-safety framework, not as a substitute for the complete standard or a certification analysis. The 2023 edition states that the standard classifies energy sources and prescribes safeguards, and models pain or injury as energy transfer from a source to a body part. It defines Class 1 as not painful (though potentially detectable), Class 2 as painful but not injurious, and Class 3 as capable of injury. It also distinguishes ordinary, instructed, and skilled persons. [IEC 62368-1:2023, Introduction §§0.1–0.3](https://webstore.iec.ch/en/iec_catalog/product/preview/?id=L3B1Yi9wZGYvcHJldmlldy9pbmZvX2llYzYyMzY4LTF7ZWQ0LjB9Yi5wZGY%3D)

> **Laboratory safety boundary.** No exercise in this module requires or permits intentional passage of current through a person. All demonstrations use circuit simulators, isolated instrument inputs, commercial physiological simulators, or passive tissue phantoms. Historical volunteer experiments are analyzed as data, not replicated.

## Audience, prerequisites, and outcomes

**Audience:** graduate students and practicing engineers in electrical, biomedical, product-safety, reliability, or experimental systems engineering.

**Prerequisites:** complex impedance, first-order differential equations, elementary probability, Kirchhoff’s laws, and introductory cell physiology.

By the end of the module, participants will be able to:

1. Construct a three-block energy-transfer model and identify candidate safeguard locations.
2. Distinguish perception, let-go, respiratory, fibrillation, thermal, and secondary-injury endpoints.
3. Derive and interpret strength–duration relations from both empirical and leaky-
   (RC) viewpoints.
4. Model skin and internal tissue as voltage-, frequency-, and condition-dependent impedance rather than a fixed resistor.
5. Calculate capacitor energy, discharge current, charge transfer, tissue-filtered response, and energy partition.
6. Translate a hazard model into an independently defensible safeguard architecture using attenuation, diversion, disconnection, and an envelope.
7. State what a calculation does **not** establish, and identify the tests or standard clauses needed to close the gap.

## Instructor preparation

- Obtain licensed copies of the editions actually governing the product and jurisdiction. The current IEC webstore listing is IEC 62368-1:2023 (Edition 4.0); do not copy limits from an earlier edition into a compliance decision. The corrected 2023 preview notes an update to Table 4, the steady-state ES1/ES2 limits. [IEC preview](https://webstore.iec.ch/en/iec_catalog/product/preview/?id=L3B1Yi9wZGYvcHJldmlldy9pbmZvX2llYzYyMzY4LTF7ZWQ0LjB9Yi5wZGY%3D)
- Provide IEC 60479-1 and IEC 60479-2 figures under the institution’s license. IEC 60479-1 states that shock danger depends principally on magnitude and duration for a specified path, that body impedance is nonlinear and depends on path, voltage, duration, frequency, moisture, contact area, pressure, and temperature, and that its evidence includes animal and human data. [IEC 60479-1:2018 preview, Introduction and Scope](https://assets.vde-verlag.de/iec-normen/preview-pdf/info_iec60479-1%7Bed1.0%7Den.pdf)
- Prepare a SPICE notebook with a parameterized source, contact impedance, body impedance, membrane filter, bleeder, protective-earth path, and trip switch.
- Use a 1–10 V isolated source and a saline/gel phantom for any physical impedance demonstration. Never connect a participant to a waveform generator, power supply, LCR meter, or oscilloscope ground.

---

# Session 1 — The Three-Block Energy Model and Hazard Classification

## Purpose

Move from the folk question “Is this voltage dangerous?” to the engineering question “What source can transfer what energy, by what mechanism, to which body part, under which operating and fault conditions?”

## 60-minute run of show

| Time | Topic | Method |
|---:|---|---|
| 0–8 min | Opening failure vignette: charged DC link after unplugging | Prediction poll and reveal |
| 8–20 min | Three-block model: source → transfer mechanism → body part | Derivation and worked examples |
| 20–32 min | Hazard endpoints and source classes | Mini-lecture with IEC mapping |
| 32–43 min | Path and state dependence | Board analysis of three contact scenarios |
| 43–55 min | Group hazard-classification exercise | Energy inventory and safeguard placement |
| 55–60 min | Retrieval check | Three short responses |

## Core content

### 1.1 The physical three-block model

Represent an accident sequence as

\[
\boxed{\text{energy source }S}
\;\longrightarrow\;
\boxed{\text{transfer mechanism }T}
\;\longrightarrow\;
\boxed{\text{susceptible body part }B}.
\]

For electric shock, a minimal mathematical representation is

\[
V_s(t),\; Z_s(\omega,V,t)
\quad\longrightarrow\quad
Z_c(\omega,V,t)+Z_b(\omega,V,t)
\quad\longrightarrow\quad
i_b(t),\;J(\mathbf r,t),\;E(\mathbf r,t).
\]

The source is not merely a nominal voltage. It is a Thevenin or Norton source with available current, stored energy, waveform, repetition, and fault persistence. The transfer mechanism includes accessibility, two simultaneous contact points, conductive paths, protective-earth topology, arcing, moisture, contact pressure, and contact duration. The biological target must be named: cutaneous receptors, flexor muscles, respiratory muscles, myocardium, neural tissue, or local tissue exposed to Joule heating.

Useful injury descriptors include

\[
Q=\int i(t)\,dt,
\qquad
W_b=\int_0^T v_b(t)i_b(t)\,dt,
\qquad
p(\mathbf r,t)=\mathbf J\cdot \mathbf E,
\]

but none is a universal scalar “dose.” Excitation is waveform- and timing-sensitive; heating depends on spatial current density and thermal transport; fibrillation depends on current path, duration, cardiac phase, and susceptibility. IEC 60479 therefore uses endpoint-specific time/current information rather than a single energy threshold. [IEC 60479-1:2018](https://assets.vde-verlag.de/iec-normen/preview-pdf/info_iec60479-1%7Bed1.0%7Den.pdf)

### 1.2 IEC 62368-1 overlay

The standard’s informative logic places a safeguard between the source and the body:

\[
\boxed{S}\;\longrightarrow\;\boxed{G}\;\longrightarrow\;\boxed{B},
\]

where (G) reduces the likelihood that painful or injurious energy reaches the body. Class 1, 2, and 3 describe the source’s possible effects, while required safeguards depend on the person class and on normal, abnormal, and single-fault conditions. The standard’s scope is AV/ICT equipment rated not more than (600\ \mathrm{V}); the logic is broadly instructive, but its numerical requirements are not automatically transferable to medical, industrial-control, power-conversion, or installation standards. [IEC 62368-1:2023, Scope](https://webstore.iec.ch/en/iec_catalog/product/preview/?id=L3B1Yi9wZGYvcHJldmlldy9pbmZvX2llYzYyMzY4LTF7ZWQ0LjB9Yi5wZGY%3D)

Use the following teaching interpretation, then return to the licensed normative tables:

| Source class | Physiological meaning in the IEC introduction | Design question |
|---|---|---|
| Class 1 / ES1 | Detectable but not painful | Is it still ES1 in abnormal and specified single-fault states? |
| Class 2 / ES2 | Painful but not injurious | Who can access it, and what safeguard or instruction is allowed for that person? |
| Class 3 / ES3 | Capable of injury | What independent or reinforced protection prevents transfer? |

Do not equate “extra-low voltage,” “limited current,” or “low stored energy” with an automatic ES classification. Classification uses the applicable waveform, duration, source impedance, operating state, and prescribed measurement network.

### 1.3 Hazard taxonomy

Ask students to separate endpoints before calculating:

- **Perception:** activation of sensory afferents.
- **Pain and involuntary reaction:** stimulation sufficient to cause painful contraction or a fall/startle event.
- **Let-go failure:** tetanic flexor contraction prevents voluntary release; it is an escape endpoint, not a lethality threshold.
- **Respiratory interference:** sustained contraction or neural effects impair breathing.
- **Ventricular fibrillation:** disorganized cardiac activation; probability rises with relevant current, time, and thoracic path.
- **Thermal injury:** local (J^2/\sigma) heating, contact burns, arcs, or deep tissue damage.
- **Secondary injury:** fall, collision, ignition, or loss of control.

The endpoint distinction is essential: the same waveform may be below a fibrillation boundary yet produce a violent startle, or may deliver locally destructive current density without large whole-body energy.

## Worked example: unplugged (400\ \mathrm{V}) DC link

Given (C=470\ \mu\mathrm F), the initially stored energy is

\[
E_0=\frac12CV_0^2
=\frac12(470\times10^{-6})(400)^2
=37.6\ \mathrm J.
\]

This calculation establishes an available-energy scale, not the energy absorbed by a person. The hazard model must add capacitor ESR, series resistance, lead inductance, contact state, body path, residual voltage versus time, and accessibility. The class cannot be assigned from (37.6\ \mathrm J) alone.

## Active exercise

Teams receive a block diagram containing AC mains, an isolated (24\ \mathrm{V}) rail, a (400\ \mathrm{V}) DC link, a supercapacitor backup rail, a metal enclosure, user connectors, and a service panel.

For each source they must produce one line:

\[
(S,\;\text{state},\;T,\;B,\;\text{endpoint},\;G,\;\text{verification}).
\]

The scoring rule awards no credit for “high voltage” without a transfer path or biological endpoint.

## Visual specifications

### Figure 1A — Three-block model with IEC safeguard locations

- **Layout:** two horizontal rows, identical source and body blocks aligned vertically.
- **Top row:** red block “Energy source (S: V_s(t), Z_s, E_{stored})” → amber block “Transfer (T: contact, path, duration)” → anatomical outline with highlighted hand–thorax path.
- **Bottom row:** same source → blue block “Safeguard (G)” → unhighlighted body.
- **Overlay callouts:** (1) source attenuation/current limiting, (2) diversion to protective earth, (3) automatic disconnection, (4) insulation/enclosure envelope. Draw dotted leader lines at their physical insertion points.
- **IEC inset:** a three-row strip: Class 1 “detectable/not painful,” Class 2 “painful/not injurious,” Class 3 “injury.” Include the note “Summary of informative introduction; use normative tables for classification.”
- **Do not depict:** a single voltage threshold or a claim that one safeguard is sufficient in every fault state.

### Figure 1B — Energy-state fault tree

- Root: “Can energy reach a body part?”
- Branches: accessible conductor; conductive contamination; insulation failure; stored charge after disconnect; protective-earth discontinuity; two-point contact.
- Terminal nodes show the measurable quantity: touch voltage/current, discharge time, insulation withstand, leakage/touch current, or trip time.

## Five-minute retrieval check

1. Why is (E_0=\tfrac12CV^2) necessary but insufficient for shock classification?
2. Name the three blocks for a wet-hand contact with a damaged mains cord.
3. Distinguish a source class from a safeguard performance claim.

---

# Session 2 — Electrophysiological Boundaries: Lapicque, Dalziel, and Skin Impedance

## Purpose

Connect macroscopic shock thresholds to membrane charging, voluntary escape, frequency sensitivity, and the nonlinear contact/body network.

## 60-minute run of show

| Time | Topic | Method |
|---:|---|---|
| 0–10 min | Excitable membrane as a leaky integrator | Differential-equation derivation |
| 10–22 min | Weiss–Lapicque strength–duration law | Comparison of empirical and exponential models |
| 22–36 min | Dalziel: perception, let-go, frequency, and limits of inference | Primary-data critique |
| 36–48 min | Skin/contact and internal tissue impedance | Equivalent circuits and Bode plots |
| 48–57 min | Parameter-sensitivity exercise | Small-group calculation |
| 57–60 min | Exit question | One-minute paper |

## Core content

### 2.1 Membrane (RC) derivation

Treat a local excitable membrane as (R_m\parallel C_m), with a coupling factor (k) mapping applied current to effective transmembrane drive:

\[
C_m\frac{dv_m}{dt}+\frac{v_m}{R_m}=kI(t),
\qquad
\tau_m=R_mC_m.
\]

For a rectangular current pulse (I(t)=I_0) on (0<t<T), with (v_m(0)=0),

\[
v_m(t)=kR_mI_0\left(1-e^{-t/\tau_m}\right).
\]

If excitation occurs at (v_m(T)=V_{th}), then

\[
I_{th}(T)=\frac{V_{th}}{kR_m\left(1-e^{-T/\tau_m}\right)}
=\frac{I_{rh}}{1-e^{-T/\tau_m}},
\qquad
I_{rh}\equiv\frac{V_{th}}{kR_m}.
\]

The asymptotes expose the physics:

\[
T\gg\tau_m:\quad I_{th}\rightarrow I_{rh},
\]

\[
T\ll\tau_m:\quad I_{th}\approx I_{rh}\frac{\tau_m}{T},
\quad
Q_{th}=I_{th}T\approx I_{rh}\tau_m.
\]

For this exponential model, setting (I_{th}=2I_{rh}) gives

\[
T_c=\tau_m\ln 2.
\]

This is the (RC)-model chronaxie. It should not be silently equated with every empirical chronaxie because electrode geometry, nonlinear ion channels, accommodation, extracellular stimulation, and tissue heterogeneity violate the one-pole model.

### 2.2 Weiss–Lapicque form

Weiss expressed threshold charge as approximately linear in pulse duration:

\[
Q_{th}=aT+b.
\]

Since (Q_{th}=I_{th}T),

\[
I_{th}=a+\frac{b}{T}
=I_{rh}\left(1+\frac{T_c}{T}\right).
\]

At (T=T_c), (I_{th}=2I_{rh}), which is Lapicque’s operational definition of chronaxie. A modern open discussion of the historical derivation and definition is provided by the American Physiological Society. [Kladnik et al., 2014](https://pmc.ncbi.nlm.nih.gov/articles/PMC4154267/)

The empirical hyperbola and the leaky-(RC) exponential agree in limiting behavior but not at every duration:

\[
\frac{I_{th}}{I_{rh}}
=1+\frac{T_c}{T}
\quad\text{versus}\quad
\frac{I_{th}}{I_{rh}}
=\frac{1}{1-e^{-T/\tau_m}}.
\]

That distinction is an excellent graduate-level modeling lesson: a fitted strength–duration curve is a boundary model, not a complete ion-channel mechanism. Modern analytical work likewise shows that classical Lapicque/Weiss predictions can diverge from detailed extracellular-stimulation models at short durations. [Boinagrov et al., *Journal of Neurophysiology*, 2010](https://pmc.ncbi.nlm.nih.gov/articles/PMC2957463/)

### 2.3 Dalziel’s human data and frequency sensitivity

Use historically precise language:

- Dalziel’s early program investigated **conducted contact current**, not general exposure to a radiated high-frequency electromagnetic field.
- “Let-go current” is the maximum current at which a subject can still release an energized conductor under the experimental protocol. It is not a no-effect limit and not a fibrillation threshold.
- Dalziel and colleagues found greatest neuromuscular sensitivity in the ordinary power-frequency region; the current required for perception or let-go generally increases as frequency rises sufficiently above that region. A contemporary 1941 account summarizes that subjects were most sensitive at usual power frequencies. [Dalziel and Lagen, “Muscular Paralysis Caused by Electric Current,” *Electronics*, 1941 scan](https://www.worldradiohistory.com/Archive-Electronics/40s/Electronics-1941-03.pdf)
- Dalziel and Lee later reported lower-tail let-go values of approximately (9\ \mathrm{mA}) for men and (6\ \mathrm{mA}) for women at commercial frequency, based on the current (99.5\%\) could release under the reported protocol; these are population/statistical findings, not universal individual constants. [Dalziel and Lee, 1968 bibliographic record and abstract reproduction](https://pdfcoffee.com/dalziel-reevaluation-of-lethal-electrical-currents-pdf-free.html)
- The foundational frequency paper is C. F. Dalziel, E. Ogden, and C. E. Abbott, “Effect of Frequency on Let-Go Currents,” *Transactions of the AIEE*, vol. 62, 1943. The U.S. Bureau of Mines/CDC historical review lists this paper and distinguishes it from Dalziel’s waveform, impulse, perception, and fibrillation work. [CDC archival report bibliography](https://stacks.cdc.gov/view/cdc/234772/cdc_234772_DS1.pdf)

**Interpretive correction:** “less neuromuscular sensitivity at high frequency” does not mean “high frequency is safe.” At higher frequencies, contact impedance changes, current paths and source coupling differ, and thermal injury can dominate as stimulation efficiency falls. IEC 60479-2 specifically covers sinusoidal current above (100\ \mathrm{Hz}), extension methods up to (150\ \mathrm{kHz}), and impulses including capacitor discharges. [IEC 60479-2:2019 scope](https://webstore.iec.ch/en/publication/63392)

### 2.4 Skin and internal impedance

A useful first teaching model for two contacts is

\[
Z_b(\omega)=Z_{c1}(\omega)+R_{int}+Z_{c2}(\omega),
\]

with

\[
Z_{ci}(\omega)=R_{e,i}+\left(\frac{1}{R_{sc,i}}+j\omega C_{sc,i}\right)^{-1}.
\]

Here (R_{sc}parallel C_{sc}) represents stratum-corneum polarization and (R_e) includes electrode/electrolyte or local series contributions; (R_{int}) is the more conductive internal path. The magnitude of the parallel branch is

\[
\left|Z_{sc}\right|
=\frac{R_{sc}}{\sqrt{1+(\omega R_{sc}C_{sc})^2}},
\]

with corner frequency

\[
f_c=\frac{1}{2\pi R_{sc}C_{sc}}.
\]

Thus increasing frequency bypasses part of the high DC skin resistance through capacitance, even while membrane excitation becomes less efficient at sufficiently high frequency. The two effects act in opposite directions and must not be collapsed into a slogan.

The stratum corneum dominates much of skin impedance; common models use a series resistance with a parallel skin (RC), while constant-phase elements often fit distributed biological impedance better than a single ideal capacitor. [Kalia et al., 2021 review](https://pmc.ncbi.nlm.nih.gov/articles/PMC8687402/) [Yamamoto et al., 2021 review](https://pmc.ncbi.nlm.nih.gov/articles/PMC8604566/)

For a constant-phase element,

\[
Z_{CPE}=\frac{1}{Q(j\omega)^\alpha},
\qquad 0<\alpha\le 1,
\]

where (\alpha=1) reduces to an ideal capacitor. Use this model when the measured phase and magnitude show distributed relaxation; do not add parameters unless the data can identify them.

### 2.5 Nonlinearity and uncertainty

The fixed “(1\ \mathrm{k\Omega}) person” is a scenario-specific simplification, not a biological constant. At minimum, analyze:

\[
Z_b=Z_b(V,\omega,T,A,p,h,\text{path},\text{person}),
\]

where (A) is contact area, (p) pressure, and (h) hydration. IEC 60479-1 explicitly identifies these dependencies and notes that the voltage–current relationship is nonlinear. [IEC 60479-1:2018](https://assets.vde-verlag.de/iec-normen/preview-pdf/info_iec60479-1%7Bed1.0%7Den.pdf)

## Active exercise

Given (R_{sc}=100\ \mathrm{k\Omega}), (C_{sc}=20\ \mathrm{nF}), (R_{int}=1\ \mathrm{k\Omega}), and two identical contacts:

1. Calculate (f_c).
2. Calculate (|Z_b|) at (50\ \mathrm{Hz}), (1\ \mathrm{kHz}), and (10\ \mathrm{kHz}).
3. Repeat with (R_{sc}=10\ \mathrm{k\Omega}) as a wet-contact sensitivity case.
4. Explain why the resulting current ratios still do not predict let-go without a frequency-dependent excitation boundary.

The numbers are deliberately pedagogical, not normative body-impedance values.

## Visual specifications

### Figure 2A — Strength–duration comparison

- **Axes:** log pulse duration (T/\tau_m) from (10^{-2}) to (10^2); linear or log normalized current (I_{th}/I_{rh}).
- **Curves:** solid exponential-(RC), dashed Weiss–Lapicque; label long-duration rheobase asymptote and short-duration constant-charge regime.
- **Annotations:** mark (I=2I_{rh}); show (T_c=\tau_m\ln2) for the exponential model and (T=T_c) for the empirical law.
- **Inset:** (R_m\parallel C_m) with threshold comparator (v_m\ge V_{th}).

### Figure 2B — Dalziel let-go threshold versus frequency

- **Source requirement:** digitize the original plotted points from Dalziel, Ogden, and Abbott (1943) or from a licensed faithful reproduction; do not fabricate a smooth analytic law.
- **Axes:** logarithmic frequency in hertz; let-go current in mA. Preserve whether the original ordinate is mean, percentile, or individual data.
- **Layers:** original observations as markers; any interpolation as a thin dashed line; a vertical shaded band at (50)–(60\ \mathrm{Hz}); optional modern IEC frequency-factor curve in a separate panel, never merged as if it were Dalziel data.
- **Caption language:** “Conducted-current let-go endpoint under the reported protocol; not an RF field-exposure limit and not a fibrillation threshold.”
- **Accessibility:** use shape as well as color to distinguish sex/population series if reproduced.

### Figure 2C — Skin versus internal-tissue impedance

- **Left schematic:** contact 1 (R_e+(R_{sc}\parallel C_{sc})), series (R_{int}), contact 2 (R_e+(R_{sc}\parallel C_{sc})).
- **Right schematic:** a ladder or Cole/CPE model, labeled “better fit, greater identification burden.”
- **Below:** Bode magnitude and phase curves showing high low-frequency skin impedance, transition near (f_c), and the internal-resistance floor.
- **State overlays:** dry/small-area, wet/large-area, and compromised-skin cases as uncertainty bands, not exact universal traces.

---

# Session 3 — Transient Dynamics and Capacitor Discharge

## Purpose

Derive how stored electrostatic energy becomes a current pulse, show how source and tissue time constants interact, and replace joule-only reasoning with a coupled transient model.

## 60-minute run of show

| Time | Topic | Method |
|---:|---|---|
| 0–10 min | Derivation of (E=\tfrac12CV^2) | Board derivation |
| 10–22 min | First-order discharge and energy partition | Circuit derivation |
| 22–38 min | Tissue-filtered exponential pulse | Coupled ODE derivation |
| 38–48 min | Nonidealities: ESR, inductance, arcing, voltage-dependent skin | Model audit |
| 48–57 min | Design calculation: bleeder and fault cases | Paired problem |
| 57–60 min | Concept check | Rank three capacitors |

## Core content

### 3.1 Stored energy derivation

For a capacitor, (q=CV) and incremental work is (dW=V\,dq). Therefore

\[
W=\int_0^Q \frac{q}{C}\,dq
=\frac{Q^2}{2C}
=\frac12CV^2.
\]

The quadratic voltage dependence is the key design insight:

\[
\frac{\partial W}{\partial V}=CV=Q,
\qquad
\frac{\partial W}{\partial C}=\frac12V^2.
\]

A (10\%\) voltage increase raises energy by (21\%\), assuming (C) is unchanged:

\[
\frac{W(1.1V)}{W(V)}=(1.1)^2=1.21.
\]

### 3.2 Simple discharge

For capacitor (C) initially at (V_0), discharging through total series resistance

\[
R_\Sigma=R_s+R_c+R_b,
\qquad
\tau_s=R_\Sigma C,
\]

Kirchhoff’s law gives

\[
R_\Sigma i+\frac{q}{C}=0,
\qquad i=-\frac{dq}{dt},
\]

so

\[
v_C(t)=V_0e^{-t/\tau_s},
\qquad
i(t)=\frac{V_0}{R_\Sigma}e^{-t/\tau_s}.
\]

The charge delivered by time (T) is

\[
Q(T)=\int_0^T i(t)\,dt
=CV_0\left(1-e^{-T/\tau_s}\right),
\]

and the initial stored energy is dissipated among the series resistances. If they are constant and linear,

\[
W_k=\int_0^\infty i^2(t)R_k\,dt
=\frac{R_k}{R_\Sigma}\frac12CV_0^2.
\]

Hence the idealized body share is

\[
W_b=\frac{R_b}{R_\Sigma}\frac12CV_0^2.
\]

This partition law fails when impedance varies with voltage, time, frequency, heating, contact breakdown, or arc formation; then solve the nonlinear network numerically.

### 3.3 Coupling discharge to tissue excitation

Let the discharge current be

\[
I(t)=I_0e^{-t/\tau_s},
\qquad I_0=\frac{V_0}{R_\Sigma},
\]

and drive the leaky membrane model

\[
C_m\frac{dv_m}{dt}+\frac{v_m}{R_m}=kI_0e^{-t/\tau_s}.
\]

With (v_m(0)=0) and (\tau_s\ne\tau_m), convolution gives

\[
v_m(t)=kR_mI_0
\frac{\tau_s}{\tau_s-\tau_m}
\left(e^{-t/\tau_s}-e^{-t/\tau_m}\right).
\]

The peak occurs when (dv_m/dt=0):

\[
t_{pk}=\frac{\tau_s\tau_m}{\tau_s-\tau_m}
\ln\left(\frac{\tau_s}{\tau_m}\right).
\]

For matched time constants, take the limit (\tau_s\rightarrow\tau_m=\tau):

\[
v_m(t)=kR_mI_0\frac{t}{\tau}e^{-t/\tau},
\qquad
t_{pk}=\tau.
\]

This derivation explains why neither peak current nor total energy alone predicts excitation:

- If (\tau_s\ll\tau_m), current is large but brief; the membrane integrates only limited charge before the pulse vanishes.
- If (\tau_s\sim\tau_m), coupling to the one-pole membrane response is efficient.
- If (\tau_s\gg\tau_m), the membrane follows the slowly decaying drive and the event approaches a quasi-steady exposure, increasing the relevance of sustained contraction and cardiac timing.

The biological system is not literally one (RC) pole, but this closed-form solution makes the source–tissue timescale interaction explicit.

### 3.4 Why equal joules are not equal hazards

Consider two capacitors with the same stored energy (E_0):

\[
C_1V_1^2=C_2V_2^2.
\]

They can still differ in initial current,

\[
I_{0i}=\frac{V_i}{R_{\Sigma i}},
\]

duration,

\[
\tau_{si}=R_{\Sigma i}C_i,
\]

charge,

\[
Q_i=C_iV_i=\frac{2E_0}{V_i},
\]

and tissue-filtered peak (v_{m,pk}). A high-voltage/small-capacitance source can produce high initial current and local breakdown with relatively small charge; a lower-voltage/larger-capacitance source of equal energy transfers more charge over a different timescale. “Joules” is a source descriptor, not a complete injury metric.

IEC 60479-2 covers impulses from capacitor discharge over specified impulse-duration ranges; it should be consulted rather than extending steady-state current boundaries into the millisecond domain by intuition. [IEC 60479-2:2019](https://webstore.iec.ch/en/publication/63392)

### 3.5 Bleeder design with tolerance and fault analysis

For a passive bleeder (R_d) across a capacitor, the residual voltage after disconnect is

\[
V(t)=V_0e^{-t/(R_dC)}.
\]

To reach (V_{safe}) by (t_d),

\[
R_d\le -\frac{t_d}{C\ln(V_{safe}/V_0)}.
\]

Steady dissipation while energized is

\[
P_d=\frac{V_0^2}{R_d}.
\]

The engineering problem is multi-constraint:

\[
R_{min,thermal}\le R_d\le R_{max,discharge}.
\]

Then evaluate capacitor tolerance, resistor tolerance, maximum operating voltage, minimum ambient temperature if relevant, dielectric absorption/rebound, series/parallel resistor voltage ratings, creepage/clearance, open-circuit failure, and the measurement loading of the verification instrument. A single bleeder may be a functional discharge means but not an adequate independent safeguard if its open failure leaves an injurious source accessible.

## Active exercise

A (470\ \mu\mathrm F) capacitor is charged to (400\ \mathrm V). The design target is (60\ \mathrm V) after (2\ \mathrm s).

1. Calculate the maximum ideal (R_d).
2. Calculate initial bleeder current and steady energized power.
3. Recalculate worst-case discharge with (C=+20\%\) and (R_d=+5\%\).
4. Specify a redundant architecture that remains protective after one open resistor.
5. State why the numerical target is a design example rather than a declaration of compliance.

## Visual specifications

### Figure 3A — Energy landscape of a capacitor

- Plot (W(V)=\tfrac12CV^2) for three capacitances on common axes.
- Add tangent slope (dW/dV=CV) at one point.
- Mark equal-energy points for a high-(V)/low-(C) and low-(V)/high-(C) pair; annotate their unequal charge (Q=2W/V).

### Figure 3B — Coupled source and tissue time constants

- **Top panel:** capacitor, (R_s), nonlinear contact/body block, and membrane (R_m\parallel C_m).
- **Middle panel:** normalized current (I/I_0=e^{-t/\tau_s}) for (\tau_s/\tau_m=0.1,1,10).
- **Bottom panel:** corresponding normalized (v_m(t)), with peak markers and (V_{th}) line.
- Use the same time axis normalized to (\tau_m); label the matched case.

### Figure 3C — Equal energy, unequal waveforms

- Two capacitor/source schematics with equal (\tfrac12CV^2).
- Adjacent plots: voltage, current, cumulative charge, cumulative body energy, and tissue-filtered response.
- Caption: “Illustrative linear model; contact breakdown and nonlinear body impedance can reorder results.”

### Figure 3D — Residual-voltage verification

- Semilog plot of (V(t)) with nominal, tolerance worst-case, and single-open-fault traces.
- Horizontal target line and vertical required-time line.
- Draw the measurement point and instrument input impedance on the circuit inset.

---

# Session 4 — Safeguard Theory and Design: Attenuate, Divert, Disconnect, Envelope

## Purpose

Turn the biophysical model into a verifiable architecture and show why safeguard independence, fault assumptions, and test observability matter as much as nominal component values.

> **Terminology note.** “Attenuate, Divert, Disconnect, Envelope” is the organizing design taxonomy for this module. It is not presented as four named IEC 62368-1 safeguard categories. IEC terminology includes equipment, installation, personal, behavioral, and instructional safeguards, with basic, supplementary, double, and reinforced concepts described in the standard’s framework. Use the applicable edition’s exact definitions in conformity work. [IEC 62368-1:2023 preview](https://webstore.iec.ch/en/iec_catalog/product/preview/?id=L3B1Yi9wZGYvcHJldmlldy9pbmZvX2llYzYyMzY4LTF7ZWQ0LjB9Yi5wZGY%3D)

## 60-minute run of show

| Time | Topic | Method |
|---:|---|---|
| 0–10 min | From hazard model to safety function | Architecture mapping |
| 10–28 min | Four safeguard functions and governing equations | Technical lecture |
| 28–40 min | Independence, common cause, and single-fault reasoning | Fault-tree critique |
| 40–54 min | Capstone design review | Team whiteboard defense |
| 54–60 min | Individual assessment and synthesis | Short written response |

## Core content

### 4.1 Attenuate

Reduce the source magnitude, available current, stored energy, or transfer duration before exposure.

Examples: series impedance, current limiting, reduced capacitance, lower operating voltage, slew control, galvanic isolation with limited secondary energy, and passive discharge.

For a Thevenin source,

\[
I_b(\omega)=\frac{V_{th}(\omega)}{Z_s(\omega)+Z_c(\omega)+Z_b(\omega)}.
\]

A limiting resistor must satisfy shock/current constraints and its own fault-energy constraints:

\[
R_{lim}\ge \frac{V_{max}}{I_{allow}}-|Z_b|_{assumed},
\]

but the assumption must be conservative for the applicable measurement network, waveform, and fault state. Check component voltage rating, pulse energy, short/open failure, contamination, and bypass paths. Two series resistors may improve open/short fault coverage only if spacing and common-cause failure are also controlled.

### 4.2 Divert

Provide a lower-impedance path that carries fault or transient current away from the body and creates conditions for protective action.

Examples: protective bonding, equipotential bonding, shields, surge protective paths, Y-capacitor topology within permitted touch-current constraints, and controlled return paths.

For a fault current (I_f) split between protective path (Z_p) and a body path (Z_b),

\[
I_b=I_f\frac{Z_p}{Z_p+Z_b}
\]

for the simple parallel case. Making (Z_p\ll Z_b) reduces body current, but the protective conductor voltage rise is

\[
V_{touch}=I_fZ_p,
\]

so bonding impedance and clearing time remain safety variables. Diversion without disconnection can leave a sustained fault and thermal/fire hazard.

### 4.3 Disconnect

Detect a hazardous state and interrupt the source rapidly enough that the current–time trajectory remains within the applicable boundary.

An abstract requirement is

\[
\int_0^{t_{trip}} \Phi[i_b(t),t,\text{path},f],dt
<\text{endpoint criterion},
\]

where (\Phi) is endpoint-specific rather than universally (i^2t). For conductor heating, (I^2t) can be useful; for tissue excitation or fibrillation, use the relevant standard’s current–time/frequency treatment.

The total clearing time is

\[
t_{clear}=t_{sense}+t_{logic}+t_{actuate}+t_{arc},
\]

and residual stored energy after opening must still be controlled. Analyze sensor blindness, welded contacts, loss of auxiliary power, software/common-clock failure, nuisance-trip pressure, and periodic proof testing. A GFCI/RCD detects imbalance; it does not protect against every line-to-neutral or isolated two-wire body contact.

### 4.4 Envelope

Prevent access or maintain separation through insulation, enclosure, spacing, interlocks, guards, and restricted service access.

An envelope is a system boundary, not just a material property. Its evidence set can include:

- electric-strength/withstand tests;
- clearance and creepage under overvoltage, pollution, altitude, and material group assumptions;
- mechanical strength and probe accessibility;
- thermal aging, humidity, contamination, and chemical compatibility;
- production tolerances and assembly damage;
- interlock defeat and service-state analysis.

“Double” or “reinforced” protection is not established by drawing two rectangles. Independence can be defeated by a shared connector, contaminant path, fastener, overvoltage, thermal event, or manufacturing step.

### 4.5 Mapping functions to the three-block model

| Function | Acts primarily on | State variable reduced | Typical verification |
|---|---|---|---|
| Attenuate | Source or series path | (V), (I), (C), (E), (dv/dt) | worst-case waveform, component fault, discharge test |
| Divert | Transfer network | body-path current or touch voltage | bond impedance, touch current, surge/fault current |
| Disconnect | Source persistence | duration and cumulative exposure | trip threshold/time, fault insertion, residual voltage |
| Envelope | Accessibility/path existence | contact probability and separation | probes, spacing, withstand, mechanical/environmental tests |

The strongest designs often combine unlike mechanisms because their failure causes are less correlated: for example, an insulating enclosure (envelope), series current limiting (attenuate), protective bonding (divert), and automatic trip (disconnect). More mechanisms do not automatically mean more safety; independence and verified coverage of the same hazardous states are the criteria.

### 4.6 Safeguard independence and reliability

For two statistically independent safeguards with dangerous failure probabilities (P_1) and (P_2),

\[
P_{both}=P_1P_2.
\]

But shared stress or design dependency adds common-cause probability:

\[
P_{haz}\approx P_{CCF}+(1-P_{CCF})P_1P_2.
\]

This simple expression is not a compliance formula; it demonstrates why a common connector, power rail, firmware state, thermal environment, or contamination path can dominate nominal redundancy.

Use a safeguard claim–evidence table:

| Hazardous state | Basic safeguard | Single fault applied | Remaining safeguard | Pass observable |
|---|---|---|---|---|
| Charged DC link after unplug | Bleeder network | One branch open | Locked internal envelope | Residual voltage and probe inaccessibility |
| Mains-to-chassis insulation failure | Basic insulation | Dielectric breakdown | Protective bond + disconnect | Touch voltage and clearing time |
| User connector short to hazardous rail | Separation/current limit | Limiter short | Connector envelope or second limiter | Prescribed touch-current measurement |

### 4.7 Capstone design review

**Scenario:** A benchtop experimental instrument contains (230\ \mathrm{V_{rms}}) mains, a (400\ \mathrm{V}), (470\ \mu\mathrm F) DC link, a metal enclosure, a user-accessible BNC connected through a programmable front end, and a service door. Cooling fans can draw conductive dust inward. The controller can remove gate drive but cannot de-energize the upstream rectifier.

Teams must present:

1. Source inventory and provisional energy classes under normal, abnormal, and single-fault conditions.
2. At least two distinct transfer paths to a hand–hand or hand–foot body path.
3. A four-function safeguard architecture.
4. A residual-voltage calculation with tolerances.
5. One common-cause failure that defeats apparently redundant safeguards.
6. A verification matrix naming stimulus, instrument, observable, acceptance source, and uncertainty.

The instructor challenges each team with one fault: protective-earth open, bleeder open, fan-stall temperature rise, conductive contamination, interlock defeat, BNC shield miswire, or loss of controller power.

## Visual specifications

### Figure 4A — Four-function safeguard architecture

- Center: red hazardous source.
- Four radial blue mechanisms: Attenuate (resistor/current limiter), Divert (bond/earth), Disconnect (sensor–logic–contactor chain), Envelope (double-wall enclosure).
- Each arm ends at the variable it controls: magnitude, path, duration, or access.
- Outer ring: “normal / abnormal / single fault / service.”
- Dashed red arcs show common-cause links: shared auxiliary power, shared connector, moisture/contamination, thermal overstress.

### Figure 4B — Trip-time overlay

- Plot body current versus time on log–log axes.
- Show an illustrative fault trajectory, detection point, opening interval, arc interval, and post-open capacitor tail.
- Overlay the applicable licensed IEC 60479 boundary only if reproduction is permitted; otherwise show a blank “standard endpoint boundary” placeholder with a citation.
- Avoid labeling a generic curve “safe/unsafe”; use “below/above the selected endpoint boundary under stated path and waveform assumptions.”

### Figure 4C — Safeguard claim–evidence matrix

- Rows: hazardous states; columns: normal, abnormal, fault 1, fault 2/service.
- Cells contain safeguard IDs and evidence IDs; red cells indicate uncovered states.
- Side bar maps each safeguard to attenuation, diversion, disconnection, or envelope.

### Figure 4D — Common-cause fault tree

- Top event: “Injurious energy reaches user.”
- AND gate: “hazardous source present” + “transfer path exists” + “safeguards ineffective.”
- Expand safeguard failure into independent failures plus common-cause branches.
- Use explicit basic events: resistor short, bond open, contact weld, insulation contamination, enclosure removed, verification interval exceeded.

---

# Assessment package

## Formative checks

- Session 1: correctly instantiate (S\rightarrow T\rightarrow B).
- Session 2: distinguish rheobase, chronaxie, perception, let-go, and fibrillation.
- Session 3: compute (E_0), (I_0), (\tau_s), (Q(T)), (W_b), and (v_m(t)) while stating model limitations.
- Session 4: defend safeguard independence and specify measurable pass criteria.

## Summative prompt (20 points)

A (1.0\ \mu\mathrm F) capacitor charged to (1.5\ \mathrm{kV}) is accessible only after a service cover is removed. The discharge path comprises (R_s=2\ \mathrm{k\Omega}) plus a scenario body resistance (R_b=1\ \mathrm{k\Omega}). For the pedagogical membrane model, (\tau_m=1\ \mathrm{ms}) and coupling is left as (kR_m).

1. Calculate (E_0), (I_0), (\tau_s), total charge, and linear-model body energy. (6)
2. Derive (v_m(t)/(kR_m)) and find (t_{pk}). (5)
3. Explain why the calculation cannot establish a human fibrillation probability. (3)
4. Propose one safeguard from each of the four functional families. (4)
5. Identify two common-cause or single-fault challenges. (2)

### Rubric

- **Model construction (25%)** — correct circuit and biological state variables.
- **Mathematics (30%)** — dimensional consistency, derivation, and limiting cases.
- **Standards reasoning (20%)** — uses endpoint- and condition-specific limits; avoids declaring compliance from simplified calculations.
- **Safeguard architecture (20%)** — diversity, independence, and verifiable claims.
- **Technical communication (5%)** — assumptions and uncertainty are explicit.

# Recommended reading

## Seminal electrophysiology and human shock work

1. L. Lapicque, “Définition expérimentale de l’excitabilité,” *Comptes Rendus de la Société de Biologie*, vol. 77, 1909, pp. 280–283. Seminal operational definitions of rheobase and chronaxie. A modern historical discussion confirms the 1909 origin and definition. [Irnich, 2010](https://onlinelibrary.wiley.com/doi/full/10.1111/j.1540-8159.2009.02666.x)
2. G. Weiss, “Sur la possibilité de rendre comparables entre eux les appareils servant à l’excitation électrique,” *Archives Italiennes de Biologie*, 1901. Foundation of the approximately linear threshold-charge relation.
3. C. F. Dalziel and J. B. Lagen, “Effects of Electric Current on Man,” *Electrical Engineering*, vol. 60, 1941, pp. 63–66. Note: the frequently cited title is associated with 1941, not 1953; Dalziel’s 1953 paper was “A Study of the Hazards of Impulse Current.” The CDC archival bibliography lists both separately. [CDC archival report](https://stacks.cdc.gov/view/cdc/234772/cdc_234772_DS1.pdf)
4. C. F. Dalziel, E. Ogden, and C. E. Abbott, “Effect of Frequency on Let-Go Currents,” *Transactions of the AIEE*, vol. 62, 1943.
5. C. F. Dalziel, “Effects of Electric Shock on Man,” *IRE Transactions on Medical Electronics*, PGME-5, 1956, pp. 44–62.
6. C. F. Dalziel and W. R. Lee, “Reevaluation of Lethal Electric Currents,” *IEEE Transactions on Industry and General Applications*, vol. IGA-4, no. 5, 1968, pp. 467–476.
7. W. B. Kouwenhoven et al., “AC Shocks of Varying Parameters Affecting the Heart,” *Transactions of the AIEE*, 1959. Historical cardiac-shock evidence; interpret animal-to-human extrapolation cautiously.

## Modern biophysics and impedance

8. D. Boinagrov, J. Loudin, and D. Palanker, “Strength–Duration Relationship for Extracellular Neural Stimulation: Numerical and Analytical Models,” *Journal of Neurophysiology*, vol. 104, 2010, pp. 2236–2248. [Open full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC2957463/)
9. N. Kladnik et al., “Easy Method to Examine Single Nerve Fiber Excitability and Conduction Parameters,” *Advances in Physiology Education*, vol. 38, 2014. Useful account of Weiss–Lapicque definitions. [Open full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC4154267/)
10. “Various Skin Impedance Models Based on Physiological Stratification,” 2021. Comparison of (RC), layered, Cole, and CPE representations. [Open full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC8687402/)
11. “Electrical Aspects of Skin as a Pathway to Engineering Skin Devices,” 2021. Review of stratum-corneum and tissue electrical behavior. [Open full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC8604566/)
12. S. Grimnes and Ø. G. Martinsen, *Bioimpedance and Bioelectricity Basics*, 3rd ed., Academic Press, 2015.

## Standards and safety engineering

13. IEC 62368-1:2023, *Audio/video, information and communication technology equipment — Part 1: Safety requirements*, Edition 4.0. [IEC preview](https://webstore.iec.ch/en/iec_catalog/product/preview/?id=L3B1Yi9wZGYvcHJldmlldy9pbmZvX2llYzYyMzY4LTF7ZWQ0LjB9Yi5wZGY%3D)
14. IEC TR 62368-2, *Explanatory information related to IEC 62368-1*. Use the edition paired with the governing product standard.
15. IEC 60479-1:2018, *Effects of current on human beings and livestock — Part 1: General aspects*. [IEC/VDE preview](https://assets.vde-verlag.de/iec-normen/preview-pdf/info_iec60479-1%7Bed1.0%7Den.pdf)
16. IEC 60479-2:2019, *Effects of current on human beings and livestock — Part 2: Special aspects*. Includes frequency extension and capacitor-discharge impulses. [IEC record](https://webstore.iec.ch/en/publication/63392)
17. IEC 61140, *Protection against electric shock — Common aspects for installation and equipment*.
18. Relevant product-family standards, installation rules, and local regulatory adoptions for the actual equipment. IEC 62368-1 must not be used outside its scope merely because its hazard logic is convenient.

# Instructor notes on historical and epistemic rigor

1. **Correct the requested citation:** Dalziel’s “Effect(s) of Electric Current on Man” is a 1941 publication; 1953 corresponds to “A Study of the Hazards of Impulse Current.” Preserve this correction in slides and bibliography. [CDC bibliography](https://stacks.cdc.gov/view/cdc/234772/cdc_234772_DS1.pdf)
2. **Do not universalize volunteer data:** historical cohorts, electrode geometries, contact protocols, and ethical norms constrain inference.
3. **Do not substitute let-go for fibrillation:** these are different endpoints with different evidence bases.
4. **Do not call field exposure contact current:** Dalziel’s let-go work concerns current conducted through a contact arrangement. RF-field exposure requires dosimetric quantities and standards appropriate to field coupling.
5. **Do not label a side of a curve “safe”:** IEC 60479 information is probabilistic and conditional. State path, waveform, duration, population assumptions, and selected endpoint.
6. **Do not infer certification:** classroom equations support design reasoning; conformity requires the applicable normative text, specified measurement networks, test conditions, component requirements, construction review, and jurisdictional edition.

# Confidence and gaps

**High confidence:** the three-block framework, IEC class meanings, distinction among electrophysiological endpoints, Weiss–Lapicque mathematics, one-pole membrane derivations, linear capacitor-discharge equations, and the qualitative interpretation that power-frequency contact current is especially effective for neuromuscular stimulation.

**Moderate confidence / source-access limitation:** exact numerical digitization of Dalziel’s 1943 frequency–let-go curves should be made from a licensed scan of the original paper. This module intentionally does not invent frequency-series values from secondary redrawings.

**Standards limitation:** IEC source limits and safeguard requirements are edition- and scenario-specific and largely copyrighted. The module cites official previews and scope pages, but instructors must insert licensed tables/figures and verify national deviations before teaching a compliance calculation.

**Model limitation:** the (R_m\parallel C_m) tissue model is deliberately reduced-order. It illustrates temporal filtering and strength–duration behavior but does not predict individual perception, let-go, fibrillation probability, electroporation, or burn depth without endpoint-specific data and a more complete anatomical/electrophysiological model.
