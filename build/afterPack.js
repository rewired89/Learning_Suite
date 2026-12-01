/* Linux only: wrap the real binary in a tiny launcher script that always passes the safe flags,
   so the menu icon, the terminal and the AppImage all behave the same. Fixes black windows and
   "GPU process isn't usable" on systems where the sandbox or GPU helper is blocked (newer Ubuntu and Zorin). */
const fs = require('fs'), path = require('path')
exports.default = async ctx => {
  if (ctx.electronPlatformName !== 'linux') return
  const exe = ctx.packager.executableName, real = path.join(ctx.appOutDir, exe)
  fs.renameSync(real, real + '.bin')
  fs.writeFileSync(real, `#!/bin/bash\nDIR="$(dirname "$(readlink -f "$0")")"\nexec "$DIR/${exe}.bin" --no-sandbox --disable-gpu --disable-gpu-sandbox --in-process-gpu "$@"\n`, { mode: 0o755 })
}
