#!/usr/bin/env bash
# Builds LearnSuite-mac.dmg (a standalone Mac app, no browser). Run on a Mac. Needs Node.js once (https://nodejs.org or brew install node).
set -e
cd "$(dirname "$0")"
export CSC_IDENTITY_AUTO_DISCOVERY=false
npm install
npm run dist:mac
echo
echo "Done. Open dist/LearnSuite-mac.dmg and drag LearnSuite to Applications."
echo "First launch: right-click LearnSuite, choose Open, then Open again (the app is unsigned)."
