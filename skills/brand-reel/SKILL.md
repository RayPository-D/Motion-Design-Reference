---
name: brand-reel
description: Build an agency brand-portfolio motion video (a vertical showreel of every visual deliverable made for one client brand) as a scrubbable, recordable HTML animation. Use when the user gives a client brand folder and asks for a portfolio motion / brand reel / showcase video for any industry (dental, mineral water, housing, F&B…). Also use when the user asks to update or reinstall the brand-reel skill.
---

# Brand Reel — agency portfolio motion

Turns one client's brand folder into a 25–35 s motion piece that markets the visual work the agency did for that brand. Works for any industry: the scenes come from the work that exists, not from a fixed template.

**Always read before starting:**
- [motion-rules.md](motion-rules.md) — hard rules learned from past feedback. Non-negotiable.
- [reference/anemon-house-style.md](reference/anemon-house-style.md) — **Anemon frames, the client fills.** Anemon's stage (deep blue with a rippling wave background, glass objects from asset files only, intro/outro) around the client's untouched work. Every reel uses it.
- [reference/motion-design-reference.md](reference/motion-design-reference.md) — Anemon's motion style reference (the repo's README, copied in by the installer).
- [reference/technical-playbook.md](reference/technical-playbook.md) — how to build, preview, record and self-check.

**Anemon's assets** (logo, glass objects, example posts) are bundled in `assets/anemon/` in this skill folder. Never ask the user for them, and never look for them in the client's folder.

If `reference/motion-design-reference.md` or `assets/anemon/` is missing, the skill was copied by hand instead of installed. Stop and tell the user to install it with `install.ps1` from the Motion-Design-Reference repo (see its SETUP.md).

Code is **written fresh for every brand**. Do not copy a previous brand's video file; reuse only the rules and the technical method.

---

## Inputs

The user gives the **client's brand visuals**: usually a folder path (guidelines, logo, fonts, deliverables), optionally with a brief in chat or a `brief.md` in the folder. Nothing else is required: Anemon's side comes from this skill.
- If they attach or name loose files instead of a folder, ask where to save the reel, create a brand folder there, and copy the files in before you start.
- If no folder or files were given with the command, ask for the brand folder path first.

### Defaults (shown in the proposal; the user can override any)
| Setting | Default |
|---|---|
| Format | 9:16, 1080×1920 stage |
| Length | 25–35 s (content decides; holds matter more than hitting a number) |
| Copy language | English, written by Claude, short and confident |
| Credit line | "Brand design by Anemon Studio" |
| Output | `<brand folder>/Motion/index.html` + `Motion/assets/` |

### Where everything lives (single source: the GitHub repo)
`https://github.com/RayPository-D/Motion-Design-Reference` (branch `Brand-Portfolio-Motion`) is the master copy:
| In the repo | Installed into this skill as |
|---|---|
| `skills/brand-reel/` (this file, rules, playbook, scripts) | the skill folder itself |
| `README.md` (motion reference + house style summary) | `reference/motion-design-reference.md` |
| `anemon/` (posts, `logo/`, `glass/`) | `assets/anemon/` |

`INSTALLED.txt` in this folder says when and from which folder it was installed. Don't edit the installed copy as a substitute for updating the repo.

**Updating the skill** (the user says "update the brand-reel skill", or that the repo changed):
- If `INSTALLED.txt` points at a git clone (normally `%USERPROFILE%\.claude\repos\Motion-Design-Reference`, with a `.git` folder), run `git -C "<that folder>" pull`, then `powershell -NoProfile -ExecutionPolicy Bypass -File "<that folder>\install.ps1"`. If `git` isn't on PATH, use `C:\Program Files\Git\cmd\git.exe`. If GitHub asks to sign in, the user does it in the window that opens.
- If the clone was made with **GitHub Desktop** (usually `Documents\GitHub\Motion-Design-Reference`), its bundled git (`%LOCALAPPDATA%\GitHubDesktop\app-*\resources\app\git\cmd\git.exe`) can read and commit locally but has no GitHub sign-in from the command line. The user clicks **Fetch/Pull origin** in GitHub Desktop, then Claude runs `install.ps1` from that folder. To publish rule changes, Claude copies the files into the clone and commits, and the user clicks **Push origin**.
- If it was installed from a downloaded ZIP (no `.git` folder), offer to switch to the git install from SETUP.md, or tell the user to download the ZIP again and re-run `install.ps1`.
- Report what the installer printed, and tell the user to start a new session to use the updated skill.

---

## Workflow

### 1. Scan the brand folder (no questions yet)
- List everything recursively. Open every brand guideline (PDF/images), logo files and deliverables. Look at the images; don't guess from file names.
- Extract the **brand tokens**: exact colors (hex) and their roles, fonts (headline/body), logo construction (symbol parts that could animate), graphic motifs (shapes, patterns, waves, leaves…), tone of voice, do's and don'ts from the guidelines.
- Inventory the **deliverables by category** (identity, stationery, social carousels, stories, packaging, signage, brochure, web/UI, merch, billboard…) and count them. Note which are the strongest pieces.
- Note the client's real details (name, tagline, address, contact) as they appear in the work. Never invent facts about the client.

