# Motion rules

Hard rules for every brand reel. They come from the user's feedback. Every rule applies to every brand.
When the user gives new general feedback, append a numbered rule in the same format (rule, *Why*, date). Never delete a rule unless the user asks.

## Entrances and exits

1. **Nothing appears out of nowhere.** Every element enters gradually: sliding in from outside the canvas, a mask reveal, scaling up from a point, or drawing on. That includes cards, background tints, shapes and decorations.
   *Why:* story cards that cut in at about 17s felt jarring (YDHC, 2026-12).

2. **Nothing disappears suddenly.** Every exit is gradual: a fade, a drift off-canvas, scaling down, or masking out. Before a scene is hidden, every child must already be invisible or off-frame. That includes background decorations and anything parked behind a 3D object.
   The only exception is a deliberate full-frame cut transition, such as an iris or wipe that covers the whole frame, or a seamless handoff where the old element is pixel-aligned with its replacement.
   *Why:* a background leaf shape popped off at a scene boundary. The user said: "make this a norm for every motion ever" (YDHC, 2026-12).
   - **"Gradual" has numbers (rules 1–2).** A pop-in grows from about 30 % scale (not from 0) with a small bounce over about 0.5 s, and its opacity fades up on its own time ramp over at least about 0.25 s. Never derive opacity from the bouncy scale (like `clamp(scale * 3)`): that jumps from 0 to full in a single frame. Fade-outs and pop-outs last at least about 0.3 s. No element's opacity may change by more than about a third between two frames at 30 fps; the playbook's pop scan checks this. The user repeated the rule as "no abrupt appearance or disappearance, ever" (Java, 2026-12-08). It's in the README's general preferences.

## Transitions

3. **Keep transitions uncluttered.** At any moment in a transition, one idea should be readable. Clear away overlapping leftovers, such as the old scene showing through the opening slit. If needed, put a clean band or solid behind the transition element.
   *Why:* the slit transition had too much visual clutter (YDHC, 2026-12).

4. **Build transitions from something already on screen.** Use the logo dot, a card or a shape. Chain each step from the previous one. Avoid generic cross-fades between scenes.
   *Why:* this is the user's favourite quality in the motion reference.

## Content selection

5. **Skip near-identical variations.** Don't cycle through options that look almost the same, such as font or logo alternatives with little visible difference. Show the final choice confidently.
   *Why:* the logotype font-options cycle added nothing (YDHC, 2026-12).

6. **Use the whole body of work.** When there are more deliverables than one format can show, add another showcase format rather than dropping pieces.
   *Why:* the user asked for more of the unused designs to be included (YDHC, 2026-12).

7. **When asked for "more", keep what was approved and add a new format beside it.** Don't replace something the user already liked. Give the new part a different framing and a different movement treatment, for example a flat card carousel followed by a tilted 3D phone feed.
   *Why:* "the previous is right, but add more and make it a different format" (YDHC, 2026-12).

## Pacing and feel

8. **Hold readable content.** Anything that must be read or understood gets about 1–2 s more on screen before the next move. Pure showcase beats can run fast.
   *Why:* this is the user's general preference from the motion reference.

9. **Make motion bouncy and alive, but clean.** Use soft eases, small overshoots, squash and stretch on landings, and a stretch in the direction of fast slides with a snap back. During holds, keep a little life on screen, like a slow bob or drift, rather than freezing. Avoid hard snaps and blur mess.
   *Why:* this is the user's favourite feel from the motion reference.

10. **Length follows content.** The default is 25–35 s. Grow or shrink the length rather than cramming content or padding it out.
    *Why:* the user allowed the YDHC reel to grow from 25 s to about 33 s to fit more work (2026-12).

11. **No random decorations.** Every accent (drops, sparkles, bursts, dots) must have a job: point at the subject, react to an action, or be part of the brand's own construction. Don't scatter loose accents in empty space just to fill it.
    *Why:* two floating white water drops beside the intro logo looked random (Java, 2026-12-07).

