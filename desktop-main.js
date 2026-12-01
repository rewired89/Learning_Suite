/* LearnSuite desktop app: opens the offline site in its own window (Electron). No browser, no server, no internet. */
const { app, BrowserWindow, Menu, shell, dialog } = require('electron')
const path = require('path')
const fs = require('fs')
const os = require('os')
const LOG = path.join(os.homedir(), 'learnsuite-debug.log')
const log = s => { try { fs.appendFileSync(LOG, new Date().toISOString() + ' ' + s + '\n') } catch (e) {} }
log('start ' + process.versions.electron + ' ' + (process.env.XDG_SESSION_TYPE || '') + ' ' + process.argv.slice(1).join(' '))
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
  win.webContents.on('console-message', (e, level, msg) => { if (level >= 2) log('console ' + msg) })
  app.on('child-process-gone', (e, d) => log('child gone ' + d.type + ' ' + d.reason + ' ' + d.exitCode))
  win.webContents.on('did-finish-load', () => log('did-finish-load'))
  win.webContents.on('render-process-gone', (e, d) => log('render gone ' + d.reason))
  const askBrowser = why => { log('blank window: ' + why); dialog.showMessageBox(win, { type: 'warning', title: 'LearnSuite', message: 'The app window could not draw the page on this computer.', detail: 'Open LearnSuite in your web browser instead? Everything works the same and still works offline. Details were saved to ' + LOG, buttons: ['Open in browser', 'Stay here'], defaultId: 0 }).then(r => { if (r.response === 0) shell.openPath(path.join(__dirname, 'index.html')) }) }
  setTimeout(() => { Promise.race([win.webContents.executeJavaScript('document.body ? document.body.innerText.length : -1'), new Promise(r => setTimeout(() => r('timeout'), 3000))]).then(n => { log('body text length ' + n); if (n === 'timeout' || n < 20) askBrowser('body text length ' + n) }).catch(e => askBrowser(String(e))) }, 5000)
  win.loadFile(path.join(__dirname, 'index.html'))
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:/.test(url)) { shell.openExternal(url); return { action: 'deny' } } return { action: 'allow' } })
}
app.whenReady().then(() => { createWindow(); app.on('activate', () => { if (!BrowserWindow.getAllWindows().length) createWindow() }) })
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit() })
