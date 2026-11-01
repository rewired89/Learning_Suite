# LearnSuite

A hub plus seven static course sites sharing one learning method and one JS engine. No build step.

Currently live: **BioChemGuide**, **NeuroGuide**, **PhysicsGuide**, **MathGuide**, **CircuitGuide**, **CyberGuide**, **TradeGuide**.

## Run locally
Open `index.html`, or serve the folder: `python -m http.server` then visit `http://localhost:8000`.

## Deploy on GitHub Pages
Settings, Pages, Source: deploy from branch `main`, folder `/ (root)`.

## Add a course
Copy a course folder, edit `style.css` tokens, `data.js` content and the logo, then set `ready: true` for it in the hub `COURSES` array.

## Desktop app (no browser)
- Quick test: `npm install` then `npm start` opens LearnSuite in its own window.
- Make the app: double-click `Build-Desktop.bat` (needs Node.js once). It creates `dist\LearnSuite.exe`, a portable app you can double-click, pin or copy anywhere. Works offline.
- No Node on your PC? On GitHub open Actions, run "Build LearnSuite desktop app", then download the `LearnSuite-windows` artifact.
- Progress in the app is stored separately from the browser version. Windows may show a "SmartScreen" warning because the app is unsigned, press More info, Run anyway.
