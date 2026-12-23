# The Bio-Physics of Electrical Safety: Energy-Based Hazards and Standards

## Graduate intensive module — 4 contact hours

### Module premise

Electrical injury is not determined by voltage alone. It is a coupled source–path–body problem in which source impedance, waveform, contact state, current path, exposure time, excitation dynamics, and safeguard reliability determine whether energy reaches susceptible tissue. This module connects the hazard-based safety engineering logic of IEC 62368-1 with classical electrophysiology, human shock data, and transient-circuit physics.

IEC 62368-1 is used here as the organizing product-safety framework, not as a substitute for the complete standard or a certification analysis. The 2023 edition states that the standard classifies energy sources and prescribes safeguards, and models pain or injury as energy transfer from a source to a body part. It defines Class 1 as not painful (though potentially detectable), Class 2 as painful but not injurious, and Class 3 as capable of injury. It also distinguishes ordinary, instructed, and skilled persons. [IEC 62368-1:2023](https://webstore.iec.ch/en/publication/69308). See the [IEC introduction and class summary, preview via ANSI](https://webstore.ansi.org/preview-pages/IEC/preview_iec62368-1%7Bed4.0%7Db.pdf).

> **Laboratory safety boundary.** No exercise in this module requires or permits intentional passage of current through a person. All demonstrations use circuit simulators, isolated instrument inputs, commercial physiological simulators, or passive tissue phantoms. Historical volunteer experiments are analyzed as data, not replicated.

## Audience, prerequisites, and outcomes

**Audience:** graduate students and practicing engineers in electrical, biomedical, product-safety, reliability, or experimental systems engineering.

**Prerequisites:** complex impedance, first-order differential equations, elementary probability, Kirchhoff’s laws, and introductory cell physiology.

By the end of the module, participants will be able to:

1. Construct a three-block energy-transfer model and identify candidate safeguard locations.
2. Distinguish perception, let-go, respiratory, fibrillation, thermal, and secondary-injury endpoints.
3. Derive and interpret strength–duration relations from both empirical and leaky $RC$ viewpoints.
4. Model skin and internal tissue as voltage-, frequency-, and condition-dependent impedance rather than a fixed resistor.
5. Calculate capacitor energy, discharge current, charge transfer, tissue-filtered response, and energy partition.
6. Translate a hazard model into an independently defensible safeguard architecture using attenuation, diversion, disconnection, and an envelope.
7. State what a calculation does **not** establish, and identify the tests or standard clauses needed to close the gap.

## Instructor preparation

**Teaching editions.** The examples use IEC 62368-1:2023 as published in May 2023, IEC TS 60479-1:2005+AMD1:2016 and IEC TS 60479-2:2007. Use licensed figures only within the institution’s permissions.

**Edition gap.** The August 2025 correction updates Table 4. The revised entries were unavailable for comparison. Check the governing edition before using any limit for compliance. See the [IEC corrected listing](https://webstore.iec.ch/en/publication/69308) and the [corrected foreword, p. 20](https://webstore.ansi.org/preview-pages/IEC/preview_iec62368-1%7Bed4.0%7Db.pdf). The review covered selected provisions of IEC 60479-1:2018 and IEC 60479-2:2019. A full comparison with those editions remains open.

- Use [IEC TS 60479-1, consolidated in 2016](https://webstore.iec.ch/en/publication/25402) for body impedance and AC/DC effects. Use [IEC TS 60479-2:2007](https://webstore.iec.ch/en/publication/2222) for frequency factors and single impulses. Keep these effects separate from product requirements.
- Prepare a SPICE notebook with a parameterized source, contact impedance, body impedance, membrane filter, bleeder, protective-earth path, and trip switch.
- Use simulation for all mains, stored-energy and fault scenarios. For a physical impedance demonstration, use only an isolated, current-limited, low-energy source with a passive phantom. Never connect any participant to the circuit.
- Worked answers to every exercise, a model capstone, and marking notes are in the [instructor answer key](answer-key.md). It is readable by anyone who can open this repository, so change the values for graded use.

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

$$
\boxed{\text{energy source }S}
\thickspace\longrightarrow\thickspace
\boxed{\text{transfer mechanism }T}
\thickspace\longrightarrow\thickspace
\boxed{\text{susceptible body part }B}.
$$

For electric shock, a minimal mathematical representation is

$$
V_s(t),\thickspace  Z_s(\omega,V,t)
\quad\longrightarrow\quad
Z_b(\omega,V,t)
\quad\longrightarrow\quad
i_b(t),\thickspace J(\mathbf r,t),\thickspace E(\mathbf r,t).
$$

Here $Z_b$ includes both contacts and the internal path throughout the impedance model. Add external series impedances only once. The frequency-domain notation describes a linearized operating point. For breakdown, time-varying contact or arcing, solve the transient circuit with the appropriate device models.

The source is not merely a nominal voltage. A linear source can be represented by a Thévenin or Norton equivalent with available current, stored energy, waveform, repetition, and fault persistence. The transfer mechanism includes accessibility, two simultaneous contact points, conductive paths, protective-earth topology, arcing, moisture, contact pressure, and contact duration. The biological target must be named: cutaneous receptors, flexor muscles, respiratory muscles, myocardium, neural tissue, or local tissue exposed to Joule heating.

Useful injury descriptors include

$$
Q=\int i(t)\thinspace dt,
\qquad
W_b=\int_0^T v_b(t)i_b(t)\thinspace dt,
\qquad
p(\mathbf r,t)=\mathbf J\cdot \mathbf E,
$$

but none is a universal scalar “dose.” Excitation is waveform- and timing-sensitive. Heating depends on spatial current density and thermal transport. Fibrillation depends on current path, duration, cardiac phase, and susceptibility. IEC TS 60479-1:2005+AMD1:2016 §§3.2 and 5 distinguish the physiological endpoints.

### 1.2 IEC 62368-1 overlay

The standard’s informative logic places a safeguard between the source and the body:

$$
\boxed{S}\thickspace\longrightarrow\thickspace\boxed{G}\thickspace\longrightarrow\thickspace\boxed{B},
$$

where $G$ reduces the likelihood that painful or injurious energy reaches the body. Class 1, 2, and 3 describe the source’s possible effects, while required safeguards depend on the person class and on normal, abnormal, and single-fault conditions. The standard covers AV/ICT equipment and business and office machines rated not more than $600\thinspace\mathrm{V}$; the logic is broadly instructive, but its numerical requirements are not automatically transferable to medical, industrial-control, power-conversion, or installation standards. [IEC scope summary](https://www.iec.ch/blog/iec-masterclass-safety-audiovideo-and-ict-equipment)

Use the following teaching interpretation, then return to the licensed normative tables:

| Source class | Physiological meaning in the IEC introduction | Design question |
|---|---|---|
| Class 1 / ES1 | Potentially detectable, not painful | Which fault was applied, and did the failed element serve as a safeguard? |
| Class 2 / ES2 | Painful but not injurious | Who can access it, and what safeguard or instruction is allowed for that person? |
| Class 3 / ES3 | Capable of injury | What independent or reinforced protection prevents transfer? |

Do not equate “extra-low voltage,” “limited current,” or “low stored energy” with an automatic ES classification. Classification uses the applicable waveform, duration, source impedance, operating state, and prescribed measurement network.

**Apply the electrical rules separately from the effect descriptions.** IEC 62368-1:2023, §§5.2.1–5.2.2, distinguishes the following cases.

- For the voltage/current route, either quantity can keep a source within the applicable boundary. Both must exceed the lower boundary to move beyond it. Check the prescribed quantities in each state. For ES1, normal and abnormal operation and a fault of an element that is not a safeguard must stay within ES1. A single fault of a basic or supplementary safeguard permits up to ES2 under §5.2.1.1. Apply any additional circuit-specific requirements of §5.3.
- For steady state (persistence of at least 2 s), use §5.2.2.2 and Table 4. A charged capacitor has its own route under §5.2.2.3 and Table 5. Single and repetitive pulses have separate rules in §§5.2.2.4–5.2.2.5. The 2 s steady-state definition is separate from the connector test in §5.5.2.2.
- Evaluate access separately under §5.3 and Annex V. For example, §5.3.1 requires double or reinforced protection between an accessible ES1 or ES2 circuit and a mains-connected ES3 source. Under §5.3.2.2, the appropriate probe must not touch bare internal ES3 parts. Above 420 V peak, check the additional air-gap requirement. Use maximum working conditions, including tolerances.

**Worked example • May 2023 Table 4, p. 86.** Assume a steady 72 V DC source with 46 kΩ of series resistance. For this simulation, use the 2 kΩ measuring resistor permitted for DC by Table 4, note c. What changes if the series resistance drops to 22 kΩ?

- 72 V / (46 kΩ + 2 kΩ) = 1.5 mA. The open-circuit voltage exceeds 60 V, but the measured current stays below 2 mA. This state meets the original ES1 current criterion.
- With 22 kΩ instead, 72 V / (22 kΩ + 2 kΩ) = 3 mA. Both ES1 limits are exceeded in this state. Repeat the assessment for every required operating and fault condition before assigning a source class.

**Edition gap.** The August 2025 correction updates Table 4. The revised entries were unavailable for comparison. Check the governing edition before using any limit for compliance.

### 1.3 Hazard taxonomy

Ask students to separate endpoints before calculating:

- **Perception:** activation of sensory afferents.
- **Pain and involuntary reaction:** stimulation sufficient to cause painful contraction or a fall/startle event.
- **Let-go failure:** tetanic flexor contraction prevents voluntary release; it is an escape endpoint, not a lethality threshold.
- **Respiratory interference:** sustained contraction or neural effects impair breathing.
- **Ventricular fibrillation:** disorganized cardiac activation; probability rises with relevant current, time, and thoracic path.
- **Thermal injury:** local $J^2/\sigma$ heating in isotropic ohmic tissue (conduction current density), contact burns, arcs, or deep tissue damage.
- **Secondary injury:** fall, collision, ignition, or loss of control.

The endpoint distinction is essential: the same waveform may be below a fibrillation boundary yet produce a violent startle, or may deliver locally destructive current density without large whole-body energy.

## Worked example: unplugged $400\thinspace\mathrm{V}$ DC link

Given $C=470\thinspace\mu\mathrm F$, the initially stored energy is

$$
E_0=\frac12CV_0^2
=\frac12(470\times10^{-6})(400)^2
=37.6\thinspace\mathrm J.
$$

This calculation establishes an available-energy scale, not the energy absorbed by a person. The hazard model must add capacitor ESR, series resistance, lead inductance, contact state, body path, residual voltage versus time, and accessibility. The class cannot be assigned from $37.6\thinspace\mathrm J$ alone.

**Worked classification.** Assume an in-scope product and direct access to the isolated capacitor terminals at the stated instant. For Table 5, use the charging voltage and rated capacitance including positive tolerance. At +20%, 470 µF becomes 564 µF. This exceeds the 300 nF breakpoint by a wide margin. In this range the ES1 and ES2 ceilings are 60 V and 120 V peak. At 400 V the charged capacitor is ES3. The enclosure can prevent access without changing the initial source class. If a rectifier still feeds the link, evaluate the sustained source as well.

## Active exercise

Teams receive a block diagram containing AC mains, an isolated $24\thinspace\mathrm{V}$ rail, a $400\thinspace\mathrm{V}$ DC link, a supercapacitor backup rail, a metal enclosure, user connectors, and a service panel.

For each source they must produce one line:

$$
(S,\thickspace\text{state},\thickspace T,\thickspace B,\thickspace\text{endpoint},\thickspace G,\thickspace\text{verification}).
$$

The scoring rule awards no credit for “high voltage” without a transfer path or biological endpoint.

*Instructors: [Session 1 worked answers](answer-key.md#session-1).*

## Visual specifications

### Figure 1A — Three-block model with IEC safeguard locations

*Status: the web course has an interactive source–path–body diagram with a switchable safeguard. The expanded two-row plate below remains a proposal.*

- **Layout:** two horizontal rows, identical source and body blocks aligned vertically.
- **Top row:** red block “Energy source ($S$: $V_s(t)$, $Z_s$, $E_{stored}$)” → amber block “Transfer ($T$: contact, path, duration)” → anatomical outline with highlighted hand–thorax path.
- **Bottom row:** same source → blue block “Safeguard ($G$)” → unhighlighted body.
- **Overlay callouts:** (1) source attenuation/current limiting, (2) diversion to protective earth, (3) automatic disconnection, (4) insulation/enclosure envelope. Draw dotted leader lines at their physical insertion points.
- **IEC inset:** a three-row strip: Class 1 “potentially detectable/not painful,” Class 2 “painful/not injurious,” Class 3 “injury.” Include the note “Summary of informative introduction; use normative tables for classification.”
- **Do not depict:** a single voltage threshold or a claim that one safeguard is sufficient in every fault state.

### Figure 1B — Energy-state fault tree

*Status: specification only, not yet drawn.*

- Root: “Can energy reach a body part?”
- Branches: accessible conductor; conductive contamination; insulation failure; stored charge after disconnect; protective-earth discontinuity; two-point contact.
- Terminal nodes show the measurable quantity: touch voltage/current, discharge time, insulation withstand, leakage/touch current, or trip time.

## Five-minute retrieval check

1. Why is $E_0=\tfrac12CV^2$ useful but insufficient for classifying a charged capacitor?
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
| 10–22 min | Strength–duration laws | Comparison of hyperbolic (Weiss) and exponential $RC$ models |
| 22–36 min | Dalziel: perception, let-go, frequency, and limits of inference | Primary-data critique |
| 36–48 min | Skin/contact and internal tissue impedance | Equivalent circuits and Bode plots |
| 48–57 min | Parameter-sensitivity exercise | Small-group calculation |
| 57–60 min | Exit question | One-minute paper |

## Core content

### 2.1 Membrane $RC$ derivation

Treat a local excitable membrane as $R_m\parallel C_m$, with a coupling factor $k$ mapping applied current to effective transmembrane drive:

$$
C_m\frac{dv_m}{dt}+\frac{v_m}{R_m}=kI(t),
\qquad
\tau_m=R_mC_m.
$$

For a rectangular current pulse $I(t)=I_0$ on $0 < t < T$, with $v_m(0)=0$,

$$
v_m(t)=kR_mI_0\left(1-e^{-t/\tau_m}\right).
$$

If excitation occurs at $v_m(T)=V_{th}$, then

$$
I_{th}(T)=\frac{V_{th}}{kR_m\left(1-e^{-T/\tau_m}\right)}
=\frac{I_{rh}}{1-e^{-T/\tau_m}},
\qquad
I_{rh}\equiv\frac{V_{th}}{kR_m}.
$$

The asymptotes expose the physics:

$$
T\gg\tau_m:\quad I_{th}\rightarrow I_{rh},
$$

$$
T\ll\tau_m:\quad I_{th}\approx I_{rh}\frac{\tau_m}{T},
\quad
Q_{th}=I_{th}T\approx I_{rh}\tau_m.
$$

For this exponential model, setting $I_{th}=2I_{rh}$ gives

$$
T_c=\tau_m\ln 2.
$$

This is the $RC$ model chronaxie. It should not be silently equated with every empirical chronaxie because electrode geometry, nonlinear ion channels, accommodation, extracellular stimulation, and tissue heterogeneity violate the one-pole model.

### 2.2 Weiss–Lapicque form (hyperbolic)

Weiss expressed threshold charge as approximately linear in pulse duration:

$$
Q_{th}=aT+b.
$$

Since $Q_{th}=I_{th}T$,

$$
I_{th}=a+\frac{b}{T}
=I_{rh}\left(1+\frac{T_c}{T}\right).
$$

At $T=T_c$, $I_{th}=2I_{rh}$, which is Lapicque’s operational definition of chronaxie. A modern open discussion of the definitions, with a teaching experiment, appeared in an American Physiological Society journal. [Bähring and Bauer, 2014](https://pmc.ncbi.nlm.nih.gov/articles/PMC4154267/)

The empirical hyperbola and the leaky $RC$ exponential are different functions:

$$
\frac{I_{th}}{I_{rh}}
=1+\frac{T_c}{T}
\quad\text{versus}\quad
\frac{I_{th}}{I_{rh}}
=\frac{1}{1-e^{-T/\tau_m}}.
$$

Match them at chronaxie, $T_c=\tau_m\ln 2$, so that both pass through $2I_{rh}$ at $T=T_c$. Both then fall to the same rheobase at long duration, the hyperbola more slowly: at $T=10\tau_m$ it is still 6.9% above $I_{rh}$, while the exponential is within 0.005%. At short duration both approach a constant charge, but not the same one:

$$
Q_{th}^{\mathrm{exp}}\rightarrow I_{rh}\tau_m,
\qquad
Q_{th}^{\mathrm{Weiss}}\rightarrow I_{rh}T_c=I_{rh}\tau_m\ln 2\approx 0.693\thinspace I_{rh}\tau_m.
$$

The matched hyperbola therefore predicts a short-pulse threshold charge about 31% lower than the exponential. The two agree on the form of both limits, on the rheobase, and at chronaxie, but not on the short-pulse charge. If they are matched on short-pulse charge instead ($T_c=\tau_m$), their chronaxies disagree.

> **Naming note.** This module labels the curves by form: *exponential RC* and *hyperbolic (Weiss)*. Attribution in the literature is mixed. [Rattay et al., 2012](https://pmc.ncbi.nlm.nih.gov/articles/PMC3401985/) credit the exponential to Lapicque (1907) and the hyperbola to Weiss (1901); other authors credit Blair with the exponential and call the hyperbola Lapicque’s or Weiss–Lapicque. Check the equation, not the name, before comparing sources.

That distinction is an excellent graduate-level modeling lesson: a fitted strength–duration curve is a boundary model, not a complete ion-channel mechanism. Modern analytical work likewise shows that classical Lapicque/Weiss predictions can diverge from detailed extracellular-stimulation models at short durations. [Boinagrov et al., *Journal of Neurophysiology*, 2010](https://pubmed.ncbi.nlm.nih.gov/20702740/)

### 2.3 Dalziel’s human data and frequency sensitivity

Use historically precise language:

- Dalziel’s early program investigated **conducted contact current**, not general exposure to a radiated high-frequency electromagnetic field.
- “Let-go current” is the maximum current at which a subject can still release an energized conductor under the experimental protocol. It is not a no-effect limit and not a fibrillation threshold.
- Dalziel and colleagues found greatest neuromuscular sensitivity in the ordinary power-frequency region; the current required for perception or let-go generally increases as frequency rises sufficiently above that region. Dalziel and Lagen’s own 1941 account, covering direct current to 10,000 cycles per second, concludes that subjects were most sensitive at the usual power frequencies. [Dalziel and Lagen, “Muscular Paralysis Caused by Electric Currents,” *Electronics*, vol. 14, no. 3, March 1941, pp. 22–23, scan](https://worldradiohistory.com/Archive-Electronics/40s/Electronics-1941-03.pdf)
- The abstract of Dalziel and Lee reports lower-tail let-go values of approximately 9 mA for men and 6 mA for women at low (power) frequency: estimated levels for 99.5% release in the reported populations, not observed guarantees. These are population/statistical findings, not universal individual constants. [Dalziel and Lee, 1968, IEEE record](https://doi.org/10.1109/TIGA.1968.4180929); [abstract](https://content.nfpa.org/-/media/Project/Storefront/Catalog/Files/Research/Research-Foundation/Reports/RFMarinaRiskReduction.pdf?rev=cae69fe5d5e44460bd2147e03a721615#page=117)
- The foundational frequency paper is C. F. Dalziel, E. Ogden, and C. E. Abbott, “Effect of Frequency on Let-Go Currents,” *Transactions of the AIEE*, vol. 62, 1943, pp. 745–750 ([IEEE record](https://doi.org/10.1109/T-AIEE.1943.5058642)). A 1982 Pennsylvania State University report for the U.S. Bureau of Mines, archived by the CDC, lists this paper separately from Dalziel’s waveform, impulse, perception, and fibrillation papers. [Bureau of Mines report, Appendix I](https://stacks.cdc.gov/view/cdc/234772/cdc_234772_DS1.pdf)

**High-frequency exposure.** IEC TS 60479-2:2007 §§1 and 4 discuss conducted sinusoidal current above 100 Hz. Lower sensitivity to stimulation can coexist with a burn hazard. Contact impedance, source coupling and the current path affect the result. The [2019 scope](https://webstore.iec.ch/en/publication/63392) separately describes extension methods for pure sinusoids up to 150 kHz.

**Frequency factors are endpoint-specific.** IEC TS 60479-2:2007 §3.1 uses the 50/60 Hz threshold for the same effect as the reference. For example, §§4.2.2 and 4.3.2 discuss let-go, whereas §4.3.3 identifies a gap for fibrillation in that edition. Do not use a let-go multiplier to extrapolate a cardiac threshold. IEC TS 60479-1:2005+AMD1:2016 §§3.2, 4, 5.5 and 6.2 distinguish the AC endpoints, nonlinear body impedance and DC response. In particular, the AC let-go threshold does not transfer directly to steady DC.

### 2.4 Skin and internal impedance

A useful first teaching model for two contacts is

$$
Z_b(\omega)=Z_{c1}(\omega)+R_{int}+Z_{c2}(\omega),
$$

with

$$
Z_{ci}(\omega)=R_{e,i}+\left(\frac{1}{R_{sc,i}}+j\omega C_{sc,i}\right)^{-1}.
$$

Here $R_{sc}\parallel C_{sc}$ represents stratum-corneum polarization and $R_e$ includes electrode/electrolyte or local series contributions; $R_{int}$ is the more conductive internal path. The magnitude of the parallel branch is

$$
\left|Z_{sc}\right|
=\frac{R_{sc}}{\sqrt{1+(\omega R_{sc}C_{sc})^2}},
$$

with corner frequency

$$
f_c=\frac{1}{2\pi R_{sc}C_{sc}}.
$$

Thus increasing frequency bypasses part of the high DC skin resistance through capacitance, even while membrane excitation becomes less efficient at sufficiently high frequency. The two effects act in opposite directions and must not be collapsed into a slogan.

The stratum corneum dominates much of skin impedance ([Bora and Dasgupta, 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC8687402/); [Abe and Nishizawa, 2021](https://pubmed.ncbi.nlm.nih.gov/34849444/)). Common models use a series resistance with a parallel skin $RC$, while constant-phase elements often fit distributed biological impedance better than a single ideal capacitor. [Bora and Dasgupta, 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC8687402/)

For a constant-phase element,

$$
Z_{CPE}=\frac{1}{Q(j\omega)^\alpha},
\qquad 0<\alpha\le 1,
$$

where $Q$ is the CPE coefficient (not charge) and $\alpha=1$ reduces to an ideal capacitor. Use this model when the measured phase and magnitude show distributed relaxation; do not add parameters unless the data can identify them.

### 2.5 Nonlinearity and uncertainty

The fixed “1 kΩ person” is a scenario-specific simplification, not a biological constant. At minimum, analyze:

$$
Z_b=Z_b(V,\omega,T,A,p,h,\text{path},\text{person}),
$$

where $A$ is contact area, $p$ pressure, and $h$ hydration. IEC TS 60479-1:2005+AMD1:2016 §4 describes how the impedance changes with contact conditions and touch voltage. A fixed RC fit applies only to the modeled conditions.

## Active exercise

Given $R_{sc}=100\thinspace\mathrm{k\Omega}$, $C_{sc}=20\thinspace\mathrm{nF}$, $R_{int}=1\thinspace\mathrm{k\Omega}$, and two identical contacts with $R_e=0$ at each contact, as in the web lab:

1. Calculate $f_c$.
2. Calculate $\lvert Z_b\rvert$ at $50\thinspace\mathrm{Hz}$, $1\thinspace\mathrm{kHz}$, and $10\thinspace\mathrm{kHz}$.
3. Repeat with $R_{sc}=10\thinspace\mathrm{k\Omega}$ as a wet-contact sensitivity case.
4. Explain why the resulting current ratios still do not predict let-go without a frequency-dependent excitation boundary.

The numbers are deliberately pedagogical, not normative body-impedance values.

*Instructors: [Session 2 worked answers](answer-key.md#session-2).*

## Visual specifications

### Figure 2A — Strength–duration comparison

- **Axes:** log pulse duration $T/\tau_m$ from $10^{-2}$ to $10^2$; linear or log normalized current $I_{th}/I_{rh}$.
- **Curves:** solid exponential $RC$, dashed hyperbolic (Weiss), matched at chronaxie ($T_c=\tau_m\ln 2$). Label the shared long-duration rheobase asymptote and the two separate short-duration constant-charge asymptotes, $I_{rh}\tau_m$ and $I_{rh}\tau_m\ln 2$.
- **Annotations:** mark $I=2I_{rh}$; show that both curves cross it at $T=T_c=\tau_m\ln 2\approx 0.693\tau_m$.
- **Inset:** $R_m\parallel C_m$ with threshold comparator $v_m\ge V_{th}$.

![Log-log plot of threshold current over rheobase against pulse duration over membrane time constant. The solid exponential RC curve and the dashed hyperbolic Weiss curve cross at chronaxie, where both equal two, and approach the same rheobase at long duration. At short duration the exponential curve lies about 1.44 times higher.](figures/figure-2A.svg)

*Figure 2A. Exponential $RC$ and hyperbolic (Weiss) strength–duration curves matched at chronaxie. They share a rheobase but not a short-pulse charge: the hyperbola’s is about 31% lower. Model curves only; neither side of a curve is “safe.”*

### Figure 2B — Dalziel let-go threshold versus frequency

*Status: specification only, not yet drawn.*

- **Source requirement:** digitize the original plotted points from Dalziel, Ogden, and Abbott (1943) or from a licensed faithful reproduction; do not fabricate a smooth analytic law.
- **Axes:** logarithmic frequency in hertz; let-go current in mA. Preserve whether the original ordinate is mean, percentile, or individual data.
- **Layers:** original observations as markers; any interpolation as a thin dashed line; a vertical shaded band at 50–60 Hz; optional modern IEC frequency-factor curve in a separate panel, never merged as if it were Dalziel data.
- **Caption language:** “Conducted-current let-go endpoint under the reported protocol; not an RF field-exposure limit and not a fibrillation threshold.”
- **Accessibility:** use shape as well as color to distinguish sex/population series if reproduced.

### Figure 2C — Skin versus internal-tissue impedance

*Status: the web calculator includes the two-contact schematic with zero electrode series resistance. The comparative plots and extended model below remain proposed.*

- **Left schematic:** contact 1 $R_e+(R_{sc}\parallel C_{sc})$, series $R_{int}$, contact 2 $R_e+(R_{sc}\parallel C_{sc})$.
- **Right schematic:** a ladder or Cole/CPE model, labeled “better fit, greater identification burden.”
- **Below:** Bode magnitude and phase curves showing high low-frequency skin impedance, transition near $f_c$, and the internal-resistance floor.
- **State overlays:** dry/small-area, wet/large-area, and compromised-skin cases as uncertainty bands, not exact universal traces.

---

# Session 3 — Transient Dynamics and Capacitor Discharge

## Purpose

Derive how stored electrostatic energy becomes a current pulse, show how source and tissue time constants interact, and replace joule-only reasoning with a coupled transient model.

## 60-minute run of show

| Time | Topic | Method |
|---:|---|---|
| 0–10 min | Derivation of $E=\tfrac12CV^2$ | Board derivation |
| 10–22 min | First-order discharge and energy partition | Circuit derivation |
| 22–38 min | Tissue-filtered exponential pulse | Coupled ODE derivation |
| 38–48 min | Nonidealities: ESR, inductance, arcing, voltage-dependent skin | Model audit |
| 48–57 min | Design calculation: bleeder and fault cases | Paired problem |
| 57–60 min | Concept check | Rank three capacitors |

## Core content

### 3.1 Stored energy derivation

For a capacitor, $q=CV$ and incremental work is $dW=V\thinspace dq$. Therefore

$$
W=\int_0^Q \frac{q}{C}\thinspace dq
=\frac{Q^2}{2C}
=\frac12CV^2.
$$

The quadratic voltage dependence is the key design insight:

$$
\frac{\partial W}{\partial V}=CV=Q,
\qquad
\frac{\partial W}{\partial C}=\frac12V^2.
$$

A 10% voltage increase raises energy by 21%, assuming $C$ is unchanged:

$$
\frac{W(1.1V)}{W(V)}=(1.1)^2=1.21.
$$

### 3.2 Simple discharge

For capacitor $C$ initially at $V_0$, discharging through total series resistance (here $R_c$ counts both contacts and $R_b$ is the remaining body resistance, excluding those contacts)

$$
R_\Sigma=R_s+R_c+R_b,
\qquad
\tau_s=R_\Sigma C,
$$

the capacitor voltage drives the loop. With $i$ positive in the discharge direction, Kirchhoff’s voltage law gives

$$
R_\Sigma i=\frac{q}{C},
\qquad i=-\frac{dq}{dt}
\quad\Longrightarrow\quad
\frac{dq}{dt}=-\frac{q}{R_\Sigma C},
$$

so

$$
v_C(t)=V_0e^{-t/\tau_s},
\qquad
i(t)=\frac{V_0}{R_\Sigma}e^{-t/\tau_s}.
$$

The charge delivered by time $T$ is

$$
Q(T)=\int_0^T i(t)\thinspace dt
=CV_0\left(1-e^{-T/\tau_s}\right),
$$

and the initial stored energy is dissipated among the series resistances. If they are constant and linear,

$$
W_k=\int_0^\infty i^2(t)R_k\thinspace dt
=\frac{R_k}{R_\Sigma}\frac12CV_0^2.
$$

Hence the energy in the internal body resistance alone is

$$
W_b=\frac{R_b}{R_\Sigma}\frac12CV_0^2.
$$

To include contact losses, add $R_c$ to the numerator as well. If the scenario gives only a lumped contact-plus-body resistance, use it once with $R_c=0$. This partition law fails when impedance varies with voltage, time, frequency, heating, contact breakdown, or arc formation; then solve the nonlinear network numerically.

### 3.3 Coupling discharge to tissue excitation

Let the discharge current be

$$
I(t)=I_0e^{-t/\tau_s},
\qquad I_0=\frac{V_0}{R_\Sigma},
$$

and drive the leaky membrane model

$$
C_m\frac{dv_m}{dt}+\frac{v_m}{R_m}=kI_0e^{-t/\tau_s}.
$$

With $v_m(0)=0$ and $\tau_s\ne\tau_m$, convolution gives

$$
v_m(t)=kR_mI_0
\frac{\tau_s}{\tau_s-\tau_m}
\left(e^{-t/\tau_s}-e^{-t/\tau_m}\right).
$$

The peak occurs when $dv_m/dt=0$:

$$
t_{pk}=\frac{\tau_s\tau_m}{\tau_s-\tau_m}
\ln\left(\frac{\tau_s}{\tau_m}\right).
$$

For matched time constants, take the limit $\tau_s\rightarrow\tau_m=\tau$:

$$
v_m(t)=kR_mI_0\frac{t}{\tau}e^{-t/\tau},
\qquad
t_{pk}=\tau.
$$

This derivation explains why neither peak current nor total energy alone predicts excitation:

- If $\tau_s\ll\tau_m$, the drive is brief relative to the membrane time constant; the membrane integrates only limited charge before the pulse vanishes.
- If $\tau_s\sim\tau_m$, coupling to the one-pole membrane response is efficient: for fixed $E_0$ and $R_\Sigma$ with fixed membrane parameters, the peak $v_m$ is largest exactly at $\tau_s=\tau_m$.
- If $\tau_s\gg\tau_m$, the membrane follows the slowly decaying drive and the event approaches a quasi-steady exposure, increasing the relevance of sustained contraction and cardiac timing.

The biological system is not literally one $RC$ pole, but this closed-form solution makes the source–tissue timescale interaction explicit.

### 3.4 Why equal joules are not equal hazards

Consider two capacitors with the same stored energy $E_0$:

$$
C_1V_1^2=C_2V_2^2.
$$

They can still differ in initial current,

$$
I_{0i}=\frac{V_i}{R_{\Sigma i}},
$$

duration,

$$
\tau_{si}=R_{\Sigma i}C_i,
$$

charge,

$$
Q_i=C_iV_i=\frac{2E_0}{V_i},
$$

and tissue-filtered peak $v_{m,pk}$. A high-voltage/small-capacitance source can produce high initial current and local breakdown with relatively small charge; a lower-voltage/larger-capacitance source of equal energy transfers more charge over a different timescale. “Joules” is a source descriptor, not a complete injury metric.

**A counter-position worth taking seriously.** Dalziel’s 1953 study of impulse currents reached a different emphasis: it treated the energy of the discharge as the primary hazard for short shocks, with initial crest current, charge, and duration as related but secondary quantities, and derived working formulas on that basis. [Dalziel, 1953](https://doi.org/10.1109/AIEEPAS.1953.4498738); [abstract](https://scilit.com/publications/2d7cea18314db4ea6eb30da5cf998c7b)

*Inference (this module’s, not Dalziel’s).* The two positions are closer than they look. For an exponential impulse through a fixed body resistance,

$$
W_b=R_b\int_0^\infty i^2\thinspace dt=\frac12 R_bI_0^2\tau_s,
$$

so body energy already combines crest current and duration, and it can rank short impulses usefully when path, body resistance, and endpoint are held constant. The one-pole model of §3.3 supports that within limits: at equal $E_0$ and $R_\Sigma$, the peak $v_m$ at $\tau_s=0.1\tau_m$ or $10\tau_m$ is still 67% of its matched value, but at $0.01\tau_m$ or $100\tau_m$ it is only 26%. What does not follow is that *stored* energy ranks hazards across different source impedances, contact states, durations, or endpoints. That is the claim this section rejects. Dalziel’s formulas should not be used as present-day limits.

**Which duration belongs on the impulse chart?** [IEC TS 60479-2:2007](https://webstore.iec.ch/en/publication/2222) §§3.8–3.9 and 11.2, and [IEC 60479-2:2019 §3.9](https://cdn.standards.iteh.ai/samples/102313/18ea5a5451cf4f3bad4023ded332d0be/IEC-60479-2-2019.pdf#page=12), distinguish the RC time constant from the duration of a capacitor shock. For a positive exponential current, solve for the first fall to 5% of peak:

$$
\frac{i(t_i)}{I_0}=e^{-t_i/\tau_s}=0.05,
\qquad t_i=\ln(20)\,\tau_s\approx 3\tau_s.
$$

At that instant 5% of the initial charge and 0.25% of the initial stored energy remain. The exponential time constant alone marks 36.8% of peak current. The 5% rule describes the waveform. It does not specify a safe residual voltage, a trip time or an IEC 62368-1 pulse duration.

| Ideal discharge path | Time constant | Time to 5% | Within the 0.1–10 ms impulse duration range? |
|---|---:|---:|---|
| 1 µF through 3 kΩ (assessment) | 3 ms | 8.99 ms | Yes, by duration alone |
| 470 µF through 1 kΩ | 470 ms | 1.41 s | No |
| 470 µF through 10 kΩ (calculator default) | 4.7 s | 14.08 s | No |

IEC TS 60479-2:2007 §1 covers single impulses of specified shapes lasting 0.1–10 ms. IEC 60479-2:2019 also addresses multiple successive impulses. Do not apply the single-pulse result to a pulse train. A bleeder discharging inside an enclosure does not itself establish human exposure. Do not extrapolate the short-impulse data to the long tails above.

### 3.5 Bleeder design with tolerance and fault analysis

For a passive bleeder $R_d$ across a capacitor, the residual voltage after disconnect is

$$
V(t)=V_0e^{-t/(R_dC)}.
$$

To reach $V_{target}$ by $t_d$,

$$
R_d\le -\frac{t_d}{C\ln(V_{target}/V_0)}.
$$

Steady dissipation while energized is

$$
P_d=\frac{V_0^2}{R_d}.
$$

The engineering problem is multi-constraint:

$$
R_{min,thermal}\le R_d\le R_{max,discharge}.
$$

For positive upper capacitance tolerance $\delta_C$ and symmetric resistor tolerance $\delta_R<1$, the slowest discharge uses $C(1+\delta_C)$ and $R_d(1+\delta_R)$. Maximum continuous dissipation at fixed supply voltage uses $R_d(1-\delta_R)$. For the web example $R_d$ is the healthy equivalent of two parallel $2R_d$ branches. Opening one doubles that equivalent before tolerances.

Then evaluate capacitor tolerance, resistor tolerance, maximum operating voltage, minimum ambient temperature if relevant, dielectric absorption/rebound, series/parallel resistor voltage ratings, creepage/clearance, open-circuit failure, and the measurement loading of the verification instrument. A single bleeder may be a functional discharge means but not an adequate independent safeguard if its open failure leaves an injurious source accessible.

**When the window is empty.** A passive bleeder across a permanently energized link dissipates $P_d$ continuously, not only at switch-off. A large $C$, a high $V_0$, and a short $t_d$ can require tens of watts of standing loss (see the active exercise), so no $R_d$ may satisfy both bounds in practice. The usual trade-off is then a switched, or active, discharge: a resistor connected only when loss of supply or a stop command is detected. Standing loss nearly disappears, but the resistor must absorb the stored energy as a pulse, and the discharge now depends on detection, drive, a switch, and possibly an auxiliary supply. The mains X-capacitor case is a familiar small-scale example. [TI UCC25640x data sheet](https://www.ti.com/lit/ds/symlink/ucc256402.pdf)

The switched path needs its own single-fault evaluation. At minimum apply: switch stuck open; switch stuck closed (the resistor then dissipates continuously); resistor open; detection failure or delay; loss of auxiliary supply or controller; and reconnection of the source during discharge. The time budget must include detection delay. A switched path that fails silently also needs a means of revealing the fault. Take the discharge criteria, and the conditions under which a component may be relied upon without a simulated fault, from the licensed standard.

### Connector discharge and service access

IEC 62368-1:2023 §5.5.2.2 applies when removing a connector exposes a capacitor voltage. Establish the actual terminal pair and effective capacitance. Do not assume that an internal DC link appears across the disconnected pins.

- **Timing.** Start at connector disconnection with the input capacitor at peak charge. Use the least favourable switch position. The specified interval is 5 s for pluggable equipment type B and 2 s for other connectors.
- **Acceptance.** In normal operation, apply Table 5 ES1 for an ordinary person and ES2 for an instructed person. In single fault, apply ES2 for both. For the large-capacitance row used here, this means 60 V for the first case and 120 V for the ES2 cases. Other capacitances can change the limits.
- **Measurement.** The reference instrument presents 100 MΩ ±5 MΩ in parallel with at most 25 pF. An alternative method must give a similar result. Include probe loading, trigger error and switch position in the record.
- **Component faults.** A discharge resistor or group meeting §5.5.6 is exempt from the simulated single fault of that resistor or group under §5.5.2.2. Table 29 identifies G.10.2 conditioning and G.10.6 overload testing for this application. Verify the evidence before claiming the exception. For IC discharge functions, review the alternatives in §5.5.2.2 and G.16. Opening a branch remains a useful design stress case.
- **Tolerance.** Use rated capacitance plus tolerance for source classification under §5.2.2.3. IEC TR 62368-2:2025, commentary on §5.5.2.2, separately explains the 2 s connector measurement without adding X-capacitor tolerance. The lab sweeps high C and high R for design margin. This sweep does not replace the prescribed measurement.

For the internal service example, evaluate the time to first access, continuing feeds, interlock behaviour, residual energy and the barrier after a fault. Derive the acceptance criteria from the governing product standard.

## Active exercise

A $470\thinspace\mu\mathrm F$ capacitor is charged to $400\thinspace\mathrm V$. The design target is $60\thinspace\mathrm V$ after $2\thinspace\mathrm s$.

1. Calculate the maximum ideal $R_d$.
2. Calculate initial bleeder current and steady energized power.
3. Recalculate worst-case discharge with $C$ at +20% and $R_d$ at +5% of nominal.
4. Specify a redundant architecture that remains protective after one open resistor.
5. State why the numerical target is a design example rather than a declaration of compliance.

*Instructors: [Session 3 worked answers](answer-key.md#session-3), including the “rank three capacitors” concept check.*

## Visual specifications

### Figure 3A — Energy landscape of a capacitor

*Status: specification only, not yet drawn.*

- Plot $W(V)=\tfrac12CV^2$ for three capacitances on common axes.
- Add tangent slope $dW/dV=CV$ at one point.
- Mark equal-energy points for a high-voltage/low-capacitance and low-voltage/high-capacitance pair; annotate their unequal charge $Q=2W/V$.

### Figure 3B — Coupled source and tissue time constants

- **Top panel:** capacitor, $R_s$, nonlinear contact/body block, and membrane $R_m\parallel C_m$.
- **Middle panel:** normalized current $I/I_0=e^{-t/\tau_s}$ for $\tau_s/\tau_m=0.1,1,10$.
- **Bottom panel:** corresponding normalized $v_m(t)$, with peak markers and $V_{th}$ line.
- Use the same time axis normalized to $\tau_m$; label the matched case.

![Discharge loop and membrane model schematics above two plots sharing a time axis in units of the membrane time constant. The upper plot shows normalized source current for source-to-membrane time-constant ratios of 0.1, 1 and 10. The lower plot shows the membrane response, whose peak is higher and later as the ratio increases.](figures/figure-3B.svg)

*Figure 3B. Source and tissue time constants at equal initial current $I_0$. Peak $v_m/(kR_mI_0)$ is 0.077, 0.368, and 0.774 for $\tau_s/\tau_m=0.1$, 1, and 10. At equal $I_0$ the longer pulse carries more charge and energy, so this figure does not compare equal-energy sources. The $V_{th}$ line is illustrative.*

### Figure 3C — Equal energy, unequal waveforms

*Status: specification only, not yet drawn.*

- Two capacitor/source schematics with equal $\tfrac12CV^2$.
- Adjacent plots: voltage, current, cumulative charge, cumulative body energy, and tissue-filtered response.
- Caption: “Illustrative linear model; contact breakdown and nonlinear body impedance can reorder results.”

### Figure 3D — Residual-voltage verification

- Semilog plot of $V(t)$ with nominal, tolerance worst-case, and single-open-fault traces.
- Horizontal target line and vertical required-time line.
- Draw the measurement point and instrument input impedance on the circuit inset.

![Semilog plot of capacitor voltage after disconnect for a 470 microfarad link charged to 400 volts, with a 60 volt target line and a 2 second required-time line. The nominal trace meets the target at 2 seconds; the tolerance worst-case and single-open-branch traces remain above it.](figures/figure-3D.svg)

*Figure 3D. Residual voltage for 470 µF from 400 V with a 2200 Ω bleeder (the standard value just under the 2243 Ω nominal maximum) built as two parallel 4400 Ω branches. At 2 s: nominal 57.8 V; $C$ +20% and $R_d$ +5%, 86.2 V; one branch open at those same tolerances, 186 V. If the bleeder were a single resistor, its open fault would leave 400 V. The 60 V in 2 s target is a design example, not a compliance claim.*

---

# Session 4 — Safeguard Theory and Design: Attenuate, Divert, Disconnect, Envelope

## Purpose

Turn the biophysical model into a verifiable architecture and show why safeguard independence, fault assumptions, and test observability matter as much as nominal component values.

> **Terminology note.** “Attenuate, Divert, Disconnect, Envelope” is the organizing design taxonomy for this module. It is not presented as four named IEC 62368-1 safeguard categories. IEC terminology includes equipment, installation, personal, behavioral, and instructional safeguards, with basic, supplementary, double, and reinforced concepts described in the standard’s framework. Use the applicable edition’s exact definitions in conformity work. [IEC 62368-1:2023 preview, Introduction §0.5](https://webstore.iec.ch/en/iec_catalog/product/preview/?id=L3B1Yi9wZGYvcHJldmlldy9pbmZvX2llYzYyMzY4LTF7ZWQ0LjB9Yi5wZGY%3D)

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

Examples: series impedance, current limiting, reduced capacitance, lower operating voltage, slew control, galvanic isolation with limited secondary energy, and passive or switched discharge (§3.5).

For a Thevenin source,

$$
I_b(\omega)=\frac{V_s(\omega)}{Z_s(\omega)+Z_b(\omega)}.
$$

A limiting resistor must satisfy shock/current constraints and its own fault-energy constraints. With $Z_b=R_b+jX_b$ denoting the total contact-plus-body impedance of §2.4 and the source impedance neglected, the current condition is on the magnitude of the complex sum:

$$
\left|R_{lim}+Z_b\right|\ge \frac{V_{max}}{I_{allow}},
\qquad\text{so}\qquad
R_{lim}\ge \max\left(0,\sqrt{\left(\frac{V_{max}}{I_{allow}}\right)^2-X_b^2}-R_b\right)
$$

when $\left|X_b\right| < V_{max}/I_{allow}$. (If $\left|X_b\right|$ alone reaches that ratio, this condition needs no resistor.) Use $V_{max}$ and $I_{allow}$ in the same convention, both peak or both rms.

Do not subtract magnitudes. The shortcut $V_{max}/I_{allow}-\left|Z_b\right|$ is non-conservative when the shortcut gives a positive resistance and $X_b\ne 0$, because $\left|R_{lim}+Z_b\right| < R_{lim}+\left|Z_b\right|$: resistance and reactance add in quadrature, not directly. The simple bound that takes no credit for the body,

$$
R_{lim}\ge \frac{V_{max}}{I_{allow}},
$$

is always conservative for a passive body, since $R_b\ge 0$.

*Illustration.* Take 400 V at 1 kHz, a 5 mA design figure (not a normative limit), and the Session 2 values $R_{sc}=100\thinspace\mathrm{k\Omega}$, $C_{sc}=20\thinspace\mathrm{nF}$, $R_{int}=1\thinspace\mathrm{k\Omega}$. Then $Z_b=2.26-j15.8\thinspace\mathrm{k\Omega}$, $\left|Z_b\right|=15.98\thinspace\mathrm{k\Omega}$, and $V_{max}/I_{allow}=80\thinspace\mathrm{k\Omega}$.

| Rule | $R_{lim}$ | Resulting current |
|---|---:|---:|
| Subtract magnitudes (wrong) | 64.0 kΩ | 5.87 mA, 17% over |
| Exact complex condition | 76.2 kΩ | 5.00 mA |
| No credit for the body | 80.0 kΩ | 4.78 mA |

The assumed $Z_b$ must still be conservative for the applicable measurement network, waveform, and fault state. Here the exact condition saves only 3.8 kΩ over the simple bound, and broken skin would leave only about $R_{int}$ of credit, which is a good reason to take none. Check component voltage rating, pulse energy, short/open failure, contamination, and bypass paths. For two series resistors, check the current, voltage stress and dissipation with either resistor shorted. Verify spacing and common-cause failures separately.

### 4.2 Divert

Provide a lower-impedance path that carries fault or transient current away from the body and creates conditions for protective action.

Examples: protective bonding, equipotential bonding, shields, surge protective paths, Y-capacitor topology within permitted touch-current constraints, and controlled return paths.

For a fault current $I_f$ split between protective path $Z_p$ and a body path $Z_b$,

$$
I_b=I_f\frac{Z_p}{Z_p+Z_b}
$$

for two branches returning to the same reference. The protective path carries $I_p=I_f-I_b$, so the loaded touch voltage between those nodes is

$$
V_{touch}=I_pZ_p=I_bZ_b=I_f\frac{Z_pZ_b}{Z_p+Z_b}.
$$

Using $I_fZ_p$ as the loaded voltage is only an approximation when $|Z_p|\ll|Z_b|$. For a prospective (unloaded) voltage, remove the body branch and recalculate the source current. For a voltage source with series impedance $Z_s$, the loaded current is $I_f=V_s/(Z_s+(Z_p\parallel Z_b))$, where the parallel combination is evaluated first.

**Web example.** A 24 V DC source has 4 Ω series resistance. A 0.2 Ω bond in parallel with a scenario 1 kΩ body gives about 1.14 V across the two paths and 1.14 mA through the body. An open bond leaves the 1 kΩ path alone, giving 23.9 V and 23.9 mA. Total current falls even as body current rises. These values describe the circuit before any trip and do not set limits. Check the complete fault loop, available fault current, protective-device operation and thermal stress.

**Keep three measurements distinct.** The web model gives loaded voltage across a body resistance. Prospective touch voltage is measured without that body load. A protective bond test instead measures the drop along the specified bonding path under a prescribed test current.

For IEC 62368-1:2023 §5.6.6, check the construction route before deciding whether a test is needed. For the mains case in §5.6.6.2(a), a protective current rating up to 25 A calls for twice that rating for 2 min with test voltage at most 12 V. Measure from the main protective earthing terminal to the protected point, excluding the external earthing conductor. Section 5.6.6.3 limits resistance to 0.1 Ω up to 25 A and voltage drop to 2.5 V above 25 A. The higher-current, DC and external-source test routes have their own conditions. The lab’s 0.2 Ω branch illustrates current division and would exceed the 0.1 Ω criterion if it represented the tested bond in the first case.

For touch current, §§5.7.1–5.7.5 distinguish earthed and unearthed parts, supply and fault conditions, and the applicable IEC 60990:2016 network. Section 5.7.2.1 calls for peak indication on the specified network outputs and allows RMS indication for a sinusoid. The two-contact skin model is not a measurement network.

### 4.3 Disconnect

Detect a hazardous state and interrupt the source rapidly enough that the current–time trajectory remains within the applicable boundary.

An abstract requirement is

$$
\int_0^{T_{exposure}} \Phi\left[i_b(t),t,\text{path},f\right]\thinspace dt
<\text{endpoint criterion},
$$

where $T_{exposure}$ includes any post-opening current tail. This is only a schematic expression for an endpoint that permits such an integral. The weighting $\Phi$ is endpoint-specific rather than universally $i^2t$. For conductor heating, $I^2t$ can be useful; for tissue excitation or fibrillation, use the relevant standard’s current–time/frequency treatment.

The total clearing time is

$$
t_{clear}=t_{sense}+t_{logic}+t_{actuate}+t_{arc},
$$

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
| Attenuate | Source or series path | $V$, $I$, $C$, $E$, $dv/dt$ | worst-case waveform, component fault, discharge test |
| Divert | Transfer network | body-path current or touch voltage | bond impedance, touch current, surge/fault current |
| Disconnect | Source persistence | duration and cumulative exposure | trip threshold/time, fault insertion, residual voltage |
| Envelope | Accessibility/path existence | contact probability and separation | probes, spacing, withstand, mechanical/environmental tests |

The strongest designs often combine unlike mechanisms because their failure causes are less correlated: for example, an insulating enclosure (envelope), series current limiting (attenuate), protective bonding (divert), and automatic trip (disconnect). More mechanisms do not automatically mean more safety; independence and verified coverage of the same hazardous states are the criteria.

### 4.6 Safeguard independence and reliability

For two statistically independent safeguards with dangerous failure probabilities $P_1$ and $P_2$,

$$
P_{both}=P_1P_2.
$$

For the following separate model, let $P_{CCF}$ be the probability of a common event that defeats both safeguards. Given no such event, assume independent failures with conditional probabilities $P_1$ and $P_2$ over the same interval. By total probability,

$$
P_{both}= P_{CCF}+(1-P_{CCF})P_1P_2.
$$

This is the probability of losing both safeguards, not a probability of injury. Source presence and exposure still matter. It demonstrates why a common connector, power rail, firmware state, thermal environment, or contamination path can dominate nominal redundancy.

Use a safeguard claim–evidence table:

| Hazardous state | Basic safeguard | Single fault applied | Remaining safeguard | Pass observable |
|---|---|---|---|---|
| Charged DC link after unplug | Bleeder network | One branch open | Locked internal envelope | Residual voltage and probe inaccessibility |
| Mains-to-chassis insulation failure | Basic insulation | Dielectric breakdown | Protective bond + disconnect | Touch voltage and clearing time |
| User connector short to hazardous rail | Separation/current limit | Limiter short | Connector envelope or second limiter | Prescribed touch-current measurement |

### 4.7 Capstone design review

**Scenario:** A benchtop experimental instrument contains $230\thinspace\mathrm{V_{rms}}$ mains, a $400\thinspace\mathrm{V}$, $470\thinspace\mu\mathrm F$ DC link, a metal enclosure, a user-accessible BNC connected through a programmable front end, and a service door. Cooling fans can draw conductive dust inward. The controller can remove gate drive but cannot de-energize the upstream rectifier.

**Scope gate.** Identify the intended use before selecting a product standard. For test or measurement equipment review [IEC 61010-1 including Amendment 1](https://webstore.iec.ch/en/publication/59769) and, for circuits that test or measure external devices, [IEC 61010-2-030](https://webstore.iec.ch/en/publication/75915). A BNC connector alone does not determine scope. The ES labels in this exercise are provisional teaching analogies. Base acceptance on the applicable standards and national adoptions.

Teams must present:

1. Source inventory and provisional energy classes under normal, abnormal, and single-fault conditions.
2. At least two distinct transfer paths to a hand–hand or hand–foot body path.
3. A four-function safeguard architecture.
4. A residual-voltage calculation with tolerances.
5. One common-cause failure that defeats apparently redundant safeguards.
6. A verification matrix naming stimulus, instrument, observable, acceptance source, and uncertainty.

The instructor challenges each team with one fault: protective-earth open, bleeder open, fan-stall temperature rise, conductive contamination, interlock defeat, BNC shield miswire, or loss of controller power.

*Instructors: [Session 4 model answer and fault-challenge responses](answer-key.md#session-4).*

## Visual specifications

### Figure 4A — Four-function safeguard architecture

*Status: specification only, not yet drawn.*

- Center: red hazardous source.
- Four radial blue mechanisms: Attenuate (resistor/current limiter), Divert (bond/earth), Disconnect (sensor–logic–contactor chain), Envelope (double-wall enclosure).
- Each arm ends at the variable it controls: magnitude, path, duration, or access.
- Outer ring: “normal / abnormal / single fault / service.”
- Dashed red arcs show common-cause links: shared auxiliary power, shared connector, moisture/contamination, thermal overstress.

### Figure 4B — Trip-time overlay

*Status: specification only, not yet drawn.*

- Plot body current versus time on log–log axes.
- Show an illustrative fault trajectory, detection point, opening interval, arc interval, and post-open capacitor tail.
- Overlay the applicable licensed IEC 60479 boundary only if reproduction is permitted; otherwise show a blank “standard endpoint boundary” placeholder with a citation.
- Avoid labeling a generic curve “safe/unsafe”; use “below/above the selected endpoint boundary under stated path and waveform assumptions.”

### Figure 4C — Safeguard claim–evidence matrix

*Status: specification only, not yet drawn.*

- Rows: hazardous states; columns: normal, abnormal, fault 1, fault 2/service.
- Cells contain safeguard IDs and evidence IDs; red cells indicate uncovered states.
- Side bar maps each safeguard to attenuation, diversion, disconnection, or envelope.

### Figure 4D — Common-cause fault tree

*Status: specification only, not yet drawn.*

- Top event: “Injurious energy reaches user.”
- AND gate: “hazardous source present” + “transfer path exists” + “safeguards ineffective.”
- Expand safeguard failure into independent failures plus common-cause branches.
- Use explicit basic events: resistor short, bond open, contact weld, insulation contamination, enclosure removed, verification interval exceeded.

---

# Assessment package

## Formative checks

- Session 1: correctly instantiate $S\rightarrow T\rightarrow B$.
- Session 2: distinguish rheobase, chronaxie, perception, let-go, and fibrillation.
- Session 3: compute $E_0$, $I_0$, $\tau_s$, $Q(T)$, $W_b$, and $v_m(t)$ while stating model limitations.
- Session 4: defend safeguard independence and specify measurable pass criteria.

## Summative prompt (20 points)

A $1.0\thinspace\mu\mathrm F$ capacitor charged to $1.5\thinspace\mathrm{kV}$ is accessible only after a service cover is removed. The discharge path comprises $R_s=2\thinspace\mathrm{k\Omega}$ plus a scenario body resistance $R_b=1\thinspace\mathrm{k\Omega}$. For the pedagogical membrane model, $\tau_m=1\thinspace\mathrm{ms}$ and coupling is left as $kR_m$. State your assumptions.

1. Calculate $E_0$, $I_0$, $\tau_s$, total charge, and linear-model body energy. (6)
2. Derive $v_m(t)/(kR_m)$ and find $t_{pk}$. (5)
3. Explain why the calculation cannot establish a human fibrillation probability. (3)
4. Propose one safeguard from each of the four functional families. (4)
5. Identify two common-cause or single-fault challenges. (2)

*Instructors: [worked solution and point allocation](answer-key.md#summative-prompt).*

### Rubric

- **Model construction (25%)** — correct circuit and biological state variables.
- **Mathematics (30%)** — dimensional consistency, derivation, and limiting cases.
- **Standards reasoning (20%)** — uses endpoint- and condition-specific limits; avoids declaring compliance from simplified calculations.
- **Safeguard architecture (20%)** — diversity, independence, and verifiable claims.
- **Technical communication (5%)** — assumptions and uncertainty are explicit.

# Recommended reading

## Seminal electrophysiology and human shock work

1. L. Lapicque, “Définition expérimentale de l’excitabilité,” *Comptes Rendus de la Société de Biologie*, vol. 67, 1909, pp. 280–283. Seminal operational definitions of rheobase and chronaxie. Some later papers misprint the volume as 77; a [1924 *Nature* article](https://www.nature.com/articles/113427a0.pdf) gives volume 67 and quotes the definitions. For a centenary discussion see W. Irnich, “The Terms ‘Chronaxie’ and ‘Rheobase’ Are 100 Years Old,” *Pacing and Clinical Electrophysiology*, 2010. [Publisher page](https://onlinelibrary.wiley.com/doi/full/10.1111/j.1540-8159.2009.02666.x)
2. G. Weiss, “Sur la possibilité de rendre comparables entre eux les appareils servant à l’excitation électrique,” *Archives Italiennes de Biologie*, vol. 35, 1901, pp. 413–446. Foundation of the approximately linear threshold-charge relation.
3. C. F. Dalziel and J. B. Lagen, “Effects of Electric Current on Man,” *Electrical Engineering*, vol. 60, 1941, pp. 63–66. Note: the frequently cited title is associated with 1941, not 1953; Dalziel’s 1953 paper was “A Study of the Hazards of Impulse Currents,” *Transactions of the AIEE, Part III*, vol. 72, no. 5, 1953, pp. 1032–1043 ([IEEE record](https://doi.org/10.1109/AIEEPAS.1953.4498738)). The [1982 Bureau of Mines report](https://stacks.cdc.gov/view/cdc/234772/cdc_234772_DS1.pdf) lists both separately.
4. C. F. Dalziel, E. Ogden, and C. E. Abbott, “Effect of Frequency on Let-Go Currents,” *Transactions of the AIEE*, vol. 62, 1943, pp. 745–750. [IEEE record](https://doi.org/10.1109/T-AIEE.1943.5058642)
5. C. F. Dalziel, “Effects of Electric Shock on Man,” *IRE Transactions on Medical Electronics*, PGME-5, 1956, pp. 44–62. [IEEE record](https://doi.org/10.1109/IRET-ME.1956.5008573)
6. C. F. Dalziel and W. R. Lee, “Reevaluation of Lethal Electric Currents,” *IEEE Transactions on Industry and General Applications*, vol. IGA-4, no. 5, 1968, pp. 467–476. [IEEE record](https://doi.org/10.1109/TIGA.1968.4180929)
7. W. B. Kouwenhoven, G. G. Knickerbocker, R. W. Chesnut, W. R. Milnor, and D. J. Sass, “A-C Shocks of Varying Parameters Affecting the Heart,” *Transactions of the AIEE, Part I: Communication and Electronics*, vol. 78, no. 2, 1959, pp. 163–169. [EMF-Portal record](https://emf-portal.org/en/article/24977). Historical cardiac-shock evidence; interpret animal-to-human extrapolation cautiously.

## Modern biophysics and impedance

8. D. Boinagrov, J. Loudin, and D. Palanker, “Strength–Duration Relationship for Extracellular Neural Stimulation: Numerical and Analytical Models,” *Journal of Neurophysiology*, vol. 104, 2010, pp. 2236–2248. [PubMed record](https://pubmed.ncbi.nlm.nih.gov/20702740/)
9. R. Bähring and C. K. Bauer, “Easy Method to Examine Single Nerve Fiber Excitability and Conduction Parameters Using Intact Nonanesthetized Earthworms,” *Advances in Physiology Education*, vol. 38, no. 3, 2014, pp. 253–264. Useful account of Weiss–Lapicque definitions. [Open full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC4154267/)
10. D. J. Bora and R. Dasgupta, “Various Skin Impedance Models Based on Physiological Stratification,” *IET Systems Biology*, vol. 14, no. 3, 2020, pp. 147–159. Comparison of $RC$, layered, Cole, and CPE representations. [Open full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC8687402/)
11. Y. Abe and M. Nishizawa, “Electrical Aspects of Skin as a Pathway to Engineering Skin Devices,” *APL Bioengineering*, vol. 5, 2021, 041509. Review of stratum-corneum and tissue electrical behavior. [PubMed record](https://pubmed.ncbi.nlm.nih.gov/34849444/)
12. S. Grimnes and Ø. G. Martinsen, *Bioimpedance and Bioelectricity Basics*, 3rd ed., Academic Press, 2015.

## Standards and safety engineering

13. IEC 62368-1:2023, *Audio/video, information and communication technology equipment — Part 1: Safety requirements*, Edition 4.0, May 2023 text for examples. Correction notice dated August 2025. [IEC record](https://webstore.iec.ch/en/publication/69308); [IEC preview via ANSI](https://webstore.ansi.org/preview-pages/IEC/preview_iec62368-1%7Bed4.0%7Db.pdf)
14. IEC TR 62368-2, *Explanatory information related to IEC 62368-1*. Use the edition paired with the governing product standard; [IEC TR 62368-2:2025](https://webstore.iec.ch/en/publication/75042) (Edition 4.0) accompanies IEC 62368-1:2023.
15. IEC 60479-1:2018, *Effects of current on human beings and livestock — Part 1: General aspects*. [IEC record](https://webstore.iec.ch/en/publication/62980); [IEC/VDE preview](https://assets.vde-verlag.de/iec-normen/preview-pdf/info_iec60479-1%7Bed1.0%7Den.pdf)
16. IEC 60479-2:2019, *Effects of current on human beings and livestock — Part 2: Special aspects*. Includes frequency extension and capacitor-discharge impulses. [IEC record](https://webstore.iec.ch/en/publication/63392)
17. IEC 61140:2016, *Protection against electric shock — Common aspects for installation and equipment*, Edition 4.0. [IEC record](https://webstore.iec.ch/en/publication/23997)
18. Relevant product-family standards, installation rules, and local regulatory adoptions for the actual equipment. IEC 62368-1 must not be used outside its scope merely because its hazard logic is convenient.

# Instructor notes on historical and epistemic rigor

1. **Correct the requested citation:** Dalziel’s “Effect(s) of Electric Current on Man” is a 1941 publication; 1953 corresponds to “A Study of the Hazards of Impulse Currents.” Preserve this correction in slides and bibliography. [Bureau of Mines report bibliography](https://stacks.cdc.gov/view/cdc/234772/cdc_234772_DS1.pdf)
2. **Do not universalize volunteer data:** historical cohorts, electrode geometries, contact protocols, and ethical norms constrain inference.
3. **Do not substitute let-go for fibrillation:** these are different endpoints with different evidence bases.
4. **Do not call field exposure contact current:** Dalziel’s let-go work concerns current conducted through a contact arrangement. RF-field exposure requires dosimetric quantities and standards appropriate to field coupling.
5. **Do not label a side of a curve “safe”:** IEC 60479 information is probabilistic and conditional. State path, waveform, duration, population assumptions, and selected endpoint.
6. **Do not infer certification:** classroom equations support design reasoning; conformity requires the applicable normative text, specified measurement networks, test conditions, component requirements, construction review, and jurisdictional edition.

# Confidence and gaps

**High confidence:** the three-block framework, IEC class meanings, distinction among electrophysiological endpoints, Weiss–Lapicque mathematics, one-pole membrane derivations, linear capacitor-discharge equations, and the qualitative interpretation that power-frequency contact current is especially effective for neuromuscular stimulation.

**Moderate confidence / source-access limitation:** exact numerical digitization of Dalziel’s 1943 frequency–let-go curves should be made from a licensed scan of the original paper. This module intentionally does not invent frequency-series values from secondary redrawings.

**Standards limitation:** IEC source limits and safeguard requirements are edition- and scenario-specific and largely copyrighted. The module cites official previews and scope pages, but instructors must insert licensed tables/figures and verify national deviations before teaching a compliance calculation.

**Model limitation:** the $R_m\parallel C_m$ tissue model is deliberately reduced-order. It illustrates temporal filtering and strength–duration behavior but does not predict individual perception, let-go, fibrillation probability, electroporation, or burn depth without endpoint-specific data and a more complete anatomical/electrophysiological model.

## Citation status

**Clause review • 2026-12-23.** The following checks use the supplied documents. Only the indicated topics were checked. No standards PDFs are distributed with the course.

| Document reviewed | Coverage and limits |
|---|---|
| IEC 62368-1:2023, Edition 4.0, May 2023 | §§5.2–5.3, Table 4 (DC row and note c), Table 5, §§5.5.2.2 and 5.5.6, Table 29, §§5.6.6 and 5.7.1–5.7.5. The supplied copy does not identify the August 2025 correction. Confirm corrected Table 4 before any steady-state decision. |
| IEC TR 62368-2:2025, Edition 4.0 | Clean text accompanying the redline, commentary on §5.5.2.2, pp. 69–70. Explanatory guidance only. |
| IEC TS 60479-1:2005 + AMD1:2016, Edition 4.1 | Consolidated final text, §§3.2, 4, 5.5 and 6.2. Teaching basis for body impedance and AC/DC effects. The later 2018 standard is separately referenced below. |
| IEC TS 60479-2:2007, Edition 3.0 | §§1, 3.1, 3.8–3.9, 4 and 11. Teaching basis for frequency factors and single impulses. The 2019 scope and §3.9 were checked separately. |

The bibliography below also includes earlier repository checks. Some historical article links could not be reopened. A catalogue or abstract check does not imply full-text review.

| Source | Status | What was checked |
|---|---|---|
| IEC 62368-1:2023, edition and corrected version | Verified | [IEC webstore](https://webstore.iec.ch/publication/69308): Edition 4.0, 2023-05-26, corrected version 2025-08 |
| IEC 62368-1:2023, energy transfer and indicative class meanings | Verified | [IEC preview via ANSI](https://webstore.ansi.org/preview-pages/IEC/preview_iec62368-1%7Bed4.0%7Db.pdf), introduction. Consult the licensed scope for coverage and person-specific requirements. |
| IEC 62368-1:2023, Table 4 correction | Verified | Same preview, foreword: the correction concerns Table 4. Only the original DC example was evaluated. The corrected entries were unavailable |
| IEC 60479-1:2018, dependence on magnitude and duration; impedance factors; animal and human evidence | Verified | [BSI summary](https://knowledge.bsigroup.com/products/effects-of-current-on-human-beings-and-livestock-general-aspects) of the same standard; edition and date from the [IEC webstore](https://webstore.iec.ch/en/publication/62980) |
| IEC 60479-1:2018, nonlinear voltage–current relationship and impedance factors | Verified | [IEC preview via VDE](https://assets.vde-verlag.de/iec-normen/preview-pdf/info_iec60479-1%7Bed1.0%7Den.pdf), Scope, p. 9 |
| IEC 60479-2:2019 | Scope and §3.9 verified | [IEC record](https://webstore.iec.ch/en/publication/63392) and [IEC preview, printed p. 10](https://cdn.standards.iteh.ai/samples/102313/18ea5a5451cf4f3bad4023ded332d0be/IEC-60479-2-2019.pdf#page=12). The 5% definition agrees with the 2007 TS. |
| Lapicque 1909, volume 67 | Verified from secondary source | [*Nature*, 1924](https://www.nature.com/articles/113427a0.pdf) |
| Irnich 2010 | Verified from secondary source, incomplete | Article confirmed only through another work’s [reference list](https://www.biopac.com/wp-content/uploads/Long-Cockroach-Stim-Poster.pdf); publisher page not opened; volume and pages not given |
| Weiss 1901 | Verified from secondary source, one discrepancy | Volume 35 agrees across sources. Pages are 413–446 in [one reference list](https://www.thieme-connect.com/products/ejournals/linkout/10.1055/s-2007-977727/id/22) and 413–464 in [another](https://doi.org/10.1007%2Fs00422-007-0189-6); original not seen |
| Rattay et al. 2012, attribution of the two forms | Verified | [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC3401985/), Fig. 3 caption |
| Blair credited with the exponential | Verified | [arXiv:1612.03502](https://arxiv.org/pdf/1612.03502), as an example of the alternative naming |
| Dalziel and Lagen 1941, *Electronics* | Verified | [Scan](https://worldradiohistory.com/Archive-Electronics/40s/Electronics-1941-03.pdf): title, pages, frequency range, conclusion |
| Dalziel and Lagen 1941, *Electrical Engineering* | Verified from secondary source | Volume and pages in a [reference list](https://informahealthcare.com/doi/ref/10.1080/00039896.1970.10667288) |
| Dalziel, Ogden, and Abbott 1943 | Verified | [Database record](https://scilit.net/publications/60aca96e6d82ed4b94e975ddd5d9e769); plotted data not seen |
| Dalziel 1953, energy as primary quantity | Verified from abstract | [Abstract](https://scilit.com/publications/2d7cea18314db4ea6eb30da5cf998c7b); formulas and limits not reviewed |
| Dalziel 1956 | Verified | [Database record](https://scilit.com/publications/18e1de5d09f272e3a94a703c01d339be) |
| Dalziel and Lee 1968, 9 mA and 6 mA at 99.5% | Verified from abstract | [Abstract](https://content.nfpa.org/-/media/Project/Storefront/Catalog/Files/Research/Research-Foundation/Reports/RFMarinaRiskReduction.pdf?rev=cae69fe5d5e44460bd2147e03a721615#page=117); reproduced in the Fire Protection Research Foundation report |
| Kouwenhoven et al. 1959 | Verified | [Database record](https://emf-portal.org/en/article/24977) |
| 1982 Bureau of Mines report | Verified | [Report](https://stacks.cdc.gov/view/cdc/234772/cdc_234772_DS1.pdf), Appendix I. It is a contractor report archived by the CDC, not a CDC review |
| Boinagrov et al. 2010; Bähring and Bauer 2014; Bora and Dasgupta 2020; Abe and Nishizawa 2021 | Verified | Open-access records; authors, volumes, and pages corrected where needed |
