@echo off
rem Opens LearnSuite as a standalone app window (Chrome or Edge). No server, no internet needed.
set "P=%~dp0index.html"
start "" chrome --app="file:///%P%" 2>nul || start "" msedge --app="file:///%P%" 2>nul || start "" "%P%"
