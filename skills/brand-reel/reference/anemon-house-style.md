# Anemon Studio house style: the stage every reel is built on

Every brand reel combines two visual languages:
- **Anemon Studio**, the agency that is speaking, owns the **stage**.
- **The client brand**, the work being shown, **fills** the stage. Its deliverables appear exactly as designed.

Think of a gallery: Anemon is the room, and the client's work hangs on the wall. Anemon never restyles the client's work, and the client's palette never repaints Anemon's stage.

Decided with the user on 2026-12-08. **Anemon's own material is bundled with this skill** in `assets/anemon/` inside the skill folder (the installer copies it there from the repo's `anemon/` folder):
- `assets/anemon/*.webp|png`: seven example posts. Look at them before designing the stage.
- `assets/anemon/logo/`: the logo files, including the ready-to-use stage version.
- `assets/anemon/glass/`: the glass object renders.

That folder is never a client brand folder. If `assets/anemon/` is missing, the skill was copied by hand instead of installed: tell the user to run `install.ps1` from the repo (see the repo's SETUP.md).

---

## Who owns what

| Part of the reel | Owner | Notes |
|---|---|---|
| Background | **Anemon** | Deep ultramarine blue base with a rippling wave of light and a fine film grain in every scene: Anemon blues in content scenes, iridescent in the opening and closing (see below) |
| Glass 3D objects | **Anemon** | Rendered asset files only (never code-made). Used as transition carriers, as the intro/outro hero, and as the supergraphic that pops in and leaves with a title or piece of content (Ref 05). No assets = no glass |
| Intro | **Anemon stage, client logo** | The client's logo enters whole on the blue stage (with the glass hero only if glass assets exist). No Anemon logo in the intro |
| Outro | **Client, then Anemon** | Client lockup + service chips, then an on-screen object (or glass asset) carries into an Anemon sign-off card |
| Deliverables (posts, packaging, stationery…) | **Client** | Shown untouched. Never recolour, restyle or overlay Anemon effects onto them |
| Captions and section labels | **Client** | Set in the client's headline/body fonts and brand colours |

---

## Anemon tokens

- **Deep blue background:** `#00097E`, sampled from the "Beneath the surface" post (its background runs #000666 to #000A92). It is the base of every scene and is never swapped for the client's colour. Changed on 2026-12-08 from the brighter `#0326E2`, which the user found too light.
- **Highlight yellow:** `#F8EA02`. Used only on Anemon-owned parts (the sign-off card), never in captions.
- **Iridescent palette:** saturated pink/magenta, orange, yellow, cyan and violet. Used in glass edges and in the opening/closing wave.
- **Logo (always the real file, never retyped as text):** the logo files are in `assets/anemon/logo/`. They are 10667×6000 PNGs plus `Anemon Logo.svg`, and `Anemon Logo-06 stage.png` (06 already cut out, ~2000 px wide). The logo is a sun-eye symbol with a small coloured blob at its base, beside "ANEMON STUDIO" stacked on two lines.
  - **01** black, **02** light grey `#EDEDED` on black, **03** black with a blue `#0226E2` blob, **04** light with a periwinkle `#566EFF` blob, **05** light with a yellow `#F3F803` blob, **06** light with a triad blob (pink `#FF5CF5`, `#566EFF`, yellow), **07** the construction sheet with grid lines (never use it in a reel).
  - 01 and 03 have transparent backgrounds but black artwork, which disappears on the deep blue stage. **On the stage, use a light version (04, 05 or 06)**: the default is **06** (triad), which matches the iridescent closing.
  - **Default: copy `assets/anemon/logo/Anemon Logo-06 stage.png` to `Motion/assets/anemon-logo.png`.** It is already cut out; no image processing needed.
  - Only if you need 04 or 05: the light versions sit on solid black, so cut the black out first. Use an unpremultiply key (alpha = brightest channel, colour divided by alpha), crop to the artwork and downscale to about 2000 px wide; save it as `Motion/assets/anemon-logo.png`. The eye's black disc becomes transparent and shows the stage through it, which is intended.
  - On the sign-off card, use it about 900 px wide, centred. It enters whole (pop up / scale in, motion rule 13) and bobs slowly while it holds. Changed on 2026-12-08, when the user supplied the logo; before that it was a serif text wordmark.

---

## Wave background (every scene)

The stage background is a **rippling wave of light**, like the Kloom video in Ref 04: broad, silky diagonal folds that sweep and ripple across the whole frame. They are **not round blobs or circular glows**. Decided with the user on 2026-12-08, replacing the earlier accent-only round blooms.

- **Everywhere.** The wave runs behind every scene, content scenes included. This is the Anemon exception to Ref 04's "accent only" rule, which still applies to client boxes and client backgrounds.
- **Two palettes:**
  - **Content scenes:** Anemon blues only, **darker than the base** (motion rule 24): folds of deep navy `#00054E` and `#000330` (about 75 % opacity, with a slightly darker edge line `#000222`) over the `#00097E` base. No white or light crests. Calm enough that the client's work stays the hero. Changed on 2026-12-09 from lighter `#0326E2` folds with white crests, at the user's request.
  - **Opening and closing** (the intro logo, and from the outro lockup through the Anemon sign-off): the **iridescent palette** (cyan, pink, violet, orange). Rainbow is allowed here: it's Anemon's look, the exception to Ref 04's "never a rainbow".
  - The palettes **crossfade** (about 1 s) as the reel moves in and out of the bookends. They never cut.
- **Shape:** 3–4 wide diagonal bands, each a soft fold with an edge line along its top (a lighter crest in the iridescent bookends, a darker edge in content scenes). Each band's centre line is a slow sine wave under one cycle across the width, plus a gentler second ripple. Its thickness swells and thins along its length. No spikes and no zig-zags.
- **Motion:** always clearly moving. The folds travel and ripple across the frame (about 0.4–0.6 rad/s phase speed on each sine), and the bands pass over each other. It's never a still glow and never jittery. It eases in at the start of the reel.
- **Quieter on sparse frames.** The emptier the frame, the lower the wave's opacity, so the type or logo leads instead of the background. As a guide: a busy content scene runs at 100 %, an intro logo card on an open stage at about 60 %, and a sign-off card (logo + one line) at about 45 %. Crossfade between levels over about 1 s, never cut. (The user found the full-strength wave too loud behind the sign-off card, 2026-12-08.)
- **Grain texture.** A fine film-grain noise sits over the whole stage background (the deep blue + the wave), like a printed or filmic surface. It is **never** over the client's work: the grain layer sits in the background layer, below every scene. It's very fine (1 px, drawn at full stage resolution), monochrome, blended with `overlay` at about 15 % opacity: noticeable on the lighter folds, a soft texture on the dark blue, never coarse. It changes about 12 times a second so it lives instead of looking like a fixed pattern. (The user found 2 px at 25 % too big and too noticeable, 2026-12-08.) Use seeded noise frames so scrubbing and recording always match. (Added 2026-12-08 at the user's request.)
- **Grainy vignette on full-frame showcase surfaces.** When the client's work fills the whole frame (a tilted feed wall, a big grid), its edges sink into the stage through a vignette in the stage blue `#00097E`: clear over the middle half, about 28 % near the edges, about 58 % in the corners (an elliptical radial gradient). The vignette is softly grainy: light and dark grain specks (alpha up to about 35 %) are baked into the same canvas only where the vignette is (`source-atop`), redrawn about 12 times a second. Build it as **one plain canvas with normal blending**: no `mix-blend-mode` and no `mask-image`, which blink during live playback next to the 3D wall (motion rule 20). It is a gentle falloff, never a heavy frame: the user found 90 % blue with 90 % grain too intense. The centre stays clean, and the client's work there is untouched. It has its own ramp: 0 → 100 % over about 1 s from the start of the scene, flat during the hold, and out over about 1 s so it reaches 0 exactly as the scene ends (motion rule 20; 2026-12-09). (Requested by the user for the Java feed wall, 2026-12-08.)
- **How to build it:** draw the bands on a small canvas (about 270×480): fill it with the base blue, draw the dark content folds with normal blending (`source-over`), and draw the iridescent folds with additive blending (`lighter`), each pass weighted by how far the palette crossfade has gone. Upscale it to the 1080×1920 stage with `filter: blur(~64px)` and a slight overscale (about 1.15) so the edges never show. Redraw it every frame from `render(t)` so it scrubs and records like everything else.

---

## Glass 3D objects (supergraphics)

**Look:** clear glass or acrylic with strong refraction, iridescent rainbow edges (pink, orange, yellow, cyan), soft inner highlights and a slight chromatic split at the rims. Shapes are abstract and smooth: twisted ribbons and tubes, rounded blobs and pills, 4-point stars, puffy crosses, rings, an S-curve, wavy discs.

**Never built in code.** The user rejected code-made glass (SVG/CSS approximations) on 2026-12-08: it doesn't look like Anemon's real 3D glass. Glass objects come only from rendered asset files the user supplies: transparent PNG/WebP renders or alpha video. They live in `anemon/glass/` in the GitHub repo (branch `Brand-Portfolio-Motion`), and the installer copies them into this skill's `assets/anemon/glass/`, so everyone who installed the skill has them. Copy the ones you use into `Motion/assets/`. As of 2026-12-08 there are 9: Starburst, Clover, Spiral, Ribbed Cloud, Pill, Torus, Squiggle, Flower and Ribbed Dome, each a trimmed transparent PNG of about 520–610 px.
- **If there are no glass assets yet, the reel has no glass objects.** The intro is the client logo on the blue stage with the iridescent wave, and every transition is built from on-screen objects (motion rule 4). Don't substitute a code-drawn shape.
- When assets exist, use them as files: move, scale and rotate them; don't redraw them.

**Jobs (only these):**
1. **Transition carrier.** A glass object sweeps, rolls or grows through the frame and carries one scene into the next (motion rule 4). Its edges can reveal the next scene, or it can refract it.
2. **Intro/outro hero.** One big glass object stars in the intro (around the client logo build) and in the outro.
3. **Supergraphic that travels with the content** (from Ref 05, added 2026-12-08 at the user's request). When a title, image or other piece of content pops in, a glass object pops in with it as its supergraphic, and when that content transitions out, its glass leaves with it. The glass belongs to that one piece of content: it never arrives on its own, never stays behind after its content has gone, and never carries over into the next scene unless it is also the transition carrier.
   - **Coming in:** the glass starts a few frames before the content or at the same moment, and pops bigger than its final size before settling (a soft pop, motion rule 1), so the content looks carried in by it. The content lands a beat later with a smaller, quicker version of the same pop.
   - **Holding:** the glass keeps drifting, turning slowly or floating while the content is read (motion rule 9).
   - **Going out:** the glass and its content leave together, in the same direction or with the same move (both pop out, both swept off by the transition, both zoom toward the camera).
   - **New content, new glass:** each new title or piece of content brings its own glass object (a different shape, or the same one turned or re-sized), so every beat has its own pairing.
   - **Placement:** behind or beside the content, framing it. It never covers the words or the client's work; the content stays the hero.
   - **Headlines and captions (motion rule 21):** the glass goes at the box's **diagonally opposite corners**: top-left of the first line and bottom-right of the last (or top-right and bottom-left), or a cluster of two at one corner. Each is small (about 1.5–2× one box height), sits just outside its corner and overlaps only the box edge, and pops a beat before its own line. Every headline gets its own pair of shapes. (Added 2026-12-09 from the user's placement example.)
   - **Products (motion rule 22):** near a product the glass is a small side decoration (about a quarter of the product's height), beside or partly behind it. It is never a pedestal, table or stand under the product and never bigger than it. Ground the product with a soft shadow instead. (Added 2026-12-09.)

Outside these jobs they do **not** float around showcase scenes as decoration (motion rule 11): a supergraphic has a job because it is tied to its content. Use one or two objects at a time, never a cloud of them.

---

## Intro

1. Blue stage eases in with the iridescent wave.
2. If glass assets exist, the glass hero enters from off-canvas and settles.
3. The **client's logo** enters as one whole piece (pop up, scale in, rise; never sliced, motion rule 13). If it overlaps the glass hero (or any raster), a **solid or soft blurred plate** in the stage blue sits between them, popping in just before the logo and leaving with it, so the logo never sits on the glass (motion rule 19).
4. An on-screen object (the logo card, or the glass asset if there is one) carries the frame into scene 1.

## Outro

1. **Client lockup:** the client logo, one line about the brand, and service chips (in the client's fonts).
2. An on-screen object (or the glass asset if there is one) carries the frame to the **Anemon sign-off card**: the blue stage, the real Anemon logo file (see Anemon tokens), and "Brand design by Anemon Studio", optionally with a yellow highlight.
3. Hold the card long enough to read (motion rule 8).

---

## Proposal checklist (step 2 of the workflow)

In the brand read, state both sides:
- **Stage (Anemon):** blue `#00097E` with the wave (blue in content scenes, iridescent in the bookends), whether glass assets exist (if so, which one is the hero, which transitions it carries, and which titles or content beats get a glass supergraphic and with which shape; if not, no glass).
- **Fill (client):** brand tokens, fonts for captions, and the deliverables.
- Flag any scene where the client's work could disappear against the blue (for example a mostly-blue brand). Fix it with a white card border, a soft shadow, or a frame/device mockup. Never by changing the blue.