### 2. Propose — then STOP and wait for approval
Post a proposal in chat with:
1. **Brand read, in two parts:** the **stage (Anemon)**: the wave background (blue in content scenes, iridescent in the opening and closing), and which glass assets exist in `assets/anemon/glass/` (if yes, which is the hero, which transitions it carries, and which titles or content beats get a glass supergraphic that pops in and leaves with them; if no, no glass, never code-drawn). The **fill (client)**: the tokens you'll use (colors with roles, fonts, motif) and one line on the brand's feel. Flag any work that could disappear against the blue, and say how you'll separate it (see the house style's proposal checklist).
2. **Scene list + timeline**: bookends are always the **intro** (the client logo enters whole on Anemon's blue stage, never sliced) and the **outro** (client lockup + service chips, then an on-screen object (or a glass asset) carries into the Anemon sign-off card). See [reference/anemon-house-style.md](reference/anemon-house-style.md). In between, 3–5 scenes, one per deliverable category, each with: the time range, which files appear, the *motion treatment*, and the caption copy. Pick treatments that suit the medium (see "Scene treatment library" below) and vary them; no two neighbouring scenes should move the same way.
3. **Transitions** between scenes, each built from an object already on screen (see the reference). Anemon glass assets (if supplied) may carry transitions, and a glass supergraphic may pop in and leave together with a title or piece of content (Ref 05, house style glass job 3); they don't float around showcase scenes as loose decoration.
4. The **defaults** table with any changes you suggest.

Use AskUserQuestion to get approval or changes. Do not build until approved.

### 3. Build
Follow [reference/technical-playbook.md](reference/technical-playbook.md). Copy the used assets into `Motion/assets/` (rename simply), build `Motion/index.html` fresh, and start the local preview server.

### 4. Full self-check (before showing the user)
Run every check in the playbook's QA section: screenshots of every scene at its key moments, the frame-step pop scan, a console error check, a brand-token audit and a copy check. Fix everything found, then re-run. Only then present.

### 5. Present
Tell the user the length, the scene list with time ranges, what you checked, and any assumption still open (e.g. credit line, client facts). Leave the preview playing at the most interesting new part.

### 6. Feedback loop — keep the rules alive
When the user gives feedback:
- Fix it in this brand's video.
- If the feedback is **general** (it would apply to any brand, e.g. "never…", "always…", "too cluttered", "appears out of nowhere"), **add it to [motion-rules.md](motion-rules.md)** as a new numbered rule with a one-line *why* and the date, and tell the user you added it. Brand-specific taste (this client's colors, this copy) does not go there.
- The skill is shared with the team through the Motion-Design-Reference repo (see "Where everything lives"). After adding a rule, tell the user to upload the updated `motion-rules.md` to `skills/brand-reel/` in the repo (and any other skill file you changed to the same path), so colleagues get the same rule when they re-install. A change to the motion reference itself belongs in the repo's `README.md`, not in `reference/motion-design-reference.md`, which the installer overwrites.
- Re-run the self-check before saying it's done.

---

## Scene treatment library (ideas, not templates)
Choose by deliverable type; invent new ones when the medium calls for it.
- All treatments sit on Anemon's blue stage and show the client's work as designed (never recoloured).
- **Identity / logo**: the logo enters whole (pop up, scale in, rise; never sliced or half-masked, motion rule 13), then its details can react (a bounce, a glint); colour palette chips; grid/construction lines drawing in.
- **Stationery / print**: pieces fly in and settle into a tilted fan or flat-lay; details (fields, footer icons) fill in once they land.
- **Social carousels**: (a) single-card carousel with peeking neighbours and a counter; (b) posts living in a 3D-tilted phone feed — swipes inside a post, scrolls between posts, a like pop, a slide strip exploded behind the phone. Use more than one format if there's a lot of work, keeping each format distinct.
- **Stories / vertical**: a fan of 9:16 cards rising from off-canvas, a ribbon line weaving over/under them, floating icon bubbles.
- **Packaging / product** (e.g. bottles, boxes): a 3D turntable or label unwrap, a product dropping in with squash and stretch, an exploded view of the label layers, condensation/splash motifs if on brand. Any glass here is a small accent at the side, never a stand under the product (motion rule 22).
- **Headlines and captions (every scene):** glass supergraphics at diagonally opposite corners of the caption, a new pair of shapes for each (motion rule 21).
- **Signage / billboard / environmental**: a mockup photo with the design sliding into perspective, a camera push-in, a day→night light change.
- **Brochure / editorial**: page turns, a spread unfolding, a grid of pages zooming into one.
- **Web / UI**: a browser or device frame scrolling, cursor interactions, components assembling.

## Copy guidelines
- The agency is the speaker; the brand's work is the hero. Short captions (2 lines, ≤ 6 words a line), one per scene, plus a section label ("01 Identity").
- Captions and labels are set in the **client's** fonts and colours. Only the Anemon sign-off card uses Anemon type.
- Match the brand's tone; keep the client's language for any text that appears inside their work.
- Outro: a single line about the brand plus the service chips actually delivered.
