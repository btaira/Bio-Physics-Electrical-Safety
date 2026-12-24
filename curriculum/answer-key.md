# Instructor Answer Key

**For instructors.** Worked answers for [The Bio-Physics of Electrical Safety](The_Bio-Physics_of_Electrical_Safety.md). The key sits beside the curriculum, so anyone who can open the repository can read it: change the values for graded use.

**How to read these answers**

- **Teaching editions.** The examples use IEC 62368-1:2023 as published in May 2023, IEC TS 60479-1:2005+AMD1:2016 and IEC TS 60479-2:2007. The review covered selected provisions of IEC 60479-1:2018 and IEC 60479-2:2019. A full comparison with those editions remains open.
- **Edition gap.** The August 2025 correction updates Table 4. The revised entries were unavailable for comparison. Check the governing edition before using any limit for compliance. Treat all classifications as provisional.
- The internal 60 V in 2 s target, 5 mA example and model impedances are teaching inputs. A connector can have a separate requirement with the same numbers under specific conditions. See Session 3, answer 5.
- **Judgments need limits.** Give no credit for “safe,” “unsafe,” “high” or “low” without the value, the limit, its source and why crossing it matters. The limits are in Section 1.3 of the curriculum.
- Numbers are computed from the module’s equations and rounded for display. Accept answers within about 1%.

---

# Session 1

## Steady DC check (Section 1.3) • May 2023 Table 4

Assume a steady 72 V DC source with 46 kΩ of series resistance. For this simulation, use the 2 kΩ measuring resistor permitted for DC by Table 4, note c.

1. 72 V / (46 kΩ + 2 kΩ) = 1.5 mA. The open-circuit voltage exceeds 60 V, but the measured current stays below 2 mA. This state meets the original ES1 current criterion.
2. With 22 kΩ instead, 72 V / (22 kΩ + 2 kΩ) = 3 mA. Both ES1 limits are exceeded in this state. Repeat the assessment for every required operating and fault condition before assigning a source class.

Award credit for distinguishing the open-circuit voltage from the current through the measuring load. The resistor represents a measurement option in Table 4, note c. It is not a universal body resistance. See §§5.2.1, 5.2.2.2 and 5.7. The August 2025 correction updates Table 4. The revised entries were unavailable for comparison. Check the governing edition before using any limit for compliance.

## Section 1.5: energy inventory

The curriculum gives participants a short version of this table for the four sources. This is the full version for marking.

Format: $(S,\thickspace\text{state},\thickspace T,\thickspace B,\thickspace\text{endpoint},\thickspace G,\thickspace\text{verification})$.

Only four of the seven listed items are sources. The enclosure, connectors, and service panel are transfer points: each needs a source named behind it. Give credit for noticing this.

| Item | $S$ and provisional class | State | $T$ | $B$ | Endpoint | $G$ | Verification that decides |
|---|---|---|---|---|---|---|---|
| AC mains | Mains supply; provisional ES3 for this exercise | Normal operation, damaged cord or basic insulation | Finger to live part, return through earth | Hand–foot path through the thorax | Let-go failure, ventricular fibrillation | Reinforced insulation, or basic insulation plus protective bond and disconnection | Accessibility probe, electric strength, bond impedance, clearing time |
| Isolated 24 V rail | Isolated secondary; class 1 candidate | Single fault: primary-to-secondary insulation or regulator | Both poles, or one pole plus earth if isolation fails | Hand–hand, wet contact | Perception or reaction; local burn if a ring shorts the rail | Reinforced isolation, overvoltage and current limiting | Output voltage and current in normal, abnormal, and single-fault states, against the licensed limits |
| 400 V DC link | 470 µF, 37.6 J, 0.188 C; initially ES3 under IEC 62368-1 Table 5 at the isolated capacitor terminals | After unplugging, bleeder open | Contact across link terminals through the service opening | Hand–hand path | Strong muscle reaction, fibrillation, contact burn | Bleeder plus interlocked internal enclosure | Residual voltage against time, with one bleeder branch opened |
| Supercapacitor backup rail | Low voltage, very low source impedance, long hold-up; class set by voltage and by available power | Service, with input power removed | Tool or ring across terminals | Fingers, eyes | Contact burn, arc, ignition; shock is not the governing endpoint below 60 V; compare stored energy with 100 J | Insulated terminals, fusing, discharge means, instruction | Short-circuit current, stored energy, residual voltage, fuse clearing |
| Metal enclosure | Not a source. The source behind it is the mains or the DC link, class 3 candidate | Single fault: basic insulation fails (bond and disconnection must act), **or** protective earth opens (basic insulation must hold). If independent, both together are a double fault. Also assess touch voltage during clearing with an intact bond and check for a shared cause | Hand on enclosure, other hand or feet earthed | Hand–hand or hand–foot path | Let-go failure, fibrillation, if touch voltage and duration are sufficient, including before clearing | Protective bond plus disconnection, or reinforced insulation | Bond impedance, touch current with earth open, clearing time |
| User connectors | Any rail reachable at the pins, including a front end driven by a failed regulator | Normal use, miswire, single fault | Finger or cable shield to pin | Hand–hand path, or hand to earthed enclosure | Perception, pain, reaction; worse if a hazardous rail crosses over | Separation, series limiting, recessed contacts | Prescribed touch-current and voltage measurement at each pin, with limiter faults applied |
| Service panel | Mains and DC link behind it | Service, panel open, interlock defeated | Tool or hand to live terminals | Hand–hand path | Fibrillation, arc burn | Tool-secured panel, interlock, second barrier, instruction to a skilled person | Probe access with panel open, residual voltage at the time access becomes possible |

