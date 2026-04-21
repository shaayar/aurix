# Design System Strategy: The Resonant Chamber

## 1. Overview & Creative North Star
**The Creative North Star: "The Resonant Chamber"**

Most music applications treat the interface as a utility-first cockpit. This design system rejects the "cockpit" approach in favor of "The Resonant Chamber"—a concept where the interface behaves like an acoustic environment. It is deep, absorbing, and silent until a note is played. 

To achieve a signature, high-end editorial feel, we move away from the rigid, boxed-in layouts of standard streaming apps. We utilize **intentional asymmetry**, where album art might break a container boundary, and **tonal layering**, where depth is felt through light absorption rather than artificial drop shadows. The goal is an interface that feels "latent"—waiting in the shadows to serve the user, then receding to let the music and its visual identity (album art) take center stage.

---

## 2. Colors & Materiality

### The Surface Logic
We avoid pure black (#000000) to prevent "ink-smearing" on OLED displays and to maintain a softer, more sophisticated matte feel.

| Token | Hex | Role |
| :--- | :--- | :--- |
| `surface` | #131315 | The Base: Deep matte, light-absorbing foundation. |
| `surface_container_low` | #1b1b1d | Primary sections or secondary navigation. |
| `surface_container` | #201f21 | Elevated cards or content blocks. |
| `surface_container_high` | #2a2a2c | Floating panels and interactive surfaces. |
| `surface_container_highest`| #353437 | Active modals or highlighted focus areas. |

### The "No-Line" Rule
Standard UI relies on 1px borders to define sections. In this system, **solid borders are prohibited.** 
*   **Boundaries** are defined by the transition from `surface` to `surface_container_low`. 
*   **Separation** is achieved through negative space or 8–12% opacity shifts.
*   **The Ghost Border Fallback:** If a boundary is essential for accessibility, use `outline_variant` (#55433c) at **15% opacity**. It should be felt, not seen.

### The Glass & Gradient Rule
To achieve the "premium" signature, floating elements (like a Now Playing bar or Context Menus) must utilize **Glassmorphism**:
*   **Color:** `surface_variant` (#353437) at 60% opacity.
*   **Effect:** Backdrop blur of 20px–40px.
*   **The Signature Glow:** Primary CTAs should use a subtle linear gradient from `primary` (#ffb59a) to `primary_container` (#d97954) at a 135° angle. This adds "soul" and dimension that a flat fill cannot provide.

---

## 3. Typography
We use **Manrope**, a modern sans-serif with geometric foundations and organic touches, to balance technical precision with human warmth.

*   **Display (lg/md/sm):** Used for editorial moments—artist names on profiles or high-impact headlines. These should feel cinematic.
*   **Headline & Title:** Used for navigation and content grouping. 
*   **Hierarchy via Luminance:**
    *   **Primary:** `on_surface` (#e5e1e4) at 100% opacity for critical info.
    *   **Secondary:** `on_surface_variant` (#dbc1b8) at 70% opacity for metadata.
    *   **Tertiary:** `on_surface_variant` at 40% opacity for timestamps and "latent" labels.

---

## 4. Elevation & Depth

### Tonal Layering
Depth is achieved by "nesting" the surface tiers. 
*   Place a `surface_container_low` section on a `surface` background. 
*   Place a `surface_container_highest` button inside that section. 
This creates a natural, physical stack that mimics high-end audio hardware.

### Ambient Shadows
Shadows should never be "black." They must mimic the way light interacts with dark materials.
*   **Color:** Use the `surface_container_lowest` (#0e0e10) or a tinted version of the background.
*   **Blur:** Extra-diffused (24px to 48px).
*   **Opacity:** 4%–8% max.

---

## 5. Components

### Buttons: The Tactile Response
*   **Primary:** Gradient fill (`primary` to `primary_container`). Roundedness: `full`. No border.
*   **Secondary:** `surface_container_high` fill with `on_surface` text.
*   **Tertiary:** Transparent background. Latent at rest (40% text opacity), revealing to 100% on hover.

### Progress Bars & Sliders
In a music context, the seeker is the most touched element. 
*   **Track:** `surface_variant` at 30% opacity.
*   **Progress:** `primary` (#ffb59a).
*   **Interaction:** The thumb (handle) is invisible at rest. It only appears (`scale(1.2)`) when the user interacts with the seeker bar.

### Lists & Cards (The Anti-Grid)
*   **No Dividers:** Never use a horizontal line to separate tracks in a list. Use `body-md` height and subtle background shifts on hover.
*   **Artwork:** Use the `lg` (1rem) roundedness for album art to soften the "digital" edge.
*   **Context Menus:** Must use the Glassmorphism rule with a `surface_container_highest` tint to separate from the content below.

### The "Aura" Input
*   **Text Inputs:** No bottom line or box. Use a subtle `surface_container_low` background with `none` border. On focus, a subtle 1px "Ghost Border" at 20% opacity of the `primary` color appears.

---

## 6. Do's and Don'ts

### Do:
*   **Do** use asymmetrical layouts. Let the artist's photography bleed into the header area, transitioning into the `surface` color via a long, soft gradient mask.
*   **Do** use "Latent UI." If a control isn't needed until a user hovers or taps (like a "delete" icon in a playlist), hide it or keep it at 10% opacity.
*   **Do** respect the artwork. The UI should color-match its ambient glow to the dominant color of the current album art using the `primary_container` token.

### Don't:
*   **Don't** use 100% white (#ffffff). It causes "eye-sting" in dark mode. Always use `on_surface` (#e5e1e4).
*   **Don't** use sharp corners. Music is fluid; the UI should be too. Use the `md` (0.75rem) to `xl` (1.5rem) roundedness scale for all containers.
*   **Don't** clutter. If a screen feels busy, increase the vertical white space rather than adding a container or a line. Space is a luxury; use it.