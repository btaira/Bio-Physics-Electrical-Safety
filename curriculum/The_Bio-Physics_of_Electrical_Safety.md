# The Bio-Physics of Electrical Safety: Energy-Based Hazards and Standards

A graduate intensive in four sessions. This file is the source for the lessons on the [course site](https://btaira.github.io/Bio-Physics-Electrical-Safety/). Everything a participant needs to learn is written out here and appears on the site in the same order.

## The course in one page

Voltage alone does not decide whether a person is hurt. Injury depends on what the source can deliver, how the current gets into and through the body, how long it lasts, and which tissue it reaches. This course teaches you to work through those questions in order and then design protection you can test.

| Session | Question it answers | You leave able to |
|---|---|---|
| 1. Energy models and hazard classification | What could reach whom, and how? | Describe any electrical hazard as source, transfer and body part, and classify a source |
| 2. Excitable tissue and body impedance | How does the body respond to current? | Predict how pulse length and frequency change a threshold, and calculate body impedance |
| 3. Capacitor discharge dynamics | What does stored energy do over time? | Calculate a discharge, judge the pulse, and design a bleeder that survives a fault |
| 4. Designing electrical safeguards | What protects the person when something fails? | Combine four kinds of safeguard and defend them with evidence |

**Who it is for.** Graduate students and practicing engineers in electrical, biomedical, product-safety, reliability or experimental-systems work. You need complex impedance, first-order differential equations, basic probability and Kirchhoff’s laws. The physiology is explained as it comes up.

> **Laboratory safety boundary.** No exercise in this course requires or permits passing current through a person. Use circuit simulation, isolated instrument inputs, commercial physiological simulators or passive tissue phantoms. Historical volunteer experiments are analyzed as data, never repeated.

## For instructors

- **How each session is laid out.** The overview table lists the sections in teaching order. Every row is a section below it with the same number and title. Text marked “Instructor” is teaching advice and does not appear on the site.
- **Teaching editions.** The examples use IEC 62368-1:2023 as published in May 2023, IEC TS 60479-1:2005+AMD1:2016 and IEC TS 60479-2:2007. Use licensed figures only within the institution’s permissions.
- **Edition gap.** The August 2025 correction updates Table 4. The revised entries were unavailable for comparison. Check the governing edition before using any limit for compliance. See the [IEC corrected listing](https://webstore.iec.ch/en/publication/69308) and the [corrected foreword, p. 20](https://webstore.ansi.org/preview-pages/IEC/preview_iec62368-1%7Bed4.0%7Db.pdf). The review covered selected provisions of IEC 60479-1:2018 and IEC 60479-2:2019. A full comparison with those editions remains open.
- **Judgments need limits.** Wherever the course calls something safe, unsafe, painful or acceptable, it names the limit, where the limit comes from and why crossing it matters. The limits are collected in Section 1.3. Hold participants to the same rule.
- **Which document for what.** Use [IEC TS 60479-1, consolidated in 2016](https://webstore.iec.ch/en/publication/25402) for body impedance and AC/DC effects. Use [IEC TS 60479-2:2007](https://webstore.iec.ch/en/publication/2222) for frequency factors and single impulses. Keep these effects separate from product requirements.
- **Prepare** a SPICE notebook with a parameterized source, contact impedance, body impedance, membrane filter, bleeder, protective-earth path and trip switch. Use simulation for all mains, stored-energy and fault scenarios. For a physical impedance demonstration, use only an isolated, current-limited, low-energy source with a passive phantom. Never connect any participant to the circuit.
- **Answers.** Short answers sit under each exercise so participants can check themselves. Full worked answers, a model capstone and marking notes are in the [instructor answer key](answer-key.md). Anyone who can open this repository can read it, so change the values for graded use.
- **Figures still to draw** are specified in [figure-specifications.md](figure-specifications.md).

---

# Session 1 — Energy models and hazard classification

Replace the question “Is this voltage dangerous?” with a better one: what source can transfer what energy, by what mechanism, to which body part, and under which operating and fault conditions?

**By the end you can:**

- describe any electrical hazard as a source, a transfer mechanism and a body part;
- tell apart the different ways current hurts people;
- classify a simple source and explain why its class is not the same as its risk in use.

## Session overview

| Section | Topic | Format |
|---|---|---|
| 1.1 | The unplugged DC link | Opening case |
| 1.2 | The three-block model | Lesson |
| 1.3 | Injury endpoints and source classes | Lesson |
| 1.4 | How path and state change the hazard | Three contact scenarios |
| 1.5 | Build an energy inventory | Exercise |
| 1.6 | Check your understanding | Three questions |

### 1.1 The unplugged DC link

A technician switches off a power supply, pulls the mains plug and opens the service cover. The indicator light is out. Inside, a 470 µF capacitor on the DC link was charged to 400 V a moment ago.

**Predict before you read on.** Is the unit safe to touch now that it is unplugged?

It is not. Unplugging removes the supply, not the energy already stored. The capacitor holds

$$
E_0=\frac12CV_0^2=\frac12(470\times10^{-6})(400)^2=37.6\thinspace\mathrm J
$$

and keeps it until something discharges it.

**Is 37.6 J safe or unsafe?** A number of joules is neither until you compare it with a limit, and the limit depends on the voltage. At 400 V, 37.6 J is unsafe to touch:

| Limit and source | This capacitor | Why the limit matters |
|---|---|---|
| **0.25 J** stored, at 400 V or more (NFPA 70E-2018, 330.3(B)) | 37.6 J: **150 times the limit** | Around here a shock starts to cause a violent reflex: a jerk, a fall, a hand thrown into something |
| **About 10 J**, for shocks from about 400 V up (US national-laboratory classification) | 37.6 J: **3.8 times the limit** | Muscle contraction alone can injure. The same paper puts the lowest probable fibrillation energy at 25 to 50 J, if the shock lands at the wrong moment in the heartbeat |
| **120 V** on a capacitor of 300 nF or more, the ES2 ceiling (IEC 62368-1 Table 5) | 400 V: **3.3 times the limit** | Above ES2 the source is ES3: capable of injury |
| **100 J** for a contact burn from a short circuit (US national-laboratory guidance) | 37.6 J: under | Skin burns from a shorting tool or ring become the main concern above this. Sparks can still injure eyes |

Sources: NFPA 70E-2018 330.3(B) and 350.9, with [SLAC’s summary](https://www-group.slac.stanford.edu/esh/eshmanual/references/electricalReqHazEnergyThresholds.pdf) of the later edition; [hazard classification paper, 2009](https://www.osti.gov/servlets/purl/956350); [Jefferson Lab capacitor safety](https://www.jlab.org/sites/default/files/training/Capactitor%20Safety%20KD%20Final.pdf); IEC 62368-1:2023 §5.2.2.3.

**Why voltage decides.** The same 37.6 J held at 48 V (in a 32.6 mF bank) passes both electrical tests: 48 V is under the 60 V ES1 ceiling, and below 100 V the stored-energy threshold is 100 J. Skin is not what makes 48 V acceptable. A large contact could still pass about 19 mA, which would be felt strongly, but the standard accepts up to 60 V DC as class 1. At 400 V the body offers much less resistance: IEC TS 60479-1 gives a median hand-to-hand body impedance of about 950 Ω at that voltage, so nearly all the energy can be delivered, in about a second and a half.

**What do the rules require?** The lockout procedures in NFPA 70E-2018 120.4(B)(2) require all capacitors to be discharged, and high-capacitance elements also short-circuited and grounded, before anyone touches or works on the equipment. Unplugging does not meet that.

**What would make it safe to touch?** Bring the voltage under 60 V. The energy left is then 0.85 J, against a threshold of 100 J at that voltage. Whether that happens depends on one component, the bleeder resistor across the capacitor:

| After unplugging | 2200 Ω bleeder working | Against the limits | Bleeder open |
|---|---:|---|---:|
| 0 s | 400 V, 37.6 J | Over: 120 V and 0.25 J | 400 V, 37.6 J |
| 1 s | 152 V, 5.4 J | Over: 120 V and 1 J | 400 V, 37.6 J |
| 2 s | 57.8 V, 0.79 J | Under: 60 V and 100 J | 400 V, 37.6 J |
| 10 s | 0.03 V | Under | 400 V, 37.6 J |

The right-hand column is the ideal case with no leakage. A real capacitor sags slowly, but nobody can count on that. The dead indicator light proves only that the light has lost its supply.

Three lessons carry through the whole course:

1. **Removing power is not removing energy.** Ask what is still stored.
2. **A single failed part can turn a safe procedure into a dangerous one,** with nothing visible to warn you.
3. **A number needs a limit.** 37.6 J is 150 times the threshold at 400 V and well under it at 48 V. State the value, the limit and the reason, every time.

**Key point.** An electrical hazard exists where energy, a path and a person can meet. Unplugging breaks only one of the possible feeds.

> **Instructor.** Take a show of hands on the prediction before revealing the table. Ask those who said “safe” what evidence they used.

### 1.2 The three-block model

Every electrical injury needs three things at once. Name all three before calculating anything.

$$
\text{energy source }S
\thickspace\longrightarrow\thickspace
\text{transfer mechanism }T
\thickspace\longrightarrow\thickspace
\text{body part }B
$$

<!-- site:model -->
<!-- /site -->

**Block 1: the source.** A source is more than its nominal voltage. Describe:

- its voltage and waveform, $V_s(t)$;
- its impedance $Z_s$, which sets how much current it can push;
- its stored energy, and whether it is replenished;
- how long it persists after a fault or after switch-off.

A 400 V source behind 10 MΩ and a 400 V capacitor bank share a voltage and almost nothing else.

**Block 2: the transfer mechanism.** Current needs a complete loop, so shock needs two points of contact at different potentials. The second point is often one nobody noticed: an earthed enclosure, a wet floor, the other hand on a bench. Transfer also depends on moisture, contact area and pressure, contact time, and arcing, which can carry current before anything is touched.

**Block 3: the body part.** Say which tissue is at risk: skin receptors, forearm muscles, breathing muscles, heart, nerves, or the small volume of tissue at the contact where heat concentrates. “The person” is not an answer, because different tissues fail in different ways at different currents.

**Putting numbers on the chain.** The source voltage and impedance, together with the body impedance $Z_b$, set the current $i_b(t)$. That current then sets the local current density $\mathbf J$ and electric field $\mathbf E$ in the tissue:

$$
V_s(t),\thickspace Z_s
\quad\longrightarrow\quad
Z_b(\omega,V,t)
\quad\longrightarrow\quad
i_b(t),\thickspace \mathbf J(\mathbf r,t),\thickspace \mathbf E(\mathbf r,t)
$$

Here $Z_b$ includes both contacts and the internal path. Count any external series impedance once, not twice. For breakdown, arcing or a contact that changes with time, solve the transient circuit instead of using a single impedance.

Three quantities describe what the body receives:

| Quantity | Formula | What it tells you |
|---|---|---|
| Charge | $Q=\int i(t)\thinspace dt$ | How much current flowed in total; matters most for very short pulses |
| Body energy | $W_b=\int_0^T v_b(t)\thinspace i_b(t)\thinspace dt$ | Total heat released in the body path |
| Power density | $p(\mathbf r,t)=\mathbf J\cdot\mathbf E$ | Where the heat is concentrated; explains contact burns |

None of these is a universal “dose.” Nerve and muscle respond to the shape and timing of the current. Burns depend on where the current is concentrated. Heart rhythm disturbance depends on the path, the duration and the moment in the heartbeat. IEC TS 60479-1:2005+AMD1:2016 §§3.2 and 5 treat these effects separately for that reason.

**Where a safeguard fits.** A safeguard $G$ goes between the source and the body and interrupts or limits the transfer:

$$
S\thickspace\longrightarrow\thickspace G\thickspace\longrightarrow\thickspace B
$$

This is the logic behind IEC 62368-1, the product-safety standard for audio/video, information and communication equipment and office machines rated up to 600 V. Its reasoning is useful everywhere. Its numbers are not: do not carry them into medical, industrial-control, power-conversion or installation work. [IEC scope summary](https://www.iec.ch/blog/iec-masterclass-safety-audiovideo-and-ict-equipment)

**Key point.** Write the source, the transfer path and the body part for every hazard. If you cannot fill in one of the three, you have found the next thing to investigate.

### 1.3 Injury endpoints and source classes

**Six ways current causes harm.** An *endpoint* is the specific effect you are trying to prevent. Choose it before looking up any limit, because each has its own evidence and its own numbers.

| Endpoint | What happens | Where it starts (hand to feet, 50/60 Hz) | Why it matters |
|---|---|---|---|
| Perception and startle | A tingle, or a sudden jerk | 0.5 mA | Harmless in itself, but the person may fall or drop something |
| Let-go failure | Forearm muscles contract and the hand cannot open | 5 mA covers everyone; about 10 mA for adult men | Exposure continues, so everything else gets worse |
| Breathing interference | Chest muscles stay contracted while current flows | No agreed threshold (IEC TS 60479-1 §5.6). Treat anything over the 5 mA let-go level as a concern | Suffocation if the current is not interrupted |
| Ventricular fibrillation | The heart’s rhythm becomes disorganized and it stops pumping | About 40 mA beyond 3 s, 50 mA at 1 s, 400 mA at 0.1 s, 500 mA at 0.01 s | Fatal within minutes without defibrillation |
| Skin burns | Tissue heats where current is concentrated | Marks from 20 mA/mm²; charring possible above 50 mA/mm² | Deep damage can hide under a small surface mark |
| Secondary injury | A fall, collision, fire or loss of control | Any current that startles, so 0.5 mA | Can follow a shock that did no direct harm |

The current values are from IEC TS 60479-1:2005+AMD1:2016 §§5.2, 5.4, 5.7 and Figure 20. The fibrillation values are read from the lower curve, below which fibrillation is not expected.

Three mechanisms explain most of the table:

- **Why the hand cannot let go.** Current in the forearm stimulates both the muscles that close the hand and those that open it. The closing muscles are stronger, so the grip tightens. Alternating current repeats the stimulus every cycle and holds the contraction. [Fish and Geddes, 2009](https://pmc.ncbi.nlm.nih.gov/articles/PMC2763825/)
- **Why duration matters to the heart.** Part of each heartbeat, largely during the T wave of the ECG, is a *vulnerable period* in which a stimulus is most likely to trigger fibrillation. An alternating-current shock longer than one heartbeat is certain to stimulate during it. [Fish and Geddes, 2009](https://pmc.ncbi.nlm.nih.gov/articles/PMC2763825/)
- **Why burns are local.** Heating per unit volume is $J^2/\sigma$ in simple conductive tissue. Halve the contact area at the same current and the heating per unit volume at the contact rises fourfold.

The endpoints do not line up on a single scale. One milliampere is forty times below the fibrillation curve, yet it is twice the startle threshold and can make someone on a ladder fall. In the other direction, 400 mA through a 5 mm² contact is 80 mA/mm², enough to char skin, even on a path that never crosses the heart.

**The limits this course judges against.** Whenever the course says safe, unsafe, painful or acceptable, it is comparing a value with one of these.

| Quantity | Limit | What crossing it means | Source |
|---|---|---|---|
| Steady DC, ES1 | 60 V or 2 mA | Can be painful, and can startle (ES2) | IEC 62368-1 Table 4 |
| Steady DC, ES2 | 120 V or 25 mA | Can injure (ES3) | IEC 62368-1 Table 4 |
| Steady AC up to 1 kHz, ES1 | 30 V or 0.5 mA rms | Can be painful, and can startle (ES2) | IEC 62368-1 Table 4 |
| Steady AC up to 1 kHz, ES2 | 50 V or 5 mA rms | Some people cannot let go; ES3 | IEC 62368-1 Table 4 |
| Charged capacitor of 300 nF or more | ES1 60 V, ES2 120 V | Above 120 V: can injure (ES3) | IEC 62368-1 Table 5 |
| Stored energy in a capacitor | 100 J below 100 V; 1 J from 100 V; 0.25 J from 400 V | Controls are needed: burns at low voltage, reflex and shock at high voltage | NFPA 70E-2018 330.3(B) and 350.9; 2021 edition, Article 360 |
| Fibrillation, 50/60 Hz | 500 mA at 0.01 s; 400 mA at 0.1 s; 50 mA at 1 s; 40 mA beyond 3 s | Fibrillation becomes possible | IEC TS 60479-1 Figure 20 |
| Fibrillation, DC | About 500 mA for very short shocks; about 150 mA beyond 2 s | Fibrillation becomes possible | IEC TS 60479-1 Figure 22 |
| Single short impulse, pain | 50 to 100 × 10⁻⁶ A²s | Painful | IEC TS 60479-2 §11.3 |
| Single impulse of 4 to 10 ms, fibrillation | 500 mA rms (curve C1) | Fibrillation becomes possible; about 50% likely at three times this | IEC TS 60479-2 Figure 20 |
| Metal surface, brief touch | 70 °C under 1 s; 60 °C for 1 to 10 s | Above the class 1 touch temperature: pain, then burns | IEC 62368-1 Table 37 |

**How to use the table.** For the ES rows, a source stays in the class if *either* the voltage *or* the current is within the limit. The IEC 60479 rows describe effects on people, for a left-hand-to-feet path. The IEC 62368-1 rows are product requirements, which include margin. Being under a limit means “not expected to cause this effect under these conditions,” not “harmless.” 

**Reading the stored-energy row.** The 2018 edition of NFPA 70E states these thresholds for lasers (330.3) and for research laboratories (350.9), not for all equipment. For lasers it gives 0.25 J at 400 V or more, and 1 J above 100 V up to 400 V. For laboratories it adds 100 J at 100 V, and it lists 0.25 J without a voltage. The [later wording](https://www-group.slac.stanford.edu/esh/eshmanual/references/electricalReqHazEnergyThresholds.pdf) puts all capacitors in one article and ties each energy to a voltage, as in the table. These are workplace thresholds above which controls are required. They do not classify a product.

**Why the shock limits differ between standards.** NFPA 70E-2018 treats 50 V and 5 mA AC, or 100 V and 40 mA DC, as hazardous in those two articles. IEC 62368-1 starts lower, at 30 V or 0.5 mA AC and 60 V or 2 mA DC, because its class 1 is meant for anyone who touches a product, not for workers under a safety program. This course uses the lower IEC values.

**Three classes of source.** IEC 62368-1 sorts electrical sources (ES) by what they could do to a person:

| Class | Possible effect | Question to ask next |
|---|---|---|
| ES1 | May be felt, not painful | Does it stay ES1 when something fails? |
| ES2 | Painful, not injurious | Who can reach it, and what protects or instructs them? |
| ES3 | Can injure | What robust protection prevents contact? |

The class describes the *source*. It takes no credit for the box around it. An ES3 source behind good insulation is still ES3; the insulation is a safeguard, and it needs its own evidence. The protection required depends on who has access, so the standard separates *ordinary* persons (no special knowledge), *instructed* persons (told about the hazard, or supervised) and *skilled* persons (trained to recognize and avoid it). [IEC introduction and class summary](https://webstore.ansi.org/preview-pages/IEC/preview_iec62368-1%7Bed4.0%7Db.pdf)

**Words you will need for safeguards.** In plain language (the standard’s own definitions govern conformity work):

- *Basic* protection is the first layer. *Supplementary* protection is a second, independent layer for when the first fails.
- *Double* protection is both together. *Reinforced* protection is a single system built to be as good as both.
- An *interlock* is a switch that removes the hazard when a door or cover opens.
- *Electric strength* is an insulation’s ability to withstand a test voltage without breaking down.

**How a source is classified.** IEC 62368-1:2023 §§5.2.1–5.2.2 uses different rules for different waveforms. Pick the right route first:

| If the source is… | Use |
|---|---|
| Steady for at least 2 s | §5.2.2.2 and Table 4 |
| A charged capacitor | §5.2.2.3 and Table 5 |
| Single or repetitive pulses | §§5.2.2.4–5.2.2.5 |

For the steady voltage/current route, a source stays within a class if *either* its voltage *or* its current is within the limit. It leaves the class only when both are exceeded. Measure both with the network the standard prescribes.

**Worked example 1: a 72 V source that can be ES1.** This uses May 2023 Table 4, p. 86. Assume a steady 72 V DC source with 46 kΩ of series resistance. For this simulation, use the 2 kΩ measuring resistor permitted for DC by Table 4, note c. What changes if the series resistance drops to 22 kΩ?

- 72 V / (46 kΩ + 2 kΩ) = 1.5 mA. The open-circuit voltage exceeds 60 V, but the measured current stays below 2 mA. This state meets the original ES1 current criterion.
- With 22 kΩ instead, 72 V / (22 kΩ + 2 kΩ) = 3 mA. Both ES1 limits are exceeded in this state. Repeat the assessment for every required operating and fault condition before assigning a source class.

> **Edition gap.** The August 2025 correction updates Table 4. The revised entries were unavailable for comparison. Check the governing edition before using any limit for compliance.
>
> **A likely misprint in the May 2023 table.** For pure sine waves above 1 kHz, it prints the ES2 current limit as 5 × 0.95*f* mA, with *f* in kHz. At 100 kHz that gives 475 mA, but the next row allows only 100 mA above 100 kHz. The second edition used 5 + 0.95*f*, which gives exactly 100 mA. Used as printed, the formula would allow almost five times too much current at 100 kHz. This may be what the correction fixed, but that is an inference. Until you have the corrected table, use the sum, which is lower from about 1.3 kHz upward. This course does not use the entry.

**Worked example 2: the 400 V DC link.** Assume direct access to the isolated capacitor terminals.

1. It is a charged capacitor, so use Table 5 with the charging voltage and the rated capacitance plus its tolerance.
2. At +20%, 470 µF becomes 564 µF, far above the table’s 300 nF breakpoint.
3. In that range the ES1 and ES2 ceilings are 60 V and 120 V peak.
4. 400 V exceeds both, so the link is **ES3**.

If a rectifier still feeds the link, assess the sustained source as well. The enclosure can prevent access, but it does not change the class.

<details>
<summary>Going deeper: how faults and access change the assessment</summary>

- **Faults.** Under §5.2.1.1 an ES1 source must stay within ES1 in normal and abnormal operation, and after a single fault of any part that is not a safeguard. After a single fault of a basic or supplementary safeguard, up to ES2 is permitted. Apply any circuit-specific requirements of §5.3 as well.
- **Two separate “2 seconds.”** The 2 s that defines steady state is unrelated to the 2 s connector discharge test in §5.5.2.2 (Section 3.5).
- **Access.** Assess it separately under §5.3 and Annex V. For example, §5.3.1 requires double or reinforced protection between an accessible ES1 or ES2 circuit and a mains-connected ES3 source. Under §5.3.2.2 the appropriate probe must not touch bare internal ES3 parts, and above 420 V peak there is an additional air-gap requirement.
- **Conditions.** Use maximum working conditions, including tolerances.

</details>

**Key point.** Name the endpoint, find its limit, then compare. “Low voltage,” “limited current” and “low energy” mean nothing without the number they are being compared with.

### 1.4 How path and state change the hazard

The same source can be under every limit, painful or potentially lethal depending on two things: the *path* the current takes and the *state* of the equipment. Take the 400 V link from Section 1.1 and change one thing at a time.

**Three contact scenarios (path).**

| Scenario | Is there a loop? | Tissue at risk |
|---|---|---|
| **A. Two fingers of one hand** across the terminals | Yes, through the hand | Skin and hand. 400 mA through a 5 mm² contact is 80 mA/mm², over the 50 mA/mm² charring level. Little current crosses the chest |
| **B. One hand on each terminal** | Yes, arm to arm through the chest | Forearm muscles, breathing muscles, heart |
| **C. One hand on one terminal, feet on the floor** | Only if the other side of the link is connected to earth | If it is: heart and breathing muscles. If the link truly floats: no discharge loop |

Scenario C is the one that catches people. A link that floats on the schematic may be earthed by a filter capacitor, a scope probe or a fault. While the unit is plugged in, a link fed directly by a mains rectifier is not floating at all: its return path runs through the supply’s earthed conductor. Prove the isolation; do not assume it.

The path matters because it decides how much of the current passes near the heart. IEC 60479-1 handles this with a *heart-current factor*, which compares each path with the reference path from left hand to feet. In IEC TS 60479-1 Table 12 the left-hand-to-feet path has a factor of 1.0 and hand to hand 0.4, so 225 mA hand to hand carries about the same fibrillation risk as 90 mA from left hand to feet. The factors are rough estimates, and [later modeling](https://link.springer.com/article/10.1007/s11517-020-02284-9) questions some of them.

**The same contact, different skin.** Now hold scenario B fixed and change only the skin, using the simple model from Session 2 with two contacts and 1 kΩ inside the body:

| Skin at each contact | Total resistance | Starting current at 400 V DC | Against the limits |
|---|---:|---:|---|
| Dry, 100 kΩ | 201 kΩ | 2.0 mA | At the 2 mA DC startle threshold |
| Damp, 10 kΩ | 21 kΩ | 19 mA | Over 2 mA, under the 25 mA ES2 limit: painful |
| Broken down or cut, about 0 | 1 kΩ | 400 mA | Over the 150 mA DC fibrillation level for long shocks, even after the 0.4 hand-to-hand factor (160 mA) |

**Which row is realistic at 400 V?** The last one. IEC TS 60479-1 Table 1 gives a hand-to-hand impedance of about 950 Ω for half the population at 400 V, and 700 Ω for the lowest 5%, even with dry hands and a large contact area. High voltage breaks the skin down. The first row is what an ohmmeter would suggest, and it is wrong by a factor of two hundred.

**So is the shock survivable?** The current dies away as the capacitor empties. IEC TS 60479-2 converts a capacitor shock lasting three time constants to an equivalent rms current of $I_0/\sqrt6$. For 400 mA and a 0.47 s time constant, that is about 163 mA for 1.4 s. The fibrillation curves are for left hand to feet. At 1.4 s they start at roughly 45 mA for AC, which IEC TS 60479-2 §11.4.2 points to for capacitor shocks longer than 10 ms, and 150 mA for DC.

| Path | Equivalent current | Against 45 mA (AC curve) | Against 150 mA (DC curve) |
|---|---:|---|---|
| Left hand to feet | 163 mA | Over | Over |
| Hand to hand (× 0.4) | 65 mA | Over | Under |

Fibrillation is possible on either path, so treat the link as potentially lethal. That is a judgment about risk, not a prediction for one person.

**The same equipment, different states.** Finally hold the contact fixed and change the equipment:

| State | Voltage at the link | Against the 60 V and 120 V limits | What stands between the source and a person |
|---|---:|---|---|
| Running, cover closed | 400 V, sustained | Over both | Enclosure |
| Unplugged 10 s, bleeder working | 0.03 V | Under both | Nothing, and nothing shows that the bleeder worked. Measure before touching |
| Unplugged 10 s, bleeder open | 400 V, stored | Over both | Nothing |
| Cover open, still plugged in | 400 V, sustained | Over both | Nothing, unless an interlock removes the feed |

A full analysis therefore covers at least four conditions: **normal** operation, **abnormal** operation (overload, blocked vent, wrong setting), **single fault** (one part failed), and **service** (cover off, interlock defeated).

**Key point.** A hazard statement without a path and a state is incomplete. Always ask: from where to where, through what, and with what failed?

> **Instructor.** Draw the link and a figure on the board. Have participants trace the loop with a finger for each scenario before you reveal the table. Most errors in C come from assuming an earth connection, or assuming there is none.

### 1.5 Build an energy inventory

**Your task.** A product contains AC mains, an isolated 24 V rail, a 400 V DC link, a supercapacitor backup rail, a metal enclosure, user connectors and a service panel. For each source, write one line with seven entries:

$$
(S,\thickspace\text{state},\thickspace T,\thickspace B,\thickspace\text{endpoint},\thickspace G,\thickspace\text{verification})
$$

That is: the source, the operating or fault state, the transfer path, the body part, the injury endpoint, the safeguard, and the test that proves the safeguard works.

**One line completed for you.** *400 V DC link; unplugged with the bleeder open; contact across the terminals through the service opening; hand to hand; fibrillation or contact burn; bleeder plus interlocked inner cover; measure residual voltage against time with one bleeder branch opened.*

**Hint.** Three of the seven items are not sources. Decide which, and say what source could stand behind each one.

<details>
<summary>Check your inventory</summary>

The enclosure, the user connectors and the service panel are transfer points, not sources. The four sources:

| Source and provisional class | State to worry about | Path and body part | Endpoint | Safeguard | Verification |
|---|---|---|---|---|---|
| AC mains, ES3 (230 V against a 50 V ES2 limit) | Damaged cord or failed basic insulation | Finger to live part, return through earth; hand to foot | Let-go failure, fibrillation | Reinforced insulation, or basic insulation plus bonding and disconnection | Access probe, electric strength, bond resistance, clearing time |
| Isolated 24 V rail, ES1 candidate (24 V against 60 V) | Isolation or regulator failure | Both poles, or one pole and earth; hand to hand | Perception; local burn if a ring shorts the rail | Reinforced isolation, overvoltage and current limiting | Voltage and current in normal, abnormal and fault states |
| 400 V DC link, ES3 (400 V against 120 V; 37.6 J against 0.25 J) | Unplugged, bleeder open | Across the terminals; hand to hand | Fibrillation, contact burn | Bleeder plus interlocked inner cover | Residual voltage against time with one branch open |
| Supercapacitor rail, class set by voltage and energy (below 100 V, compare with 100 J) | Service, with input power removed | Tool or ring across the terminals; fingers, eyes | Burn, arc, ignition; shock is not the main concern below 60 V | Insulated terminals, fuse, discharge means | Short-circuit current, stored energy, fuse clearing |

For the transfer points: the enclosure becomes live if basic insulation fails, so bonding and disconnection must act. The connectors carry whatever a failed regulator puts on them. The panel exposes the mains and the DC link during service.

</details>

**How it is marked.** A line that says only “high voltage” earns nothing. Every line needs a path, an endpoint and the limit you compared with. Every class is provisional until it is tested.

> **Instructor.** Work in teams of three or four, then compare one line per team. Full answers and marking notes: [Session 1 worked answers](answer-key.md#session-1).

### 1.6 Check your understanding

Answer from memory, then open the answers.

1. Why is $E_0=\tfrac12CV^2$ useful but not enough to classify a charged capacitor?
2. Name the three blocks for a wet hand touching a damaged mains cord.
3. What is the difference between a source class and a safeguard claim?

<details>
<summary>Answers</summary>

1. It gives the most energy the capacitor can release, which you can compare with the stored-energy threshold for its voltage. The product standard classifies a charged capacitor by its voltage and its capacitance including tolerance, not by joules. Injury also depends on path, time and access, none of which appear in the formula.
2. **Source:** the mains, which has low impedance and lasts until something disconnects it. **Transfer:** broken insulation, a wet low-resistance contact and a return path through earth. **Body part:** a named one, such as the forearm muscles or the heart on a hand-to-foot path.
3. The class says what the source could do with nothing in the way. A safeguard claim says that a named barrier or function prevents the transfer, under stated faults, with evidence.

</details>

---

# Session 2 — Excitable tissue and body impedance

Two things decide what a given voltage does to a person: how easily current gets through the body, and how strongly nerve and muscle respond to that current. Both change with time and frequency. This session builds a simple model of each.

**By the end you can:**

- explain why a short pulse needs more current than a long one;
- say what let-go data show, and what they do not;
- calculate the impedance of a two-contact body model at any frequency.

## Session overview

| Section | Topic | Format |
|---|---|---|
| 2.1 | The membrane as a leaky capacitor | Lesson |
| 2.2 | Strength–duration laws | Lesson with calculator |
| 2.3 | Let-go current and frequency | Reading the evidence |
| 2.4 | Skin and internal impedance | Lesson with calculator |
| 2.5 | How sensitive is body impedance? | Exercise |
| 2.6 | Check your understanding | One question |

### 2.1 The membrane as a leaky capacitor

A nerve or muscle cell is wrapped in a thin membrane that keeps a small voltage across itself. When an outside current shifts that voltage far enough, the cell “fires”: a nerve sends a signal, a muscle contracts. Reaching that point is what we mean by *excitation*.

Electrically, a patch of membrane behaves like a capacitor with a leak across it. The insulating layer stores charge ($C_m$). Channels through it let charge escape ($R_m$). Picture filling a bucket that has a hole in it: fill quickly and the level rises; fill slowly and the hole keeps up.

Writing the current balance, with $k$ describing how much of the applied current acts on this membrane, gives

$$
C_m\frac{dv_m}{dt}+\frac{v_m}{R_m}=kI(t),
\qquad
\tau_m=R_mC_m
$$

The first term charges the membrane. The second is the leak. The *time constant* $\tau_m$ sets the pace: changes much faster than $\tau_m$ barely register, and changes much slower are followed fully.

**Response to a steady pulse.** Switch on a constant current $I_0$ at $t=0$ with the membrane at rest. The voltage climbs and levels off:

$$
v_m(t)=kR_mI_0\left(1-e^{-t/\tau_m}\right)
$$

| Pulse length | Fraction of the final voltage reached |
|---:|---:|
| $0.1\thinspace\tau_m$ | 10% |
| $\tau_m$ | 63% |
| $3\thinspace\tau_m$ | 95% |

A pulse lasting only a tenth of a time constant gets the membrane just 10% of the way. To reach the same firing voltage it needs about ten times the current. That is the whole idea behind the next section.

**Key point.** Tissue responds to current accumulated over time, minus what leaks away. Current alone, without a duration, does not predict excitation.

### 2.2 Strength–duration laws

**The question.** How much current does it take to excite the tissue with a pulse of length $T$?

**From the membrane model.** Excitation happens when $v_m$ reaches a threshold $V_{th}$ at the end of the pulse. Solving for the current gives the *exponential* law:

$$
I_{th}(T)=\frac{I_{rh}}{1-e^{-T/\tau_m}},
\qquad
I_{rh}=\frac{V_{th}}{kR_m}
$$

Two terms describe the curve:

- **Rheobase**, $I_{rh}$, is the smallest current that can excite the tissue, however long it lasts.
- **Chronaxie**, $T_c$, is the pulse length at which the threshold is twice the rheobase. In this model $T_c=\tau_m\ln 2\approx 0.69\thinspace\tau_m$.

**The two ends of the curve.**

$$
T\gg\tau_m:\quad I_{th}\rightarrow I_{rh}
\qquad\qquad
T\ll\tau_m:\quad I_{th}\thinspace T\rightarrow I_{rh}\tau_m
$$

Long pulses need a fixed *current*. Short pulses need a fixed *charge*, so halving the pulse length doubles the current required.

**Worked example.** Take a rheobase of 5 mA and $\tau_m=1$ ms. These are illustrative numbers, not limits.

| Pulse length | Threshold current | Threshold charge |
|---:|---:|---:|
| 0.1 ms | 52.5 mA | 5.3 µC |
| 0.69 ms (chronaxie) | 10.0 mA | 6.9 µC |
| 1 ms | 7.9 mA | 7.9 µC |
| 3 ms | 5.3 mA | 15.8 µC |
| 10 ms | 5.0 mA | 50 µC |

Read down the columns. The current levels off at 5 mA for long pulses. The charge levels off near 5 µC for short ones.

<!-- site:lab-sd -->
![Log-log plot of threshold current over rheobase against pulse duration over membrane time constant. The solid exponential RC curve and the dashed hyperbolic Weiss curve cross at chronaxie, where both equal two, and approach the same rheobase at long duration. At short duration the exponential curve lies about 1.44 times higher.](figures/figure-2A.svg)

*Figure 2A. Exponential RC and hyperbolic (Weiss) curves matched at chronaxie. They share a rheobase but not a short-pulse charge. Model curves only; neither side of a curve is “safe.”*
<!-- /site -->

**A second law: Weiss.** Before the membrane model, Weiss found from experiments that threshold charge rises in a nearly straight line with pulse length. Dividing by $T$ gives the *hyperbolic* law:

$$
I_{th}(T)=I_{rh}\left(1+\frac{T_c}{T}\right)
$$

It also gives twice the rheobase at $T=T_c$. [Bähring and Bauer, 2014](https://pmc.ncbi.nlm.nih.gov/articles/PMC4154267/)

**How the two compare.** Match them at chronaxie and they agree there and at long durations. They disagree for short pulses, where the hyperbola’s threshold charge falls up to 31% lower, because it tends to $I_{rh}\tau_m\ln 2$ instead of $I_{rh}\tau_m$. In the example above, the 0.1 ms threshold is 52.5 mA by one law and 39.7 mA by the other. Always say which law you used. For short pulses near an electrode, detailed models can differ from both. [Boinagrov et al., 2010](https://pubmed.ncbi.nlm.nih.gov/20702740/)

<details>
<summary>Going deeper: names, history and limits of the model</summary>

- **Naming.** This course names the curves by shape: *exponential RC* and *hyperbolic (Weiss)*. Sources disagree on whose name goes where. [Rattay et al., 2012](https://pmc.ncbi.nlm.nih.gov/articles/PMC3401985/) credit the exponential to Lapicque (1907) and the hyperbola to Weiss (1901). Others credit Blair with the exponential and call the hyperbola Lapicque’s or Weiss–Lapicque. Check the equation, not the name. Lapicque introduced the terms rheobase and chronaxie.
- **What the model leaves out.** Real membranes have voltage-controlled channels, adapt to slow stimuli, and sit in tissue of varied shape. A measured chronaxie therefore need not equal $\tau_m\ln 2$.
- **Other ways to match.** Match the two laws on short-pulse charge instead ($T_c=\tau_m$) and their chronaxies disagree. No choice makes them the same curve.

</details>

**Key point.** Long exposure: think current. Very short exposure: think charge. The changeover is around the tissue’s time constant.

### 2.3 Let-go current and frequency

**What was measured.** From the 1940s, Charles Dalziel measured *let-go current*: the highest current at which a volunteer gripping a conductor could still release it. Later work with Lee summarized the lower end of the range at power frequency. The estimated levels at which 99.5% of the group could still let go were about **9 mA for men and 6 mA for women**. [Dalziel and Lee, 1968](https://doi.org/10.1109/TIGA.1968.4180929); [abstract](https://content.nfpa.org/-/media/Project/Storefront/Catalog/Files/Research/Research-Foundation/Reports/RFMarinaRiskReduction.pdf?rev=cae69fe5d5e44460bd2147e03a721615#page=117)

**How to read those numbers.**

| The data say | The data do not say |
|---|---|
| An estimated 99.5% of the tested groups could release at these levels | That any one person can let go at 6 mA. IEC TS 60479-1 uses 5 mA to cover the whole population |
| Results for the adults tested, under the contact conditions of the study | Results for children, wet hands or other contacts |
| When escape fails | When the heart fibrillates. That curve starts far higher, at 50 mA for 1 s |
| Current conducted through a contact | Effects of exposure to a radio-frequency field |

**The effect of frequency.** Dalziel and colleagues found people most sensitive around ordinary power frequencies. Dalziel and Lagen’s 1941 account covered direct current to 10,000 cycles per second and reached the same conclusion. [Scan, March 1941](https://worldradiohistory.com/Archive-Electronics/40s/Electronics-1941-03.pdf) Well above that region, let-go current rises. The membrane model explains why: when current reverses much faster than $\tau_m$, each half-cycle undoes the charging done by the last before the membrane can reach threshold.

<!-- site:dalziel -->
<!-- /site -->

**Why “high frequency is safe” is wrong.** Three things go wrong with that conclusion:

1. **More current flows.** Section 2.4 shows that skin impedance falls as frequency rises.
2. **Heating does not care about frequency in the same way.** When nerves stop responding, there is less warning while tissue is still being heated, so burns can become the governing injury.
3. **Each endpoint has its own frequency factor.** IEC TS 60479-2:2007 §3.1 defines the factor relative to the 50/60 Hz threshold *for the same effect*. Its §§4.2.2 and 4.3.2 discuss let-go, while §4.3.3 identifies a gap for fibrillation in that edition. Never use a let-go factor to estimate a cardiac threshold.

IEC TS 60479-2:2007 §§1 and 4 cover conducted sinusoidal current above 100 Hz. The [2019 scope](https://webstore.iec.ch/en/publication/63392) describes extension methods for pure sinusoids up to 150 kHz.

**Direct current differs again.** The AC let-go threshold does not transfer to steady DC. IEC TS 60479-1:2005+AMD1:2016 §§3.2, 5.5 and 6.2 treat the AC endpoints and the DC response separately.

**Key point.** Let-go is about escape, not lethality. Quote it with its frequency, population and test conditions, or do not quote it.

> **Instructor.** Give pairs one sentence to correct: “6 mA is safe because people can let go.” Expect three corrections: percentile, endpoint and duration. The foundational frequency paper is [Dalziel, Ogden and Abbott, 1943](https://doi.org/10.1109/T-AIEE.1943.5058642). Its curves have not been digitized here, so do not sketch one from memory.

### 2.4 Skin and internal impedance

**The body in three pieces.** Current entering one hand and leaving the other crosses skin, then internal tissue, then skin again:

$$
Z_b=Z_{contact\thinspace1}+R_{int}+Z_{contact\thinspace2}
$$

- **Skin.** The dry outer layer, the *stratum corneum*, is a poor conductor only micrometres thick. A thin insulator between two conductors is also a capacitor. So each contact acts as a large resistance $R_{sc}$ in parallel with a capacitance $C_{sc}$. [Bora and Dasgupta, 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC8687402/); [Abe and Nishizawa, 2021](https://pubmed.ncbi.nlm.nih.gov/34849444/)
- **Internal tissue.** Below the skin, tissue is wet and salty and conducts well. Treat it as a small resistance $R_{int}$.

**Why frequency matters.** The capacitor offers a second route through the skin that gets easier as frequency rises. For each contact:

$$
Z_{sc}=\frac{R_{sc}}{1+jf/f_c},
\qquad
f_c=\frac{1}{2\pi R_{sc}C_{sc}}
$$

To find the body impedance, add this complex value twice to $R_{int}$, then take the magnitude. For one contact alone the magnitude is $R_{sc}/\sqrt{1+(f/f_c)^2}$.

- Well below the *corner frequency* $f_c$, current uses the resistive route and skin protects well.
- Well above it, current passes through the capacitance and skin protects little.
- At very high frequency only $R_{int}$ is left.

**Worked example.** Take $R_{sc}=100$ kΩ, $C_{sc}=20$ nF and $R_{int}=1$ kΩ. The corner frequency is 79.6 Hz.

| Frequency | Body impedance | Current at 50 V rms | Against the ES1 current limit |
|---:|---:|---:|---|
| 50 Hz | 170 kΩ | 0.29 mA | Under 0.5 mA, for this small dry contact only |
| 1 kHz | 16.0 kΩ | 3.1 mA | Over: six times 0.5 mA |
| 10 kHz | 1.9 kΩ | 26.5 mA | Over: five times 5 mA |

The ES1 limit for a sinusoid rises with frequency above 1 kHz, to 5 mA at 10 kHz, because nerves respond less (IEC 62368-1 Table 4). The current through this body model rises faster than the limit does, so the source gets worse, not better. **Do not read the first row as “50 V is harmless.”** The model’s 170 kΩ fits only a very small, dry contact. With a large dry contact, IEC TS 60479-1 Table 1 gives about 2500 Ω at 50 V for half the population. That passes 20 mA, four times the 5 mA let-go level.

This comparison uses the simple model for teaching. A real classification uses the prescribed measuring network.

The same 50 V drives ninety times more current at 10 kHz than at 50 Hz in this model. Remember the order: add real and imaginary parts first, take the magnitude last.

<!-- site:lab-z -->
<!-- /site -->

**Two effects that pull in opposite directions.** As frequency rises, *more* current flows but tissue is *less* responsive to it. Which one wins depends on the endpoint and the frequency. You need numbers for both before drawing a conclusion.

**Why “1 kΩ for a person” is only a scenario.** Real body impedance changes with

- **voltage:** the relation is nonlinear, and impedance falls as voltage rises. Breakdown of the outer skin is reported at 500 V or more ([Fish and Geddes, 2009](https://pmc.ncbi.nlm.nih.gov/articles/PMC2763825/)), but do not read that as a voltage below which skin protects you;
- **moisture, contact area and pressure:** wet, large or firm contacts have lower impedance;
- **time:** skin can change during the shock itself;
- **path and person.**

IEC TS 60479-1:2005+AMD1:2016 §4 describes these dependencies. A fixed RC model holds only for the conditions it was fitted to. For a touch-current test, use the measuring network the product standard prescribes. IEC 62368-1:2023 §5.7 specifies the applicable IEC 60990 network; a 1 kΩ resistor cannot stand in for it.

<details>
<summary>Going deeper: electrode resistance and the constant-phase element</summary>

A fuller contact model adds a series resistance $R_e$ for the electrode and electrolyte:

$$
Z_{contact}=R_e+\left(\frac{1}{R_{sc}}+j\omega C_{sc}\right)^{-1}
$$

Measured skin rarely behaves like one ideal capacitor, because its layers have a spread of properties. A *constant-phase element* often fits better:

$$
Z_{CPE}=\frac{1}{Q(j\omega)^\alpha},\qquad 0<\alpha\le1
$$

Here $Q$ is a fitting coefficient, not charge, and $\alpha=1$ gives back an ideal capacitor. Use it when measured magnitude and phase call for it. Do not add parameters your data cannot identify.

</details>

**Key point.** Dry skin is the body’s main electrical barrier, and it is unreliable: water, damage, voltage and frequency all reduce it. At 400 V, IEC’s median figure is under 1 kΩ. Never count on skin as a safeguard.

### 2.5 How sensitive is body impedance?

**Your task.** Use two identical contacts with $C_{sc}=20$ nF, $R_{int}=1$ kΩ and $R_e=0$.

1. Find $f_c$ and $\lvert Z_b\rvert$ at 50 Hz, 1 kHz and 10 kHz for dry skin, $R_{sc}=100$ kΩ.
2. Repeat for wet skin, $R_{sc}=10$ kΩ.
3. Where does wetting matter most, and why?
4. Explain why the current ratios still do not predict let-go.

You can check your numbers with the calculator in Section 2.4. The values are for teaching, not standard body impedances.

<details>
<summary>Check your answers</summary>

| Skin | $f_c$ | 50 Hz | 1 kHz | 10 kHz |
|---|---:|---:|---:|---:|
| Dry, 100 kΩ | 79.6 Hz | 170.2 kΩ | 15.98 kΩ | 1.89 kΩ |
| Wet, 10 kΩ | 796 Hz | 20.96 kΩ | 13.10 kΩ | 1.94 kΩ |

**Where wetting matters.** At 50 Hz it cuts impedance by a factor of eight. At 50 V that takes the model’s current from 0.29 mA, under the 0.5 mA startle threshold, to 2.4 mA, nearly five times that threshold. Both assume a small contact. A large one could pass 20 mA (Section 2.4). At 10 kHz it makes almost no difference, because current already bypasses the skin resistance through the capacitance. The wet value is even slightly higher at 10 kHz. That is real behavior of this model with $C_{sc}$ held fixed; a real wet contact usually has a larger area and capacitance too.

**Why this does not predict let-go.** These ratios say how much current *flows*. Let-go depends on how much is *needed* at that frequency, and that threshold also rises. You need the ratio of the two, for the same path, contact and population. The circuit contains no nerve or muscle.

</details>

> **Instructor.** The common error is adding $\lvert Z_{sc}\rvert$ to $R_{int}$ as if both were real numbers. Full complex values: [Session 2 worked answers](answer-key.md#session-2).

### 2.6 Check your understanding

The frequency of a 50 V source rises from 50 Hz to 10 kHz. Name one effect that increases the hazard and one that decreases it. What would you need to know to combine them?

<details>
<summary>Answer</summary>

**Increases:** skin capacitance bypasses the skin resistance, so more current flows. **Decreases:** the membrane cannot follow the fast reversals, so more current is needed to excite it. **To combine them** you need a current boundary for one named endpoint at that frequency, the path and contact condition, and a separate check on heating, because burns can govern once stimulation becomes weak.

</details>

---

# Session 3 — Capacitor discharge dynamics

A charged capacitor is a source with a built-in clock: its current starts high and dies away. This session follows the energy from storage, through the body model, to a design that removes it before anyone can touch it.

**By the end you can:**

- calculate stored energy, discharge current, charge and the body’s share of the energy;
- explain why two sources with the same joules can act very differently;
- design a bleeder that still works at worst-case tolerance and after a fault.

## Session overview

| Section | Topic | Format |
|---|---|---|
| 3.1 | How a capacitor stores energy | Lesson |
| 3.2 | The discharge: current, charge and energy | Lesson with calculator |
| 3.3 | How tissue filters the pulse | Lesson with explorer |
| 3.4 | Where the ideal model breaks down | Model audit |
| 3.5 | Design a bleeder that survives a fault | Lesson and exercise |
| 3.6 | Check your understanding | Rank three capacitors |

### 3.1 How a capacitor stores energy

Charging a capacitor means moving charge from one plate to the other. The first bit of charge moves easily. Each further bit must be pushed against the voltage already there, so it costs more. Adding up the work from zero to $Q$:

$$
W=\int_0^Q\frac{q}{C}\thinspace dq=\frac{Q^2}{2C}=\frac12CV^2
$$

**Voltage counts twice.** Doubling capacitance doubles the energy. Doubling voltage quadruples it. For the 470 µF link:

| Voltage | Stored energy | Compared with 400 V | Stored-energy threshold at that voltage | Compared with the threshold |
|---:|---:|---:|---:|---:|
| 60 V | 0.85 J | 2% | 100 J | Under |
| 200 V | 9.4 J | one quarter | 1 J | 9 times it |
| 400 V | 37.6 J | — | 0.25 J | 150 times it |
| 440 V (+10%) | 45.5 J | +21% | 0.25 J | 182 times it |

The threshold itself falls as voltage rises, because higher voltage breaks through skin and drives the energy into the body faster. So voltage hurts twice: it raises the energy and lowers the amount you can tolerate.

Two consequences for design:

- **Check the highest voltage, not the nominal.** A 10% overvoltage adds 21% to the energy.
- **Lowering the voltage is the most effective way to cut stored energy,** if the circuit allows it.

**Key point.** Stored energy tells you the most a capacitor can deliver. It says nothing yet about how fast, or to whom.

### 3.2 The discharge: current, charge and energy

**The circuit.** Connect a capacitor charged to $V_0$ across a total resistance

$$
R_\Sigma=R_s+R_c+R_b
$$

where $R_s$ is any series resistance in the source, $R_c$ is both skin contacts together, and $R_b$ is the internal body resistance without the contacts. The capacitor’s own voltage drives the current, so $R_\Sigma i=q/C$. Because the current drains the charge, $i=-dq/dt$. Together:

$$
\frac{dq}{dt}=-\frac{q}{R_\Sigma C}
$$

The rate of loss is proportional to what is left, which is the signature of an exponential decay:

$$
v_C(t)=V_0e^{-t/\tau_s},
\qquad
i(t)=\frac{V_0}{R_\Sigma}e^{-t/\tau_s},
\qquad
\tau_s=R_\Sigma C
$$

**How to picture the time constant.**

| Time | Voltage and current left | Energy left |
|---:|---:|---:|
| $\tau_s$ | 37% | 14% |
| $2\tau_s$ | 14% | 1.8% |
| $3\tau_s$ | 5% | 0.25% |

**Charge and energy delivered.** Left to finish, the discharge delivers all the charge, $Q=CV_0$. The charge delivered by time $T$ is $CV_0(1-e^{-T/\tau_s})$. The energy divides between the resistances in proportion to their size:

$$
W_k=\frac{R_k}{R_\Sigma}\cdot\frac12CV_0^2
$$

**Worked example.** A 100 µF capacitor at 400 V discharges through $R_s=500$ Ω, $R_c=2000$ Ω and $R_b=500$ Ω.

- Stored energy: $\tfrac12(100\times10^{-6})(400)^2=8.0$ J
- Peak current: $400/3000=0.133$ A
- Time constant: $3000\times100\times10^{-6}=0.30$ s
- Charge: $100\times10^{-6}\times400=0.040$ C
- Energy: 1.33 J in the source resistance, **5.33 J in the skin contacts** and 1.33 J inside the body

**Judge it.** 8.0 J at 400 V is 32 times the 0.25 J threshold, and 400 V is over the 120 V ES2 ceiling, so this is an ES3 source. The peak of 133 mA is over the 2 mA DC startle threshold but under the 500 mA fibrillation level for very short shocks. The shock lasts 0.9 s, so check it as a long one: its equivalent rms current is $133/\sqrt6=54$ mA. From left hand to feet that is at the 50 mA AC curve for 1 s, so fibrillation cannot be ruled out. Hand to hand, the 0.4 factor brings it to 22 mA, under the curve but still over the 5 mA let-go level.

Two thirds of the energy heats a thin layer at the contacts. That is why burns appear there. To get the total body share, add the contact and internal parts. If a problem gives one lumped value for the body and its contacts, use it once and set $R_c=0$.

<!-- site:lab-cap -->
<!-- /site -->

**How long does the shock last?** An exponential never quite reaches zero, so a convention is needed. For capacitor discharges, [IEC TS 60479-2:2007](https://webstore.iec.ch/en/publication/2222) §§3.8–3.9 and 11.2 use the time for the current to fall to 5% of its peak:

$$
t_i=\tau_s\ln 20\approx3\thinspace\tau_s
$$

[IEC 60479-2:2019 §3.9](https://cdn.standards.iteh.ai/samples/102313/18ea5a5451cf4f3bad4023ded332d0be/IEC-60479-2-2019.pdf#page=12) keeps this definition. It matters because the impulse data apply only to a limited range of durations:

| Discharge path | $\tau_s$ | Time to 5% | Inside the 0.1–10 ms range? |
|---|---:|---:|---|
| 1 µF through 3 kΩ | 3 ms | 8.99 ms | Yes, by duration alone |
| 470 µF through 1 kΩ | 0.47 s | 1.41 s | No |
| 470 µF through 10 kΩ | 4.7 s | 14.1 s | No |

IEC TS 60479-2:2007 §1 covers single impulses of specified shapes lasting 0.1–10 ms. IEC 60479-2:2019 also addresses multiple successive impulses. Do not apply the single-pulse result to a pulse train, and do not stretch the short-impulse data to cover the long discharges in the table. The 5% rule describes the waveform. It is not a safe voltage, a trip time or an IEC 62368-1 limit. A bleeder discharging inside an enclosure does not itself mean that anyone was exposed.

**Judging a short capacitor shock.** For a single discharge lasting up to 10 ms, IEC TS 60479-2 §11 uses the *specific fibrillating energy*, the integral of current squared:

$$
F_e=\int i^2\thinspace dt=\frac12I_0^2\tau_s=\frac{E_0}{R_\Sigma}
$$

Compare it with two levels. Pain starts at about 50 to 100 × 10⁻⁶ A²s. Fibrillation becomes possible at about 500 mA rms for pulses of 4 to 10 ms (curve C1 in Figure 20), which is 1000 × 10⁻⁶ A²s at 4 ms. A 50% chance takes roughly ten times more, but judge against C1, where the risk begins, not against even odds. IEC’s own example, 1 µF through 1000 Ω, shows the scale:

| Charging voltage | Stored energy | $F_e$ | Effect given by IEC |
|---:|---:|---:|---|
| 100 V | 5 mJ | 5 × 10⁻⁶ A²s | Disagreeable |
| 1,000 V | 0.5 J | 500 × 10⁻⁶ A²s | Painful |
| 10,000 V | 50 J | 50,000 × 10⁻⁶ A²s | Fibrillation likely |

“Painful” still matters. At 0.5 J and 1000 V the shock is over the 0.25 J threshold, because the reflex can injure even when the heart is not at risk.

**Key point.** Four numbers describe a discharge: peak current $V_0/R_\Sigma$, time constant $R_\Sigma C$, charge $CV_0$ and energy $\tfrac12CV_0^2$. Calculate all four.

### 3.3 How tissue filters the pulse

**Two clocks.** The source has a time constant $\tau_s$. The membrane from Session 2 has its own, $\tau_m$. What the tissue feels depends on how they compare.

Feed the decaying current $I_0e^{-t/\tau_s}$ into the membrane equation:

$$
C_m\frac{dv_m}{dt}+\frac{v_m}{R_m}=kI_0e^{-t/\tau_s}
$$

Starting from rest, the solution is the difference of two exponentials:

$$
v_m(t)=kR_mI_0\thinspace\frac{\tau_s}{\tau_s-\tau_m}\left(e^{-t/\tau_s}-e^{-t/\tau_m}\right)
$$

The membrane voltage rises while the current is strong, peaks, then falls as the current dies. The peak comes at

$$
t_{pk}=\frac{\tau_s\tau_m}{\tau_s-\tau_m}\ln\frac{\tau_s}{\tau_m}
$$

When the two time constants are equal, both formulas become 0/0, but the response itself is well behaved: $v_m=kR_mI_0\thinspace(t/\tau)\thinspace e^{-t/\tau}$, with its peak at $t=\tau$.

**Three cases.**

| Case | What the tissue experiences |
|---|---|
| $\tau_s\ll\tau_m$ | The pulse ends before the membrane has charged. At one tenth of $\tau_m$ the peak is 8% of the steady response |
| $\tau_s\approx\tau_m$ | The best match. For a given energy, series resistance and membrane, the response peaks here |
| $\tau_s\gg\tau_m$ | The membrane follows the current. It acts like a sustained shock, so let-go and heart timing matter more |

<!-- site:lab-mem -->
![Discharge loop and membrane model schematics above two plots sharing a time axis in units of the membrane time constant. The upper plot shows normalized source current for source-to-membrane time-constant ratios of 0.1, 1 and 10. The lower plot shows the membrane response, whose peak is higher and later as the ratio increases.](figures/figure-3B.svg)

*Figure 3B. Source and tissue time constants at equal initial current. The longer pulse also carries more charge and energy, so this figure does not compare equal-energy sources. The threshold line is illustrative.*
<!-- /site -->

**Equal joules, unequal effect.** Compare two capacitors that both store 0.10 J, each discharging through 2 kΩ into tissue with $\tau_m=1$ ms:

| | 0.2 µF at 1000 V | 20 µF at 100 V |
|---|---:|---:|
| Stored energy | 0.10 J | 0.10 J |
| Peak current | 0.50 A | 0.050 A |
| Time constant | 0.40 ms | 40 ms |
| Charge | 0.20 mC | 2.0 mC |
| Peak membrane drive, $v_m/(kR_m)$ | 0.109 A | 0.045 A |
| Stored-energy threshold at that voltage | 0.25 J: under | 1 J: under |
| $F_e$, against 50 to 100 × 10⁻⁶ A²s for pain | 50 × 10⁻⁶: at the pain level | Shock lasts 0.12 s, too long for this measure |
| IEC 62368-1 Table 5 | Over ES2: **ES3** | Between 60 V and 120 V: **ES2** |

Same energy, ten times the current one way, ten times the charge the other way, and a model response that differs by a factor of 2.4. Both are under the stored-energy threshold for their voltage, yet the product standard puts them in different classes. The reason is skin: 1000 V is above the 500 V or so at which breakdown is reported, and 100 V is well below it. Joules describe the source. They do not rank the hazard on their own.

**No limit exists for the membrane number.** The $v_m/(kR_m)$ row compares one pulse with another. It cannot tell you whether either is safe.

<details>
<summary>Going deeper: the case for energy</summary>

Dalziel’s 1953 study of impulse currents reached a different emphasis. It treated the energy of the discharge as the main hazard for short shocks, with crest current, charge and duration secondary. [Dalziel, 1953](https://doi.org/10.1109/AIEEPAS.1953.4498738); [abstract](https://scilit.com/publications/2d7cea18314db4ea6eb30da5cf998c7b)

The two views are closer than they look. (This comparison is the course’s inference, not Dalziel’s.) For an exponential pulse through a fixed body resistance, body energy is

$$
W_b=\frac12R_bI_0^2\tau_s
$$

so it already combines peak current and duration. In the membrane model, at equal stored energy and resistance, a tenfold mismatch between $\tau_s$ and $\tau_m$ still gives 67% of the best-matched response. A hundredfold mismatch gives only 26%.

So energy ranks short pulses reasonably well when the path, the body resistance and the endpoint stay the same. It does not rank sources with different impedances, contact conditions, durations or endpoints. Do not use Dalziel’s formulas as present-day limits.

</details>

**Key point.** Compare the source’s time constant with the tissue’s. The same energy can be mostly wasted or efficiently delivered depending on that ratio.

### 3.4 Where the ideal model breaks down

The equations so far assume a perfect capacitor, a fixed resistance and an instant, steady contact. Real discharges break each assumption. For every one, ask: does it make my answer optimistic?

**1. Skin does not stay a resistor.** Two effects both raise the current above the simple estimate.

- *Capacitance.* At first contact the skin’s capacitance is uncharged, so for a moment it carries current freely. With the Session 2 values, 400 V drives a spike of about 0.4 A that fades in roughly 10 µs, then settles near 2 mA. A DC calculation misses the spike. How bad is it? Its $F_e$ is about 0.8 × 10⁻⁶ A²s, some sixty times below the pain level, so the spike matters for measurement more than for injury.
- *Breakdown.* If the voltage punctures the outer skin, resistance collapses during the shock. This one does matter. In the table in Section 1.4 the current rises from 2 mA, the DC startle threshold, to 400 mA, over the 150 mA fibrillation level for long shocks. The time constant of the 470 µF discharge drops from 94 s to 0.47 s.

**2. Series resistance inside the capacitor.** Every capacitor has an equivalent series resistance (ESR), often well under an ohm. Against a body path of kilohms it changes nothing. Against a dropped screwdriver it is most of the circuit and helps set the peak current.

**3. Inductance.** Leads and busbars add inductance, which limits how fast current can rise. Again it depends on the path:

| Path | Resistance | Effect of 1 µH |
|---|---:|---|
| Through a person | about 1 kΩ | Rise time around 1 ns. Ignore it |
| Tool across the 470 µF, 400 V link | about 0.05 Ω | Peak falls from an ideal 8000 A to about 4600 A, and the current rings |

The loop rings when its resistance is below $2\sqrt{L/C}$, here 0.09 Ω. Ringing reverses the voltage on the capacitor, which can damage it. How dangerous is the short itself? National-laboratory guidance starts the contact-burn concern at 100 J, and this link holds 37.6 J, so skin burns are not the main worry. Sparks and metal droplets can still reach the eyes, so eye protection applies. At 660 V the same capacitor would pass 100 J and the answer would change. [Jefferson Lab](https://www.jlab.org/sites/default/files/training/Capactitor%20Safety%20KD%20Final.pdf)

**4. Arcing.** Current can start before metal touches metal and continue after it separates. An arc adds heat, light and molten metal, and makes contact time hard to define. Contact bounce can turn one discharge into several.

**5. The voltage comes back.** After a brief discharge, charge held in the dielectric slowly returns to the plates. This is *dielectric absorption*, and the recovery voltage is expressed as a percentage of the applied voltage. [Kyocera AVX](https://www.kyocera-avx.com/news/dielectric-absorption-of-multilayer-organic-mlo-capacitors/) If a part recovered 5% (an illustrative figure), a 1500 V capacitor that measured zero could climb back to 75 V, over the 60 V ES1 limit. So discharge through a suitable resistor, measure, and only then fit a shorting link and leave it on. Never short a charged capacitor with a tool.

**6. Your instrument changes the answer.** A 10 MΩ meter on a 1 µF capacitor is itself a bleeder with a 10 s time constant. In 2 s it pulls 1500 V down to 1228 V and can hide a failed discharge path. Both values are more than ten times the 120 V limit, but near the limit an 18% error is enough to turn a fail into a false pass.

**Which way does each one push?**

| Effect | If you ignore it, your estimate is… | Limit it can push you past |
|---|---|---|
| Skin breakdown | Too low for current: **unsafe** | 25 mA (ES2, DC) and the fibrillation curves |
| Skin capacitance | Too low for the first few microseconds | None here: the spike stays below the pain level |
| ESR and inductance, body path | About right | None |
| ESR and inductance, tool short | Too high for current, but it misses ringing | 100 J for contact burns, if the bank is larger |
| Arcing and contact bounce | Contact starts earlier and may repeat: **unsafe** | Single-pulse limits no longer apply to repeated pulses |
| Dielectric absorption | Too low for residual voltage: **unsafe** | 60 V or 120 V (Table 5) |
| Meter loading | Too low for residual voltage: **unsafe** | 60 V or 120 V (Table 5) |

When resistance changes during the event, the simple energy-sharing rule fails too. Solve the circuit numerically.

**Key point.** Keep the simple model for a first answer, then check every neglected effect that would make the true hazard worse.

> **Instructor.** Give each pair one effect and ask: does ignoring it make the design look safer or less safe than it is? Fill in the last table together.

### 3.5 Design a bleeder that survives a fault

**The job.** A *bleeder* is a resistor across the capacitor that drains it after switch-off. It must be small enough to discharge in time and large enough not to overheat while the equipment runs.

**Upper limit, from discharge time.** To reach $V_{target}$ within $t_d$:

$$
R_d\le\frac{t_d}{C\ln(V_0/V_{target})}
$$

**Lower limit, from heat.** While the link is energized the bleeder dissipates, continuously,

$$
P_d=\frac{V_0^2}{R_d}
$$

**Tolerance pushes both limits the wrong way.** The slowest discharge happens with the largest $C$ and the largest $R$. The most heat happens with the smallest $R$. Check each at its own worst case.

**Worked design.** Bring 470 µF from 400 V to 60 V in 2 s. Why 60 V: it is the ES1 ceiling for a charged capacitor of 300 nF or more, so an ordinary person could touch the terminals without expected pain. Why 2 s: this course assumes the cover takes at least that long to open. A real design must measure it.

1. **Ideal limit:** $2/(470\times10^{-6}\times\ln(400/60))$, so $R_d$ is at most 2243 Ω.
2. **Heat:** $400^2/2243=71$ W, all the time, to remove 37.6 J once. Is 71 W too much? The limit is temperature: a metal surface that could be touched for under a second should stay below 70 °C. From 25 °C room air, that needs a heatsink better than 0.63 °C/W. On a 2 °C/W heatsink (an example value) the surface would reach 168 °C.
3. **Tolerance:** with $C$ at +20% and $R$ at +5%, that resistor leaves 88.7 V at 2 s. It misses the 60 V target, and the source is still ES2: painful, though under the 120 V injury limit.
4. **Corrected limit:** $2243/(1.20\times1.05)=1780$ Ω, which dissipates 90 W.
5. **Fault:** if the only resistor opens, 400 V remains, 3.3 times the 120 V limit.

The arithmetic was correct at step 1, and the design was still wrong in three ways.

<!-- site:lab-bl -->
![Semilog plot of capacitor voltage after disconnect for a 470 microfarad link charged to 400 volts, with a 60 volt target line and a 2 second required-time line. The nominal trace meets the target at 2 seconds; the tolerance worst-case and single-open-branch traces remain above it.](figures/figure-3D.svg)

*Figure 3D. Residual voltage for a 2200 Ω bleeder built as two parallel 4400 Ω branches. At 2 s: nominal 57.8 V; $C$ +20% and $R_d$ +5%, 86.2 V; one branch open at those tolerances, 186 V. The 60 V in 2 s target is a design example, not a compliance claim.*
<!-- /site -->

**Surviving one open resistor.** Two resistors in parallel are not automatically redundant. What matters is whether the *survivor* can do the whole job:

| Design | One branch open, worst case at 2 s | Against 60 V and 120 V | Standing loss |
|---|---:|---|---:|
| Two 3.40 kΩ in parallel | **148 V** | Over both: still ES3 | 94 W |
| Two 1.69 kΩ in parallel | 54 V | Under both | 189 W |
| Two switched 680 Ω branches | 2.8 V if connected at once | Under both | near zero |

The first design splits the required resistance between two parts, so losing one ruins it. The second works, but keeping a 189 W bleeder under 70 °C from 25 °C air needs a heatsink better than 0.24 °C/W, which usually means forced air.

**Switched discharge.** The third design connects its resistors only when power is lost. The standing loss disappears, but the discharge now depends on detection, a driver and a switch. Check each way it can fail:

- the switch sticks open, or the resistor opens: no discharge from that branch;
- the switch sticks closed: a 680 Ω resistor dissipates 235 W continuously;
- detection is slow, or fails: subtract its delay from the 2 s;
- the control supply is lost: the discharge must still happen;
- the source reconnects during discharge.

A failed branch must also be *revealed*, for example by sensing each branch current. Otherwise the first failure is silent and the design quietly loses its redundancy.

**Also check** the resistor’s voltage and pulse ratings, temperature, spacing, dielectric absorption and meter loading. Keep a barrier that does not depend on the discharge circuit.

<details>
<summary>Going deeper: when does 60 V in 2 seconds apply in IEC 62368-1?</summary>

IEC 62368-1:2023 §5.5.2.2 applies when pulling a *connector* exposes a capacitor voltage, for example at mains plug pins. It does not automatically set the time for reaching an internal DC link through a service cover. First establish which terminals are exposed and what capacitance appears across them.

- **Timing.** Start at disconnection, with the capacitor at peak charge and the switch in its least favorable position. The interval is 5 s for pluggable equipment type B and 2 s for other connectors.
- **Limits.** In normal operation, Table 5 ES1 for an ordinary person and ES2 for an instructed person. Under single fault, ES2 for both. For capacitance of 300 nF or more, that is 60 V and 120 V. Other capacitances can change the limits.
- **Measurement.** The reference instrument presents 100 MΩ ±5 MΩ in parallel with at most 25 pF. Another method must give a similar result. Record probe loading, trigger error and switch position.
- **Resistor faults.** A discharge resistor or group that meets §5.5.6 is exempt from the simulated single fault of that resistor or group under §5.5.2.2. The rest of the circuit is not. Table 29 identifies G.10.2 conditioning and G.10.6 overload testing for this application. Verify that evidence before claiming the exemption. For IC discharge functions, review §5.5.2.2 and G.16. Opening a branch remains a useful design check either way.
- **Tolerance.** Use rated capacitance plus tolerance to classify the source under §5.2.2.3. IEC TR 62368-2:2025, commentary on §5.5.2.2, explains the 2 s connector measurement without adding X-capacitor tolerance. The high-tolerance sweep in this lesson is a design margin, not the prescribed measurement.

For access through a service cover, work out the time to first contact, any feeds still connected, interlock behavior, the energy left and the barrier that remains after a fault. Take the acceptance criteria from the governing product standard. Mains filter capacitors are a familiar small-scale case of switched discharge. [TI UCC25640x data sheet](https://www.ti.com/lit/ds/symlink/ucc256402.pdf)

</details>

**Your task.** Your link is 470 µF at 400 V, with $C$ at +20% and resistors at ±5%. Propose a discharge design that reaches 60 V in 2 s with any one resistor open. Give the resistance, the worst-case voltage after the fault, the standing loss, and how a failed branch would be noticed. Then say why meeting your target does not prove compliance.

<details>
<summary>Check your design</summary>

- **Rule for any design:** the resistance left after the fault must be no more than 1780 Ω nominal.
- **Passive answer:** two 1.69 kΩ branches. After one opens, 54 V at 2 s, under the 60 V target. The cost is 189 W of standing loss, which you must be able to defend.
- **Switched answer:** two independent 680 Ω branches, each with its own switch and loss-of-supply detection. The survivor reaches 60 V in 0.76 s worst case, leaving 1.24 s for detection and switching. Each resistor must absorb up to 45.1 J as a pulse.
- **Revealing a failure:** sense each branch current, or measure the decay rate. One voltage check at 2 s cannot tell two good branches from one.
- **If both branches fail,** 400 V remains, so an independent barrier is still needed.
- **Why it is not compliance:** the 60 V and 2 s were chosen for the exercise. Compliance needs the governing standard’s own limit for this access condition and person, its fault rules, its measuring method, and a test on the real product.

</details>

**Key point.** Design for the slowest discharge, the hottest resistor and the first failure. Those are three different worst cases.

> **Instructor.** Let participants find the 71 W for themselves. Those who report 2243 Ω and stop have not finished. Full comparison of architectures: [Session 3 worked answers](answer-key.md#session-3).

### 3.6 Check your understanding

Three capacitors each discharge through 2 kΩ, of which 1 kΩ is the body. The tissue time constant is 1 ms. Which is the most hazardous?

| | A | B | C |
|---|---:|---:|---:|
| Capacitor | 1 µF, 1000 V | 100 µF, 100 V | 2 µF, 400 V |

Rank them by stored energy, peak current, charge and duration. Then compare each with its stored-energy threshold and with Table 5 before you answer.

<details>
<summary>Answer</summary>

| Rank by | Order |
|---|---|
| Stored energy | A = B (0.50 J) > C (0.16 J) |
| Peak current | A (0.50 A) > C (0.20 A) > B (0.050 A) |
| Charge | B (10 mC) > A (1.0 mC) > C (0.8 mC) |
| Time constant | B (200 ms) > C (4 ms) > A (2 ms) |
| Model membrane peak, $v_m/(kR_m)$ | A (0.250 A) > C (0.126 A) > B (0.049 A) |

Now compare with the limits:

| | A: 1000 V | B: 100 V | C: 400 V |
|---|---|---|---|
| Stored-energy threshold | 0.50 J against 0.25 J: **twice the limit** | 0.50 J against 1 J: under | 0.16 J against 0.25 J: under |
| IEC 62368-1 Table 5 | Over 120 V: **ES3** | Between 60 V and 120 V: **ES2** | Over 120 V: **ES3** |

**A is the one to control first:** it is over both limits. C is under the energy threshold but still ES3, because 400 V is over the 120 V ceiling. At that voltage the median body impedance is already under 1 kΩ. B is painful, not injurious, by the product standard.

The rankings alone could not tell you that. A and B hold the same energy, yet A’s model response is five times larger. C holds a third of B’s energy and still produces a larger response. The right reply to “which is most hazardous?” is “against which limit, for which endpoint and path?”

</details>

---

# Session 4 — Designing electrical safeguards

You can now describe a hazard and calculate what it delivers. This session turns that into protection: four ways to break the chain, what each one can and cannot do, and how to show that the design still protects when something fails.

**By the end you can:**

- write a safety requirement that can be tested;
- choose and check safeguards of four different kinds;
- find the shared cause that defeats two safeguards at once;
- defend a design with evidence.

## Session overview

| Section | Topic | Format |
|---|---|---|
| 4.1 | From hazard to safety function | Lesson |
| 4.2 | Attenuate: make the source weaker | Lesson |
| 4.3 | Divert: give current a better path | Lesson with circuit model |
| 4.4 | Disconnect: stop the source in time | Lesson |
| 4.5 | Envelope: keep people and energy apart | Lesson |
| 4.6 | Independence, common cause and evidence | Lesson and critique |
| 4.7 | Capstone: defend the instrument | Team design review |
| 4.8 | Check your understanding | Written response |
| 4.9 | Final assessment | Individual, 20 points |

### 4.1 From hazard to safety function

A safeguard is a claim: *this feature will keep that energy away from this person, even when something fails.* A claim is only useful if you can test it. Write each one in this form:

> When **[hazardous state]**, the **[safeguard]** shall keep **[measurable quantity]** below **[criterion]** within **[time]**, even with **[single fault]**.

**Weak:** “The capacitor has a bleeder.”

**Testable:** “When the supply is disconnected, the discharge circuit shall bring the DC link below 60 V within 2 s, even with any one discharge branch open.”

The second version tells you what to measure, when, and with what broken. The 60 V has a reason: it is the ES1 ceiling for a capacitor this large. The 2 s is this course’s assumed time to open the cover.

**Four functions.** Every safeguard breaks the source–transfer–body chain in one of four ways:

<!-- site:functions -->
<!-- /site -->

| Function | What it acts on | What it reduces | How you check it |
|---|---|---|---|
| **Attenuate** | The source or series path | Voltage, current, stored energy | Worst-case waveform, component faults, discharge test |
| **Divert** | The route the current takes | Body current, touch voltage | Bond resistance, touch current, fault current |
| **Disconnect** | How long the source stays connected | Duration | Trip level and time, fault insertion, residual voltage |
| **Envelope** | Whether contact is possible | Access | Probes, spacing, electric strength, mechanical and environmental tests |

These four names are this course’s way of organizing design choices. They are not IEC 62368-1 categories. The standard speaks of equipment, installation, personal, behavioral and instructional safeguards, and of basic, supplementary, double and reinforced protection. Use its exact definitions in conformity work. [IEC preview, introduction](https://webstore.ansi.org/preview-pages/IEC/preview_iec62368-1%7Bed4.0%7Db.pdf)

**Key point.** If you cannot say how a safeguard would be tested, you do not yet have a safeguard. You have an intention.

### 4.2 Attenuate: make the source weaker

**The idea.** Reduce what the source can deliver, so that contact matters less.

**Common means:** lower voltage, less capacitance, series resistance or current limiting, isolation with limited secondary energy, and discharge after switch-off (Section 3.5).

**Sizing a limiting resistor.** The body has both resistance and reactance, $Z_b=R_b+jX_b$. The current is

$$
I=\frac{V_{max}}{\left|R_{lim}+Z_b\right|}
$$

The safe and simple choice is to give the body no credit at all:

$$
R_{lim}\ge\frac{V_{max}}{I_{allow}}
$$

It is tempting to subtract the body’s impedance from this. That is wrong, because resistance and reactance combine at right angles, not end to end. The exact condition is

$$
R_{lim}\ge\sqrt{\left(\frac{V_{max}}{I_{allow}}\right)^2-X_b^2}-R_b
$$

If the result is negative, or $\left|X_b\right|$ alone exceeds $V_{max}/I_{allow}$, this condition needs no added resistance.

**Worked example.** 400 V rms at 1 kHz, a 5 mA rms design figure, and the dry-skin body from Section 2.4, for which $Z_b=2.26-j15.8$ kΩ.

| Method | $R_{lim}$ | Actual current |
|---|---:|---:|
| Subtract magnitudes (**wrong**) | 64.0 kΩ | 5.87 mA, 17% over |
| Exact condition | 76.2 kΩ | 5.00 mA |
| No credit for the body | 80.0 kΩ | 4.78 mA |

Why 5 mA: IEC TS 60479-1 uses it as the let-go level that covers the whole population at 50/60 Hz, and it is the ES2 current limit for AC up to 1 kHz. Above it, some people cannot release their grip. So 5.87 mA is not a small overshoot. It crosses the line between painful and injurious.

The exact method saves under 4 kΩ, and it relies on the skin staying intact. If the skin breaks down, only about 1 kΩ of body resistance is left, and the 76.2 kΩ resistor passes 5.18 mA, over the 5 mA figure. Take the simple bound. Use peak values with peak limits or rms with rms, never a mixture.

**How it fails.** The resistor shorts, is bridged by contamination, or arcs over because its voltage rating is too low. With two resistors in series, check that either one alone can carry the full voltage and heat and still limit the current. Check separately that contamination or poor spacing cannot bridge both.

**Key point.** A passive limiter works without detecting anything, which makes it dependable. Its weakness is a short circuit. A bleeder’s weakness is an open circuit, and a switched discharge also depends on detection.

### 4.3 Divert: give current a better path

**The idea.** Provide a low-resistance route around the person. The best-known example is protective bonding: connecting a metal enclosure to earth. If a live wire touches the case, most of the current returns through the bond and can trip the supply, and little is left to pass through a person.

**How the current divides.** The bond $Z_p$ and the body $Z_b$ connect the same two points, so they share the same voltage:

$$
I_b=I_f\frac{Z_p}{Z_p+Z_b},
\qquad
V_{touch}=I_pZ_p=I_bZ_b
$$

Here $I_f$ is the total fault current, and $I_p=I_f-I_b$ is the part in the bond.

**Worked example.** A 24 V DC source with 4 Ω in series feeds the enclosure through a fault. The bond is 0.2 Ω. The body is a scenario value of 1 kΩ.

| | Bond intact | Bond open |
|---|---:|---:|
| Total current | 5.71 A | 23.9 mA |
| Body current | 1.14 mA | **23.9 mA** |
| Touch voltage | 1.14 V | **23.9 V** |

When the bond opens, the total current falls by a factor of 240 while the body current rises by a factor of 21. The supply now sees only a tiny load, so no overcurrent device trips.

**Judge it, then scale it up.** At 24 V DC neither case is over the limit: 23.9 mA is far over the 2 mA startle threshold, but 23.9 V is under the 60 V ES1 ceiling, and either one is enough to stay in class 1. In practice skin keeps the current lower than this 1 kΩ model. Now put 230 V AC mains through the same resistances:

| 230 V AC, same circuit | Bond intact | Bond open | Limit |
|---|---:|---:|---|
| Touch voltage | 11 V | **229 V** | 30 V (ES1), 50 V (ES2) |
| Body current | 11 mA | **229 mA** | 5 mA let-go; 50 mA fibrillation curve at 1 s |
| Total current | 55 A | 0.23 A | 16 A breaker: 55 A is 3.4 times its rating, 0.23 A never trips it |

With the bond open, the body current is over four times the fibrillation level for a one-second shock, and nothing disconnects it. With the bond intact, 11 V is under the 30 V limit, which is enough to stay in class 1. The 11 mA looks high because the model gives the body only 1 kΩ. The breaker will trip, but at 3.4 times its rating that may take seconds. Check its time–current curve against the disconnection time the installation rules require.

<!-- site:bond -->
<!-- /site -->

Two warnings follow:

- **The bond does not make the case zero volts.** It reduces the touch voltage until the supply is cut off. A sustained fault still heats the conductor. Check the whole fault loop: the current available, whether the protective device operates at that current, and the heating until it does.
- **A broken bond is silent.** The equipment works normally until the second fault. Bond integrity has to be tested, not assumed.

**Other means:** equipotential bonding between nearby metal parts, shields, surge-protection paths, and filter capacitors to earth within permitted touch-current limits.

<details>
<summary>Going deeper: three measurements that are often confused, and the IEC 62368-1 bond test</summary>

- **Loaded touch voltage** is the voltage across a body resistance, as in the model above.
- **Prospective touch voltage** is measured with no body load. Remove the body branch and recalculate the source current.
- **A protective bond test** measures the voltage drop along the bonding path at a specified test current.

For IEC 62368-1:2023 §5.6.6, check the construction route first to see whether a test is needed. For the mains case in §5.6.6.2(a), a protective current rating up to 25 A calls for twice that rating for 2 min, with a test voltage of at most 12 V. Measure from the main protective earthing terminal to the protected point, excluding the external earthing conductor. Section 5.6.6.3 limits resistance to 0.1 Ω up to 25 A, and voltage drop to 2.5 V above 25 A. Higher-current, DC and external-source routes have their own conditions. The 0.2 Ω in the example shows how current divides. It would exceed the 0.1 Ω criterion if it were the tested bond in the first case.

For touch current, §§5.7.1–5.7.5 distinguish earthed and unearthed parts, supply and fault conditions, and the applicable IEC 60990:2016 network. Section 5.7.2.1 calls for peak indication on the specified network outputs and allows rms indication for a sinusoid. The two-contact skin model from Session 2 is not a measuring network.

</details>

**Key point.** Diverting buys time. It must be paired with something that ends the fault, and its integrity must be checked.

### 4.4 Disconnect: stop the source in time

**The idea.** Detect a dangerous state and cut the supply before the exposure becomes harmful.

**Common means:** fuses and circuit breakers, residual-current devices (RCD or GFCI), interlocks and contactors.

**Speed is a sum.** The clearing time includes every step:

$$
t_{clear}=t_{sense}+t_{logic}+t_{actuate}+t_{arc}
$$

**Worked example.** With illustrative values of 10 ms to sense, 5 ms to decide, 15 ms for the contacts to move and 5 ms for the arc to go out, the source is connected for 35 ms after the fault begins. Is that fast enough? Take the 229 mA from Section 4.3. For a shock of 35 ms the fibrillation curve lies between 400 and 500 mA, so 229 mA is under it. It is still far over the 5 mA let-go level: painful, and able to cause a fall. The same current for 1 s is over four times the 50 mA curve. **The time limit comes from the current:** the larger the current, the faster you must open.

**Opening the switch does not remove stored energy.** Suppose the contactor feeds the 400 V link. Another 35 ms after it opens, with a healthy 2200 Ω bleeder, the link is still at 387 V, over three times the 120 V limit. Disconnection controls the *supply*. You still need the discharge from Section 3.5.

**Know what each device can see.**

| Device | It responds to | It does not respond to |
|---|---|---|
| Fuse or breaker | Current above its rating, often 10 A or more | The 50 mA that can cause fibrillation in 1 s, two hundred times less than 10 A |
| RCD or GFCI | Current that leaves on one conductor and does not return on the other. A US Class A GFCI trips at 6 mA or more and not below 4 mA, around the 5 mA let-go level | Contact between line and neutral, where both currents balance; circuits isolated from earth |
| Door interlock | The door | Whether the capacitor behind it is discharged |

**How it fails.** Contacts weld shut, the sensor is blind to the fault, the control supply is lost, software hangs, or someone defeats an interlock that trips too often. Design so that loss of power opens the switch, and test it periodically.

<details>
<summary>Going deeper: writing the limit as a current–time condition</summary>

In principle the exposure must stay inside a boundary for the chosen endpoint:

$$
\int_0^{T_{exposure}}\Phi\left[i_b(t),t,\text{path},f\right]\thinspace dt<\text{endpoint criterion}
$$

$T_{exposure}$ includes any current that continues after the switch opens. This is only a schematic, for endpoints that allow such an integral. The weighting $\Phi$ depends on the endpoint. For conductor heating, $I^2t$ is useful. For nerve, muscle or heart effects, use the current–time and frequency data in the relevant standard, not $I^2t$.

</details>

**Key point.** Ask three questions of every disconnection device: can it see this fault, is it fast enough, and what is still energized after it opens?

### 4.5 Envelope: keep people and energy apart

**The idea.** Prevent contact altogether, using insulation, spacing, enclosures, guards and restricted access.

**Three kinds of separation:**

- **Solid insulation** is material between conductors. It fails by puncture, ageing or damage.
- **Clearance** is the shortest distance through air. It must withstand voltage peaks, and needs to be larger at high altitude, where air is thinner.
- **Creepage** is the shortest distance along a surface. Dirt and moisture on the surface can form a conducting track, so it depends on pollution and on the insulating material.

**An envelope has to survive its whole life.** Evidence usually covers:

- electric-strength tests;
- clearance and creepage for the voltage, pollution, altitude and material;
- mechanical strength, and whether a test probe can reach live parts;
- heat, humidity, contamination and chemicals;
- manufacturing variation and assembly damage;
- the service state: cover off, interlock defeated.

**Where the limits come from.** There is no single number for “enough” spacing or insulation. The limit is a table value in the product standard, chosen by working voltage, overvoltage category, pollution degree, altitude and material. The reason is always the same: a spacing below its table value can flash over or track, and then the full source reaches the person. State the table, the inputs you used and the measured value.

**“Double insulation” needs two real layers.** Drawing two rectangles does not make them independent. One screw, one crack, one dust track or one overheated spot can pass through both.

**Example.** In the instrument you will review in Section 4.7, fans draw in conductive dust. Creepage that met its table value for a clean environment (pollution degree 2) may fall short once conductive dust settles, because the required distance for pollution degree 3 is larger. The envelope includes the airflow path, not just the plastic.

**Key point.** An envelope is the only function that works by preventing contact. It is also the one that is removed on purpose, every time someone opens the cover.

### 4.6 Independence, common cause and evidence

**Why two safeguards.** Any single part can fail. Two safeguards protect only if the failure of one does not bring down the other.

**If failures were independent,** with probabilities $P_1$ and $P_2$ over the same period:

$$
P_{both}=P_1P_2
$$

**With a shared cause** that defeats both with probability $P_{CCF}$, and independent failures otherwise:

$$
P_{both}=P_{CCF}+(1-P_{CCF})P_1P_2
$$

**Worked example.** The probabilities are invented for illustration. Let each safeguard fail with probability one in a thousand.

| Case | Chance of losing both |
|---|---:|
| Fully independent | 1 in 1,000,000 |
| Shared cause with probability 1 in 10,000 | about 1 in 9,900 |

This course sets no pass or fail limit for these probabilities, because IEC 62368-1 uses fault testing instead of a probability target. The comparison is what matters: a rare shared cause makes the pair about a hundred times worse. Adding a third safeguard exposed to the same cause would barely help. This is the chance of losing both safeguards, not of an injury, which also needs a source and a person.

**Where shared causes hide:**

| Shared element | How it defeats two safeguards |
|---|---|
| Conductive dust or moisture | Bridges an insulation gap *and* bypasses a limiting resistor |
| One auxiliary supply | Its loss stops the interlock *and* the discharge circuit |
| One connector or fastener | A loose part opens the bond *and* removes the barrier |
| Heat from a stalled fan | Ages insulation *and* shifts or opens resistors |
| One firmware image | The same fault disables sensing *and* shutdown |

The best defense is **variety**. An enclosure, a series resistor, a bond and a trip fail for different reasons. Two of the same part are more likely to share a reason, unless their power, control and mounting are kept separate. More safeguards do not automatically mean more safety: they must cover the *same* hazardous state and fail for *different* reasons.

**Show the evidence.** A claim–evidence table exposes gaps quickly:

| Hazardous state | First safeguard | Fault applied | What still protects | What you measure |
|---|---|---|---|---|
| Link charged after unplugging | Discharge circuit | One branch open | Other branch; locked inner cover | Residual voltage; probe access |
| Mains touches the chassis | Basic insulation | Insulation fails | Bond plus disconnection | Touch voltage; clearing time |
| Hazardous rail reaches a user connector | Separation and current limit | Limiter shorted | Second limiter or connector barrier | Touch current with the prescribed network |

An empty cell under “what still protects” is a design problem. An empty cell under “what you measure” is a verification problem.

**Critique this design.** *“The cover interlock and the capacitor discharge relay both run from the 24 V auxiliary supply, so the operator has two safeguards.”* What is wrong?

<details>
<summary>Check your critique</summary>

They share a supply. If the 24 V fails, the interlock may not act and the relay may not connect the discharge resistor, both at once and without warning. Better: a contactor that drops out when the auxiliary supply is lost, discharge switches that turn *on* without power, and a fixed inner barrier that needs no supply at all.

</details>

**Key point.** Do not count safeguards. Ask what single event could remove two of them.

> **Instructor.** For the critique, have participants draw a line from each safeguard to everything it depends on: power, signal, mechanical support, environment. Shared dependencies show up as crossing lines.

### 4.7 Capstone: defend the instrument

**The instrument.** A benchtop experimental unit contains 230 V rms mains, a 400 V, 470 µF DC link, a metal enclosure, a service door and a BNC connector that users can touch, driven by a programmable front end. A boost stage raises the rectified mains to 400 V. Cooling fans can draw in conductive dust. The controller can turn off the power transistors but cannot disconnect the rectifier that feeds the link.

**Check the scope first.** Identify the intended use before choosing a standard. For test and measurement equipment, review [IEC 61010-1 with Amendment 1](https://webstore.iec.ch/en/publication/59769) and, for circuits that measure external devices, [IEC 61010-2-030](https://webstore.iec.ch/en/publication/75915). A BNC connector alone does not decide the scope. ES classes are used here as a teaching analogy.

**Present seven things:**

1. A source inventory with provisional classes in normal, abnormal and single-fault conditions.
2. At least two different paths from a source to a hand-to-hand or hand-to-foot contact.
3. A safeguard from each of the four functions.
4. The residual voltage on the link, with tolerances.
5. One common cause that defeats two of your safeguards.
6. The limit behind every “safe” or “unsafe” in your design: value, source and reason.
7. A verification matrix: stimulus, instrument, what you observe, where the acceptance value comes from, and uncertainty.

**One hazard worked through, to show the depth expected.**

- **State:** unplugged, service door open, one discharge branch failed open.
- **Source:** DC link, 400 V, 37.6 J. Provisionally ES3: over the 120 V ES2 ceiling, and 150 times the 0.25 J threshold.
- **Path and endpoint:** both hands across the link terminals; fibrillation or contact burn.
- **Safeguards:** a second, independent 680 Ω switched branch (attenuate); an inner cover that needs a tool (envelope).
- **Calculation:** with $C$ at +20% and $R$ at +5%, the remaining branch leaves 2.8 V two seconds after it connects. Count any detection delay against the 2 s: a delay of 0.5 s leaves 9.6 V instead. Both are under the 60 V ES1 ceiling.
- **Evidence:** open one branch, disconnect at maximum link voltage, record the voltage with an isolated high-voltage differential probe, and compare with the governing standard’s limit.
- **What could defeat both?** Nothing obvious is shared between a resistor branch and a mechanical cover. That is the reason for choosing two different kinds.

**A trap to avoid.** Turning off the transistors is not disconnection. The rectifier can keep the link near the mains peak, about 325 V, which is still 2.7 times the 120 V limit. Something upstream has to open.

**Then defend it.** Your reviewer picks one: protective earth open, bleeder open, a stalled fan, conductive dust, interlock defeated, BNC shield wired wrongly, or controller power lost. Say what still protects the person, and how you know.

> **Instructor.** Send the scenario out beforehand if you can. In class, give each person one or two of the seven items, then have each team answer one fault. Reward a clear “our design does not cover that” over a vague claim. Model answer and expected responses to all seven faults: [Session 4 model answer](answer-key.md#session-4).

### 4.8 Check your understanding

Write a short answer to each. Two or three sentences is enough.

1. A colleague says, “The case is earthed, so it is safe.” What would you ask?
2. Why does an RCD not protect someone who touches line and neutral with two hands?
3. Name two safeguards for a charged DC link that do not share a common cause, and say why.

<details>
<summary>Answers</summary>

1. Is the bond intact, and how is that checked? How large is the touch voltage before the supply trips (compare it with 30 V AC), and how long does it take (compare the current with the fibrillation curve)? Is there stored energy that earthing the case does not remove?
2. An RCD compares the current leaving on one conductor with the current returning on the other. Through the person, the same current leaves and returns, so there is no difference to detect.
3. For example, a discharge resistor across the capacitor and a tool-secured inner cover. One depends on a resistor staying connected, the other on a mechanical barrier. Two resistors on the same heatsink would be a poor answer.

</details>

**The course in six sentences.** Name the source, the path and the body part. Choose the endpoint before the limit. Never say safe or unsafe without the value, the limit and the reason. Calculate the current, the time and the charge, not just the energy. Assume something has failed. Then show, by test, what still protects the person.

### 4.9 Final assessment

Complete this individually. It is worth 20 points.

**Problem.** A 1.0 µF capacitor charged to 1.5 kV can be reached only after a service cover is removed. The discharge path is $R_s=2$ kΩ in series with a scenario body resistance $R_b=1$ kΩ. For the membrane model, $\tau_m=1$ ms and coupling is left as $kR_m$. State your assumptions, and give the limit behind every judgment.

1. Calculate the stored energy, peak current, source time constant, total charge and body energy. (6 points)
2. Derive $v_m(t)/(kR_m)$ and find the time of its peak. (5 points)
3. Explain why this calculation cannot give the probability of fibrillation in a person. (3 points)
4. Propose one safeguard from each of the four functions. (4 points)
5. Identify two single faults or common causes that would challenge your design. (2 points)

**How it is marked.**

| Area | Weight | What earns credit |
|---|---:|---|
| Model construction | 25% | Correct circuit and biological variables |
| Mathematics | 30% | Consistent units, a derivation, and checks at the limits |
| Standards reasoning | 20% | Limits matched to endpoint and condition; no claim of compliance from a simplified calculation |
| Safeguard architecture | 20% | Different kinds, independent, and testable |
| Technical communication | 5% | Assumptions and uncertainty stated |

**Before you submit,** check that you can also do the following: write source, transfer and body part for any hazard (Session 1); distinguish rheobase, chronaxie, perception, let-go and fibrillation (Session 2); calculate a discharge and state the model’s limits (Session 3); and defend the independence of two safeguards (Session 4).

> **Instructor.** [Worked solution and point allocation](answer-key.md#summative-prompt).

---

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
13. R. M. Fish and L. A. Geddes, “Conduction of Electrical Current to and Through the Human Body: A Review,” *Eplasty*, vol. 9, 2009, e44. Clinical review of let-go, skin breakdown, fibrillation and burns. [Open full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC2763825/)

## Standards and safety engineering

14. IEC 62368-1:2023, *Audio/video, information and communication technology equipment — Part 1: Safety requirements*, Edition 4.0, May 2023 text for examples. Correction notice dated August 2025. [IEC record](https://webstore.iec.ch/en/publication/69308); [IEC preview via ANSI](https://webstore.ansi.org/preview-pages/IEC/preview_iec62368-1%7Bed4.0%7Db.pdf)
15. IEC TR 62368-2, *Explanatory information related to IEC 62368-1*. Use the edition paired with the governing product standard; [IEC TR 62368-2:2025](https://webstore.iec.ch/en/publication/75042) (Edition 4.0) accompanies IEC 62368-1:2023.
16. IEC 60479-1:2018, *Effects of current on human beings and livestock — Part 1: General aspects*. [IEC record](https://webstore.iec.ch/en/publication/62980); [IEC/VDE preview](https://assets.vde-verlag.de/iec-normen/preview-pdf/info_iec60479-1%7Bed1.0%7Den.pdf)
17. IEC 60479-2:2019, *Effects of current on human beings and livestock — Part 2: Special aspects*. Includes frequency extension and capacitor-discharge impulses. [IEC record](https://webstore.iec.ch/en/publication/63392)
18. IEC 61140:2016, *Protection against electric shock — Common aspects for installation and equipment*, Edition 4.0. [IEC record](https://webstore.iec.ch/en/publication/23997)
19. Relevant product-family standards, installation rules, and local regulatory adoptions for the actual equipment. IEC 62368-1 must not be used outside its scope merely because its hazard logic is convenient.

## Hazard thresholds

20. NFPA 70E-2018, *Standard for Electrical Safety in the Workplace*: 120.4(B)(2), 330.3 and 350.9. Later editions move the capacitor thresholds to Article 360, read here through [SLAC’s summary](https://www-group.slac.stanford.edu/esh/eshmanual/references/electricalReqHazEnergyThresholds.pdf) and [Electrical Contractor magazine](https://www.ecmag.com/magazine/articles/article-detail/codes-standards-beware-hazards-lurketh). Use the edition in force.
21. “A Complete Electrical Hazard Classification System and Its Application,” IEEE IAS Electrical Safety Workshop, 2009. [Open full text](https://www.osti.gov/servlets/purl/956350). Joule bands for capacitor shock and the evidence behind them.
22. Jefferson Lab, *Capacitor Safety*. [Training document](https://www.jlab.org/sites/default/files/training/Capactitor%20Safety%20KD%20Final.pdf).

# Instructor notes on historical and epistemic rigor

1. **Cite the right Dalziel paper.** Dalziel’s “Effect(s) of Electric Current on Man” is a 1941 publication; 1953 corresponds to “A Study of the Hazards of Impulse Currents.” Preserve this correction in slides and bibliography. [Bureau of Mines report bibliography](https://stacks.cdc.gov/view/cdc/234772/cdc_234772_DS1.pdf)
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
| IEC 62368-1:2023, Edition 4.0, May 2023 | §§5.2–5.3, Table 4 (DC and AC rows, note c), Table 5, Table 37 (metal), §§5.5.2.2 and 5.5.6, Table 29, §§5.6.6 and 5.7.1–5.7.5. All cited clauses were reread on 2026-12-24 in the supplied file, which is the original May 2023 printing without the August 2025 correction. Confirm corrected Table 4 before any steady-state decision. |
| IEC TR 62368-2:2025, Edition 4.0 | Clean text accompanying the redline, commentary on §5.5.2.2, pp. 69–70. Explanatory guidance only. |
| IEC TS 60479-1:2005 + AMD1:2016, Edition 4.1 | Consolidated final text, §§3.2, 4, 5.2, 5.4–5.7, 6.2 and Tables 1 and 12. Teaching basis for body impedance and AC/DC effects. The later 2018 standard is separately referenced below. |
| IEC TS 60479-2:2007, Edition 3.0 | §§1, 3.1, 3.8–3.9, 4 and 11. Teaching basis for frequency factors and single impulses. The 2019 scope and §3.9 were checked separately. |

The bibliography below also includes earlier repository checks. Some historical article links could not be reopened. A catalogue or abstract check does not imply full-text review.

| Source | Status | What was checked |
|---|---|---|
| IEC 62368-1:2023, edition and corrected version | Verified | [IEC webstore](https://webstore.iec.ch/publication/69308): Edition 4.0, 2023-05-26, corrected version 2025-08 |
| IEC 62368-1:2023, energy transfer and indicative class meanings | Verified | [IEC preview via ANSI](https://webstore.ansi.org/preview-pages/IEC/preview_iec62368-1%7Bed4.0%7Db.pdf), introduction. Consult the licensed scope for coverage and person-specific requirements. |
| IEC 62368-1:2023, Table 4 correction | Verified | Same preview, foreword: the correction concerns Table 4. The course uses the original May 2023 DC and AC rows. The corrected entries were unavailable. The ES2 sine-wave current formula above 1 kHz looks misprinted in the May 2023 text (English and French); the second edition and later test guidance use a sum, as in this [tutorial](https://www.researchgate.net/publication/332974436_Electric_Shock_Compliance_101) and [Metrel’s limits table](https://www.metrel.si/assets/Metrel/PDF_dokumentacija/Brochure/Ang/New_standards/Brochure_New%20standards_2023_Ang.pdf) |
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
| Fish and Geddes 2009, let-go, vulnerable period, skin breakdown at 500 V or more | Verified | [Open full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC2763825/), checked 2026-12-24. A clinical review, used for mechanisms and not for limits |
| Heart-current factor in IEC 60479-1 | Verified from secondary source | [2020 article abstract and introduction](https://link.springer.com/article/10.1007/s11517-020-02284-9), checked 2026-12-24. It also questions some of the standard’s factors. The 1.0 and 0.4 factors in Section 1.4 were read from Table 12 of the supplied 2016 edition |
| Dielectric absorption | Verified | [Kyocera AVX abstract](https://www.kyocera-avx.com/news/dielectric-absorption-of-multilayer-organic-mlo-capacitors/), checked 2026-12-24. The 5% recovery in Section 3.4 is illustrative |
| IEC 62368-1:2023 Table 4 (DC and AC up to 1 kHz, ES1 and ES2; ES1 sinusoidal alternative above 1 kHz), Table 5 (300 nF or more), Table 37 (metal) | Verified in the licensed May 2023 copy, 2026-12-24 | The August 2025 correction to Table 4 was not available. Recheck the Table 4 rows against it |
| IEC TS 60479-1:2005+AMD1:2016 §§5.2, 5.4, 5.7, Tables 1 and 12, Figures 20 and 22 | Verified in the supplied copy, 2026-12-24 | Fibrillation currents are read from the log-scale figures, so treat them as approximate |
| IEC TS 60479-2:2007 §§11.2–11.4 | Verified in the supplied copy, 2026-12-24 | Pain level, fibrillation level and the 1 µF example |
| NFPA 70E stored-energy thresholds, capacitor discharge rule, 50 V/5 mA AC and 100 V/40 mA DC | 2018 edition verified in the supplied copy, 2026-12-24: 120.4(B)(2), 330.3(A) and (B), 350.9 | The 2018 edition has no Article 360 and is not the current edition. The Article 360 values were checked only in [SLAC](https://www-group.slac.stanford.edu/esh/eshmanual/references/electricalReqHazEnergyThresholds.pdf) and [Electrical Contractor](https://www.ecmag.com/magazine/articles/article-detail/codes-standards-beware-hazards-lurketh) |
| Joule bands for reflex injury and fibrillation | Verified, 2026-12-24 | [2009 classification paper](https://www.osti.gov/servlets/purl/956350). Based largely on older and animal data |
| 100 J contact-burn threshold | Verified from laboratory guidance, 2026-12-24 | [Jefferson Lab](https://www.jlab.org/sites/default/files/training/Capactitor%20Safety%20KD%20Final.pdf) |
| Class A GFCI: trips at 6 mA or higher, does not trip below 4 mA | Verified in the supplied NFPA 70E-2018, Article 100, informational note, 2026-12-24 | The device standard, UL 943, was not opened |
