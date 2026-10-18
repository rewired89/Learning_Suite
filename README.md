# LearnSuite

A hub plus seven static course sites sharing one learning method and one JS engine. No build step.

Currently live: **BioChemGuide**, **NeuroGuide**, **PhysicsGuide**, **MathGuide**, **CircuitGuide**, **CyberGuide**, **TradeGuide**.

## Run locally
Open `index.html`, or serve the folder: `python -m http.server` then visit `http://localhost:8000`.

## Deploy on GitHub Pages
Settings, Pages, Source: deploy from branch `main`, folder `/ (root)`.

## Add a course
Copy a course folder, edit `style.css` tokens, `data.js` content and the logo, then set `ready: true` for it in the hub `COURSES` array.
