# AURIX — Color Palette Master Prompt
> Version 1.0.0 | Copy this entire file and paste into any LLM to generate the AURIX color palette.

---

## Context: What You Are Designing For

You are a senior color systems designer. Your task is to generate a complete, production-ready color palette for **AURIX** — a modern dark-mode-first music streaming application.

**Emotional design goals:**
- Calm, not sterile
- Premium, not flashy
- Intimate, not antisocial
- Sensory richness at the music layer; visual restraint at the UI layer

**User context:** The user is listening alone, often in low-light conditions, for sessions of 30–120+ minutes. The palette must prevent eye fatigue. Nothing should feel aggressive.

**Surface language:** Deep matte backgrounds + frosted glass panels. Album artwork is always present and visually dominant — the palette must coexist with unpredictable, saturated artwork.

**Key behavioral rule:** UI controls rest at 15% opacity. Colors must be legible and non-distracting at this opacity level.

---

## Required Output Structure

### 1. Background System (5 levels)
- `bg-base` — Deepest. Full-bleed. The "room."
- `bg-surface` — Primary surface layer. Cards, main UI.
- `bg-elevated` — Frosted glass. Panels, drawers.
- `bg-overlay` — Contextual menus, modal backgrounds.
- `bg-scrim` — Semi-opaque cover for artwork screens.

**Constraints:** No pure black. Backgrounds must be 3%–18% HSL lightness. Very subtly warm or cool — not overtly tinted.

### 2. Text Hierarchy (5 levels)
All derived from a single neutral. No hue shifts between levels — only luminosity/opacity change.

- `text-primary` — 100% presence. Track name, artist name at full focus.
- `text-secondary` — 65% presence. Album name, standard metadata.
- `text-tertiary` — 40% presence. Timestamps, bitrate, de-emphasized labels.
- `text-disabled` — 25% presence. Non-interactive states.
- `text-inverted` — For use on light/accent surfaces.

**Constraint:** `text-primary` must achieve WCAG AA (4.5:1) vs `bg-surface`. State contrast ratios explicitly.

### 3. Primary Accent (3 weights)
**This is the most critical decision.** One accent. Used only for: active playback indicator, primary CTA, hover confirmation.

- `accent-muted` — Resting hint (progress bar background)
- `accent-default` — Primary use
- `accent-bright` — Maximum contrast (active progress fill)

**Hue guidance:** Emotionally warm without aggression. Evokes resonance and intimacy. Must not clash with common album art palettes (pop, jazz, rock, classical). Consider amber-gold, warm amber, or deep rose-amber ranges. Avoid cool blues, electric greens, neon purples.

### 4. Secondary Colors (2–3 colors, each with muted/default/bright)
For genre tags, playlist type indicators, empty state illustration. Must be harmonically related to accent. Desaturated in default state.

### 5. Semantic / State Colors
- `state-success` — Download complete, saved
- `state-warning` — Poor connection, quality downgrade
- `state-error` — Playback failure, auth error
- `state-info` — Informational nudge

Moderate saturation only. Must feel integrated with the dark palette, not like a different app's design language.

### 6. Interactive State Colors
- `state-hover` — Subtle surface tint (hue-neutral, not accent)
- `state-active` — Pressed state (deeper than hover)
- `state-focus` — Keyboard focus ring (harmonizes with accent)
- `state-selected` — Currently selected list item
- `state-disabled-bg` — Disabled element background
- `state-disabled-text` — Disabled element text

---

## Scientific Requirements

For each major color decision, cite the principle applied:

**Color psychology:**
- Which hue ranges support introspection and emotional depth over extended sessions?
- How does saturation level affect psychological arousal? (High saturation = alerting; we want the opposite)
- Reference Itten or similar color theory where applicable

**Perceptual corrections for dark UI:**
- Dark backgrounds cause colors to appear 10–15% more saturated — pull saturation back accordingly
- Blue-purple hues "bloom" (irradiation effect) on dark backgrounds — apply luminosity correction
- Apply the squint test: blurred, is luminosity distribution balanced?

**Contrast & accessibility:**
- Compute WCAG 2.1 contrast ratios for all text-on-background pairings
- Minimum AA for all readable text. Target AAA where possible.
- Note which colors need adjustment for High Contrast Mode

**Harmony model:**
- State which model: analogous / split-complementary / triadic / etc.
- Explain why this model suits a long-session, low-stimulation product
- Verify no simultaneous contrast conflicts when colors are placed adjacent

---

## Output Format (use for every color)

```
[Token Name]
HEX: #______
RGB: (R, G, B)
HSL: (H°, S%, L%)
Usage: [specific UI contexts]
Rationale: [color psychology or perceptual science grounding]
Contrast vs bg-surface: [X.X:1 — AA / AAA / Fail]
```

---

## Final Sections Required

**Palette Summary:**
- Harmony model used and rationale
- Emotional temperature (cool / warm / neutral)
- Top 3 "do not break" implementation rules
- Behavior when album artwork introduces foreign color

**Implementation Notes:**
- CSS custom property naming (follow `--aurix-` prefix convention)
- Opacity scale for the Latent UI system (Hidden 0% / Latent 15% / Hint 40% / Visible 75% / Active 100%)
- Approach for art-reactive ambient tinting (max 15% saturation shift, 12% blend opacity)

---

## Hard Constraints

- No pure black (#000000) or pure white (#FFFFFF) anywhere
- Maximum one true accent hue — secondaries are derived and desaturated
- All backgrounds: 3%–18% HSL lightness range only
- Accent must be usable at 100% opacity on bg-surface with WCAG AA contrast for overlaid text
- No trend-dependent colors — palette must feel timeless in 3+ years