**Marking.** Reject any line that says only “high voltage.” Reject any class stated as final. A strong answer names the operating state in which the class could change.

## Section 1.6: check your understanding

1. **Why is $E_0=\tfrac12CV^2$ useful but insufficient?** Stored energy bounds the energy available from an isolated capacitor. It means something only against a limit: 37.6 J at 400 V is 150 times the 0.25 J threshold in NFPA 70E-2018 330.3(B), while the same 37.6 J at 48 V is under the 100 J threshold for that voltage. For classification under IEC 62368-1:2023 §5.2.2.3, use charging voltage and rated capacitance plus tolerance. At 564 µF and 400 V the source exceeds Table 5’s ES2 ceiling of 120 V and is ES3. Contact path, exposure time and accessibility determine separate questions about injury and safeguards.
2. **Three blocks for a wet hand on a damaged mains cord.** Source: the mains supply, with low impedance and unlimited duration until something disconnects it. Transfer: broken insulation, a wet low-resistance contact, and a return path through earth. Body part: name it, for example forearm flexors (let-go) and heart (fibrillation) on a hand–foot path. “The person” is not a sufficient answer.
3. **Source class versus safeguard claim.** A source class describes what the source could do to a body, in stated conditions, with no credit for protection in the way. A safeguard claim says that a named barrier or function prevents or limits transfer, under stated faults, with evidence. An ES3 source stays ES3 behind good insulation.

---

# Session 2

## Section 2.5: how sensitive is body impedance?

**Given.** $C_{sc}=20\thinspace\mathrm{nF}$, $R_{int}=1\thinspace\mathrm{k\Omega}$, two identical contacts, $R_e=0$.

**Tasks 1 and 2. Corner frequency.** For dry skin:

$$
f_c=\frac{1}{2\pi R_{sc}C_{sc}}
=\frac{1}{2\pi(100\times10^{3})(20\times10^{-9})}
=79.6\thinspace\mathrm{Hz}.
$$

**Tasks 1 and 2. Total impedance.** With $x=\omega R_{sc}C_{sc}=f/f_c$,

$$
Z_b=R_{int}+\frac{2R_{sc}}{1+x^2}-j\frac{2R_{sc}x}{1+x^2}.
$$

Add real and imaginary parts first, then take the magnitude. Adding $\lvert Z_{sc}\rvert$ values to $R_{int}$ is the most common error.

| $R_{sc}$ | $f_c$ | Frequency | Real part | Imaginary part | $\lvert Z_b\rvert$ | Phase |
|---:|---:|---:|---:|---:|---:|---:|
| 100 kΩ | 79.6 Hz | 50 Hz | 144.4 kΩ | −90.1 kΩ | **170.2 kΩ** | −32.0° |
| 100 kΩ | 79.6 Hz | 1 kHz | 2.26 kΩ | −15.8 kΩ | **15.98 kΩ** | −81.9° |
| 100 kΩ | 79.6 Hz | 10 kHz | 1.01 kΩ | −1.59 kΩ | **1.89 kΩ** | −57.5° |
| 10 kΩ | 796 Hz | 50 Hz | 20.9 kΩ | −1.25 kΩ | **20.96 kΩ** | −3.4° |
| 10 kΩ | 796 Hz | 1 kHz | 8.75 kΩ | −9.74 kΩ | **13.10 kΩ** | −48.1° |
| 10 kΩ | 796 Hz | 10 kHz | 1.13 kΩ | −1.58 kΩ | **1.94 kΩ** | −54.6° |

