# Motion Design Reference

A personal library of motion design references for any project.
Each reference lists what's worth borrowing from it, with timestamps.

> **Brand Reel skill for Claude Code:** this repo also holds the `/brand-reel` skill, which turns a client's brand folder into an Anemon portfolio motion. To install it, see [SETUP.md](SETUP.md).

## General preferences
- **Hold on content when it matters.** If the content needs to be read or understood (a product, a message, an offer), stay on it about **1–2 seconds longer** before the next transition.
- **Fast is fine for showcases.** For a general showcase or showreel, a quick transition → content → transition rhythm is fine.
- **Favourite qualities:** transitions made from objects already on screen, bouncy and dynamic movement, graphics that interact with the content, clean stretchy slides.
- **No abrupt appearance or disappearance, ever.** Nothing appears or vanishes in a single frame.
  - **Coming in:** slide in (from off-frame or from behind something), fade in, grow from a point, rise from behind a mask, or draw on. A pop is fine when it's soft: it grows from about 30 % with a small bounce over about 0.5 s while its opacity fades up over at least about 0.25 s. Never 0 to 100 % opacity in one frame.
  - **Going out:** slide out, fade out, pop out (shrink away), drift off-frame, or get covered by the next scene's object. Fade-outs last at least about 0.3 s.
  - This covers everything: captions, labels, chips, stickers, accents, cards, backgrounds, vignettes. The only exceptions are a deliberate full-frame cut transition, or a hand-off where the old element lines up pixel for pixel with the one that replaces it.
- **Never cut a logo apart.** A logo (the client's or Anemon's) always moves as one whole piece: pop up, scale in, fade in, rise or slide in. Never slice it into letters or strips, and never reveal it with a wipe or mask that shows half a logo.
- **A logo never sits on a raster.** Behind a logo there's always a solid shape or a soft blurred shape (stage or brand colour) separating it from any glass render, photo, video or busy texture, so it reads cleanly. The shape comes and goes with the logo.
- **Overlays live exactly as long as their scene.** Vignettes, tints and other full-frame overlays start at 0 % when their scene starts, reach 100 % over about 1 s, hold flat, and ramp out over about 1 s to end with the scene. They never switch on partway through a scene and never blink.
- **Nothing shows early in a scene that's zooming in.** Things meant to enter from off-frame stay hidden until their scene is at full size.
- **Corner supergraphics overlap one box only.** A glass accent touches only its own headline box, never a second box or other content.
- **Accents point at the subject (the cone rule).** Burst lines, sparkles and arrows sit on the open side of what they highlight, in clear space, never between the subject and other content. A burst is cone-shaped: its **narrow end points at the subject** and its **wide end fans away** into the open space. It grows in from the narrow end.
- **Centre precisely.** Anything meant to be centred (indicator dots, chips, lockups) is centred by calculation from its real width, never by eye.
- **Products at a comfortable size.** Show the whole product, centred, with breathing room: about half the frame height for the group, never cropped by the frame edge and never filling the frame.
- **Showcase walls stay full.** A tilted wall or grid of work covers the whole frame from the moment it lands and through every drift and pull-back. When it leaves, it fades out or moves away in depth; its cropped edge never slides across the frame.
- **Sequences glide.** A carousel or any repeated step motion never stops between steps: it slows as each card centres, then keeps moving. Make it slower rather than adding pauses.
- **A weaving line follows one clear rule.** A ribbon or line crossing a group of cards goes behind all of them, or in front of all of them except the hero (usually the centre card), never an arbitrary over/under pattern.

## Anemon Studio house style (brand portfolio reels)

Every brand portfolio reel combines two visual languages. **Anemon Studio frames the reel, and the client brand fills it.** Think of a gallery: Anemon is the room, and the client's work hangs on the wall. Anemon never restyles the client's work, and the client's palette never repaints Anemon's stage.

