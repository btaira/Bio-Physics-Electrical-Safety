# Figure specifications

Briefs for the course figures, moved here from the curriculum so the teaching text reads without interruption. Figures 2A, 3B and 3D are drawn. The rest are proposals.

## Session 1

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

## Session 2

### Figure 2A — Strength–duration comparison

- **Axes:** log pulse duration $T/\tau_m$ from $10^{-2}$ to $10^2$; linear or log normalized current $I_{th}/I_{rh}$.
- **Curves:** solid exponential $RC$, dashed hyperbolic (Weiss), matched at chronaxie ($T_c=\tau_m\ln 2$). Label the shared long-duration rheobase asymptote and the two separate short-duration constant-charge asymptotes, $I_{rh}\tau_m$ and $I_{rh}\tau_m\ln 2$.
- **Annotations:** mark $I=2I_{rh}$; show that both curves cross it at $T=T_c=\tau_m\ln 2\approx 0.693\tau_m$.
- **Inset:** $R_m\parallel C_m$ with threshold comparator $v_m\ge V_{th}$.

*Status: drawn. See [figure-2A.svg](figures/figure-2A.svg).*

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

## Session 3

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

*Status: drawn. See [figure-3B.svg](figures/figure-3B.svg).*

### Figure 3C — Equal energy, unequal waveforms

*Status: specification only, not yet drawn.*

- Two capacitor/source schematics with equal $\tfrac12CV^2$.
- Adjacent plots: voltage, current, cumulative charge, cumulative body energy, and tissue-filtered response.
- Caption: “Illustrative linear model; contact breakdown and nonlinear body impedance can reorder results.”

### Figure 3D — Residual-voltage verification

- Semilog plot of $V(t)$ with nominal, tolerance worst-case, and single-open-fault traces.
- Horizontal target line and vertical required-time line.
- Draw the measurement point and instrument input impedance on the circuit inset.

*Status: drawn. See [figure-3D.svg](figures/figure-3D.svg).*


## Session 4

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