**Task 3. Where wetting matters**

- Wetting matters most at low frequency. The dry-to-wet ratio of $\lvert Z_b\rvert$ is 8.1 at 50 Hz, 1.22 at 1 kHz, and 0.97 at 10 kHz.
- The 10 kHz result is not a mistake: the wet case is slightly *higher*. Well above $f_c$, the real part of the skin branch is about $2/(\omega^2R_{sc}C_{sc}^2)$, which grows as $R_{sc}$ falls, while the capacitive part barely changes. It holds only because $C_{sc}$ was kept fixed. Real wet contact usually changes area and capacitance too.
- At 10 kHz the 1 kΩ internal path is already a large part of the total.

**Task 4. Why the current ratios do not predict let-go.** At fixed voltage, current relative to 50 Hz rises by these factors:

| $R_{sc}$ | 1 kHz | 10 kHz |
|---:|---:|---:|
| 100 kΩ | 10.7 | 90.2 |
| 10 kΩ | 1.60 | 10.8 |

These say how much more current *flows*. Let-go depends on how much current is *needed* at that frequency to hold the forearm muscles in contraction, and that threshold also rises above the power-frequency region. A prediction needs the ratio of the two: available current divided by a frequency-dependent let-go boundary, for the same path, contact, population, and percentile. The impedance model contains no nerve or muscle. It also omits voltage-dependent skin breakdown, so the 50 Hz dry figure should not be extrapolated to high voltage.

## Section 2.6: check your understanding

**Question.** *“The frequency of a 50 V source rises from 50 Hz to 10 kHz. Name one effect that increases the hazard and one that decreases it. What would you need to know to combine them?”*

**Expected answer.** Increases: skin capacitance bypasses the high skin resistance, so more current flows. Decreases: the membrane filters fast alternations, so more current is needed to excite it. To combine them you need an endpoint-specific current boundary at that frequency, the path and contact state, and the heating limit, because thermal injury can govern once stimulation becomes inefficient.

---

# Session 3

## Section 3.5: bleeder design

Section 3.5 works through the ideal limit, heat and tolerance, then asks participants to design for one open resistor. Parts 1 to 3 below support the worked design, part 4 marks the task, and part 5 covers compliance.

**Given.** $C=470\thinspace\mu\mathrm F$, $V_0=400\thinspace\mathrm V$, design target 60 V at 2 s.

**1. Maximum ideal resistance.**

$$
R_d\le\frac{t_d}{C\ln(V_0/V_{target})}
=\frac{2}{(470\times10^{-6})\ln(400/60)}
=2243\thinspace\Omega.
$$

The time constant is 1.054 s, and $\ln(400/60)=1.897$ time constants are needed.

**2. Current and power.**

$$
I_0=\frac{400}{2243}=0.178\thinspace\mathrm A,
\qquad
P_d=\frac{400^2}{2243}=71.3\thinspace\mathrm W.
$$

This is the finding to dwell on. The resistor dissipates **71 W continuously** for as long as the link is energized, in order to remove 37.6 J once. In most products that is impractical. The limit is temperature: IEC 62368-1 Table 37 puts the class 1 limit for metal touched for under 1 s at 70 °C, and holding that from 25 °C air at 71 W needs better than 0.63 °C/W. Participants who report 2243 Ω and stop have not finished the design.

**3. Worst case with $C$ at +20% and $R_d$ at +5%.** The time constant is multiplied by $1.20\times1.05=1.26$:

$$
V(2\thinspace\mathrm s)=400\thinspace e^{-2/(1.26\times1.054)}=88.7\thinspace\mathrm V.
$$

The nominally correct part misses the 60 V target by 28.7 V and reaches it only at 2.52 s. Solving with the tolerances included gives

$$
R_{d,nom}\le\frac{2243}{1.26}=1780\thinspace\Omega,
\qquad
P_d=\frac{400^2}{1780}=89.9\thinspace\mathrm W.
$$

A resistor 5% below nominal would dissipate 94.6 W. Tolerance pushes both bounds the wrong way. The calculation also assumes exactly 400 V: use the maximum operating voltage in a real design.

