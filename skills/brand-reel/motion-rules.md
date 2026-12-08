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
