#!/usr/bin/env bash
# Builds LearnSuite.AppImage (a standalone app, no browser) and adds it to the Zorin/GNOME app menu. Needs Node.js once.
set -e
cd "$(dirname "$0")"
npm install
npm run dist
APP="$PWD/dist/LearnSuite.AppImage"
chmod +x "$APP"
mkdir -p "$HOME/.local/share/applications"
cat > "$HOME/.local/share/applications/learnsuite.desktop" <<DESK
[Desktop Entry]
Type=Application
Name=LearnSuite
Comment=Offline gossip-style courses and games
Exec=$APP
Terminal=false
Categories=Education;
DESK
echo
echo "Done. Open LearnSuite from the app menu, or run: $APP"
echo "If it will not start, run once: sudo apt install libfuse2"