**4. An architecture that survives one open resistor.** Any single branch, or any set of branches left after one opens, must meet the target alone at worst-case tolerance. So the resistance *remaining* after the fault must be no more than 1780 Ω nominal.

| Architecture | State | Nominal $V$ at 2 s | Worst-case $V$ at 2 s | Total standing power at nominal $R_d$ |
|---|---|---:|---:|---:|
| Two 3.40 kΩ branches (looks redundant, is not) | Both good | 32.7 V | 54.9 V | 94.1 W |
|  | One open | 114.4 V | **148.1 V** | 47.1 W |
| Two 1.69 kΩ branches | Both good | 2.6 V | 7.4 V | 189.3 W |
|  | One open | 32.3 V | **54.2 V** | 94.7 W |
| Three 3.30 kΩ branches | All good | 8.4 V | 18.6 V | 145.5 W |
|  | One open | 30.3 V | **51.7 V** | 97.0 W |

Worst case is $C$ at +20% and every resistor at +5%. The first design fails because it splits the required resistance between branches rather than making the survivors sufficient. The other two work electrically, but at 145 W to 189 W of standing loss.

**Model answer.** Use two independent *switched* branches, each able to do the job alone, inside a barrier that does not depend on them:

- Two branches of 680 Ω, each with its own switch, driver, and loss-of-supply detection. Both are off in normal operation, so standing loss is near zero.
- With one branch failed open, the survivor gives 0.8 V nominal and 2.8 V worst case at 2 s after connection. It reaches 60 V in 0.76 s worst case, which leaves 1.24 s for detection and switching.
- Each resistor needs a pulse rating. It may absorb the whole stored energy alone: 37.6 J nominal, 45.1 J with $C$ at +20%, starting at 0.59 A and 235 W for 680 Ω nominal. At −5% resistance (646 Ω), allow for 0.619 A and 248 W initially. Maximum stored energy and initial power occur at different component extremes.
- A switch stuck closed puts 235 W nominal (248 W at −5% resistance) into that resistor continuously. That needs a thermal answer, such as a fusible or thermally protected branch, and the branch is then lost and must be reported as lost.
- Failure must be revealed, for example by sensing each branch current or resolving the decay rate over the tolerance range. A single voltage check at 2 s cannot distinguish healthy redundancy from a surviving branch that also meets the target. Otherwise the first open branch is silent and the design is single-channel from then on.
- Keep a locked or interlocked internal barrier as a separate safeguard for the case where both branches fail. Then the residual voltage at 2 s is essentially 400 V.
- Check common causes: a shared gate supply, a shared detector, a shared connector to the capacitor bank, or both resistors on one heatsink.

A passive answer (two 1.69 kΩ branches) also earns full marks if the 189 W is stated and defended.

**5. Why the target is a design example.** The exercise gives an internal DC link. It does not say that unplugging exposes that capacitor voltage at the connector. Require students to identify the access mechanism before selecting the limit.

For comparison, assume the same capacitance and voltage appear directly at an in-scope connector other than the type B case. IEC 62368-1:2023 §5.5.2.2 and Table 5 then give 60 V at 2 s for ordinary-person access in normal operation and 120 V at 2 s under single fault. An instructed person has the ES2 limit in both cases. Use 5 s for pluggable equipment type B. Check §5.5.6 before assuming a resistor fault is required.

**Why the distinction matters.** At high tolerance, the default 2.20 kΩ equivalent leaves 86.2 V intact and 186 V with one branch open. These exceed 60 V and 120 V respectively. Two 3.40 kΩ branches give 54.9 V intact but 148.1 V with one open. The latter still exceeds 120 V. These are model comparisons. The course deliberately holds both states to its own 60 V design target.

## Section 3.6: rank three capacitors

Total series resistance is 2 kΩ, of which 1 kΩ is a scenario body resistance, and $\tau_m=1\thinspace\mathrm{ms}$.

| | A | B | C |
|---|---:|---:|---:|
| Capacitance and voltage | 1 µF, 1000 V | 100 µF, 100 V | 2 µF, 400 V |
| Stored energy $E_0$ | 0.50 J | 0.50 J | 0.16 J |
| Charge | 1.0 mC | 10 mC | 0.8 mC |
| Initial current $I_0$ | 0.50 A | 0.050 A | 0.20 A |
| Source time constant $\tau_s$ | 2 ms | 200 ms | 4 ms |
| Model peak $v_m/(kR_m)$ | 0.250 A | 0.049 A | 0.126 A |
| Time of model peak | 1.39 ms | 5.32 ms | 1.85 ms |

