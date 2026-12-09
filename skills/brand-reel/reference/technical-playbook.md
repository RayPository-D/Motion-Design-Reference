# Technical playbook

This covers the method only. Write every video's code fresh, and use this file as the checklist.

## Environment facts (Anemon's Windows PCs)
- Windows with PowerShell 5.1, and Claude Code running in the Claude desktop app (its built-in browser is used for previews and QA).
- Assume there is **no Node, ffmpeg or git**, so there's no automatic MP4 export. The output is an HTML player with a Record button.
- **Skill folder:** wherever this skill is installed, usually `%USERPROFILE%\.claude\skills\brand-reel`. Every path to `scripts\...` below means that folder. Always write it as a full absolute path, never with `%USERPROFILE%` or `~`.
- For the preview server, use `scripts/serve.ps1` from this skill. It's a tiny HttpListener static server.
  - Add a config to the project's `.claude/launch.json`:
    `{"name":"<brand>-motion","runtimeExecutable":"powershell","runtimeArgs":["-NoProfile","-ExecutionPolicy","Bypass","-File","<skill folder>\\scripts\\serve.ps1","-Root","<brand>\\Motion","-Port","8765"],"port":8765}`
  - Then start it with `preview_start`. A `file://` URL won't work, because the page needs query params and assets.
  - If 8765 is taken (another brand's reel still serving), use the next free port in both `-Port` and `port`.
  - `serve.ps1` supports HTTP Range (4 MB slices), so `<video>` can seek. To play the client's MP4s in place without copying 50 MB files, set `-Root` to the brand folder and open `/Motion/`; reference videos as `../<path>` with `encodeURI`. (Java, 2026-12-07)
- **Preloading:** before the loop starts, wait for every `<img>` (load) and `<video>` (`canplay`) with a small "Loading n / N" badge, so a cold load or a recording never shows blank tiles. Race `img.decode()` with a ~1.5 s timeout, because it can hang on hidden images. Assets are served cacheable and only the HTML is `no-store`. (Java, 2026-12-07)
- **Watch the server tab, not `file://`.** Saving `index.html` can open a `file://` tab in the pane, and there the assets and videos don't load reliably. Close it and front the `localhost` tab.
- **Fonts:** prefer `@font-face` from the brand folder's own font files (`../Fonts/...`) when they exist. The preview pane may have no network, so Google Fonts can silently fail.

## Architecture
- **One self-contained `index.html`** plus an `assets/` folder. Keep the CSS and JS inline, and load fonts from Google Fonts (preload the brand fonts).
- **Stage:** a fixed `#stage` of 1080×1920 (or the agreed format), scaled with a CSS transform to fit the window, with `overflow:hidden`.
- **Every frame is a pure function `render(t)`.** No CSS animations, transitions or timers drive the content. Every property comes from `t`, which makes the video scrubbable, recordable and testable.
  - **Helpers:**
    - `clamp`, `lerp`
    - `seg(t,a,b)`: progress from 0 to 1 between `a` and `b`
    - easings: out-cubic/quint, in-cubic, in-out, back (overshoot)
    - a damped `spring(u,k,w)` for squash and stretch
  - **Scenes:** each scene is a `.scene` div turned on and off by a time window. Its children must finish their exits before the window closes (motion-rules.md rule 2).
  - **Separate clocks:** when you retime one section, give a group of scenes its own shifted clock (`t = tReal + offset`) rather than editing every number.
- **Captions:** reveal them word by word inside masked lines, so each word rises from behind a mask. Section labels ("01 Identity") pop in with a coral or accent dot. Draw a short rule line under the caption.
- **Logo symbol:** if possible, rebuild it as inline SVG so its parts (dot, leaf, mark…) can animate separately. Don't animate a flat PNG of a logo that has parts.
- **3D:** put `perspective` on the scene and `transform-style:preserve-3d` on a rig. Anything pushed back in Z moves less on screen, so give it its own fade on exit.
- **UI controls**, hidden with `?clean`:
  - Play/Pause, Restart and a scrub slider
  - a time readout `t / DUR`
  - keys: Space toggles playback, the arrow keys step one frame
  - `?t=12.5` opens frozen at that time
- **Record button:**
  1. `getDisplayMedia({preferCurrentTab:true, frameRate:60})`
  2. `CropTarget.fromElement(stage)` with `track.cropTo`
  3. `MediaRecorder` with vp9 at about 20 Mbps
  4. Play from 0 to DUR, then auto-download `<brand>-brand-portfolio-<len>s.webm`.
- **Title:** the `<title>` and the download filename state the real length. Update both whenever the duration changes.

## QA: full self-check before presenting
Run all of these with the built-in browser. Fix the findings and re-run until clean.

1. **Load and console:** open `http://localhost:8765/?clean`, then read the console errors. There must be zero.
2. **Scene screenshots:**
   - Resize the viewport to 810×1440. Widths under 768 turn on mobile emulation, where the 1080-wide stage inflates the layout viewport and `fit()` stops scaling.
   - Call `setT(T)` rather than `render(T)`: the playback loop re-renders `T0` every frame and overwrites a bare `render()`. Screenshots can lag one capture, so wait about 2 s.
   - For each scene, check its entrance, its hold, each beat (every swipe and step) and its exit.
   - Run `setT(<time>)`, wait about 2 s, then screenshot.
   - Exits that shrink with an ease-in cubic still sit at about 30 % scale on the frame before they hide, and the pop scan flags them. End exits with an in-out ease instead.
   - Look for: overlaps between caption and content, text clipped by masks, elements off-stage when they shouldn't be, leftovers from the previous scene, clutter during transitions, and misaligned handoffs or morphs.
   - Check the newer rules (motion rules 19–24):
     - Does every logo have a solid or blurred plate between it and any raster behind it?
     - Does every headline have its glass at diagonally opposite corners, small, and clear of every word (zoom in)? Run `scripts/glass-overlap-check.js` (set its groups and times): every glass must be "on its own box" and "touches nothing else".
     - Is no glass object used as a stand under a product?
     - Overlays (vignette, tint): sample their opacity every 0.2 s across the whole scene. It must climb steadily from 0 to 1 over about 1 s from the scene start, stay at exactly 1, and fall to 0 as the scene ends, with no dips. Also confirm in code that no overlay uses `mix-blend-mode` or `mask-image`: those blink only during live playback, so stills and the pop scan can't catch them.
     - For every scene that zooms or grows in, screenshot its first 0.5 s: nothing that should enter from off-frame may show inside it while it's shrunk.
     - The content-scene wave must be darker than the base blue; screenshot one content scene and compare.
   - Look at it as a designer would (motion rules 13–16): is every logo whole on every frame? Does every accent sit on the open side of its subject? Is everything meant to be centred actually centred (zoom in on dots and chips)? Is the product a comfortable size, whole and centred?
   - **Coverage check (rule 12):** for every tilted wall or grid, paste `scripts/coverage-check.js` (set its rig, time range and grid box). It must report "full". Also give the scene `clip-path: inset(0)` so tiles near the camera never spill outside the stage. Never move that clipped scene, though: its edge would cut across the frame (rule 17). Exit it with a fade or a depth move instead.
   - The pop scan skips anything inside a clip, so screenshot every clipped element's exit at 3–4 points and check for a straight cut edge.
3. **Pop scan:** paste `scripts/pop-scan.js` into the page with the javascript tool.
   - Every IN or OUT hit is a violation unless it's a full-frame cut transition or a pixel-aligned handoff. Justify each one you keep.
   - Treat hits on scene containers or masked caption words as false positives. Confirm them with a screenshot if unsure.
4. **Brand token audit:**
   - Grep the HTML for hex colors and fonts. Every color and font must be in the client's brand tokens or the Anemon tokens (anemon-house-style.md). A neutral dark shadow for lifting cards off the blue is allowed.
   - The accent colors must stay in their guideline role (e.g. "coral only for the dot").
5. **Copy check:**
   - Captions are short and in the agreed language.
   - Client facts (names, address, phone numbers) appear exactly as they do in the client's own work.
   - The credit line is present.
6. **Timing:**
   - Every readable item holds at least 1–2 s.
   - The final lockup holds at least about 1.5 s before DUR.
7. **Finish:** reset the viewport to desktop, and leave the preview playing from the newest part.