| Part of the reel | Owner | How |
|------|------|------|
| Background | **Anemon** | Deep ultramarine blue `#00097E` with a rippling wave of light and a fine film grain in every scene: Anemon blues in content scenes, iridescent in the opening and closing |
| Glass 3D objects | **Anemon** | Rendered asset files only, never drawn in code. Used as transition carriers, as the intro/outro hero, and as the supergraphic that pops in and leaves with a title or piece of content ([Ref 05](#ref-05--kinetic-title-pop-with-supergraphics-motion-bender)). Never as loose decoration. No assets = no glass |
| Intro | **Anemon stage, client logo** | The client logo enters whole on the blue stage (never sliced), around the glass hero if glass assets exist, with a solid or blurred plate between the logo and the glass |
| Outro | **Client, then Anemon** | Client lockup + service chips, then an on-screen object (or a glass asset) carries into the Anemon sign-off card |
| Deliverables | **Client** | Shown exactly as designed. Never recoloured or overlaid with Anemon effects (one exception: the soft edge vignette on full-frame walls, see below) |
| Captions & labels | **Client** | Set in the client's fonts and colours |

**Anemon tokens**
- **Deep blue** `#00097E`: the base of every scene, a deep ultramarine like the "Beneath the surface" post. Never swapped for the client's colour.
- **Highlight yellow** `#F8EA02`: only on Anemon-owned parts (the sign-off card).
- **Iridescent palette**: pink/magenta, orange, yellow, cyan and violet, for glass edges and the opening/closing wave.
- **Logo**: always the real file from `anemon/logo/`, never retyped as text. On the blue stage use a light version (04, 05 or 06; default **06**, the multicolour blob), with its black background cut out (`anemon/logo/Anemon Logo-06 stage.png` is 06 already cut out and ready to use). Never use 07 (the construction sheet with guide lines). 01 and 03 are black artwork, for light backgrounds only. It enters whole (pop up or scale in), never sliced.

**Wave background**: the stage is a **rippling wave of light**, like the Kloom video in [Ref 04](#ref-04--brand-guidelines-presentation-kloom-ai). It is broad, silky diagonal folds that sweep and ripple across the whole frame, **not round blobs or circular glows**.
- **Everywhere:** it runs behind every scene, content scenes included. This is the Anemon exception to Ref 04's accent-only rule, which still applies to client work.
- **Content scenes:** Anemon blues only, **darker than the base**: deep navy folds (`#00054E`, `#000330`) over the `#00097E` base, with no white or light crests, calm enough that the client's work stays the brightest thing on screen.
- **Opening and closing** (the intro logo, and the outro lockup through the Anemon sign-off): the iridescent palette. The two palettes crossfade, never cut.
- **Motion:** always clearly moving. The folds travel, ripple and pass over each other, never a still glow and never jittery or zig-zag.
- **Quieter on sparse frames:** the emptier the frame, the lower the wave's opacity, so the type or logo leads instead of the background. As a guide: busy content scenes 100 %, an intro logo card on an open stage about 60 %, a sign-off card (logo + one line) about 45 %. The levels crossfade over about 1 s, never cut.
- **Grain texture:** a fine film-grain noise sits over the whole stage background (the deep blue and the wave), like a filmic or printed surface. It is subtle: very fine (1 px), monochrome, about 15 % strength, noticeable on the lighter folds but never coarse or loud. It shimmers slightly, changing many times a second so it never looks like a fixed pattern. It is **never** over the client's work: posts, products and captions stay clean (the one exception is the edge vignette below).
- **Grainy vignette on full-frame showcase surfaces:** when the client's work fills the whole frame (a tilted feed wall, a big grid), its outer edges sink softly into the stage through a vignette in the stage blue `#00097E` with light grain on it. The centre stays clean and untouched. It is gentle, never a heavy frame: clear over the middle half, about 28 % near the edges and about 58 % in the corners, grain about 40 %. It ramps 0 → 100 % over about 1 s from the start of the scene, stays flat, and ramps out over about 1 s to reach 0 exactly as the scene ends. It's built as one plain layer with the grain baked in (no blend modes or masks, which blink during playback).

**Glass 3D objects**: clear glass or acrylic with strong refraction and iridescent rainbow edges. Shapes are abstract and smooth: twisted ribbons, tubes, blobs, pills, 4-point stars, puffy crosses, rings, S-curves. They are **rendered asset files** (transparent PNG/WebP or alpha video in `anemon/glass/`), never drawn in code. They have three jobs:
1. **Transition carrier.** A glass object sweeps through and carries one scene into the next.
2. **Intro/outro hero.** One big glass object stars in the opening and closing (only if glass assets exist; otherwise the logo is the hero).
3. **Supergraphic that travels with the content** (from [Ref 05](#ref-05--kinetic-title-pop-with-supergraphics-motion-bender)). When a title, image or other piece of content pops in, a glass object pops in with it as its supergraphic, and when that content transitions out, its glass leaves with it. The glass is tied to that one piece of content: it never arrives on its own, never stays behind after its content has gone, and never carries over into the next scene unless it is also the transition carrier.
   - **Coming in:** the glass starts a few frames before the content or at the same moment, and pops bigger than its final size before settling, so the content looks carried in by it. The content lands a beat later with a smaller, quicker version of the same pop.
   - **Holding:** the glass keeps drifting, turning slowly or floating while the content is read, so the frame is calm but never frozen.
   - **Going out:** the glass and its content leave together in the same direction or with the same move (both pop out, both get swept off by the transition, both zoom toward the camera).
   - **New content, new glass:** each new title or piece of content brings its own glass object (a different shape, or the same one turned or re-sized), so every beat has its own pairing.
   - **Placement:** the glass sits behind or beside the content and frames it. It never covers the words or the client's work, and the content stays the hero.
   - **Headlines get corner supergraphics:** small glass objects at **diagonally opposite corners** of the headline: top-left of the first line and bottom-right of the last (or top-right and bottom-left), or a cluster of two at one corner. Each is about 1.5–2× one box height, sits just outside its corner overlapping only the box edge, and pops a beat before its own line. Each headline gets its own pair of shapes.
   - **Never a stand:** near a product, glass is a small side decoration (about a quarter of the product's height), beside or partly behind it. It is never a pedestal, table or stand under the product and never bigger than it; a soft shadow grounds the product instead.

**When the client's work clashes with the blue** (for example a blue brand): keep the blue. Separate the work with a white card border, a soft shadow, or a frame/device mockup.

**Examples (Anemon's own posts):**

<p>
  <img src="anemon/anemon-01-website-design.webp" width="24%" alt="Website design post: blue background, iridescent glass ribbon">
  <img src="anemon/anemon-02-long-lasting.png" width="24%" alt="Long lasting post: glass tulip, rainbow gradient bloom">
  <img src="anemon/anemon-03-beneath-surface.webp" width="24%" alt="Beneath the surface post: underwater photo with glass objects">
  <img src="anemon/anemon-04-brand-identity-months.png" width="24%" alt="3-12 months post: glass S object, yellow highlight text">
</p>
<p>
  <img src="anemon/anemon-05-good-client.webp" width="24%" alt="Good client post: periwinkle background, glass bubbles, gradient blob">
  <img src="anemon/anemon-06-graphic-design-tips.png" width="24%" alt="Graphic design tips post: glass cross, pill, star and ribbon, yellow pill label">
  <img src="anemon/anemon-07-made-in-2025.webp" width="24%" alt="Made in 2025 post: light variant with blue glass ribbon and yellow stars">
</p>

## Index
| Ref | File | Tags |
|-----|------|------|
| 01 | `motion/ref01-motion-design.mp4` | showreel, kinetic-typography, ui-motion, shape-morph, mask-reveal, transition, card-carousel, loading-bar, vertical |
| 02 | `motion/Motion Design Ref 2.mp4` | object-transition, bouncy, squash-stretch, line-work, graphic-interacts-with-footage, stretch-slide, ui-motion, landscape |
| 03 | `motion/Motion Design Ref 3.mp4` | website-showcase, 3d-tilt, perspective-scroll, camera-move, motion-blur, depth-of-field, zoom-out-reveal, rewind, end-card, instagram |
| 04 | `motion/Motion Design Ref 4.mp4` | brand-guidelines, wave-blur, gradient-background, background-texture, slow-drift, multi-box-layout, rule |
| 05 | `motion/Motion Designer ref 5.mp4` | kinetic-typography, title-pop, supergraphic, graphic-travels-with-content, shape-burst, wipe-transition, logo-reveal, vertical |

Each timestamp note below has a looping preview of that moment (GIFs in `motion/previews/`).

---

## Ref 01 — Agency showreel (SoftwareWOW!)
File: `motion/ref01-motion-design.mp4`  
Source: SoftwareWOW! agency showreel, vertical 9:16, 22 s  
Tags: showreel, kinetic-typography, ui-motion, shape-morph, mask-reveal, transition, card-carousel, loading-bar, vertical

**Pace:** a new idea arrives roughly every second.

**Worth borrowing:**

- 0:09.5–0:11.0 — **Card carousel.** A row of shapes slides smoothly to the left or right, like swiping through cards on a phone. Each card works as a window: its content (text, images, shapes) animates inside the card and never spills outside. The edges of the next card peek in from the side. The slide is smooth and continuous with a soft ease, never a hard snap. In a sequence, the row never stops between cards: it slows as each card centres, then keeps gliding.

  <img src="motion/previews/ref01-0095-0110.gif" width="220" alt="Preview 0:09.5–0:11.0">

- 0:13.8–0:16.3 — **Shape cutout transition + loading bar (favourite).** One continuous chain, no hard cuts:

  <img src="motion/previews/ref01-0138-0163.gif" width="220" alt="Preview 0:13.8–0:16.3">

  1. **Iris close (0:13.8–0:14.2):** the purple frame shrinks into a circle, with the image still visible inside. The circle keeps shrinking into a small purple dot with a 4-point sparkle icon in it. Everything around it turns black.
  2. **Sparkle burst + slit open (0:14.2–0:14.7):** the sparkle grows into a thin white outline star, rotates slightly and fades. A thin horizontal line draws in across the middle and splits open like a slit, showing a narrow strip of the next footage (a city skyline).
  3. **Block reveal (0:14.7–0:16.3):** the rest of the footage is uncovered through rectangular blocks of different heights, like bars of a barcode or equalizer. The bars grow and fill in column by column, top and bottom, until the full image shows. It feels like the picture is "loading in".
  - **Loading bar (0:14.7–0:15.3):** inside the opened strip, a thin white progress bar fills from left to right while the text "1M+ frames rendered" appears word by word ("1M+" → "frames" → "rendered"). The bar and the block reveal run at the same time, so the bar seems to be loading the image.
  - **Why it works:** each step starts from the previous one (circle → dot → star → line → strip → blocks), so the eye is led the whole way. The loading bar also gives the transition meaning: it's literally "rendering" the next scene, which matches the text.
  - **Note:** the slit and the bars are a designed full-frame transition, so their straight edges are allowed. A scene's own cropped edge never slides across the frame.

---

## Ref 02 — Green product explainer ("Ready to grow?")
File: `motion/Motion Design Ref 2.mp4`  
Source: brand / product explainer, landscape 16:9, 47 s  
Tags: object-transition, bouncy, squash-stretch, line-work, graphic-interacts-with-footage, stretch-slide, ui-motion, landscape

**Pace:** quick and playful. One element (a small yellow glowing blob) travels through the whole video and keeps turning into the next transition.

**Worth borrowing:**

- 0:08.6–0:10.6 — **Object becomes the transition (bouncy).** Uses something already on screen to move to the next scene:

  <img src="motion/previews/ref02-0086-0106.gif" width="400" alt="Preview 0:08.6–0:10.6">

  1. **Pop out (0:08.6–0:09.0):** a glowing glass square holding a small yellow flower/sun icon shrinks and tilts. The yellow icon pops out of the square.
  2. **Squash and stretch bounce (0:09.0–0:10.0):** the yellow icon stretches into a streak as it shoots out, squashes into a wobbly blob when it lands, and bounces down to the left like a rubber ball. The empty square outline stays behind and fades. Each bounce overshoots a little and settles, which makes it feel alive and elastic.
  3. **Streak wipe (0:10.0–0:10.6):** the blob shrinks into a glowing yellow pill and zips across the frame to the right. Its trail opens a wedge-shaped cut behind it, like the streak is slicing the screen open, revealing the next footage. The wedge widens to full frame.
  4. **The dot carries on:** a small yellow dot keeps floating into the new scene, so the element ties the two scenes together.
  - **Why it works:** there's no separate "transition effect". The character on screen *is* the transition, and squash and stretch gives it weight and bounce.
  - **Note:** the wedge wipe is a designed full-frame transition, so its cut edge is allowed. A scene's own cropped edge never slides across the frame.

- 0:19.6–0:23.6 — **Line work that interacts with the content (favourite).**

  <img src="motion/previews/ref02-0196-0236.gif" width="400" alt="Preview 0:19.6–0:23.6">

  1. **Line draws in (0:19.6–0:20.0):** a thick, rounded ribbon line with a dark-green to lime gradient draws itself across the light background in an S-curve.
  2. **Photo + line weave (0:20.0–0:21.0):** a photo of a person scales in, and the ribbon sweeps across it, curling into a loop around her head. Parts of the line pass **in front of** the photo and parts pass **behind** it, as if the line is wrapped around the image instead of sitting on top.
  3. **Hold with life (0:21.0–0:23.6):** the loop stays and frames the subject, while small glassy circles with icons drift around slowly, so the shot is calm but never frozen.
  - **Why it works:** the graphic and the photo share the same space (over and under), so they feel like one piece. The line also acts as a frame that points the eye to the person.

- 0:32.6–0:34.6 — **Stretchy clean slide-in.**

  <img src="motion/previews/ref02-0326-0346.gif" width="400" alt="Preview 0:32.6–0:34.6">

  1. **Text types in (0:32.6–0:33.4):** "Smart layouts" types in letter by letter next to a tilted interface card, with a small bracket/cursor.
  2. **Stretch slide (0:33.5–0:33.8):** everything slides off quickly to the left, and the next set of interface blocks slides in from the right. While moving, the elements **stretch wider** in the direction of motion (like a fast smear), then spring back to their normal shape with a tiny overshoot when they land. Clean, no blur mess.
  3. **Glow → line (0:33.8–0:34.6):** a yellow glowing pill stretches and shrinks into a dot. The dot then draws a line path that connects the interface pieces, while "Clear actions" types in.
  - **Why it works:** the stretch makes a fast move feel smooth and intentional, and the snap-back gives it a satisfying landing.

**Avoid / watch out:**
- The content between transitions is sometimes too short to take in. When the content matters, hold it **1–2 seconds longer** (see General preferences). For a pure showcase, the fast rhythm is fine.

**Feel:**
Fresh, playful, bouncy, optimistic. Smooth and elastic, with organic shapes.

**Good for:** product explainers, app/SaaS promos, brand stories, anything that should feel friendly and energetic.

---

## Ref 03 — Website template showcase ("Maily" Framer template)
File: `motion/Motion Design Ref 3.mp4`  
Source: Framer website template promo / giveaway post, 720×576 (about 5:4), 14.6 s  
Tags: website-showcase, 3d-tilt, perspective-scroll, camera-move, motion-blur, depth-of-field, zoom-out-reveal, rewind, end-card, instagram

**Pace:** fast and fluid for the first 8.6 s, then a long calm hold. The whole page is shown in one continuous camera move with no cuts, and only the last screen slows down to be read.

**Why I like it:** a great way to show many designs in one Instagram post. Instead of a slideshow of screenshots, the designs sit on one surface and the camera flies over them. It feels fun, fast and premium, and it shows off the size of the work.

**Worth borrowing:**

- 0:00.0–0:05.0 — **Tilted page flythrough (favourite).** The whole landing page lies on a flat plane tilted back in 3D, like a long poster lying on a table. The camera glides down it from top to bottom.

  <img src="motion/previews/ref03-0000-0050.gif" width="400" alt="Preview 0:00.0–0:05.0">

  1. **Strong perspective:** the near edge (bottom of frame) is big and close, the far edge is small and far away. Section titles like "Simple pricing" and "Why people love Maily" pass by huge in the foreground, then shrink as they move away.
  2. **Depth of field + motion blur:** the foreground is heavily blurred and smeared, the middle of the frame is sharp, and the far end is soft again. This sells the speed and the 3D depth.
  3. **Pop-out elements:** some pieces sit above the page instead of on it: 3D envelopes float around the hero, and the coloured tag pills ("Design", "Family", "IT-Team", "Work") hover and wobble over the categorization section. These give extra parallax so the page doesn't feel like a flat image.
  4. **Ends on the logo:** the move finishes on the giant blue "MAILY" footer wordmark, which is a strong full-stop.
  - **Why it works:** one move shows every section in about 5 s. Even when the body text can't be read, you take in the style, the colours and how much work went into it.

- 0:05.0–0:06.8 — **Zoom-out reveal.** The camera pulls back and the tilt flattens, so the whole long page shrinks into one tall strip in the middle of a white frame. For a moment you see the full design as a single object.

  <img src="motion/previews/ref03-0050-0068.gif" width="400" alt="Preview 0:05.0–0:06.8">

  - **Why it works:** after the close-up rush, this gives the "wow, that's all one page" moment and a short breather before the next move.
  - **In Anemon reels:** a wall of work stays full-frame. Use this zoom-out only as a deliberate "whole page as one object" beat on the blue stage, never as a wall that has half-emptied, and never on a white frame.

- 0:06.8–0:07.6 — **Fast rewind scroll.** The page whips back up to the top in under a second. Strong vertical motion blur, and the sections smear and stretch a little as they rush past. It reads as a "rewind", not a cut.

  <img src="motion/previews/ref03-0068-0076.gif" width="400" alt="Preview 0:06.8–0:07.6">

- 0:07.6–0:08.6 — **Ease into the hero + title drops in.** The scroll slows down hard (strong ease-out), lands on the hero section and scales up. As it settles, a small "Giveaway" badge and the big title "Framer Template" slide down from the top, and the hero card settles under them.

  <img src="motion/previews/ref03-0076-0086.gif" width="400" alt="Preview 0:07.6–0:08.6">

  - **Why it works:** the fast rewind ends in a soft landing, so the final message feels calm and clear after all the speed.

- 0:08.6–0:14.6 — **End card hold.** Title + hero mockup with the floating envelopes, held for about 6 s. This is the "read me" moment, which matches the hold rule in General preferences.

  <img src="motion/previews/ref03-0086-0145.gif" width="400" alt="Preview 0:08.6–0:14.6">

---

## Ref 04 — Brand guidelines presentation (Kloom AI)
File: `motion/Motion Design Ref 4.mp4`  
Source: Kloom AI Compute brand guidelines presentation, motion by QClay, 72 s  
Tags: brand-guidelines, wave-blur, gradient-background, background-texture, slow-drift, multi-box-layout, rule

**Worth borrowing:**

- 0:01–0:04 — **Wave blur on the full background.** A soft, heavily blurred wave of color fills the whole background and flows: the colour shapes travel and morph across a large part of the frame.

  <img src="motion/previews/ref04-0010-0040.gif" width="220" alt="Preview 0:01–0:04">

- 0:31–0:32 — **Wave blur in one box only.** In a multi-box layout, only one box gets the wave blur. The other boxes stay plain.

  <img src="motion/previews/ref04-0310-0320.gif" width="220" alt="Preview 0:31–0:32">

### Rule: Wave blur surface

> **Anemon reels are the exception.** The Anemon stage runs the wave behind every scene, in Anemon's own colours: blues in content scenes, iridescent in the opening and closing (see the house style section). Everything below applies to client work and other projects.

**What it is:** a soft, heavily blurred wave of color that fades into a lighter or darker tone. It has no hard edges and no readable shapes, and it is always visibly moving. Its shape is broad, silky **folds and ripples** that sweep across the surface, not round blobs or circular glows.

**When to use it:** as an accent, decided case by case. It is **not** a default background. Use it only where one of these holds:

1. **Breathing scene.** A calm scene that gives the eye a rest between busy, information-heavy scenes. → Put the wave on the **full background**.
2. **Sparse box.** A box in a multi-box layout that holds only a short line of text or nothing at all. → Put the wave **inside that box only**. The other boxes stay plain.

If neither holds, do not use it.

**Do not:**
- Put it on every background, or make it the house style for all scenes. (Exception: the Anemon Studio stage runs it behind every scene; see the house style section above.)
- Put it on a box that is dense with content (charts, lists, UI, long text).
- Use it on the full background of a busy scene.
- Use it on the full background and inside a box in the same scene.
- Fill several boxes in the same layout with it.

**Color:** pick the colors per brand from its palette. There is no fixed hue, and the rule is not tied to any topic or industry. Keep it to one or two hues that blend smoothly, never a rainbow.

**Motion:**
- The wave **always moves, and the movement is clearly visible**, like the Ref 04 video: the colour shapes travel across a good part of the surface, pass each other, and swell and shrink. It is slow and continuous, like water, but never so subtle that it reads as a still glow. It never snaps, jumps or flickers.
- It **eases in and eases out**. It never pops in and never cuts out abruptly.

---

## Ref 05 — Kinetic title pop with supergraphics (Motion Bender)
File: `motion/Motion Designer ref 5.mp4`  
Source: Motion Bender kinetic typography / logo template promo, vertical 9:16, 15 s  
Tags: kinetic-typography, title-pop, supergraphic, graphic-travels-with-content, shape-burst, wipe-transition, logo-reveal, vertical

**Pace:** a new word about every 2.5 s ("Modern" → "Stylish" → "Trending"), then the logo lands at 0:08.6 and holds to the end.

**Why I like it:** every word arrives with its own big graphic shape behind it, and the word and its shape always come and go together. The shape isn't decoration: it's what delivers the word and what takes it away.

**Worth borrowing:**

- 0:00.0–0:02.3 — **Title pops in with its supergraphic.**

  <img src="motion/previews/ref05-0000-0023.gif" width="220" alt="Preview 0:00.0–0:02.3">

  1. **Shape arrives first (0:00.0–0:00.6):** a small purple square tumbles in from the bottom and spins as it rises to the centre.
  2. **Burst (0:00.6–0:00.8):** the square bursts. Small shapes (dots, rings, outline triangles, a cross) and the loose letters of the word scatter out of it.
  3. **Supergraphic and word land together (0:00.8–0:01.0):** the square grows into a big diamond behind the text while the letters fly into place and lock into "Modern". Accent shapes (a circle, a ring, outline triangles) settle around the diamond.
  4. **Hold with life (0:01.0–0:02.3):** the diamond and the accents keep drifting slightly while the word is read.
- 0:02.3–0:03.9 — **Swept out together, next pair pops in.**

  <img src="motion/previews/ref05-0023-0039.gif" width="220" alt="Preview 0:02.3–0:03.9">

  1. **Wipe out (0:02.4–0:02.7):** a big lilac slab sweeps across the frame and takes the word, the diamond and every accent with it. Nothing is left behind.
  2. **Next carrier (0:02.7–0:03.3):** a new square tumbles in on the empty stage and opens into a square frame.
  3. **New word, new supergraphic (0:03.3–0:03.9):** the frame bursts, the letters of "Stylish" fly together, and this time the supergraphic is a pair of long purple bars with outline shapes in the corners.
- 0:05.3–0:06.6 — **Same chain, new shape.** "Stylish" and its bars are swept off by the slab, a square tumbles in and bursts, and "Trending" lands on a big rounded blob. Every word gets a different supergraphic, but the in and out logic stays the same.

  <img src="motion/previews/ref05-0053-0066.gif" width="220" alt="Preview 0:05.3–0:06.6">

- 0:07.9–0:09.2 — **Zoom out together, then the logo.** "Trending" and its circle grow toward the camera together, the letters spread apart and fly off-frame, and a radial burst of rays opens to reveal the logo, which lands whole with two small accent shapes.

  <img src="motion/previews/ref05-0079-0092.gif" width="220" alt="Preview 0:07.9–0:09.2">

**The rule to take:** the supergraphic and the content are one unit. They pop in together, with the shape a beat first so the content looks carried in. They hold together while the content is read. They leave together, with the same move. In Anemon reels the supergraphic is a glass object (see "Glass 3D objects" in the house style).

**Feel:** punchy, graphic, rhythmic. Fast pops with a short, readable hold.

**Good for:** title cards, captions over client work, carousel posts, any beat where a word or piece of content needs a moment of its own.