| Rank by | Order |
|---|---|
| Stored energy | A = B > C |
| Initial current | A > C > B |
| Charge | B > A > C |
| Duration | B > C > A |
| Model membrane peak | A > C > B |

**Against the limits.** A holds 0.50 J against 0.25 J and is ES3. B holds 0.50 J against 1 J and is ES2. C holds 0.16 J against 0.25 J and is ES3. Control A first: it is over both limits.

**Expected conclusion.** No single order is “the hazard ranking.” A and B store equal energy, yet A’s model peak is about five times larger. C stores less than a third of B’s energy and has a model peak about 2.6 times larger. B delivers the most charge for the longest time, but cardiac risk still depends on amplitude, path, waveform and timing. The question “which is most dangerous?” should be answered with “against which limit, for which endpoint?” A and C would also stress skin at voltages where the constant-resistance model is doubtful.

---

# Session 4

## Section 4.6: critique

The interlock and the discharge relay share the 24 V auxiliary supply. Full credit names the shared supply, says that both can fail together without warning, and proposes a design that reaches its protective state when that supply is lost.

## Section 4.7: capstone model answer

**Assumptions to state.** One team’s defensible design, not the only one. The 400 V link is assumed to come from a boost stage behind the rectifier. All classes are provisional. Accept scope-based reasoning under IEC 61010 where appropriate. Use the scope references in the curriculum before choosing limits.

### 1. Source inventory

| Source | Normal | Abnormal | Single fault or service |
|---|---|---|---|
| 230 V rms mains (325 V peak) | Class 3 candidate, enclosed | Unchanged | Basic insulation failure drives a fault through the bond. Check touch voltage until clearing. A separate open bond plus insulation failure is a two-fault scenario unless one cause defeats both; accessible directly if the door safeguard fails |
| 400 V, 470 µF DC link (37.6 J) | Class 3 candidate, enclosed | Overvoltage raises energy as $V^2$ | Remains charged after unplugging if the bleeder is open; stays energized if only gate drive is removed |
| BNC front end | Class 1 candidate; depends on programmed maximum | Programmed or latched to maximum output | Could reach a hazardous rail through a failed output device or contaminated spacing |
| Auxiliary supply | Class 1 candidate if isolated | Overload | Loss disables the controller, gate drive, and any powered interlock |
| Bleeder and power devices | Hot surfaces (thermal source) | Fan stall raises temperature | Accessible in service |

**Key point.** Removing gate drive is not disconnection. With a boost stage, the rectifier and boost diode can replenish the link near the mains peak of 325 V under light load once it decays from 400 V. The controller therefore cannot be credited with making the link safe. Interrupt the upstream feed, prevent reconnection and verify stored energy and all other feeds independently.

### 2. Two transfer paths

1. **Hand–foot, insulation fault.** Mains to chassis through failed basic insulation, with protective earth open: hand on the enclosure, thorax, feet, earth. This takes two faults. It is credible in sequence if the open earth is not revealed when it happens.
2. **Hand–hand, contamination fault.** DC link to the BNC center pin across a conductive dust bridge, or to the shield if its bond is also open: one hand on the cable, the other on the earthed enclosure.

A third, in service: door open, bleeder open, two-point contact across the link terminals.

### 3. Four-function architecture

| Function | Measure | Hazardous state covered |
|---|---|---|
| Attenuate | Current limiting at the BNC by two series elements with verified spacing; switched discharge of the link | Front-end fault; charged link after disconnection |
| Divert | Protective bond of enclosure, door, and BNC shield mounting, with a verified fault path | Mains-to-chassis failure |
| Disconnect | Double-pole contactor upstream of the rectifier, opened by door interlock, overcurrent, or loss of auxiliary supply (de-energize to trip) | Persistent mains and link; the gap left by the controller |
| Envelope | Reinforced separation between hazardous circuits and the BNC; filtered air path away from the spacings; tool-secured internal barrier over the link behind the door | Contamination; service access; bleeder failure |

### 4. Residual voltage with tolerances

Two independent switched 680 Ω branches as in Session 3, after the contactor opens:

| Case | Voltage at 2 s after connection |
|---|---:|
| One branch working, nominal | 0.8 V |
| One branch working, $C$ +20%, $R_d$ +5% | 2.8 V |
| Both branches failed | 400 V, internal barrier still required |

