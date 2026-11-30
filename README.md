# LearnSuite

A hub plus seven static course sites sharing one learning method and one JS engine. No build step.

Currently live: **BioChemGuide**, **NeuroGuide**, **PhysicsGuide**, **MathGuide**, **CircuitGuide**, **CyberGuide**, **TradeGuide**.

## Run locally
Open `index.html`, or serve the folder: `python -m http.server` then visit `http://localhost:8000`.

## Deploy on GitHub Pages
Settings, Pages, Source: deploy from branch `main`, folder `/ (root)`.

## Add a course
Copy a course folder, edit `style.css` tokens, `data.js` content and the logo, then set `ready: true` for it in the hub `COURSES` array.

## Desktop apps (no browser needed)
Download page (GitHub login needed, the repo is private): https://github.com/rewired89/Learning_Suite/releases/tag/app-latest

**Zorin OS or Ubuntu**
1. Download `LearnSuite.deb` (about 76 MB, check the size in your Downloads folder, a 0 byte file means the download failed, delete it and download again).
2. Double-click it and press Install. Or in a terminal: `cd ~/Downloads && sudo dpkg -i LearnSuite.deb`.
3. Open LearnSuite from the app menu. No Internet needed.
- Black or empty window? Start it from a terminal to see messages: `/opt/LearnSuite/learnsuite --disable-gpu --no-sandbox`
- Prefer a single file? Download `LearnSuite.AppImage`, then `chmod +x LearnSuite.AppImage` and `./LearnSuite.AppImage --no-sandbox`. If it will not start: `sudo apt install libfuse2`.
- Check a download is not damaged: `sha256sum LearnSuite.deb` and compare with the checksum shown on the release page.

**Mac** (Apple Silicon and Intel): download `LearnSuite-mac.dmg`, open it, drag LearnSuite to Applications. First launch: right-click LearnSuite, Open. If macOS says it is damaged: `xattr -cr /Applications/LearnSuite.app`.

**No install at all:** clone or copy this folder and double-click `index.html`. Everything works the same.

**Maintainers:** the apps are built by GitHub Actions, workflow "Build LearnSuite desktop apps" (Actions tab, Run workflow). It publishes the three files to the release above. Local build on Linux: `./build-desktop.sh` (needs Node.js), on Mac: `bash build-mac.sh`.

## Studying with the Internet off
Everything in LearnSuite runs offline: all courses, concept cards, the 8 games, Builder Lab and the Python practice boxes. No account, no server, no downloads while you study. Progress and notes save on the device (browser storage), so use the SAME device or app each time.
- Get it ready once while you have Internet: install the desktop app (Zorin: `LearnSuite.deb` or the AppImage, Mac: `LearnSuite-mac.dmg`, from the GitHub Release page) or copy the repo folder to a USB stick or the work laptop and double-click `index.html`.
- Needs Internet (clearly labeled): YouTube links in the Read and watch lists, the suggested resource links in the Builder Lab library, and pasting the Ask Claude prompts into a chat. Prompts still copy offline, so you can save them and paste later.
- Progress does not sync between devices. Moving to another computer starts fresh, unless you export your Builder Lab notebook and projects (Markdown export buttons).
