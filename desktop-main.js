/* LearnSuite desktop app: opens the offline site in its own window (Electron). No browser, no server, no internet. */
const { app, BrowserWindow, Menu, shell } = require('electron')
const path = require('path')
app.commandLine.appendSwitch('no-sandbox')
function createWindow() {
  const win = new BrowserWindow({ width: 1400, height: 900, minWidth: 900, minHeight: 600, backgroundColor: '#060a12', title: 'LearnSuite', autoHideMenuBar: true, webPreferences: { contextIsolation: true } })
  Menu.setApplicationMenu(null)
  win.loadFile(path.join(__dirname, 'index.html'))
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:/.test(url)) { shell.openExternal(url); return { action: 'deny' } } return { action: 'allow' } })
}
app.whenReady().then(() => { createWindow(); app.on('activate', () => { if (!BrowserWindow.getAllWindows().length) createWindow() }) })
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit() })