The survivor passes 60 V at 0.76 s worst case. Add detection delay and contactor opening time before comparing with any limit. If the contactor welds shut, the source can replenish the link, so the isolated RC solution no longer applies. With the link held at about 325 V, each switched-on 680 Ω branch also dissipates about 155 W continuously (311 W for both), so the discharge path needs its own thermal protection.

### 5. A common-cause failure

Conductive dust drawn in by the fans settles on the BNC isolation spacing *and* across the terminals of the limiting resistors. One event then defeats the envelope and the attenuator together.

A numerical illustration: let each safeguard have a dangerous failure probability of $10^{-3}$ over some interval. If they are independent, both fail with probability $10^{-6}$. Now take those same channel probabilities conditional on no shared event and assume independence under that condition. A shared event that disables both with probability $10^{-4}$ raises the probability of losing both safeguards to

$$
P_{both}=10^{-4}+(1-10^{-4})\times10^{-6}\approx1.01\times10^{-4},
$$

about 100 times worse. The probabilities are invented for illustration. The remedy is a cause-directed one, such as sealing, coating, or a relocated air path, not a third resistor in the same dust.

### 6. Verification matrix

| Claim | Stimulus | Instrument | Observable | Acceptance source | Main uncertainty |
|---|---|---|---|---|---|
| Link discharges with one branch failed | Disconnect at maximum link voltage, one branch opened | Isolated high-voltage differential probe and oscilloscope | Voltage against time at the capacitor terminals | Licensed table for the edition in force | Probe accuracy, trigger time, actual $C$ of the sample |
| Enclosure stays at acceptable touch voltage | Mains-to-chassis fault | Bond tester plus suitably rated differential voltage and current recording | Touch voltage waveform at defined points, bond impedance and clearing time | Product standard and installation rules | Contact resistance, supply impedance |
| BNC is acceptable under fault | Limiter short, front end latched at maximum | Prescribed touch-current network | Current or voltage at pin and shield | Licensed limits, with the prescribed network | Network tolerance, frequency content |
| Reinforced separation holds after contamination | Humidity and dust conditioning, then electric-strength test | Electric-strength tester, spacing gauge | No breakdown; measured creepage and clearance | Licensed tables, for the material group and pollution degree used | Conditioning repeatability, sample size |
| Door open removes hazardous access | Open door in every operating state | Access probe, timer, voltage probe | Contactor opens; residual voltage at first possible access | Licensed table, person class | Time to reach the terminals |
| Loss of controller power is protective | Remove auxiliary supply under load | Oscilloscope | Contactor drops out; discharge starts | Design safety requirement | Hold-up time variation |

**Instrument loading.** A 10 MΩ meter on 470 µF has a 4700 s time constant, so it changes the voltage only about 0.043% in 2 s with no other discharge path. On a 1 µF capacitor the same meter has a 10 s time constant and pulls 1500 V down to about 1228 V in 2 s, enough to hide part of an open-bleeder fault. For an applicable IEC 62368-1 §5.5.2.2 connector measurement, the reference input is 100 MΩ ±5 MΩ in parallel with no more than 25 pF. The 10 MΩ example illustrates loading only.

**Timing uncertainty.** For a 680 Ω survivor at worst-case tolerance, the voltage near 60 V falls at about 149 V per second. A 10 ms timing error is therefore worth about 1.5 V.

## Expected responses to the instructor fault challenges

| Challenge | Expected response |
|---|---|
| Protective earth open | The enclosure bond no longer diverts, and fault current may be too low to trip overcurrent protection. Remaining safeguards: basic insulation is still intact (this is one fault, not two), and residual-current protection may operate once current flows through a person, but it is not a substitute for the bond. Verify touch current with earth open. Weak answer: “the breaker will trip.” |
| Bleeder open | One branch: the second meets the target, 2.8 V worst case at 2 s. Both, or a single-bleeder design: the link stays near 400 V, so the internal barrier must hold. Say how the first failure is detected. |
| Fan-stall temperature rise | Resistors drift or open, insulation ages faster, spacings may be affected, and touch temperatures rise. It is a common cause across several safeguards. Expect a thermal cutout that acts on the upstream contactor, and discharge tests repeated hot. |
| Conductive contamination | Reduces creepage and may bridge both BNC isolation and the limiter. Expect separation designed for the expected pollution, a changed air path or sealing, and testing after conditioning. Not acceptable: “the limiter still protects,” unless its spacing survives too. |
| Interlock defeat | Treat as foreseeable. The upstream contactor stays closed and the link stays live. Remaining safeguard: the tool-secured internal barrier, then instructions for a skilled person. A barrier removed by the same action as the door is not independent. |
| BNC shield miswire | The shield may carry signal or a fault potential, or bypass the bond. In this design the shield is bonded, so verify bond continuity at the connector itself and with the shield conductor open. If a team isolates the shield instead, it must be limited and separated like the center pin. Verify with the cable reversed or floating. |
| Loss of controller power | Gate drive stops, but the rectifier still feeds the link, at about 325 V under the boost-stage assumption. Safeguards must fail to the protective state: the contactor drops out and the discharge switches turn on without auxiliary power. A discharge that needs the controller fails exactly when it is needed. |

