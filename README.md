# LearnSuite

A hub plus seven static course sites sharing one learning method and one JS engine. No build step.

Currently live: **BioChemGuide**, **NeuroGuide**, **PhysicsGuide**, **MathGuide**, **CircuitGuide**, **CyberGuide**, **TradeGuide**.

## Run locally
Open `index.html`, or serve the folder: `python -m http.server` then visit `http://localhost:8000`.

## Deploy on GitHub Pages
Settings, Pages, Source: deploy from branch `main`, folder `/ (root)`.

## Add a course
Copy a course folder, edit `style.css` tokens, `data.js` content and the logo, then set `ready: true` for it in the hub `COURSES` array.

## Desktop app (Zorin OS / Linux, no browser)
- Quick test: `npm install` then `npm start` opens LearnSuite in its own window.
- Make the app: run `./build-desktop.sh` (needs Node.js once). It creates `dist/LearnSuite.AppImage` and adds LearnSuite to the app menu. Works offline.
- If the AppImage will not start: `sudo apt install libfuse2`.
- No Node on your PC? On GitHub open Actions, run "Build LearnSuite desktop app (Linux AppImage)", then download the `LearnSuite-linux` artifact, unzip it, right click the file, Properties, Permissions, allow executing, then double-click.
- Progress in the app is stored separately from the browser version.