12. **Showcase surfaces stay full.** A tilted wall or grid must cover the whole frame from the moment it lands and through every drift and pull-back: build it oversized and fill it quickly. A device screen never shows a blank area: put the next post (or more content) below the last item so the screen is always full.
    *Why:* the 3D feed wall left an empty corner at the top, and the phone showed white under its last video (Java, 2026-12-07). It happened again in the Anemon Java reel (2026-12-08), so this is now checked by a script (see the playbook's coverage check), not by eye.

## Logos, layout and placement

13. **Never cut a logo apart.** The logo always moves as one whole piece: pop up, scale in from a point, fade in, rise or slide in. Never slice it into letters or strips, and never reveal it with a wipe or mask that shows half a logo. This applies to the client's logo and to Anemon's.
    *Why:* the intro sliced "Java" into letters that showed cut edges mid-animation (Java, 2026-12-08).

14. **Place accents where a designer would.** An accent (burst lines, sparkles, arrows) sits on the *open* side of the thing it emphasises (product, headline, anything it highlights), in clear space. It never sits between the subject and other content, never overlaps text or another element, and never lands on a side that's already crowded.
    - **The cone rule.** Burst/emphasis lines form a cone. The **narrow end points at the subject** (that's where the lines taper and converge). The **wide end fans out away from it**, into the open space. Before placing one, open the asset and note which corner is its narrow end. Then rotate or mirror it so that end faces the subject, and grow it in from that end (transform-origin at the narrow end).
    - In the screenshot check, look at every accent and ask: "does the narrow end touch toward the subject, and would a designer put it exactly here?" If not, fix it.
    *Why:* burst lines first sat wedged between the bottle and the type specimen. Then, after a move, they were mirrored so the wide end faced the bottle (Java, 2026-12-08).

15. **Centre things precisely.** Anything meant to be centred (indicator dots, chips, lockups) is centred by calculation from its real content width, including padding and borders, never by a hand-picked offset. Re-check whenever its content changes size (dots growing or disappearing).
    *Why:* the carousel indicator dots sat left of centre in their pill (Java, 2026-12-08).

16. **Products at a comfortable size.** A product shot shows the whole product, centred, with breathing room around it: roughly half the frame height for the group, never cropped by the frame edge and never filling the frame.
    *Why:* the bottle and galon were far too big and off to one side (Java, 2026-12-08).

17. **No hard edge ever crosses the frame.** Never let a clip, mask or the edge of a full-frame layer slide through the visible frame and slice content with a straight line. When a full-frame scene (a wall, a feed, a big surface) leaves, it fades out, drifts away in depth, or is covered by the next scene's own object. It doesn't slide its cropped edge across the screen. Clips are only allowed as a frame-sized boundary that never moves into view, or as a shaped reveal (iris, card window) whose edge is itself a designed object.
    *Why:* the feed wall slid up with a clip, and its bottom edge cut the posts in a harsh straight line across the frame (Java, 2026-12-08).

18. **Keep sequences gliding, not slide-stop-slide.** A carousel, swipe run or any repeated step motion moves continuously: each step eases (slows as a card centres) but never comes to a full stop, so there's as little static time as possible. Make the motion slower rather than adding pauses; the slow pass is the reading time. Only the very first step eases in from rest and only the last eases out to rest (a Hermite curve per step, about 60 % of average speed at each card).
    *Why:* the carousel went slide, stop, slide and felt static between swipes (Java, 2026-12-08).

19. **A logo never sits directly on a raster.** Between a logo and anything busy behind it (a glass render, a photo, a video, a textured wall), put a **solid shape or a soft blurred shape** in the stage colour or a brand colour, so the logo reads cleanly. The shape enters and leaves with the logo (same pop, same exit). A plain colour background or the soft wave stage is fine on its own.
    *Why:* the client logo sat straight on the glass hero in the intro and got lost in its refractions (Java, 2026-12-09).

20. **Overlays live exactly as long as their scene.** Vignettes, tints, grain masks and any full-frame overlay start at 0 % when their scene starts, reach 100 % over about 1 s, hold perfectly flat, and ramp out over about 1 s so they reach 0 exactly when the scene ends. Give the overlay its own ramp; don't borrow a faster entrance ease from the scene, and never switch it on partway through a scene.
    - **Build it as one plain layer:** a single canvas or element drawn with normal blending, with any grain baked into it. No `mix-blend-mode` and no `mask-image` on overlays, especially next to a 3D-transformed layer: the browser drops and re-applies those effects during live playback, so the overlay blinks on and off even though every still frame looks right.
    *Why:* the feed-wall vignette appeared out of nowhere, then appeared, disappeared and appeared again during playback (Java, 2026-12-09).

## Supergraphics (glass objects)

21. **Headlines get supergraphics at their corners.** A headline or caption box gets glass objects at **diagonally opposite corners**: one at the top-left of the first line and one at the bottom-right of the last line, or top-right and bottom-left. A cluster of two small objects at one corner is also fine.
    - **Size:** small, about 1.5–2× the height of one headline box. They're accents, not a backdrop.
    - **Placement:** each sits just outside its corner and overlaps **only its own box**, at the edge or padding, never a word. It may overlap one box and one box only: never a second caption box and never other content (another card, a type specimen, a phone, a product). If it would, move the caption or shrink the content beside it. Check with `scripts/glass-overlap-check.js`.
    - **Motion:** each pops in a beat before its line (bigger than final, then settles), drifts and turns slowly while held, and leaves with its line.
    - **Variety:** every headline gets its own pair of shapes. Don't repeat the same pair twice in a row.
    *Why:* the user's placement example: a logo box with a torus and squiggle at the top-left corner and a spiral at the bottom-right (2026-12-09). Then a corner glass reached into the box above its caption: "it can only overlap 1 box" (Java, 2026-12-09).

22. **Glass never holds up a product.** A glass object is never a pedestal, table, stand or plinth under a product, and never bigger than the product. Near a product it's a **small decoration on the side**, about a quarter of the product's height, beside or partly behind it, on the open side. If the product needs grounding, use a soft shadow under it.
    *Why:* the glass dome was used as a big table under the bottle and galon (Java, 2026-12-09).

## Scene entrances

23. **Nothing shows early inside a scene that's still zooming in.** When a scene grows in (from a hole, a card or a point), anything in it that's meant to enter from off-frame (bands, waves, cards sliding in from an edge) stays hidden until the scene is at full size, then enters from outside the frame. Otherwise it shows up shrunk in the middle of the frame, with its edges visible.
    *Why:* the brand-kit wave band showed up as a shrunk shape with straight edges at the 3 s mark while the scene zoomed out of the intro ring (Java, 2026-12-09).

## Line work

25. **A weaving line follows one clear rule.** A ribbon or line that crosses a group of cards goes either behind all of them, or in front of all of them except the hero (usually the centre card), never an arbitrary over/under pattern. Shape its path so the crossings land where the rule shows: it passes behind the hero and in front of the rest.
    *Why:* the stories ribbon went over some cards and under others with no logic and "looked so random" (YDHC, 2026-12-09).

## Captions

26. **One sentence, one box.** When a caption's lines read as one sentence or one thought (a line break inside a phrase, like "A system with / a face"), set them in a single caption box with the lines stacked and centred inside it, not one box per line. Split into separate boxes only when the lines are separate ideas meant to land one at a time. The words still rise line by line inside the box, and the corner glass (rule 21) sits at the corners of that one box.
    *Why:* "A system with" and "a face" sat in two separate boxes and read as two broken fragments (Medco EDMS, 2026-12-09).

## Calm frames

27. **One moving screen at a time.** When a scene shows several devices or screens together (a browser and a phone, two phones), only one of them plays or scrolls its content. The others slide in, then hold still (a slow bob is fine) with their screen full.
    *Why:* the browser cycling pop-ups while the phone scrolled beside it was "too much movement on the screen" (Westside, 2026-12-09).

28. **Keep a safe margin at the frame edges.** No content block sits closer than about 150 px to the top or bottom of the 1080×1920 frame (about 60 px at the sides). Glass carriers passing through and full-frame walls are the only exceptions. If a scene's collage doesn't fit, scale the whole group down instead of pushing pieces to the edge.
    *Why:* the email signature card sat too close to the bottom edge (Westside, 2026-12-09).

## Stage

24. **The stage wave is darker than the base, not lighter.** In content scenes the wave's folds are deep navy shadows sitting on the base blue (darker than `#00097E`), with no white or light crests, so the stage stays calm and the client's work is the brightest thing on screen. The iridescent wave in the opening and closing is the only light wave. The exact values are in the house style.
    *Why:* the user asked for the background wave to be darker than the solid blue instead of lighter, for every reel (2026-12-09).