## Section 4.8: check your understanding

Model answers are printed under the questions in the curriculum. For question 3, accept any pair that depends on different parts, power and mechanical support. Reject two resistors with a shared heatsink, driver or connector unless the shared element is addressed.

---

# Summative prompt

This is Section 4.9, Final assessment.

**Given.** $C=1.0\thinspace\mu\mathrm F$, $V_0=1.5\thinspace\mathrm{kV}$, $R_s=2\thinspace\mathrm{k\Omega}$, $R_b=1\thinspace\mathrm{k\Omega}$, so $R_\Sigma=3\thinspace\mathrm{k\Omega}$; $\tau_m=1\thinspace\mathrm{ms}$.

## Question 1 (6 points)

| Quantity | Working | Result | Points |
|---|---|---:|---:|
| Stored energy | $E_0=\tfrac12CV_0^2$ | 1.125 J | 1 |
| Initial current | $I_0=V_0/R_\Sigma$ | 0.50 A | 1 |
| Source time constant | $\tau_s=R_\Sigma C$ | 3.0 ms | 1 |
| Total charge | $Q=CV_0$ | 1.5 mC | 1 |
| Body energy | $W_b=E_0R_b/R_\Sigma$ | 0.375 J | 1 |
| Assumption stated | Linear, constant resistances; no arc or skin breakdown | | 1 |

**Judged against limits.** 1.125 J at 1500 V is 4.5 times the 0.25 J stored-energy threshold, so a violent reflex is expected and controls are needed. At 1 µF the voltage is far over the 120 V ES2 ceiling: ES3. For the impulse, $F_e=\tfrac12I_0^2\tau_s=375\times10^{-6}$ A²s. That is well above the 50 to 100 × 10⁻⁶ A²s pain level. For fibrillation, the equivalent current is $0.5/\sqrt6=204$ mA rms over 9 ms, about 2.5 times below the 500 mA curve C1 for left hand to feet. The result is painful and able to cause secondary injury. Fibrillation is not expected under those conditions, but skin breakdown could raise the current, so it is not excluded.

The remaining 0.75 J is dissipated in $R_s$. Check: the body starts at $I_0R_b=500\thinspace\mathrm V$, high enough that constant skin resistance is doubtful.

## Question 2 (5 points)

**Set up (1 point).** With $I(t)=I_0e^{-t/\tau_s}$ and $\tau_m=R_mC_m$,

$$
\tau_m\frac{dv_m}{dt}+v_m=kR_mI_0e^{-t/\tau_s},
\qquad v_m(0)=0.
$$

**Solve (2 points).** Try a particular solution $v_p=Ae^{-t/\tau_s}$. Substituting,

$$
A\left(1-\frac{\tau_m}{\tau_s}\right)=kR_mI_0
\quad\Longrightarrow\quad
A=kR_mI_0\frac{\tau_s}{\tau_s-\tau_m}.
$$

Adding the homogeneous solution $Be^{-t/\tau_m}$ and applying $v_m(0)=0$ gives $B=-A$, so

$$
\frac{v_m(t)}{kR_m}
=I_0\frac{\tau_s}{\tau_s-\tau_m}\left(e^{-t/\tau_s}-e^{-t/\tau_m}\right)
=0.75\thinspace\mathrm A\left(e^{-t/3\thinspace\mathrm{ms}}-e^{-t/1\thinspace\mathrm{ms}}\right).
$$

**Find the peak (2 points).** Setting the derivative to zero gives $e^{-t/\tau_s}/\tau_s=e^{-t/\tau_m}/\tau_m$, so

