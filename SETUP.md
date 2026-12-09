# Brand Reel skill: setup

`/brand-reel` is a Claude Code skill that turns a client's brand folder into an Anemon Studio portfolio motion: a vertical 9:16 showreel (an HTML player with a Record button) built on Anemon's blue wave stage, with the client's work shown untouched.

Everything the skill needs lives in this repo, so you only bring the client's brand visuals:

| In this repo | What it is |
|---|---|
| `skills/brand-reel/` | The skill: workflow, motion rules, house style, technical playbook, helper scripts |
| `README.md` | The motion design reference (the skill reads it as its style guide) |
| `anemon/` | Anemon's own assets: example posts, `logo/`, `glass/` objects |
| `install.ps1` | Puts all of the above into one skill folder on your PC |

## Install: the easy way (paste into Claude Code)

You need Claude Code (the Claude desktop app's Code tab, or the `claude` CLI) on Windows, and access to this repo (it's private, so ask Ray). Open a Claude Code session and paste this:

```
Install the brand-reel skill from https://github.com/RayPository-D/Motion-Design-Reference (branch Brand-Portfolio-Motion):
1. If git isn't installed, install it with: winget install --id Git.Git -e --source winget
   (then call git as "C:\Program Files\Git\cmd\git.exe" in this session, since PATH won't have it yet).
2. Clone the branch into %USERPROFILE%\.claude\repos\Motion-Design-Reference, or git pull there if it already exists.
   A GitHub sign-in window may open: I'll sign in myself.
3. Run install.ps1 from that folder with: powershell -NoProfile -ExecutionPolicy Bypass -File install.ps1
4. Tell me what it printed.
```

The first time, Git installs and a GitHub sign-in window opens: sign in yourself, and Claude carries on. When it's done, start a **new** session and the `/brand-reel` command is there.

**Updating later:** in any session, just say *"update the brand-reel skill"*. Claude pulls the latest from GitHub and re-installs.

Prefer to run it yourself? This one PowerShell command does the same thing (Git must already be installed):

```powershell
$r="$env:USERPROFILE\.claude\repos\Motion-Design-Reference"; if (Test-Path $r) { git -C $r pull } else { git clone -b Brand-Portfolio-Motion https://github.com/RayPository-D/Motion-Design-Reference.git $r }; powershell -NoProfile -ExecutionPolicy Bypass -File "$r\install.ps1"
```

**Using GitHub Desktop instead of command-line git:** clone `RayPository-D/Motion-Design-Reference` with **File → Clone repository**, switch to the `Brand-Portfolio-Motion` branch, and run `install.ps1` from that folder. To update later, click **Fetch/Pull origin** in GitHub Desktop and re-run `install.ps1` (or ask Claude to). When Claude commits rule changes there, you publish them with **Push origin**.

## Install without git (download the ZIP)

No git, Node or ffmpeg needed for this way.

1. Make sure you can open this repo on GitHub (it's private, so ask Ray for access).
2. On the repo page, check the branch is **Brand-Portfolio-Motion**, then click **Code → Download ZIP**.
3. Extract the ZIP anywhere (for example your Downloads folder).
4. Open the extracted folder (the one with `install.ps1` in it), click the address bar, type `powershell` and press Enter. Then run:

   ```powershell
   powershell -NoProfile -ExecutionPolicy Bypass -File .\install.ps1
   ```

   Or just ask Claude Code: *"Run install.ps1 in <path to the extracted folder>"*.

5. It prints `brand-reel installed to C:\Users\<you>\.claude\skills\brand-reel`. Start a **new** Claude Code session so the skill is picked up.

## Use

In a Claude Code session, type:

```
/brand-reel C:\path\to\Client Brand Folder
```

Put whatever you have for the client in that folder: brand guidelines (PDF or images), logo files, fonts, and the deliverables (social posts, packaging, stationery, mockups, videos). An optional `brief.md` in the folder, or a line in chat, can set the length, language or emphasis.

Claude then:
1. Scans the folder and reads the brand (colours, fonts, logo, motifs, deliverables).
2. **Proposes** the scene list, timeline, transitions and copy, and waits for your OK.
3. Builds `<brand folder>\Motion\index.html`, previews it, and self-checks every scene.
4. Shows you the result. Press **Record** in the player to save a `.webm`.

Give feedback in plain words. General feedback ("never do X") becomes a new motion rule; Claude will tell you when it adds one.

## Update

When the repo changes (new rules, new glass objects, an updated reference):
- **Installed the easy way:** say *"update the brand-reel skill"* in Claude Code.
- **Installed from the ZIP:** download the ZIP again and re-run `install.ps1`.

Either way, the installer replaces the installed copy. If your local `motion-rules.md` had changes the repo doesn't, the installer saves a backup in `.claude\skills\brand-reel-backups\` first.

## Contributing a change

The repo is the master copy; the installed folder is overwritten on every install.
- New or changed **motion rule** → upload the updated file to `skills/brand-reel/motion-rules.md`.
- Change to the **motion reference** → edit `README.md` at the repo root.
- New **glass object** or logo → add it to `anemon/glass/` or `anemon/logo/`.

Then tell the team to re-install.
