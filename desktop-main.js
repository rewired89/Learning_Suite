/* LearnSuite desktop app: opens the offline site in its own window (Electron). No browser, no server, no internet. */
const { app, BrowserWindow, Menu, shell } = require('electron')
const path = require('path')
/* Black or blank window on some Linux graphics drivers is fixed by turning GPU drawing off (software drawing is plenty for this app). */
app.disableHardwareAcceleration()
app.commandLine.appendSwitch('no-sandbox')
app.commandLine.appendSwitch('disable-gpu')
app.commandLine.appendSwitch('disable-gpu-sandbox')
app.commandLine.appendSwitch('in-process-gpu')
function createWindow() {
  const win = new BrowserWindow({ width: 1400, height: 900, minWidth: 900, minHeight: 600, backgroundColor: '#060a12', show: false, title: 'LearnSuite', autoHideMenuBar: true, webPreferences: { contextIsolation: true } })
  Menu.setApplicationMenu(null)
  const showIt = () => { if (!win.isDestroyed() && !win.isVisible()) win.show() }
  win.once('ready-to-show', showIt); setTimeout(showIt, 4000)
  win.webContents.on('did-fail-load', (e, code, desc) => { win.loadURL('data:text/html,' + encodeURIComponent('<body style="background:#060a12;color:#e6eef5;font:16px sans-serif;padding:40px"><h2>LearnSuite could not load its files</h2><p>' + desc + ' (' + code + ')</p><p>Reinstall the app, or open the LearnSuite folder and double-click index.html.</p>')); showIt() })
  win.webContents.on('render-process-gone', () => { win.reload() })
  win.loadFile(path.join(__dirname, 'index.html'))
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:/.test(url)) { shell.openExternal(url); return { action: 'deny' } } return { action: 'allow' } })
}
app.whenReady().then(() => { createWindow(); app.on('activate', () => { if (!BrowserWindow.getAllWindows().length) createWindow() }) })
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit() })