$$
t_{pk}=\frac{\tau_s\tau_m}{\tau_s-\tau_m}\ln\frac{\tau_s}{\tau_m}
=1.5\thinspace\mathrm{ms}\times\ln 3
=1.648\thinspace\mathrm{ms}.
$$

At the peak,

$$
\frac{v_m(t_{pk})}{kR_m}=\frac{I_0}{\sqrt3}=0.289\thinspace\mathrm A.
$$

The $1/\sqrt3$ is specific to $\tau_s=3\tau_m$. The unit is amperes because $kR_m$ was divided out. It is a model drive, not a body current.

**Limits to check.** $v_m=0$ at $t=0$ and as $t\rightarrow\infty$. As $\tau_s\rightarrow\infty$, $v_m/(kR_m)\rightarrow I_0(1-e^{-t/\tau_m})$, the step response of §2.1. For $\tau_s=\tau_m$ use the limiting form in §3.3.

## Question 3 (3 points)

One point for each distinct, explained reason, up to three:

- The model has one lumped pole and a free coupling factor $k$. It contains no heart, no current path, and no current density at the myocardium.
- Fibrillation from a short impulse depends on timing within the cardiac cycle, which is absent here.
- A probability needs population data for the endpoint, path, waveform, and duration. The model gives one deterministic number and no threshold distribution.
- Skin and contact are nonlinear and may break down at 500 V to 1500 V, so the current itself is uncertain.
- Let-go, perception, and energy figures belong to other endpoints and cannot be substituted.

**Duration check.** IEC TS 60479-2:2007 §3.9 and IEC 60479-2:2019 §3.9 use the time for current to fall to 5% of peak. For this exponential, $t_i=\tau_s\ln(20)=8.99\ \mathrm{ms}$, approximately $3\tau_s$. At that time the current is 25 mA. The duration is within 0.1–10 ms, but that fact alone establishes neither a cardiac probability nor a product safety classification.

IEC TS 60479-2:2007 §1 covers single impulses of specified shapes lasting 0.1–10 ms. IEC 60479-2:2019 also addresses multiple successive impulses. Do not apply the single-pulse result to a pulse train.

## Question 4 (4 points)

One point per family, for a specific safeguard with the variable it controls:

| Family | Example | Variable |
|---|---|---|
| Attenuate | Lower capacitance, or two series resistors rated for the pulse; discharge resistor across the capacitor | Current, stored charge, energy |
| Divert | Interlocked, pulse-rated shunt with controlled discharge impedance across the capacitor | Voltage across the body path |
| Disconnect | Cover interlock that removes the charging supply and starts the discharge | Duration; recharge |
| Envelope | Tool-secured cover plus a second insulating barrier over the terminals | Access |

An interlock alone does not remove stored charge. Do not award the disconnect point if the answer implies it does.

## Question 5 (2 points)

One point each for two challenges with their consequence. Examples:

- Discharge resistor open: the capacitor holds 1.5 kV after the cover is off.
- Interlock welded or defeated: the capacitor stays charged or recharges.
- Interlock and discharge relay share one auxiliary supply: a single loss disables both.
- Series limiting resistor shorted or bridged by contamination: with $R_b$ alone, the initial current rises from 0.50 A to 1.5 A.
- Discharge path removed too early: dielectric absorption restores part of the voltage.

## Mapping points to the rubric

The question marks and the rubric weights describe the same 20 points.

| Rubric line | Weight | Points | Where earned |
|---|---:|---:|---|
| Model construction | 25% | 5 | Q1: 3; Q2: 2 |
| Mathematics | 30% | 6 | Q1: 3; Q2: 3 |
| Standards reasoning | 20% | 4 | Q3: 3; Q4: 1 |
| Safeguard architecture | 20% | 4 | Q4: 3; Q5: 1 |
| Technical communication | 5% | 1 | Q5: 1 |

**Rubric notes**

- Carry errors forward: deduct once, then mark later parts on method.
- Energy in millijoules or charge in millicoulombs with the wrong power of ten is a dimensional error, not a rounding one.
- Any unqualified claim that the result is “safe,” “compliant,” or “below the fibrillation threshold,” with no limit, source or conditions, forfeits the standards-reasoning points for that question.
- A correct $t_{pk}$ without the derivation earns 1 of the last 2 points in Question 2.
- Two safeguards that share one failure cause can each earn a point in Question 4, but cannot be claimed as independent in Question 5.
