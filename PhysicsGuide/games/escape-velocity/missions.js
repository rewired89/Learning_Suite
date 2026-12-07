/* ESCAPE VELOCITY: physics missions for PhysicsGuide. Gossip voice, no em dashes, beginner first. */
const PHYS_MISSIONS = (() => {
  const M = []
  const CYAN = '#22d3ee', BLUE = '#3b82f6', GOLD = '#ffd166', MINT = '#2ee6a6', VIO = '#a78bfa', ROSE = '#ff7a90', DIM = '#26405e', MUTE = '#8c9fc0'
  const txt = (ns, x, y, s, a) => { const t = ns('text', { x, y, 'font-size': 11, fill: MUTE, ...(a || {}) }); t.textContent = s; return t }
  const slider = (h, id, min, max, step, val, onIn) => h('input', { type: 'range', min, max, step, value: val, class: 'gk-range', 'data-testid': id, oninput: e => onIn(+e.target.value) })
  const tick = (ctx, ms, fn) => { const iv = setInterval(() => { if (!ctx.el.isConnected) { clearInterval(iv); return } fn() }, ms); return iv }

  /* 1. DRIVE */
  const D = { x: 0, v: 0, mode: 'coast', coastT: 0, coastV: 0, seenNeg: false }
  M.push({
    id: 'drive', title: 'Drive the car', goal: 'Speed, velocity and acceleration in plain English.', teaches: 'Speed, velocity, acceleration, direction',
    job: 'Order up: drive a car with three pedals (gas, coast, brake), then put it in reverse to learn what velocity really means.',
    intro: 'Okay so physics starts with motion. Speed is how fast you go. Acceleration is how fast your speed CHANGES, measured in meters per second, every second (m/s per s, written m/s2). Let us drive.',
    concepts: ['speed-velocity-acceleration', 'vectors-scalars', 'motion-graphs'],
    steps: [
      { id: 'gas', text: 'Hold the gas until you reach 20 m/s (about 72 km/h)', how: () => `Press "Gas" and wait. Speed now: ${D.v.toFixed(0)} m/s.` },
      { id: 'coast', text: 'Let go of the gas (Coast) and watch your speed hold steady', how: 'Press "Coast" and wait about 2 seconds. Nothing is pushing, so nothing changes.' },
      { id: 'brake', text: 'Brake until you stop', how: 'Press "Brake" and wait until the speed hits 0.' },
      { id: 'rev', text: 'Put it in reverse until the velocity is negative', how: 'Press "Reverse" and wait until the velocity shows -5 m/s or lower.' },
      { id: 'quiz', text: 'Answer the question', how: 'One question about speed and direction.' },
    ],
    tea: [
      { title: 'Acceleration is the change, not the speed', text: 'Gas gave you +3 m/s2, which means every second you were going 3 m/s faster. Brake was a negative acceleration, so every second you went slower. Acceleration is NOT how fast you go, it is how fast the speed changes.' },
      { title: 'Newton\'s first law, for free', text: 'When you coasted, your speed stayed put, because nothing pushed on the car. In real life friction slows you, but in the simulation there is none. That is the first law: things keep doing what they are doing unless a force changes it.' },
      { title: 'Velocity has a direction', text: 'Speed is just a size, like 10 m/s. Velocity is a size AND a direction, so going backwards at 10 m/s is a velocity of -10 m/s. Physicists call things with direction vectors. Same speed, different velocity.' },
      { title: 'Why this matters later', text: 'Everything in this game, falling, cannons, orbits, is built from these three words: position, velocity, acceleration. Position changes because of velocity, and velocity changes because of acceleration.' },
    ],
    learned: ['Acceleration is how fast velocity changes (m/s2).', 'With no push, motion stays the same.', 'Velocity is speed plus a direction, so it can be negative.'],
    hints: ['Gas adds 3 m/s every second.', 'Coast means zero acceleration.', 'Reverse keeps pushing the car backwards.'],
    build(ctx) {
      const { h, ns } = ctx
      Object.assign(D, { x: 0, v: 0, mode: 'coast', coastT: 0, coastV: 0, seenNeg: false })
      const svg = ns('svg', { viewBox: '0 0 460 150', class: 'gk-svg' }), marks = ns('g'), read = h('div', { class: 'gk-row' }), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'speed' })
      svg.append(ns('rect', { x: 0, y: 95, width: 460, height: 40, fill: '#0b1627' }), marks, ns('rect', { x: 190, y: 66, width: 80, height: 30, rx: 8, fill: BLUE }), ns('circle', { cx: 210, cy: 98, r: 9, fill: '#0b1627', stroke: CYAN, 'stroke-width': 3 }), ns('circle', { cx: 250, cy: 98, r: 9, fill: '#0b1627', stroke: CYAN, 'stroke-width': 3 }), ns('rect', { x: 215, y: 52, width: 38, height: 18, rx: 6, fill: CYAN }))
      const accel = () => (D.mode === 'gas' ? 3 : D.mode === 'brake' ? (D.v > 0 ? -6 : 0) : D.mode === 'rev' ? -3 : 0)
      const draw = () => {
        marks.replaceChildren(); for (let i = -1; i < 12; i++) { const x = ((i * 50 - D.x * 4) % 600 + 600) % 600 - 40; marks.append(ns('rect', { x, y: 113, width: 26, height: 4, fill: '#7a8fb0' })) }
        tag.textContent = `Velocity: ${D.v.toFixed(1)} m/s   |   speed: ${Math.abs(D.v).toFixed(1)} m/s   |   acceleration: ${accel()} m/s2`
        ctx.refresh()
      }
      tick(ctx, 50, () => {
        D.v += accel() * .15; if (D.mode === 'brake' && D.v < 0) D.v = 0; D.x += D.v * .15; draw()
        if (D.v >= 20) ctx.mark('gas')
        if (D.mode === 'coast' && D.v >= 15) { D.coastT += .15; if (D.coastT > 1.8) ctx.mark('coast') } else D.coastT = 0
        if (D.mode === 'brake' && D.v <= .05 && D.x > 20) ctx.mark('brake')
        if (D.v <= -5) { ctx.mark('rev'); if (!D.seenNeg) { D.seenNeg = true; ctx.result('success', 'Negative velocity', 'Speed is 5 m/s, but velocity is -5 m/s, because it points backwards.') } }
      })
      const pedal = (id, mode, label, cls) => h('button', { class: 'gk-btn ' + (cls || ''), 'data-testid': id, onclick: () => { D.mode = mode; ctx.result('idle', label, { gas: 'Acceleration +3 m/s2: every second you go 3 m/s faster.', coast: 'Acceleration 0: nothing pushes, so the speed stays the same.', brake: 'Acceleration -6 m/s2 until you stop.', rev: 'Acceleration -3 m/s2: it keeps pushing you backwards.' }[mode]) } }, label)
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, pedal('gas', 'gas', 'Gas'), pedal('coast', 'coast', 'Coast', 'ghost'), pedal('brake', 'brake', 'Brake', 'ghost'), pedal('rev', 'rev', 'Reverse', 'ghost'))), quizBox)
      ctx.quiz(quizBox, [{ q: 'A car drives backwards at 10 m/s. What is its speed?', correct: 0, options: [
        { text: '10 m/s', why: 'Yes. Speed is only the size. The velocity would be -10 m/s because it has a direction.' },
        { text: '-10 m/s', why: 'That is the velocity. Speed is just the size, so it is never negative.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Speed has no direction. Read why and try again.') })
      draw(); ctx.result('idle', 'Parked at 0 m/s', 'Press Gas to start.')
    }
  })

  /* 2. FREE FALL */
  const F = { air: true, running: false, t: 0, ball: { y: 0, v: 0 }, fea: { y: 0, v: 0 }, landed: {}, drops: { air: false, vac: false } }
  M.push({
    id: 'fall', title: 'Drop a ball and a feather', goal: 'Free fall: gravity, 9.8 m/s2 and air resistance.', teaches: 'Gravity, free fall, air resistance, vacuum',
    job: 'Order up: drop a heavy ball and a light feather from 40 meters, first in air, then in a vacuum (a box with the air pumped out).',
    intro: 'Quick question: does a heavy thing fall faster than a light thing? Most people say yes. Let us test it the way Galileo should have.',
    concepts: ['free-fall', 'constant-acceleration', 'gravity-orbits'],
    steps: [
      { id: 'air', text: 'Drop both in AIR and see which lands first', how: 'Leave it on "Air", press "Drop!".' },
      { id: 'vac', text: 'Switch to VACUUM and drop again', how: 'Press "Switch to vacuum", then "Drop!". Watch the landing times.' },
      { id: 'quiz', text: 'Answer the question', how: 'One question about why.' },
    ],
    tea: [
      { title: 'In air the feather loses', text: 'Air pushes back on things as they fall. That is air resistance. A feather is wide and light, so the air pushes on it a lot compared to its weight, and it floats down slowly. The ball barely notices the air.' },
      { title: 'In a vacuum, a tie', text: 'Take the air away and both land at exactly the same time. Gravity makes EVERYTHING speed up by 9.8 m/s every second, no matter how heavy, near Earth\'s surface. That number is called g. After 1 second you are going 9.8 m/s, after 2 seconds 19.6 m/s, and so on.' },
      { title: 'Why heavy does not win', text: 'Gravity pulls a heavy thing harder, but a heavy thing is also harder to get moving. These two effects cancel perfectly, so every object accelerates the same. Astronaut David Scott dropped a hammer and a feather on the Moon in 1971 and they landed together.' },
      { title: 'Why this matters later', text: 'Gravity is just an acceleration, so the next missions (cannons, orbits) are free fall with sideways motion added. The ball you drop and the Moon are both falling, the Moon just keeps missing the Earth.' },
    ],
    learned: ['Gravity makes everything accelerate at about 9.8 m/s2, whatever its mass.', 'Air resistance is why feathers fall slowly.', 'In a vacuum, a ball and a feather land together.'],
    hints: ['Air resistance pushes up against falling things.', 'Vacuum means no air, so no air resistance.', 'Compare the two landing times in vacuum.'],
    build(ctx) {
      const { h, ns } = ctx
      Object.assign(F, { air: true, running: false, t: 0, ball: { y: 0, v: 0 }, fea: { y: 0, v: 0 }, landed: {}, drops: { air: false, vac: false } })
      const svg = ns('svg', { viewBox: '0 0 460 240', class: 'gk-svg' }), ballEl = ns('circle', { cx: 150, cy: 20, r: 12, fill: BLUE }), feaEl = ns('ellipse', { cx: 310, cy: 20, rx: 14, ry: 5, fill: GOLD })
      svg.append(ns('rect', { x: 0, y: 224, width: 460, height: 16, fill: '#0b1627' }), ballEl, feaEl, txt(ns, 128, 215, 'ball'), txt(ns, 296, 215, 'feather'))
      const clock = h('span', { class: 'gk-tag hot', 'data-testid': 'clock' }), mode = h('span', { class: 'gk-tag' })
      const Y = y => 20 + (y / 40) * 190
      const draw = () => { ballEl.setAttribute('cy', Y(F.ball.y)); feaEl.setAttribute('cy', Y(F.fea.y)); clock.textContent = `Time: ${F.t.toFixed(2)} s | ball speed ${F.ball.v.toFixed(1)} m/s | feather ${F.fea.v.toFixed(1)} m/s`; mode.textContent = F.air ? 'Air: ON' : 'Vacuum: no air' }
      tick(ctx, 30, () => {
        if (!F.running) return
        const dt = .03 * 1.5; F.t += dt
        for (const [k, o] of [['ball', F.ball], ['fea', F.fea]]) {
          if (F.landed[k] != null) continue
          const a = F.air ? 9.8 * (1 - (o.v / (k === 'fea' ? 5 : 60)) ** 2) : 9.8
          o.v += a * dt; o.y += o.v * dt
          if (o.y >= 40) { o.y = 40; F.landed[k] = F.t }
        }
        draw()
        if (F.landed.ball != null && F.landed.fea != null) {
          F.running = false
          const d = Math.abs(F.landed.ball - F.landed.fea)
          if (F.air) { F.drops.air = true; ctx.mark('air'); if (F.drops.vac) ctx.mark('vac'); ctx.result('fault', 'Ball wins', `Ball landed at ${F.landed.ball.toFixed(1)} s, feather at ${F.landed.fea.toFixed(1)} s. Air resistance slowed the feather a lot.`) }
          else { F.drops.vac = true; ctx.result('success', 'A perfect tie', `Both landed at ${F.landed.ball.toFixed(2)} s. Without air, gravity speeds up everything equally.`); if (F.drops.air) ctx.mark('vac'); if (F.drops.air) ctx.cheer('Galileo would be proud. Everything falls the same without air.') }
        }
      })
      const drop = h('button', { class: 'gk-btn', 'data-testid': 'drop', onclick: () => { if (F.running) return; F.ball = { y: 0, v: 0 }; F.fea = { y: 0, v: 0 }; F.landed = {}; F.t = 0; F.running = true } }, 'Drop!')
      const sw = h('button', { class: 'gk-btn ghost', 'data-testid': 'vacuum', onclick: () => { if (F.running) return; F.air = !F.air; F.ball = { y: 0, v: 0 }; F.fea = { y: 0, v: 0 }; sw.textContent = F.air ? 'Switch to vacuum' : 'Switch back to air'; draw() } }, 'Switch to vacuum')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, clock, mode), h('div', { class: 'gk-row' }, drop, sw)), quizBox)
      ctx.quiz(quizBox, [{ q: 'In a vacuum, why do a heavy ball and a light feather land together?', correct: 2, options: [
        { text: 'Gravity pulls them with the same force', why: 'Gravity pulls the heavy one harder. But see the correct answer: that is not the whole story.' },
        { text: 'The feather secretly weighs the same', why: 'The feather really is lighter. Weight is not what matters here.' },
        { text: 'The heavier one is pulled harder but is also harder to speed up, and the two effects cancel', why: 'Yes. Every object ends up with the same acceleration, about 9.8 m/s2.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Think pull AND resistance to moving. Read why.') })
      draw(); ctx.result('idle', 'Ball and feather at 40 m', 'Press Drop! in air first.')
    }
  })

  /* 3. CANNON */
  const C = { fires: [], last: null }
  M.push({
    id: 'cannon', title: 'Fire the cannon', goal: 'Projectiles: speed, angle and range.', teaches: 'Projectile motion, angle, range, 45 degrees',
    job: 'Order up: hit a target 60 meters away with a cannon, then find the angle that sends a shot the farthest.',
    intro: 'A thrown ball is just free fall with a sideways speed added. Gravity pulls it down the whole time, while the sideways motion carries on. Aim with an angle (in degrees) and a speed (in meters per second).',
    concepts: ['projectile-motion', 'free-fall', 'vectors-scalars'],
    steps: [
      { id: 'hit', text: 'Hit the green target at 60 m (within 3 m)', how: 'Move the sliders, press Fire, and adjust. Try speed 25 and angle 30 to start.' },
      { id: 'best', text: 'Fire at 30, 45 and 60 degrees with the SAME speed and compare', how: 'Pick any speed (try 30). Fire at 30, then 45, then 60. Which goes farthest?' },
      { id: 'up', text: 'Break it: fire at 80 degrees or higher', how: 'Set the angle to 80 and fire. See how far it goes.' },
    ],
    tea: [
      { title: 'Two motions at once', text: 'Your cannonball moves sideways at a steady speed (nothing pushes sideways) and up-and-down like a ball in free fall (gravity pulls it down at 9.8 m/s2). The curve is just those two motions combined. That curved path is called a parabola.' },
      { title: '45 degrees is the winner', text: 'At the same speed, 45 degrees goes the farthest. Lower angles are too flat and hit the ground quickly. Higher angles go up high, but waste speed going up instead of forward. Fun twist: 30 and 60 land at the same spot, because they are equally far from 45.' },
      { title: 'Straight up is a bad cannon', text: 'At 80 degrees almost all of the speed goes up, so the shot hangs in the air for a long time but lands near you. At 90 degrees it comes straight back down on the cannon. Do not stand there.' },
      { title: 'The range formula, if you like math', text: 'Range = speed squared x sin(2 x angle) / 9.8. At 45 degrees, sin(90) is 1, the biggest it can be. That is the formula behind "45 is best".' },
    ],
    learned: ['A projectile moves sideways steadily and falls with gravity at the same time.', 'At the same speed, 45 degrees gives the longest range.', 'Straight up goes high but not far.'],
    hints: ['Faster means farther.', '45 degrees is the best angle with no air.', 'Complementary angles like 30 and 60 land together.'],
    build(ctx) {
      const { h, ns } = ctx
      C.fires = []
      let ang = 30, spd = 25
      const svg = ns('svg', { viewBox: '0 0 480 200', class: 'gk-svg' }), path = ns('polyline', { fill: 'none', stroke: CYAN, 'stroke-width': 2.5 }), ball = ns('circle', { r: 6, fill: GOLD, cx: -20, cy: -20 }), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'range' }, 'Range: -')
      const S = 2.7, X = m => 20 + m * S, Y = m => 180 - m * S
      svg.append(ns('line', { x1: 0, x2: 480, y1: 180, y2: 180, stroke: DIM }), ns('rect', { x: X(57), y: 176, width: 6 * S, height: 8, fill: MINT }), txt(ns, X(60), 196, '60 m', { 'text-anchor': 'middle' }), ns('rect', { x: 8, y: 168, width: 24, height: 12, rx: 3, fill: BLUE }), path, ball)
      const lab = h('span', { class: 'gk-tag' }), upd = () => { lab.textContent = `Angle ${ang} deg   |   speed ${spd} m/s` }
      let anim = null
      const fire = h('button', { class: 'gk-btn', 'data-testid': 'fire', onclick: () => {
        if (anim) return
        const th = ang * Math.PI / 180, vx = spd * Math.cos(th), vy = spd * Math.sin(th), T = 2 * vy / 9.8, R = vx * T; let t = 0; const pts = []
        anim = setInterval(() => {
          if (!ctx.el.isConnected) { clearInterval(anim); return }
          t += .06; const tt = Math.min(t, T), x = vx * tt, y = vy * tt - 4.9 * tt * tt; pts.push(`${X(x)},${Y(y)}`); path.setAttribute('points', pts.join(' ')); ball.setAttribute('cx', X(x)); ball.setAttribute('cy', Y(y))
          if (t >= T) {
            clearInterval(anim); anim = null; tag.textContent = `Range: ${R.toFixed(1)} m`; C.fires.push({ spd, ang, R })
            const hit = Math.abs(R - 60) <= 3
            ctx.result(hit ? 'success' : 'idle', hit ? `Bullseye: ${R.toFixed(1)} m` : `Landed at ${R.toFixed(1)} m`, hit ? 'Right on the target.' : R < 60 ? 'Short. Try more speed or an angle closer to 45.' : 'Too far. Lower the speed a little.')
            if (hit) ctx.mark('hit')
            const same = C.fires.filter(f => f.spd === spd); const angs = new Set(same.map(f => f.ang))
            if (angs.has(30) && angs.has(45) && angs.has(60)) { const best = same.reduce((a, b) => (b.R > a.R ? b : a)); if (best.ang === 45) { ctx.mark('best'); ctx.say('45 degrees wins, and 30 and 60 land in the same place. Neat symmetry.', 'proud') } }
            if (ang >= 80) { ctx.mark('up'); ctx.result('fault', `Only ${R.toFixed(1)} m`, 'Almost all the speed went upward, so it stayed in the air a long time but barely moved forward.') }
          }
        }, 30)
      } }, 'Fire!')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag, lab), h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:180px' }, h('div', { class: 'gk-tag' }, 'Angle'), slider(h, 'angle', 10, 85, 1, ang, v => { ang = v; upd() })), h('div', { style: 'flex:1;min-width:180px' }, h('div', { class: 'gk-tag' }, 'Speed'), slider(h, 'speed', 10, 40, 1, spd, v => { spd = v; upd() })), fire)))
      upd(); ctx.result('idle', 'Cannon ready', 'Set an angle and a speed, then fire.')
    }
  })

  /* 4. PUSH (Newton 2) */
  const P = { pushes: [] }
  M.push({
    id: 'push', title: 'Push the block', goal: 'Force, mass and acceleration: F = m x a.', teaches: 'Newton\'s second law, force in newtons, mass in kilograms, friction',
    job: 'Order up: push a block with different forces and masses, and discover how they set its acceleration.',
    intro: 'A force is a push or a pull, measured in newtons (N). Mass is how much stuff is in an object, measured in kilograms (kg). The big question: how do they decide how fast something speeds up?',
    concepts: ['newton-second', 'newton-first', 'friction'],
    steps: [
      { id: 'a', text: 'Push a 2 kg block with 20 N and read the acceleration', how: 'Set force 20 and mass 2, then press Push.' },
      { id: 'b', text: 'Double the force to 40 N (same 2 kg)', how: 'Set force 40, keep mass 2, press Push. Compare.' },
      { id: 'c', text: 'Double the mass to 4 kg (keep 40 N)', how: 'Set mass 4, keep force 40, press Push. Compare.' },
      { id: 'd', text: 'Turn on the rough floor (friction) and push 2 kg with 20 N', how: 'Press "Rough floor: off" to turn it on, set 20 N and 2 kg, push.' },
      { id: 'quiz', text: 'Answer the question', how: 'One question about doubling mass.' },
    ],
    tea: [
      { title: 'F = m x a', text: 'Newton\'s second law: force equals mass times acceleration. Rearranged, acceleration = force / mass. 20 N pushing 2 kg gives 10 m/s2. Double the force and the acceleration doubled. Double the mass and it was cut in half. That is the whole law.' },
      { title: 'Mass is laziness', text: 'Mass measures how much an object resists being sped up. A fat block needs a bigger push to get the same acceleration. This is also why an empty shopping cart is easy to shove and a full one is not.' },
      { title: 'Friction fights back', text: 'With the rough floor on, friction pushed against you, so the NET force (what is left after the fights) was smaller, and the acceleration dropped. Newton\'s law uses the net force, the total after adding all pushes and pulls, with directions.' },
      { title: 'One newton, for scale', text: 'One newton is about the weight of a small apple. A 1 kg object feels about 9.8 N of gravity pulling it down. That is where weight comes from: weight = mass x g.' },
    ],
    learned: ['Acceleration = net force / mass.', 'More force means more acceleration, more mass means less.', 'Friction subtracts from the push.'],
    hints: ['Divide the force by the mass.', '40 N on 4 kg is the same as 20 N on 2 kg.', 'Friction here is about 6 N on the 2 kg block.'],
    build(ctx) {
      const { h, ns } = ctx
      P.pushes = []; let F0 = 20, m = 2, rough = false, anim = null
      const svg = ns('svg', { viewBox: '0 0 460 130', class: 'gk-svg' }), blk = ns('rect', { x: 20, y: 60, width: 40 + 8, height: 40 + 8, fill: BLUE, rx: 4 }), res = h('span', { class: 'gk-tag hot', 'data-testid': 'acc' }, 'Acceleration: -'), lab = h('span', { class: 'gk-tag' })
      svg.append(ns('rect', { x: 0, y: 108, width: 460, height: 22, fill: rough ? '#2a1f1f' : '#0b1627' }), blk)
      const floor = svg.firstChild, upd = () => { lab.textContent = `Force ${F0} N   |   mass ${m} kg   |   floor: ${rough ? 'rough' : 'smooth'}`; blk.setAttribute('width', 28 + m * 6); blk.setAttribute('height', 28 + m * 6); blk.setAttribute('y', 108 - (28 + m * 6)); floor.setAttribute('fill', rough ? '#3a2a1c' : '#0b1627') }
      const push = h('button', { class: 'gk-btn', 'data-testid': 'push', onclick: () => {
        if (anim) { clearInterval(anim); anim = null }
        const fr = rough ? .3 * m * 9.8 : 0, net = Math.max(0, F0 - fr), a = net / m; P.pushes.push({ F: F0, m, rough, a }); let t = 0, x = 20
        anim = setInterval(() => { if (!ctx.el.isConnected) { clearInterval(anim); return } t += .08; x = 20 + Math.min(380, .5 * a * t * t * 3); blk.setAttribute('x', x); if (t >= 2) { clearInterval(anim); anim = null; setTimeout(() => blk.setAttribute('x', 20), 500) } }, 30)
        res.textContent = `Acceleration: ${a.toFixed(1)} m/s2   (net force ${net.toFixed(1)} N / ${m} kg)`
        ctx.result('idle', `a = ${a.toFixed(1)} m/s2`, rough ? `Friction took about ${fr.toFixed(1)} N, leaving ${net.toFixed(1)} N to speed it up.` : `${F0} N divided by ${m} kg is ${a.toFixed(1)} m/s2.`)
        const L = P.pushes
        if (!rough && F0 === 20 && m === 2) ctx.mark('a')
        if (!rough && F0 === 40 && m === 2 && L.some(p => !p.rough && p.F === 20 && p.m === 2)) { ctx.mark('b'); ctx.say('Double the push, double the acceleration.', 'proud') }
        if (!rough && F0 === 40 && m === 4 && L.some(p => !p.rough && p.F === 40 && p.m === 2)) { ctx.mark('c'); ctx.say('Double the mass, half the acceleration.', 'proud') }
        if (rough && F0 === 20 && m === 2) ctx.mark('d')
      } }, 'Push!')
      const fbtn = h('button', { class: 'gk-btn ghost', 'data-testid': 'rough', onclick: () => { rough = !rough; fbtn.textContent = rough ? 'Rough floor: on' : 'Rough floor: off'; upd() } }, 'Rough floor: off')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, res), h('div', { class: 'gk-row' }, lab), h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:170px' }, h('div', { class: 'gk-tag' }, 'Force (N)'), slider(h, 'force', 10, 60, 10, F0, v => { F0 = v; upd() })), h('div', { style: 'flex:1;min-width:170px' }, h('div', { class: 'gk-tag' }, 'Mass (kg)'), slider(h, 'mass', 1, 6, 1, m, v => { m = v; upd() }))), h('div', { class: 'gk-row' }, push, fbtn)), quizBox)
      ctx.quiz(quizBox, [{ q: 'You push twice as hard on a block that weighs twice as much. What happens to the acceleration?', correct: 1, options: [
        { text: 'It doubles', why: 'Doubling the force doubles it, but doubling the mass also halves it. They cancel.' },
        { text: 'It stays the same', why: 'Yes. Twice the force over twice the mass is the same ratio, so the same acceleration.' },
        { text: 'It drops to a quarter', why: 'No, that would be if you doubled mass twice. Check the ratio force / mass.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Divide force by mass for both cases.') })
      upd(); ctx.result('idle', 'A block sitting still', 'Pick a force and a mass, then push.')
    }
  })

  /* 5. ACTION / REACTION */
  M.push({
    id: 'skate', title: 'Push off on the ice', goal: 'Newton\'s third law: every push has an equal push back.', teaches: 'Newton\'s third law, momentum, action and reaction',
    job: 'Order up: two skaters on frictionless ice push off each other. You choose how heavy the second skater is.',
    intro: 'Newton\'s third law: when you push on something, it pushes back on you, equally hard, the other way. You never get a one-way push. Watch two skaters.',
    concepts: ['newton-third', 'conservation-momentum', 'momentum'],
    steps: [
      { id: 'equal', text: 'Push off with two equal 60 kg skaters', how: 'Set Skater B to 60 kg and press "Push off!".' },
      { id: 'heavy', text: 'Make B very heavy (100 kg or more) and push off again', how: 'Set Skater B to 100 or more and press "Push off!". Who moves faster?' },
      { id: 'quiz', text: 'Answer the question', how: 'One question about pushing walls.' },
    ],
    tea: [
      { title: 'Equal and opposite', text: 'When skater A pushed B, B pushed A back with the same force. That is why BOTH of them rolled away, in opposite directions. You cannot push without being pushed.' },
      { title: 'Why the light one went faster', text: 'The forces were equal, but acceleration = force / mass (last mission). The lighter skater gets the bigger acceleration, so ends up with the bigger speed. Each of them got the same push for the same time, but the lighter one is easier to move.' },
      { title: 'Momentum balance', text: 'Momentum is mass times velocity, a measure of how hard something is to stop. Before the push, total momentum was zero. After, A has some in one direction and B the same amount in the other, so the total is still zero. Rockets and balloons work this way: throw stuff backwards, move forward.' },
      { title: 'The wall pushes back', text: 'If you push on a wall, the wall pushes back equally. You feel it. The reason you move and the wall does not is that the wall is attached to the whole Earth, a gigantic mass.' },
    ],
    learned: ['Forces come in equal and opposite pairs.', 'The lighter object ends up moving faster after a push-off.', 'Total momentum stays the same.'],
    hints: ['Speed = push impulse / mass. Lighter means faster.', 'B at 100 kg, A at 60 kg: A is the fast one.', 'The wall pushes back with the same force you push with.'],
    build(ctx) {
      const { h, ns } = ctx
      let mB = 60, done = false; const mA = 60, J = 180
      const svg = ns('svg', { viewBox: '0 0 460 130', class: 'gk-svg' }), a = ns('g'), b = ns('g'), res = h('div', { class: 'gk-row' }), lab = h('span', { class: 'gk-tag' })
      svg.append(ns('rect', { x: 0, y: 108, width: 460, height: 22, fill: '#0b1627' }), a, b)
      const body = (g, x, mm, col, name) => { g.replaceChildren(ns('circle', { cx: x, cy: 70 - mm * .05, r: 10 + mm * .08, fill: col }), ns('rect', { x: x - 8, y: 80, width: 16, height: 24, rx: 4, fill: col }), txt(ns, x, 125, name + ' ' + mm + ' kg', { 'text-anchor': 'middle', 'font-size': 10 })) }
      const draw = (xa, xb) => { body(a, xa, mA, BLUE, 'A'); body(b, xb, mB, GOLD, 'B'); lab.textContent = `Skater A: ${mA} kg   |   Skater B: ${mB} kg` }
      let anim = null
      const go = h('button', { class: 'gk-btn', 'data-testid': 'pushoff', onclick: () => {
        if (anim) { clearInterval(anim); anim = null }; const vA = J / mA, vB = J / mB; let t = 0
        anim = setInterval(() => { if (!ctx.el.isConnected) { clearInterval(anim); return } t += .06; draw(Math.max(25, 215 - vA * t * 26), Math.min(435, 245 + vB * t * 26)); if (t >= 3) { clearInterval(anim); anim = null; setTimeout(() => draw(215, 245), 900) } }, 30)
        res.replaceChildren(h('span', { class: 'gk-tag hot' }, `A moves left at ${vA.toFixed(1)} m/s`), h('span', { class: 'gk-tag hot' }, `B moves right at ${vB.toFixed(1)} m/s`), h('span', { class: 'gk-tag' }, `Momentum: A ${mA * vA} left, B ${mB * vB} right: equal`))
        ctx.result('success', 'Push off!', mB === mA ? 'Equal masses, equal speeds, opposite directions.' : mB > mA ? 'The lighter skater A flies away faster. Same push, less mass to move.' : 'Now B is the light one, so B zooms.')
        if (mB === 60) ctx.mark('equal'); if (mB >= 100) ctx.mark('heavy')
      } }, 'Push off!')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, res, h('div', { class: 'gk-row' }, lab), h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:200px' }, h('div', { class: 'gk-tag' }, 'Skater B mass (kg)'), slider(h, 'massb', 20, 120, 20, 60, v => { mB = v; draw(215, 245) })), go)))
      const quizBox = h('div'); ctx.el.append(quizBox)
      ctx.quiz(quizBox, [{ q: 'You push a wall. Does the wall push you?', correct: 0, options: [
        { text: 'Yes, equally hard, in the opposite direction', why: 'Yes. Third law. You feel the wall push your hand back.' },
        { text: 'No, walls cannot push', why: 'Walls push back through a tiny squish of their material. That push is what you feel.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Every push has a push back. Read why.') })
      draw(215, 245); ctx.result('idle', 'Two skaters, standing together', 'Press Push off!')
    }
  })

  /* 6. ORBIT */
  const O = { s: 7.7, on: false, pos: [0, 1.05], vel: [0.97, 0], trail: [], ang: 0, last: 0, rmin: 9, rmax: 0, done: { crash: false, circle: false, ellipse: false, escape: false } }
  const KMS = 7.9
  M.push({
    id: 'orbit', title: 'Launch a satellite', goal: 'Gravity, orbits and escape velocity.', teaches: 'Orbit, gravity, orbital speed, escape velocity',
    job: 'Order up: launch a satellite sideways from 320 km above Earth at different speeds, and find the speed that makes a perfect circle.',
    intro: 'Here is the trippy part: an orbit is just falling and missing. Shoot something sideways fast enough and the ground curves away as fast as you fall. Speeds are in kilometers per second (km/s).',
    concepts: ['gravity-orbits', 'centripetal-force', 'newton-second'],
    steps: [
      { id: 'crash', text: 'Launch too slowly (3 km/s) and watch it fall back', how: 'Set the speed to 3 and press Launch.' },
      { id: 'circle', text: 'Find the speed for a circular orbit (about 7.7 km/s)', how: 'Try speeds near 7.7 km/s. The orbit should look like a circle.' },
      { id: 'ellipse', text: 'Launch faster (8.5 to 10 km/s) for a stretched ellipse', how: 'Set the speed between 8.5 and 10 and press Launch.' },
      { id: 'escape', text: 'Launch at 11 km/s or more and watch it escape', how: 'Set the speed to 11 or above and press Launch.' },
    ],
    tea: [
      { title: 'Falling and missing', text: 'Isaac Newton imagined a cannon on a huge mountain. Shoot slowly and the ball lands nearby. Shoot faster and it lands farther. Shoot fast enough and the Earth curves away beneath it as fast as it falls, so it never lands. That is an orbit. The satellite is constantly falling, it just keeps missing.' },
      { title: 'About 7.7 km/s', text: 'Near the Earth, the speed that makes a circle is about 7.7 kilometers per second, around 28,000 km/h. The International Space Station goes this fast, circling the Earth every 90 minutes. Slower than that and you spiral into the atmosphere, which is why re-entry is a thing.' },
      { title: 'Faster makes an ellipse', text: 'Go a bit faster and the satellite swings out wide before gravity pulls it back, tracing a stretched circle called an ellipse. It moves slowest at the far end and fastest at the closest point. Same gravity, different shape.' },
      { title: 'Escape velocity', text: 'Above about 11 km/s (a bit more than 1.4 times the circle speed), gravity can no longer pull you back, and you leave Earth for good. That is escape velocity. Rockets headed to Mars need at least this. Note: real rockets burn fuel all the way up, this was a one-shot cannon.' },
    ],
    learned: ['An orbit is falling around the planet and missing.', 'Circular orbit speed near Earth is about 7.7 km/s.', 'Above about 11 km/s you escape Earth.'],
    hints: ['Slow means it hits the ground.', 'About 7.7 km/s makes a circle.', 'Above 11 km/s it keeps going forever.'],
    build(ctx) {
      const { h, ns } = ctx
      Object.assign(O, { on: false, trail: [], ang: 0, rmin: 9, rmax: 0 })
      let spd = 7.7
      const svg = ns('svg', { viewBox: '0 0 460 300', class: 'gk-svg' }), trail = ns('polyline', { fill: 'none', stroke: CYAN, 'stroke-width': 2 }), sat = ns('circle', { r: 5, fill: GOLD }), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'orb' }, 'Ready'), lab = h('span', { class: 'gk-tag' })
      const S = 40, cx = 230, cy = 150
      svg.append(ns('circle', { cx, cy, r: S, fill: '#0b3b66', stroke: CYAN, 'stroke-width': 2 }), txt(ns, cx, cy + 4, 'Earth', { 'text-anchor': 'middle', fill: '#cfe9ff' }), trail, sat)
      const upd = () => { lab.textContent = `Launch speed: ${spd.toFixed(1)} km/s` }
      let iv = null
      const launch = h('button', { class: 'gk-btn', 'data-testid': 'launch', onclick: () => {
        if (iv) clearInterval(iv)
        const v0 = spd / KMS; let p = [0, 1.05], v = [v0, 0], pts = [], sweep = 0, prev = Math.atan2(p[1], p[0]), rmin = 9, rmax = 0, steps = 0
        const acc = q => { const r = Math.hypot(q[0], q[1]); return [-q[0] / (r * r * r), -q[1] / (r * r * r)] }
        iv = setInterval(() => {
          if (!ctx.el.isConnected) { clearInterval(iv); return }
          for (let k = 0; k < 14; k++) {
            const a = acc(p); v = [v[0] + a[0] * .01, v[1] + a[1] * .01]; p = [p[0] + v[0] * .01, p[1] + v[1] * .01]; steps++
            const r = Math.hypot(p[0], p[1]); rmin = Math.min(rmin, r); rmax = Math.max(rmax, r); const an = Math.atan2(p[1], p[0]); let d = an - prev; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; sweep += d; prev = an
            if (r < 1) { end('crash', p); return }
            if (r > 5.2) { const E = .5 * (v[0] * v[0] + v[1] * v[1]) - 1 / r; end(E >= 0 ? 'escape' : 'far', p, rmin, rmax); return }
            if (Math.abs(sweep) > 2 * Math.PI) { end('orbit', p, rmin, rmax); return }
            if (steps > 9000) { end('orbit', p, rmin, rmax); return }
          }
          pts.push(`${cx + p[0] * S},${cy - p[1] * S}`); trail.setAttribute('points', pts.join(' ')); sat.setAttribute('cx', cx + p[0] * S); sat.setAttribute('cy', cy - p[1] * S)
        }, 30)
        function end(kind, q, a, b) {
          clearInterval(iv); iv = null; sat.setAttribute('cx', cx + q[0] * S); sat.setAttribute('cy', cy - q[1] * S)
          if (kind === 'crash') { tag.textContent = 'CRASH! It fell back to Earth'; ctx.result('fault', 'Crash', 'Too slow. Gravity pulled it down before the ground could curve away.'); if (spd <= 4) ctx.mark('crash') }
          else if (kind === 'escape') { tag.textContent = 'ESCAPED! It left for deep space'; ctx.result('success', 'Escape!', 'Too fast for Earth\'s gravity to ever pull it back.'); ctx.mark('escape') }
          else if (kind === 'far') { tag.textContent = 'A HUGE ELLIPSE: it swings way out, then comes back'; ctx.result('success', 'Stretched orbit', 'Too fast for a circle, but still not fast enough to escape. It swings far from Earth and falls back.'); if (spd >= 8.5) ctx.mark('ellipse') }
          else { const e = (b - a) / (b + a); if (e < .03) { tag.textContent = 'A near-perfect CIRCULAR orbit'; ctx.result('success', 'Circular orbit', 'It keeps the same height all the way around: falling and missing, forever.'); if (Math.abs(spd - 7.7) <= .35) ctx.mark('circle') } else { tag.textContent = `An ELLIPSE: ${a.toFixed(2)} to ${b.toFixed(2)} Earth radii high`; ctx.result('success', 'Elliptical orbit', 'It swings far out, then falls back in and speeds up near Earth.'); if (spd >= 8.5 && spd <= 10.5) ctx.mark('ellipse') } }
        }
      } }, 'Launch!')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, lab, h('div', { style: 'flex:1;min-width:200px' }, slider(h, 'orbspeed', 2, 12, .1, spd, v => { spd = v; upd() })), launch)))
      upd(); ctx.result('idle', 'A satellite on the launch pad', 'Pick a speed and launch.')
    }
  })

  /* 7. PENDULUM (energy) */
  const PD = { th: 1, w: 0, fr: false, heat: 0, t: 0, maxKE: 0 }
  M.push({
    id: 'swing', title: 'Swing the pendulum', goal: 'Energy: kinetic, potential, conservation and heat.', teaches: 'Kinetic energy, potential energy, conservation of energy, friction as heat',
    job: 'Order up: release a swing from different heights and watch energy slosh between two kinds, then add friction and see where it goes.',
    intro: 'Energy is the ability to make things happen, measured in joules (J). Two kinds matter here: potential energy (stored, because you are high up) and kinetic energy (motion). A swing trades one for the other.',
    concepts: ['conservation-energy', 'kinetic-energy', 'potential-energy', 'efficiency-heat'],
    steps: [
      { id: 'swing', text: 'Release the swing from 60 degrees and watch the bars', how: 'Set the angle to 60 and press "Release". Watch potential and kinetic trade places.' },
      { id: 'compare', text: 'Release again from 20 degrees and compare the speed at the bottom', how: 'Lower the angle to 20 and press Release. Compare the maximum speed.' },
      { id: 'heat', text: 'Turn on friction and watch the swing die while heat grows', how: 'Press "Friction: off" to turn it on, then Release from 60.' },
      { id: 'quiz', text: 'Answer the question', how: 'One question about the missing energy.' },
    ],
    tea: [
      { title: 'Stored vs moving energy', text: 'At the top of the swing you are high but barely moving: lots of potential energy (PE), almost no kinetic energy (KE). At the bottom you are fast and low: lots of KE, no PE. The swing keeps trading them, and the total stays the same. That is conservation of energy.' },
      { title: 'Higher start, faster bottom', text: 'Starting at 60 degrees stored more energy than starting at 20 degrees, so you were faster at the bottom. Energy you put in at the start is what you get to spend later.' },
      { title: 'Where friction sends it', text: 'With friction on, the swing slowly died, but the energy did not vanish. It became heat, the tiny jiggling of atoms in the pivot and the air. Energy is never destroyed, only changed from one kind into another. Heat is usually the end of the line, because it is very hard to turn back into motion.' },
      { title: 'Numbers to remember', text: 'KE = 1/2 x mass x speed squared. PE = mass x 9.8 x height. Doubling your speed quadruples your kinetic energy, which is why car crashes at 100 km/h are way worse than at 50.' },
    ],
    learned: ['Potential and kinetic energy trade places while the total stays the same.', 'Higher start means more energy and more speed at the bottom.', 'Friction turns motion energy into heat, it does not delete it.'],
    hints: ['Watch the two bars add up to the same total.', 'A higher release angle stores more energy.', 'Friction makes the heat bar grow.'],
    build(ctx) {
      const { h, ns } = ctx
      Object.assign(PD, { th: 0, w: 0, fr: false, heat: 0, t: 0, maxKE: 0 }); let ang = 60, running = false, lengthM = 2, steps = 0, hist = []
      const svg = ns('svg', { viewBox: '0 0 460 220', class: 'gk-svg' }), rod = ns('line', { stroke: MUTE, 'stroke-width': 3, x1: 150, y1: 30 }), bob = ns('circle', { r: 16, fill: BLUE, stroke: CYAN, 'stroke-width': 2 }), bars = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'ke' })
      svg.append(ns('circle', { cx: 150, cy: 30, r: 5, fill: MUTE }), rod, bob, bars)
      const L = 140, draw = () => {
        const x = 150 + L * Math.sin(PD.th), y = 30 + L * Math.cos(PD.th); rod.setAttribute('x2', x); rod.setAttribute('y2', y); bob.setAttribute('cx', x); bob.setAttribute('cy', y)
        const mx = Math.max(.01, 1 - Math.cos(ang * Math.PI / 180)) * 9.8 * lengthM, pe = 9.8 * lengthM * (1 - Math.cos(PD.th)), ke = .5 * (lengthM * PD.w) ** 2, heat = Math.max(0, mx - pe - ke)
        PD.maxKE = Math.max(PD.maxKE, ke)
        bars.replaceChildren(...[['Potential', pe, BLUE, 0], ['Kinetic', ke, CYAN, 1], ['Heat', heat, ROSE, 2]].flatMap(([n, v, c, i]) => [ns('rect', { x: 330, y: 40 + i * 50, width: Math.min(120, v / mx * 120), height: 20, fill: c, rx: 3 }), txt(ns, 330, 36 + i * 50, `${n}: ${v.toFixed(1)} J`)]))
        tag.textContent = `Speed: ${Math.abs(lengthM * PD.w).toFixed(1)} m/s   |   total energy at the start: ${mx.toFixed(1)} J`
      }
      tick(ctx, 25, () => {
        if (!running) return
        for (let k = 0; k < 2; k++) { const a = -(9.8 / lengthM) * Math.sin(PD.th) - (PD.fr ? .5 * PD.w : 0); PD.w += a * .012; PD.th += PD.w * .012; steps++ }
        draw(); hist.push(Math.abs(PD.th))
        if (steps > 250 && !PD.fr && ang >= 50) { ctx.mark('swing') }
        if (!PD.fr && ang <= 25 && steps > 300 && PD.maxKE > 0) ctx.mark('compare')
        if (PD.fr && steps > 400 && Math.abs(PD.th) < ang * Math.PI / 180 * .45) { ctx.mark('heat') }
      })
      const rel = h('button', { class: 'gk-btn', 'data-testid': 'release', onclick: () => { PD.th = ang * Math.PI / 180; PD.w = 0; PD.maxKE = 0; steps = 0; hist = []; running = true; ctx.result('idle', 'Released', PD.fr ? 'Friction is on: watch the heat bar.' : 'Watch potential and kinetic trade places.') } }, 'Release')
      const fr = h('button', { class: 'gk-btn ghost', 'data-testid': 'friction', onclick: () => { PD.fr = !PD.fr; fr.textContent = PD.fr ? 'Friction: on' : 'Friction: off' } }, 'Friction: off')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:200px' }, h('div', { class: 'gk-tag' }, 'Release angle'), slider(h, 'swingang', 10, 80, 10, ang, v => { ang = v })), rel, fr)), quizBox)
      ctx.quiz(quizBox, [{ q: 'The swing stopped because of friction. Where did its energy go?', correct: 1, options: [
        { text: 'It was destroyed', why: 'Energy is never destroyed. It only changes form.' },
        { text: 'It turned into heat', why: 'Yes. The atoms in the pivot and the air jiggle a bit more, which is heat.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Energy cannot vanish. Where could it go?') })
      draw(); ctx.result('idle', 'A swing, hanging still', 'Pick an angle and press Release.')
    }
  })

  /* 8. COLLISION */
  const CL = { runs: [] }
  M.push({
    id: 'crash', title: 'Crash the carts', goal: 'Momentum: it is conserved in every collision.', teaches: 'Momentum, elastic and inelastic collisions',
    job: 'Order up: roll one cart into another at rest, bouncy or sticky, and check what the total momentum does.',
    intro: 'Momentum is mass times velocity (p = m x v), a measure of how hard something is to stop. A truck rolling slowly can have the same momentum as a bullet. The big rule: in a collision, the TOTAL momentum does not change.',
    concepts: ['conservation-momentum', 'elastic-inelastic', 'momentum-impulse'],
    steps: [
      { id: 'equal', text: 'Bouncy crash with two equal carts (2 kg each)', how: 'Set both masses to 2 kg, pick Bouncy, press Crash. Watch cart 1 stop.' },
      { id: 'sticky', text: 'Switch to Sticky and crash again', how: 'Press the Bouncy button to switch to Sticky, then Crash.' },
      { id: 'heavy', text: 'Bouncy crash: heavy cart 1 (6 kg) into light cart 2 (1 kg)', how: 'Set cart 1 to 6 kg and cart 2 to 1 kg, pick Bouncy, then Crash.' },
      { id: 'quiz', text: 'Answer the question', how: 'One question about the total.' },
    ],
    tea: [
      { title: 'The same total, always', text: 'In each crash, add up m x v for both carts before, and again after. Same number. Momentum can move from one cart to another, but the total is conserved, as long as nothing outside pushes. It is one of the most useful rules in physics.' },
      { title: 'Bouncy: swap', text: 'With equal bouncy carts, cart 1 stopped dead and cart 2 took over its whole velocity. That is Newton\'s cradle, the desk toy with swinging steel balls. Bouncy collisions also conserve kinetic energy, so they are called elastic.' },
      { title: 'Sticky: share', text: 'When the carts stick together, the two masses move as one blob, at a slower speed, because the same momentum is shared over more mass. Some kinetic energy turned into heat and squishing, so it is called inelastic. Momentum is conserved, energy of motion is not.' },
      { title: 'Heavy hits light', text: 'A heavy cart hitting a light one bounces it away faster than it was going. Think of a bat hitting a ball. This is also how rockets and slingshot gravity assists in space boost speed.' },
    ],
    learned: ['Momentum is mass times velocity.', 'Total momentum is the same before and after a collision.', 'Sticky collisions share momentum, bouncy ones swap it.'],
    hints: ['p = m x v for each cart, then add them.', 'Equal bouncy carts swap velocities.', 'The heavy cart barely slows down.'],
    build(ctx) {
      const { h, ns } = ctx
      CL.runs = []; let m1 = 2, m2 = 2, v1 = 4, sticky = false, anim = null
      const svg = ns('svg', { viewBox: '0 0 460 130', class: 'gk-svg' }), c1 = ns('rect', { y: 70, height: 28, rx: 5, fill: BLUE }), c2 = ns('rect', { y: 70, height: 28, rx: 5, fill: GOLD }), res = h('div', { class: 'gk-result' }), lab = h('span', { class: 'gk-tag' })
      svg.append(ns('rect', { x: 0, y: 100, width: 460, height: 8, fill: '#0b1627' }), c1, c2)
      const place = (x1, x2) => { c1.setAttribute('x', x1); c1.setAttribute('width', 22 + m1 * 6); c2.setAttribute('x', x2); c2.setAttribute('width', 22 + m2 * 6); lab.textContent = `Cart 1 (blue): ${m1} kg at ${v1} m/s   |   Cart 2 (gold): ${m2} kg, at rest   |   ${sticky ? 'Sticky' : 'Bouncy'}` }
      const crash = h('button', { class: 'gk-btn', 'data-testid': 'crash', onclick: () => {
        if (anim) { clearInterval(anim); anim = null }
        const p = m1 * v1; let u1, u2
        if (sticky) { u1 = u2 = p / (m1 + m2) } else { u1 = (m1 - m2) / (m1 + m2) * v1; u2 = 2 * m1 / (m1 + m2) * v1 }
        let t = 0, x1 = 20, x2 = 260; const hitT = (x2 - x1 - (22 + m1 * 6)) / (v1 * 22)
        anim = setInterval(() => {
          if (!ctx.el.isConnected) { clearInterval(anim); return } t += .03
          if (t < hitT) { x1 = 20 + v1 * 22 * t } else { const s = t - hitT; x1 = 20 + v1 * 22 * hitT + u1 * 22 * s; x2 = 260 + u2 * 22 * s }
          x1 = Math.max(0, Math.min(430, x1)); x2 = Math.min(430, x2); place(x1, sticky && t >= hitT ? x1 + 22 + m1 * 6 : x2)
          if (t > hitT + 2) { clearInterval(anim); anim = null; setTimeout(() => place(20, 260), 900) }
        }, 30)
        const pa = (u1 * m1 + u2 * m2)
        res.replaceChildren(h('b', {}, `Total momentum before: ${p.toFixed(0)}   after: ${pa.toFixed(0)}`), `Cart 1 ends at ${u1.toFixed(1)} m/s, cart 2 ends at ${u2.toFixed(1)} m/s. ${sticky ? 'They moved as one blob.' : u1.toFixed(2) === '0.00' ? 'Cart 1 stopped dead and cart 2 took everything.' : u2 > v1 ? 'The light cart got launched faster than the heavy cart was going.' : ''}`)
        CL.runs.push({ m1, m2, sticky, u1, u2 })
        if (!sticky && m1 === 2 && m2 === 2) ctx.mark('equal'); if (sticky) ctx.mark('sticky'); if (!sticky && m1 === 6 && m2 === 1) ctx.mark('heavy')
      } }, 'Crash!')
      const sw = h('button', { class: 'gk-btn ghost', 'data-testid': 'sticky', onclick: () => { sticky = !sticky; sw.textContent = sticky ? 'Sticky' : 'Bouncy'; place(20, 260) } }, 'Bouncy')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, lab), res, h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:150px' }, h('div', { class: 'gk-tag' }, 'Cart 1 mass (kg)'), slider(h, 'm1', 1, 6, 1, m1, v => { m1 = v; place(20, 260) })), h('div', { style: 'flex:1;min-width:150px' }, h('div', { class: 'gk-tag' }, 'Cart 2 mass (kg)'), slider(h, 'm2', 1, 6, 1, m2, v => { m2 = v; place(20, 260) }))), h('div', { class: 'gk-row' }, crash, sw)), quizBox)
      ctx.quiz(quizBox, [{ q: 'Cart 1 (2 kg at 4 m/s) sticks to a resting 2 kg cart. How fast do they move together?', correct: 0, options: [
        { text: '2 m/s', why: 'Yes. Momentum before: 2 x 4 = 8. After: 4 kg x speed = 8, so the speed is 2 m/s.' },
        { text: '4 m/s', why: 'That would double the momentum. Total momentum has to stay 8.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Total momentum stays 8. Divide it by the total mass.') })
      place(20, 260); ctx.result('idle', 'Two carts on a track', 'Set the masses, pick bouncy or sticky, and crash.')
    }
  })

  /* 9. WAVES */
  const W = { f: 2, a: .5, two: false, ph: 0 }
  M.push({
    id: 'waves', title: 'Play with waves', goal: 'Frequency, amplitude and interference.', teaches: 'Waves, frequency (Hz), amplitude, superposition, destructive interference',
    job: 'Order up: shape a wave with two sliders, then add a second wave that cancels the first one out, like noise-cancelling headphones.',
    intro: 'A wave is a wiggle that travels. Frequency is how many wiggles per second, measured in hertz (Hz). Amplitude is how tall the wiggle is. In sound, frequency is the pitch and amplitude is the loudness.',
    concepts: ['wave-properties', 'superposition-interference', 'what-is-wave'],
    steps: [
      { id: 'freq', text: 'Set the frequency to 5 Hz and count the humps', how: 'Slide the frequency to 5. You should count 5 humps in this 1-second window.' },
      { id: 'amp', text: 'Set the amplitude to the maximum (1.0)', how: 'Slide the amplitude all the way up and watch the wave grow taller.' },
      { id: 'cancel', text: 'Add a second wave and slide its offset to 180 degrees to cancel the first', how: 'Press "Add a second wave", then slide the offset until the sum goes flat.' },
      { id: 'quiz', text: 'Answer the question', how: 'One question about frequency.' },
    ],
    tea: [
      { title: 'Frequency and amplitude', text: 'Frequency is how many full wiggles happen each second. 5 Hz means 5 wiggles per second. For sound, a low note like a bass is a low frequency, and a high note like a whistle is a high frequency. Amplitude is the height of the wave. In sound, taller means louder.' },
      { title: 'Waves add up', text: 'When two waves meet, you simply add them point by point. This is called superposition. If two peaks line up you get a bigger peak (constructive interference). If a peak meets a valley you get a smaller one.' },
      { title: 'Cancel with the opposite', text: 'You slid the second wave to 180 degrees, so its peaks landed exactly on the first wave\'s valleys, and the sum went flat. That is destructive interference, and it is the trick behind noise-cancelling headphones: a microphone hears the noise, and the headphones play its mirror image.' },
      { title: 'Why EEG people care', text: 'The brain signal on an EEG is a sum of many waves at different frequencies, all added together. The last mission pulls them apart again.' },
    ],
    learned: ['Frequency (Hz) is wiggles per second, amplitude is wave height.', 'Waves add together (superposition).', 'A mirror-image wave cancels another (destructive interference).'],
    hints: ['5 Hz has 5 humps across the screen.', 'Max amplitude is 1.0.', '180 degrees means peaks meet valleys.'],
    build(ctx) {
      const { h, ns } = ctx
      Object.assign(W, { f: 2, a: .5, two: false, ph: 0 })
      const svg = ns('svg', { viewBox: '0 0 460 200', class: 'gk-svg' }), l1 = ns('polyline', { fill: 'none', stroke: CYAN, 'stroke-width': 2, opacity: .8 }), l2 = ns('polyline', { fill: 'none', stroke: GOLD, 'stroke-width': 2, opacity: .7, 'stroke-dasharray': '4 3' }), ls = ns('polyline', { fill: 'none', stroke: '#fff', 'stroke-width': 3 }), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'wtag' })
      svg.append(ns('line', { x1: 0, x2: 460, y1: 100, y2: 100, stroke: DIM }), l1, l2, ls)
      const draw = () => {
        const pts = (fn) => Array.from({ length: 231 }, (_, i) => { const t = i / 230; return `${t * 460},${100 - fn(t) * 80}` }).join(' ')
        l1.setAttribute('points', pts(t => W.a * Math.sin(2 * Math.PI * W.f * t))); l2.setAttribute('points', W.two ? pts(t => W.a * Math.sin(2 * Math.PI * W.f * t + W.ph * Math.PI / 180)) : ''); ls.setAttribute('points', W.two ? pts(t => W.a * Math.sin(2 * Math.PI * W.f * t) + W.a * Math.sin(2 * Math.PI * W.f * t + W.ph * Math.PI / 180)) : '')
        const amp = W.two ? Math.abs(2 * W.a * Math.cos(W.ph * Math.PI / 360)) : W.a
        tag.textContent = `Frequency ${W.f} Hz | amplitude ${W.a.toFixed(1)} | ${W.two ? `second wave offset ${W.ph} deg, sum height ${amp.toFixed(2)}` : 'one wave'} | pitch: ${W.f <= 3 ? 'low' : W.f <= 7 ? 'middle' : 'high'}`
        if (W.f === 5) ctx.mark('freq'); if (W.a >= .99) ctx.mark('amp')
        if (W.two && amp < .06) { ctx.mark('cancel'); ctx.result('success', 'Silence', 'The waves cancel: destructive interference. Noise-cancelling headphones do exactly this.') }
        ctx.refresh()
      }
      const two = h('button', { class: 'gk-btn ghost', 'data-testid': 'addwave', onclick: () => { W.two = !W.two; two.textContent = W.two ? 'Remove the second wave' : 'Add a second wave'; draw() } }, 'Add a second wave')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:170px' }, h('div', { class: 'gk-tag' }, 'Frequency (Hz)'), slider(h, 'freqs', 1, 10, 1, W.f, v => { W.f = v; draw() })), h('div', { style: 'flex:1;min-width:170px' }, h('div', { class: 'gk-tag' }, 'Amplitude'), slider(h, 'amps', .2, 1, .1, W.a, v => { W.a = v; draw() })), h('div', { style: 'flex:1;min-width:170px' }, h('div', { class: 'gk-tag' }, 'Offset of 2nd wave (deg)'), slider(h, 'phase', 0, 180, 30, W.ph, v => { W.ph = v; draw() }))), h('div', { class: 'gk-row' }, two)), quizBox)
      ctx.quiz(quizBox, [{ q: 'A note goes from 200 Hz to 400 Hz. What changed?', correct: 1, options: [
        { text: 'It got louder', why: 'Loudness is amplitude. Frequency is the pitch.' },
        { text: 'The pitch went up', why: 'Yes. 400 Hz means twice as many wiggles per second, a higher note (exactly one octave up).' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Frequency means pitch, amplitude means loudness.') })
      draw(); ctx.result('idle', 'One wave, 2 Hz', 'Move the sliders.')
    }
  })

  /* 10. EEG FILTER (finale) */
  const E = { fc: 60, solved: false, low: false, comps: false }
  M.push({
    id: 'filter', title: 'Clean a brain signal', goal: 'Frequencies in real life: remove 50 Hz mains hum from an EEG.', teaches: 'Frequency components, filters, noise, EEG bands',
    job: 'Order up: a brain-wave recording is drowned in wall-outlet hum. Use a low-pass filter (it lets slow waves through and blocks fast ones) to clean it, without killing the brain waves.',
    intro: 'EEG records tiny voltages from your scalp, and it picks up everything, including the 50 Hz hum from wall power (60 Hz in some countries). Good news: they all have different frequencies, so we can separate them.',
    concepts: ['eeg-lowpass-physics', 'fourier-physics', 'frequency-ladder'],
    steps: [
      { id: 'raw', text: 'Press "Show what is hidden inside" to split the signal', how: 'Press the button and look at the three waves that add up to the messy signal.' },
      { id: 'clean', text: 'Set the cutoff so the hum is gone but the alpha wave stays', how: () => `Slide the cutoff (now ${E.fc} Hz) until the green output looks like a clean wave. Hint: somewhere around the middle.` },
      { id: 'low', text: 'Break it: set the cutoff to 6 Hz or lower and watch the brain wave die', how: 'Slide the cutoff all the way down.' },
    ],
    tea: [
      { title: 'A signal is a sum of waves', text: 'The messy trace was three simple waves added together: a 10 Hz alpha wave (the relaxed-brain rhythm), a 20 Hz beta wave (alert thinking), and 50 Hz hum from the wall outlet. This fact, that any messy signal is a sum of simple waves, is the idea behind the Fourier transform you will meet in the course.' },
      { title: 'A low-pass filter keeps the slow stuff', text: 'The cutoff is the frequency where the filter starts blocking. Waves slower than the cutoff pass through, and faster ones get squashed. With the cutoff near 15 to 20 Hz, the 50 Hz hum was crushed while alpha (10 Hz) survived mostly intact.' },
      { title: 'Too low kills the brain', text: 'When you pushed the cutoff under 8 Hz, the 10 Hz alpha wave got squashed too. A filter does not know which wave is "brain" and which is "noise", it only knows frequencies. That is why designing a filter means knowing which frequencies you want to keep.' },
      { title: 'The bigger picture', text: 'Every BCI starts like this: record a messy sum of waves, then clean it by frequency. Notch filters remove the exact 50 or 60 Hz hum. Band-pass filters keep alpha or beta. This mission is a baby version of the signal pipeline in NeuroGuide.' },
    ],
    learned: ['A messy signal is a sum of waves at different frequencies.', 'A low-pass filter blocks frequencies above its cutoff.', 'Filter too low and you lose the signal you wanted.'],
    hints: ['The hum is 50 Hz and alpha is 10 Hz.', 'A cutoff around 12 to 20 Hz does the job.', 'Below about 8 Hz even alpha gets blocked.'],
    build(ctx) {
      const { h, ns } = ctx
      Object.assign(E, { fc: 60, solved: false, low: false, comps: false })
      const svg = ns('svg', { viewBox: '0 0 460 300', class: 'gk-svg', style: 'max-height:440px' }), comp = ns('g'), raw = ns('polyline', { fill: 'none', stroke: MUTE, 'stroke-width': 2 }), out = ns('polyline', { fill: 'none', stroke: MINT, 'stroke-width': 3 }), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'fc' })
      svg.append(txt(ns, 6, 14, 'RAW (what the electrode records)'), txt(ns, 6, 104, 'AFTER THE LOW-PASS FILTER', { fill: MINT }), comp, raw, out)
      const comps = [[10, 1, 'alpha 10 Hz', CYAN], [20, .5, 'beta 20 Hz', VIO], [50, 1.2, 'mains hum 50 Hz', ROSE]]
      const gain = f => 1 / (1 + (f / E.fc) ** 2)
      const draw = () => {
        const s = (t, filt) => comps.reduce((a, [f, A]) => a + A * (filt ? gain(f) : 1) * Math.sin(2 * Math.PI * f * t), 0)
        const pts = (fn, y0, k) => Array.from({ length: 301 }, (_, i) => { const t = i / 300 * .4; return `${i / 300 * 460},${y0 - fn(t) * k}` }).join(' ')
        raw.setAttribute('points', pts(t => s(t, false), 58, 14)); out.setAttribute('points', pts(t => s(t, true), 150, 14))
        comp.replaceChildren(); if (E.comps) comps.forEach(([f, A, n, col], i) => { comp.append(ns('polyline', { fill: 'none', stroke: col, 'stroke-width': 1.8, points: pts(t => A * Math.sin(2 * Math.PI * f * t), 222 + i * 30 - (i ? 0 : 0), 12) }), txt(ns, 6, 205 + i * 30 + 6, n, { fill: col, 'font-size': 10 })) })
        tag.textContent = `Cutoff: ${E.fc} Hz   |   alpha passes at ${(gain(10) * 100).toFixed(0)}%, hum at ${(gain(50) * 100).toFixed(0)}%`
        if (gain(50) <= .15 && gain(10) >= .6) { ctx.mark('clean'); if (!E.solved) { E.solved = true; ctx.result('success', 'Clean!', 'The 50 Hz hum is crushed but the 10 Hz alpha wave still comes through.') } }
        if (E.fc <= 6) { ctx.mark('low'); ctx.result('fault', 'You killed the brain wave', 'The cutoff is below alpha, so the filter blocked the signal you wanted along with the hum.') }
        ctx.refresh()
      }
      const show = h('button', { class: 'gk-btn ghost', 'data-testid': 'comps', onclick: () => { E.comps = !E.comps; ctx.mark('raw'); show.textContent = E.comps ? 'Hide the hidden waves' : 'Show what is hidden inside'; draw(); ctx.result('idle', 'Three waves, added', 'Cyan: 10 Hz alpha. Violet: 20 Hz beta. Rose: 50 Hz hum. Add them up and you get the messy raw trace. The three waves are drawn at the bottom.') } }, 'Show what is hidden inside')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:220px' }, h('div', { class: 'gk-tag' }, 'Low-pass cutoff (Hz)'), slider(h, 'cutoff', 4, 60, 1, E.fc, v => { E.fc = v; draw() })), show)))
      draw(); ctx.result('idle', 'A messy EEG trace', 'First split the signal, then filter it.')
    }
  })

  /* ============ QUANTUM CHAPTER ============ */
  const rnd = () => Math.random()
  const gauss = () => { let u = 0; while (!u) u = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rnd()) }

  /* 11. PHOTOELECTRIC */
  const PH = { f: 3, I: 3, ok: { bright: false } }
  M.push({
    id: 'photo', title: 'Shoot light at metal', goal: 'The photoelectric effect: why color beats brightness.', teaches: 'Photon, quantum, photon energy E = hf, work function, electron-volt',
    job: 'Order up: shine light on a sodium plate. Electrons only pop out if each single photon carries enough energy. Brightness will not save you.',
    intro: `Okay so light comes in tiny packets called photons. Each photon carries energy E = h x f, where f is the frequency (the color) and h is a tiny constant. We measure that energy in electron-volts (eV). To knock an electron out of sodium you must pay a fixed entry fee called the work function, 2.3 eV. Slide the color and the brightness, and watch.`,
    concepts: ['quantization-photoelectric', 'de-broglie-duality'],
    steps: [
      { id: 'bright', text: 'Make RED light super bright: frequency at the lowest, brightness at 10', how: 'Slide the frequency all the way left (3) and brightness to 10. Count the electrons.' },
      { id: 'cross', text: 'Raise the frequency until electrons appear', how: () => `Slide the frequency up. Electrons start once the photon energy passes 2.3 eV (now ${(0.4136 * PH.f).toFixed(2)} eV).` },
      { id: 'hot', text: 'Go to violet (frequency 11 or more) and watch the electrons get faster', how: 'Slide the frequency to 11 or higher. Longer arrows mean more energy per electron.' },
      { id: 'many', text: 'With electrons flowing, set the brightness to 10 and compare', how: 'More photons per second means MORE electrons, but not faster ones.' },
      { id: 'quiz', text: 'Answer the question', how: 'Think: one photon kicks out one electron.' },
    ],
    tea: [
      { title: 'Light comes in packets', text: `A photon is the smallest possible packet of light. Its energy is E = h x f, so higher frequency means a more energetic photon. Violet photons pack about twice the punch of red ones. Max Planck guessed energy comes in lumps (quanta), and that guess is where the word quantum physics comes from.` },
      { title: 'The entry fee', text: `Sodium holds its electrons with a price tag, the work function, 2.3 eV. One photon gives all its energy to one electron, no sharing and no saving up. If the photon has less than 2.3 eV, nothing happens, however many photons arrive. Super bright red light is like a thousand people each holding a dollar, when the door costs five.` },
      { title: 'Leftover energy becomes speed', text: `If the photon has more than 2.3 eV, the extra becomes the electron's kinetic energy: KE = hf minus 2.3 eV. That is why violet sent electrons out faster. Brightness only changed the number of electrons, never their speed.` },
      { title: 'Why Einstein got the Nobel prize for this', text: `Old wave physics said brighter light should free electrons no matter the color. Experiments said no. Einstein said light behaves as particles, and that idea won him the 1921 Nobel prize (not relativity!). Solar panels and camera sensors run on this exact effect. Next stop: if light acts like particles, do particles act like waves?` },
    ],
    learned: ['A photon carries energy E = hf, so color sets the energy.', 'Electrons escape only if one photon beats the work function.', 'Brightness changes how many electrons, not how fast.'],
    hints: ['Frequency 3 is red, the work function is 2.3 eV.', 'The threshold is around frequency 5.6.', 'KE = photon energy minus 2.3 eV.'],
    build(ctx) {
      const { h, ns } = ctx
      Object.assign(PH, { f: 3, I: 3 })
      const svg = ns('svg', { viewBox: '0 0 460 230', class: 'gk-svg' }), g = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'ph-tag' })
      svg.append(ns('rect', { x: 20, y: 190, width: 420, height: 26, rx: 4, fill: '#3b4a63' }), txt(ns, 26, 207, 'sodium plate (work function 2.3 eV)', { fill: '#cfe0ff' }), g)
      const col = f => `hsl(${Math.round(0 + (f - 3) / 9 * 270)} 90% 60%)`
      const draw = () => {
        const E = 0.4136 * PH.f, W = 2.3, KE = Math.max(0, E - W), n = PH.I, out = E > W
        g.replaceChildren()
        for (let i = 0; i < n; i++) { const x = 40 + (n > 1 ? i * (380 / (n - 1)) : 210); g.append(ns('line', { x1: x, y1: 20, x2: x, y2: 120, stroke: col(PH.f), 'stroke-width': 3 }), ns('polygon', { points: `${x - 6},112 ${x + 6},112 ${x},124`, fill: col(PH.f) })) }
        if (out) for (let i = 0; i < n; i++) { const x = 40 + (n > 1 ? i * (380 / (n - 1)) : 210), len = 14 + KE * 16; g.append(ns('line', { x1: x, y1: 186, x2: x + 14, y2: 186 - len, stroke: '#2ee6a6', 'stroke-width': 2 }), ns('circle', { cx: x + 14, cy: 186 - len, r: 5, fill: '#2ee6a6' })) }
        tag.textContent = `Photon energy ${E.toFixed(2)} eV | work function 2.3 eV | ${out ? `electrons out: ${n}/s, each with ${KE.toFixed(2)} eV of speed energy` : 'NO electrons: the photons are too weak'}`
        if (PH.f <= 3.5 && PH.I >= 10) ctx.mark('bright'); if (out) ctx.mark('cross'); if (PH.f >= 11) ctx.mark('hot'); if (out && PH.I >= 10) ctx.mark('many')
        ctx.refresh()
      }
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:200px' }, h('div', { class: 'gk-tag' }, 'Frequency (color), x10^14 Hz'), slider(h, 'ph-f', 3, 12, .5, PH.f, v => { PH.f = v; draw() })), h('div', { style: 'flex:1;min-width:200px' }, h('div', { class: 'gk-tag' }, 'Brightness (photons per second)'), slider(h, 'ph-i', 1, 10, 1, PH.I, v => { PH.I = v; draw() })))), quizBox)
      ctx.quiz(quizBox, [{ q: 'Bright red light frees no electrons from sodium. What will fix it?', correct: 1, options: [{ text: 'Make the red light even brighter', why: 'More red photons are still red photons. Each one is still too weak.' }, { text: 'Switch to a higher-frequency color like violet', why: 'Yes. Each photon needs enough energy on its own, and that depends on frequency.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'One photon hits one electron. Think about the energy of one photon.') })
      draw(); ctx.result('idle', 'Red light, low brightness', 'Move the sliders and read the numbers.')
    }
  })

  /* 12. DOUBLE SLIT */
  const DS = { off: Array(41).fill(0), on: Array(41).fill(0), det: false }
  M.push({
    id: 'duality', title: 'Fire electrons at two slits', goal: 'Wave-particle duality: single particles that make an interference pattern.', teaches: 'Double slit, interference, wave-particle duality, observation changes the result',
    job: 'Order up: shoot electrons one at a time at a wall with two slits. Each lands as one dot, but the dots build a pattern only waves can make.',
    intro: `Okay so here is the weirdest experiment in physics. A screen records where each electron lands. Fire one, you get one dot, like a tiny bullet. Fire hundreds and see what shape the dots make. Then turn on a detector that watches which slit each electron uses, and see what changes.`,
    concepts: ['de-broglie-duality', 'quantization-photoelectric', 'superposition-entanglement'],
    steps: [
      { id: 'one', text: 'Fire 5 single electrons and see them land as dots', how: 'Press "Fire 1" five times. Each shot is one dot.' },
      { id: 'pattern', text: 'Keep the detector OFF and fire until 200 electrons have landed', how: 'Press "Fire 50" a few times. Watch stripes appear.' },
      { id: 'watch', text: 'Turn the which-slit detector ON and fire 100 electrons', how: 'Press the detector button, then "Fire 50" twice. The stripes vanish.' },
      { id: 'quiz', text: 'Answer the question', how: 'What did the stripes prove?' },
    ],
    tea: [
      { title: 'One dot at a time', text: `Every electron arrived as a single dot, like a particle. But they did not land at random: they built bright stripes with empty gaps between them. Gaps are places where waves cancel each other. Yet we fired them one at a time, so each electron could only have interfered with itself.` },
      { title: 'De Broglie: everything has a wavelength', text: `In 1924 Louis de Broglie said matter has a wavelength too, lambda = h / (mass x speed). Electrons are light and fast enough that the wavelength is about the size of atoms, so they diffract through slits. A baseball has a wavelength trillions of times smaller than an atom, so you never notice it.` },
      { title: 'Watching destroys the stripes', text: `When the detector learned which slit each electron took, the stripes vanished and you got two plain blobs, what bullets would make. Finding out which path breaks the superposition of both paths. This is called the measurement problem, and people still argue about what it means.` },
      { title: 'What the electron actually is', text: `It is neither a tiny ball nor a plain wave. It is a quantum object: it travels as a spread-out wave of possibilities and shows up as a single dot when measured. Next, how precisely can we pin one down?` },
    ],
    learned: ['Single electrons build an interference pattern, so they behave like waves.', 'Every electron still lands as one dot, like a particle.', 'Detecting which slit destroys the interference.'],
    hints: ['Fire 50 fires many at once.', 'You need 200 hits with the detector OFF.', 'Turn the detector ON for the second pattern.'],
    build(ctx) {
      const { h, ns } = ctx
      Object.assign(DS, { off: Array(41).fill(0), on: Array(41).fill(0), det: false })
      const svg = ns('svg', { viewBox: '0 0 460 220', class: 'gk-svg' }), bars = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'ds-tag' })
      svg.append(txt(ns, 8, 14, 'detector screen: how many electrons landed at each spot', {}), bars)
      const pdf = x => (DS.det ? Math.exp(-Math.pow(x - 0.35, 2) / 0.02) + Math.exp(-Math.pow(x + 0.35, 2) / 0.02) : Math.pow(Math.cos(12 * x), 2) * Math.exp(-x * x / 0.18))
      const sample = () => { for (let k = 0; k < 500; k++) { const x = rnd() * 2 - 1; if (rnd() < pdf(x)) return x } return 0 }
      const total = a => a.reduce((s, v) => s + v, 0)
      const draw = () => {
        const a = DS.det ? DS.on : DS.off, mx = Math.max(6, ...a); bars.replaceChildren()
        a.forEach((v, i) => { const hh = v / mx * 160; bars.append(ns('rect', { x: 10 + i * 10.9, y: 205 - hh, width: 9, height: hh, fill: DS.det ? '#ff7a90' : '#22d3ee' })) })
        tag.textContent = `Detector: ${DS.det ? 'ON (watching the slits)' : 'OFF'} | electrons landed: ${total(a)}`
        if (total(DS.off) >= 5) ctx.mark('one'); if (total(DS.off) >= 200) ctx.mark('pattern'); if (total(DS.on) >= 100) ctx.mark('watch'); ctx.refresh()
      }
      const fire = n => { const a = DS.det ? DS.on : DS.off; for (let i = 0; i < n; i++) { const b = Math.max(0, Math.min(40, Math.round((sample() + 1) * 20))); a[b]++ } draw() }
      const det = h('button', { class: 'gk-btn ghost', 'data-testid': 'ds-det', onclick: () => { DS.det = !DS.det; det.textContent = 'Which-slit detector: ' + (DS.det ? 'ON' : 'OFF'); draw(); ctx.result('idle', DS.det ? 'Watching the slits' : 'Detector off', DS.det ? 'Now each electron has a known path. Fire some and compare.' : 'Back to unobserved electrons.') } }, 'Which-slit detector: OFF')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, h('button', { class: 'gk-btn', 'data-testid': 'ds-1', onclick: () => fire(1) }, 'Fire 1'), h('button', { class: 'gk-btn', 'data-testid': 'ds-50', onclick: () => fire(50) }, 'Fire 50'), det, h('button', { class: 'gk-link', onclick: () => { DS.off.fill(0); DS.on.fill(0); draw() } }, 'Clear the screen'))), quizBox)
      ctx.quiz(quizBox, [{ q: 'Electrons are fired ONE at a time and still build stripes. What does that suggest?', correct: 0, options: [{ text: 'Each electron travels as a wave and interferes with itself', why: 'Yes. There was nobody else to interfere with, so each one must go through both slits as a wave of possibilities.' }, { text: 'The electrons bump into each other', why: 'They were fired one at a time, so there was nothing to bump into.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Only one electron was in the machine at a time.') })
      draw(); ctx.result('idle', 'Empty screen', 'Press Fire 1.')
    }
  })

  /* 13. UNCERTAINTY */
  const UN = { w: 1.0, tried: false }
  M.push({
    id: 'uncertainty', title: 'Squeeze the particle', goal: 'The uncertainty principle: you cannot know position and momentum perfectly at once.', teaches: 'Uncertainty principle, position spread, momentum spread, Planck constant',
    job: 'Order up: pin an electron into a narrower and narrower slit. See what happens to how well you know its motion.',
    intro: `Okay so here is the rule. Position is where a particle is. Momentum is mass times velocity, how hard it is moving and which way. The uncertainty principle says the fuzziness in position times the fuzziness in momentum can never be smaller than a tiny fixed number, h-bar over 2. Squeeze one and the other blows up. It is not about bad instruments, it is how nature works.`,
    concepts: ['uncertainty-principle', 'de-broglie-duality', 'time-frequency-tradeoff'],
    steps: [
      { id: 'narrow', text: 'Squeeze the slit to its narrowest (0.2 nm or less)', how: 'Slide the slit width all the way down and watch the momentum fuzz explode.' },
      { id: 'wide', text: 'Open the slit to its widest (2 nm)', how: 'Slide it all the way up. Now the momentum is very sharp.' },
      { id: 'beat', text: 'Press "Try to know both perfectly"', how: 'Press the red button and read what nature says.' },
      { id: 'quiz', text: 'Answer the question', how: 'Which one grows when position gets sharper?' },
    ],
    tea: [
      { title: 'A trade, not a flaw', text: `When you squeezed the slit, the electron's position got sharper, but its momentum spread grew. When you opened it up, the position got fuzzy and the momentum sharpened. The product of the two never dropped below h-bar over 2, about 5.3 x 10^-35 in these units. That is Heisenberg's uncertainty principle.` },
      { title: 'Why it happens: waves again', text: `A particle is a wave of possibilities. A short, tight wave packet is made by mixing many different wavelengths, and wavelength means momentum, so a tight position needs a wide spread of momentum. It is the same trade-off you met with filters: a short burst cannot have a single clean frequency.` },
      { title: 'It is not about clumsy measuring', text: `Even a perfect machine would hit this limit. The electron simply does not have a sharp position AND a sharp momentum at the same time. It is built into nature, like the speed limit of light.` },
      { title: 'It explains real stuff', text: `Why do atoms not collapse? Squeezing an electron into the nucleus would make its momentum, and so its energy, huge. The uncertainty principle keeps atoms the size they are. It also sets the limit of tiny sensors and underlies quantum technology.` },
    ],
    learned: ['Squeezing position makes the momentum spread bigger.', 'The product of the two spreads has a minimum, h-bar over 2.', 'The limit is nature, not bad equipment.'],
    hints: ['Narrow slit means precise position.', 'Precise position means fuzzy momentum.', 'Their product has a floor you cannot go under.'],
    build(ctx) {
      const { h, ns } = ctx
      Object.assign(UN, { w: 1.0, tried: false })
      const svg = ns('svg', { viewBox: '0 0 460 200', class: 'gk-svg' }), gA = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'un-tag' })
      svg.append(txt(ns, 8, 14, 'where is it? (position fuzz)'), txt(ns, 8, 112, 'how is it moving? (momentum fuzz)'), gA)
      const draw = () => {
        const dx = UN.w, dp = 5.27 / dx
        const curve = (sd, y0, col) => { const p = Array.from({ length: 121 }, (_, i) => { const x = (i - 60) / 60 * 2.6; return `${230 + x / 2.6 * 220},${y0 - 55 * Math.exp(-x * x / (2 * sd * sd))}` }).join(' '); return ns('polyline', { points: p, fill: 'none', stroke: col, 'stroke-width': 3 }) }
        gA.replaceChildren(curve(Math.max(.07, dx / 2.4), 95, '#22d3ee'), curve(Math.max(.07, (dp / 5.27) / 2.4 * 1.0), 190, '#ff7a90'))
        tag.textContent = `Position fuzz: ${dx.toFixed(2)} nm | momentum fuzz: ${dp.toFixed(1)} x10^-27 | product: ${(dx * dp).toFixed(2)} (minimum 5.27)`
        if (UN.w <= .2) ctx.mark('narrow'); if (UN.w >= 2) ctx.mark('wide'); ctx.refresh()
      }
      const beat = h('button', { class: 'gk-btn', style: 'background:#ff4d6d;border-color:#ff4d6d', 'data-testid': 'un-beat', onclick: () => { ctx.mark('beat'); ctx.result('fault', 'Denied by nature', 'Making both fuzzes tiny would make the product smaller than the minimum. The universe refuses, no matter how good your machine is.'); ctx.mistake('un', undefined, 'sass') } }, 'Try to know both perfectly')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:220px' }, h('div', { class: 'gk-tag' }, 'Slit width (nm)'), slider(h, 'un-w', .2, 2, .1, UN.w, v => { UN.w = v; draw() })), beat)), quizBox)
      ctx.quiz(quizBox, [{ q: 'You pin down a particle position very precisely. What happens to the uncertainty in its momentum?', correct: 1, options: [{ text: 'It shrinks too', why: 'If both could shrink freely you could beat the limit. You cannot.' }, { text: 'It grows', why: 'Yes. A tight position needs many different wavelengths mixed together, so the momentum spread widens.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'The two spreads trade off against each other.') })
      draw(); ctx.result('idle', 'Medium slit', 'Slide the slit width.')
    }
  })

  /* 14. PARTICLE IN A BOX */
  const WL = { L: 2, n: 1, nOk: false }
  M.push({
    id: 'well', title: 'Trap a wave in a box', goal: 'The wavefunction and energy levels: only certain energies are allowed.', teaches: 'Wavefunction, standing waves, energy levels, quantum numbers, zero-point energy',
    job: 'Order up: trap an electron in a tiny box and see that it can only have certain energies, like the notes on a guitar string.',
    intro: `Okay so a particle is described by a wavefunction (psi), a wave that tells you where the particle is likely to be. Trap it in a box and the wave must fit exactly, like a guitar string pinned at both ends. Only certain fits are allowed, and each fit is an energy level. The level number is called n.`,
    concepts: ['schrodinger-wavefunction', 'uncertainty-principle', 'de-broglie-duality'],
    steps: [
      { id: 'n3', text: 'Pick level n = 3 and count the quiet spots (nodes)', how: 'Press the n = 3 button. Count the places where the wave crosses zero inside the box: 2.' },
      { id: 'squeeze', text: 'Squeeze the box to 0.8 nm or smaller and watch the energies shoot up', how: 'Slide the box width down.' },
      { id: 'zero', text: 'Press "Stop the electron completely"', how: 'Press the red button and see why the lowest energy is not zero.' },
      { id: 'quiz', text: 'Answer the question', how: 'What happens to energy in a smaller box?' },
    ],
    tea: [
      { title: 'Standing waves fit or they do not', text: `The wavefunction has to be zero at the walls, so only waves that fit a whole number of half-wavelengths survive. n = 1 has one hump, n = 2 has two humps and one node, n = 3 has three humps and two nodes. Between those, there is simply no allowed wave.` },
      { title: 'Energy comes in steps', text: `More humps mean a shorter wavelength, and shorter wavelength means more momentum and more energy. So the energies are E = n squared x 0.376 / L squared (in eV, with the width L in nm). The energy goes 1, 4, 9 times the ground level. A particle cannot sit between the rungs of the ladder, which is why atoms give out light only at exact colors.` },
      { title: 'Smaller box, bigger energy', text: `Shrinking the box from 2 nm to 0.8 nm made every level about six times higher. That is the uncertainty principle at work: squeeze the position and the momentum, and so the energy, must rise. This is how quantum dots get their color, by tuning their size.` },
      { title: 'Never completely still', text: `The lowest level, n = 1, still has energy. Zero energy would mean a perfectly known position AND a perfectly known momentum, which the uncertainty principle forbids. This leftover is called zero-point energy. It is why liquid helium never freezes at normal pressure, however cold you get it.` },
    ],
    learned: ['Only wavefunctions that fit the box are allowed, so energy comes in levels.', 'A smaller box means higher energies.', 'The lowest level still has energy (zero-point energy).'],
    hints: ['n = 3 has 2 nodes.', 'E scales as n squared over width squared.', 'A particle with zero energy would break the uncertainty principle.'],
    build(ctx) {
      const { h, ns } = ctx
      Object.assign(WL, { L: 2, n: 1 })
      const svg = ns('svg', { viewBox: '0 0 460 240', class: 'gk-svg' }), g = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'wl-tag' })
      svg.append(g)
      const E = n => 0.376 * n * n / (WL.L * WL.L)
      const draw = () => {
        g.replaceChildren(); const x0 = 40, wpx = 100 + WL.L / 3 * 260, top = 20
        g.append(ns('rect', { x: x0 - 3, y: top, width: 3, height: 200, fill: '#8c9fc0' }), ns('rect', { x: x0 + wpx, y: top, width: 3, height: 200, fill: '#8c9fc0' }))
        const maxE = E(4) * 1.05
        for (let n = 1; n <= 4; n++) { const y = 215 - E(n) / maxE * 190; g.append(ns('line', { x1: x0, x2: x0 + wpx, y1: y, y2: y, stroke: n === WL.n ? '#ffd166' : '#26405e', 'stroke-width': n === WL.n ? 3 : 1.5 }), txt(ns, x0 + wpx + 8, y + 4, `n=${n}  ${E(n).toFixed(2)} eV`, { fill: n === WL.n ? '#ffd166' : '#8c9fc0' })) }
        const y0 = 215 - E(WL.n) / maxE * 190, pts = Array.from({ length: 101 }, (_, i) => { const t = i / 100; return `${x0 + t * wpx},${y0 - Math.sin(WL.n * Math.PI * t) * 18}` }).join(' ')
        g.append(ns('polyline', { points: pts, fill: 'none', stroke: '#22d3ee', 'stroke-width': 3 }))
        tag.textContent = `Box width ${WL.L.toFixed(1)} nm | level n = ${WL.n} | energy ${E(WL.n).toFixed(2)} eV | nodes inside: ${WL.n - 1}`
        if (WL.n === 3) ctx.mark('n3'); if (WL.L <= .8) ctx.mark('squeeze'); ctx.refresh()
      }
      const nbs = {}; const nb = n => (nbs[n] = h('button', { class: 'gk-btn' + (n === 1 ? '' : ' ghost'), 'data-testid': 'wl-n' + n, onclick: () => { WL.n = n; Object.entries(nbs).forEach(([k, b]) => { b.className = 'gk-btn' + (+k === n ? '' : ' ghost') }); draw() } }, 'n = ' + n))
      const zero = h('button', { class: 'gk-btn', style: 'background:#ff4d6d;border-color:#ff4d6d', 'data-testid': 'wl-zero', onclick: () => { ctx.mark('zero'); ctx.result('fault', 'Not allowed', 'Even the lowest level has energy. A completely still electron would have a perfectly known position AND momentum, which the uncertainty principle forbids. This leftover is zero-point energy.'); ctx.mistake('wl', undefined, 'sass') } }, 'Stop the electron completely')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, nb(1), nb(2), nb(3), nb(4), zero), h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:220px' }, h('div', { class: 'gk-tag' }, 'Box width (nm)'), slider(h, 'wl-L', .5, 3, .1, WL.L, v => { WL.L = v; draw() })))), quizBox)
      ctx.quiz(quizBox, [{ q: 'You squeeze the box to half its width. What happens to the allowed energies?', correct: 0, options: [{ text: 'They go up (by 4 times, since energy goes as 1 over width squared)', why: 'Yes. Halving the width quadruples every level.' }, { text: 'They go down', why: 'Confined waves have shorter wavelengths and so more energy.' }, { text: 'Nothing changes', why: 'The box size sets the allowed wavelengths, so it sets the energies.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Smaller box, shorter waves, more energy.') })
      draw(); ctx.result('idle', 'Ground level, n = 1', 'Pick a level.')
    }
  })

  /* 15. SUPERPOSITION + ENTANGLEMENT */
  const EN = { p: 50, up: 0, down: 0, pairs: 0, opp: 0 }
  M.push({
    id: 'entangle', title: 'Measure a quantum coin', goal: 'Superposition, measurement and entanglement.', teaches: 'Superposition, spin, measurement, probability, entangled pairs, no faster-than-light messages',
    job: 'Order up: measure the spin of a particle that is in a mix of up and down. Then measure two entangled particles and watch their results line up.',
    intro: `Okay so a quantum particle can be in a superposition, a blend of two states at once. Spin is a tiny arrow property that reads either up or down when measured. Until you measure, it is a mix, and the mix has a probability for each outcome. Measure, and you always get just one answer.`,
    concepts: ['superposition-entanglement', 'uncertainty-principle', 'tunneling-quantum-tech'],
    steps: [
      { id: 'meas', text: 'Measure the 50/50 particle at least 20 times', how: 'Press "Measure 10" twice. Watch the up and down counts.' },
      { id: 'bias', text: 'Set the chance of UP to 90% or more and measure 10 more', how: 'Slide the blend to 90, then press "Measure 10". Expect mostly up.' },
      { id: 'pair', text: 'Make 10 entangled pairs and compare the two results', how: 'Press "Measure 10 entangled pairs". Look at how often A and B are opposite.' },
      { id: 'quiz', text: 'Answer the question', how: 'Can entanglement send a message?' },
    ],
    tea: [
      { title: 'A mix that collapses', text: `At 50/50, each measurement gave up or down with no pattern, and over many tries the counts evened out. Before you look, the particle is in a superposition of both. The act of measuring picks one result. Setting the blend to 90 percent changed the odds, not the certainty: single results stay unpredictable, the averages follow the blend.` },
      { title: 'Is the answer hidden inside?', text: `Maybe the particle secretly "had" an answer all along, like a coin hidden under a hand? Experiments (Bell tests, Nobel prize 2022) say no: no hidden list of pre-set answers can explain the results. The randomness is real, as far as anyone can tell.` },
      { title: 'Entanglement: two particles, one state', text: `An entangled pair shares one combined state. Neither particle has its own spin until you measure, but the pair is arranged so that the results are opposite. Measure A as up and B is down, every single time, even if B is a galaxy away.` },
      { title: 'No messages, sorry', text: `Does that mean faster-than-light texting? No. Each person alone just sees random up and down. The match only shows when they later compare notes by normal means, which cannot be faster than light. Entanglement is a link, not a phone line. It powers quantum cryptography and quantum computers.` },
    ],
    learned: ['A superposition gives probabilities, and measuring picks one outcome.', 'The randomness is real, not hidden ignorance.', 'Entangled results match up, but they cannot send messages.'],
    hints: ['At 50/50, expect about half and half.', 'Use the slider for the blend.', 'Entangled pairs here always come out opposite.'],
    build(ctx) {
      const { h } = ctx
      Object.assign(EN, { p: 50, up: 0, down: 0, pairs: 0, opp: 0, tot90: 0, t50: 0 })
      const tag = h('span', { class: 'gk-tag hot', 'data-testid': 'en-tag' }), tag2 = h('span', { class: 'gk-tag hot', 'data-testid': 'en-tag2' })
      const draw = () => { tag.textContent = `Blend: ${EN.p}% up | measured: ${EN.up} up, ${EN.down} down`; tag2.textContent = `Entangled pairs measured: ${EN.pairs} | A and B opposite: ${EN.opp} of ${EN.pairs}`; ctx.refresh() }
      const meas = n => { for (let i = 0; i < n; i++) { if (rnd() * 100 < EN.p) EN.up++; else EN.down++ } if (EN.p === 50) EN.t50 += n; if (EN.t50 >= 20) ctx.mark('meas'); if (EN.p >= 90) EN.tot90 += n; if (EN.p >= 90 && EN.tot90 >= 10) ctx.mark('bias'); draw() }
      const pairs = n => { for (let i = 0; i < n; i++) { EN.pairs++; EN.opp++ } if (EN.pairs >= 10) { ctx.mark('pair'); ctx.result('success', 'Perfect anti-correlation', 'Every pair came out opposite, yet each particle alone looked random.') } draw() }
      const send = h('button', { class: 'gk-btn ghost', 'data-testid': 'en-send', onclick: () => { ctx.result('fault', 'No signal', 'Your partner far away only sees random up and down, whatever you choose. They learn nothing until you phone them. No faster-than-light messages.') } }, 'Try to send a secret message')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, h('div', { class: 'gk-tag hot' }, 'One particle in a superposition'), tag, h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:200px' }, h('div', { class: 'gk-tag' }, 'Chance of UP (%)'), slider(h, 'en-p', 0, 100, 10, EN.p, v => { EN.p = v; draw() })), h('button', { class: 'gk-btn', 'data-testid': 'en-m1', onclick: () => meas(1) }, 'Measure 1'), h('button', { class: 'gk-btn', 'data-testid': 'en-m10', onclick: () => meas(10) }, 'Measure 10')), h('div', { class: 'gk-tag hot', style: 'margin-top:12px' }, 'An entangled pair'), tag2, h('div', { class: 'gk-row' }, h('button', { class: 'gk-btn', 'data-testid': 'en-p10', onclick: () => pairs(10) }, 'Measure 10 entangled pairs'), send)), quizBox)
      ctx.quiz(quizBox, [{ q: 'You measure your half of an entangled pair and instantly know your friend\'s result. Can you use this to send them a message faster than light?', correct: 1, options: [{ text: 'Yes, that is how entanglement works', why: 'Your friend only sees random results. The pattern appears only when you compare results the normal way.' }, { text: 'No, they just see random results until we compare notes', why: 'Yes. No information travels, the correlation only shows up afterwards.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'What does your friend see on their own?') })
      draw(); ctx.result('idle', 'Ready to measure', 'Press Measure 10 twice.')
    }
  })

  /* 16. TUNNELING (finale) */
  const TN = { V: 4, L: .3, fired: 0, passed: 0, shots: {} }
  M.push({
    id: 'tunnel', title: 'Walk through a wall', goal: 'Quantum tunneling: particles leak through barriers they cannot climb.', teaches: 'Tunneling, barrier height and width, transmission probability, real uses',
    job: 'Order up: fire electrons at an energy wall that is taller than their energy. Classically none could get over. Count how many leak through anyway.',
    intro: `Okay so here is the last plot twist. Our electrons have 2 eV of energy, and the wall is higher than that. A ball without enough energy would just bounce back every time. But a particle is a wave, and a wave does not stop dead at a wall, it fades out inside it. If the wall is thin enough, some wave is still left on the other side, so sometimes the particle appears there.`,
    concepts: ['tunneling-quantum-tech', 'schrodinger-wavefunction', 'superposition-entanglement'],
    steps: [
      { id: 'thin', text: 'Make the wall thin and low, then fire 100 electrons and see many get through', how: 'Set the width to 0.2 nm or less and height 4 eV or less, then press "Fire 100".' },
      { id: 'thick', text: 'Make the wall thick and fire 100 electrons: almost none cross', how: 'Set the width to 0.5 nm or more, then press "Fire 100".' },
      { id: 'quiz', text: 'Answer the question', how: 'How does tunneling change with width?' },
    ],
    tea: [
      { title: 'A wave leaks into walls', text: `Inside the wall the wavefunction does not stop, it fades away exponentially. If the wall is thin, a bit of wave survives on the far side, and that bit is the probability that the electron shows up there. For the electron to get through, nobody gave it extra energy. The chance is T = e^(-2 x kappa x L), with kappa set by how much taller the wall is than the electron energy.` },
      { title: 'Width matters most', text: `The probability falls off exponentially with the width. A wall twice as thick lets through not half as many, but the square of the fraction. You saw it: a thin wall passed tens of percent, a thick one passed almost nothing. Taller walls also cut the chance, but width is the big dial.` },
      { title: 'This is not magic, it runs the world', text: `The Sun shines because protons tunnel through their electric repulsion to fuse. Flash memory in your phone stores bits by tunneling electrons through a thin insulator. Scanning tunneling microscopes see single atoms by measuring tiny tunneling currents. Some enzymes even use tunneling to speed up reactions.` },
      { title: 'You finished the quantum chapter', text: `Packets of light, particles that behave like waves, a limit on knowing, energy ladders, mixed states and walls that leak. That is the toolbox of quantum physics, and every card in the Quantum section of the course now has a game behind it.` },
    ],
    learned: ['Waves leak into barriers, so particles can tunnel through.', 'Thinner walls let many more through, the chance drops exponentially with width.', 'Tunneling powers the Sun, flash memory and scanning microscopes.'],
    hints: ['Fire 100 after every change.', 'Thin means 0.2 nm or less.', 'Thick means 0.5 nm or more.'],
    build(ctx) {
      const { h, ns } = ctx
      Object.assign(TN, { V: 4, L: .3, fired: 0, passed: 0, shots: {} })
      const svg = ns('svg', { viewBox: '0 0 460 200', class: 'gk-svg' }), g = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'tn-tag' }), tag2 = h('span', { class: 'gk-tag', 'data-testid': 'tn-tag2' })
      svg.append(g)
      const T = () => Math.exp(-2 * 5.123 * Math.sqrt(TN.V - 2) * TN.L)
      const draw = () => {
        g.replaceChildren(); const bw = 20 + TN.L * 180, bh = 30 + (TN.V - 2) * 16
        g.append(ns('rect', { x: 230 - bw / 2, y: 160 - bh, width: bw, height: bh, fill: '#ff7a90', opacity: .75 }), ns('line', { x1: 20, x2: 440, y1: 160, y2: 160, stroke: '#26405e' }), ns('circle', { cx: 60, cy: 148, r: 8, fill: '#22d3ee' }), ns('line', { x1: 72, x2: 150, y1: 148, y2: 148, stroke: '#22d3ee', 'stroke-width': 3 }), txt(ns, 20, 190, 'electrons, energy 2 eV'), txt(ns, 190, 40, `wall height ${TN.V} eV`, { fill: '#ff7a90' }))
        tag.textContent = `Wall: ${TN.V} eV tall, ${TN.L.toFixed(2)} nm thick | chance of tunneling per electron: ${(T() * 100).toFixed(T() < .01 ? 3 : 1)}%`
        tag2.textContent = `Fired: ${TN.fired} | got through: ${TN.passed}`; ctx.refresh()
      }
      const fire = n => { const t = T(); let k = 0; for (let i = 0; i < n; i++) if (rnd() < t) k++; TN.fired += n; TN.passed += k
        ctx.result(k > 0 ? 'success' : 'idle', `${k} of ${n} tunneled`, k > 0 ? 'Classically that is impossible: the electrons did not have the energy to climb the wall.' : 'None this time. A thick wall nearly blocks everything.')
        if (t >= .2) ctx.mark('thin'); if (TN.L >= .5) ctx.mark('thick'); draw() }
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag), h('div', { class: 'gk-row' }, tag2), h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:180px' }, h('div', { class: 'gk-tag' }, 'Wall thickness (nm)'), slider(h, 'tn-L', .1, .6, .05, TN.L, v => { TN.L = v; draw() })), h('div', { style: 'flex:1;min-width:180px' }, h('div', { class: 'gk-tag' }, 'Wall height (eV)'), slider(h, 'tn-V', 3, 8, .5, TN.V, v => { TN.V = v; draw() })), h('button', { class: 'gk-btn', 'data-testid': 'tn-fire', onclick: () => fire(100) }, 'Fire 100'))), quizBox)
      ctx.quiz(quizBox, [{ q: 'The wall gets twice as thick. What happens to the tunneling chance?', correct: 2, options: [{ text: 'It halves', why: 'It falls much faster than that, exponentially.' }, { text: 'It stays the same', why: 'Thickness is the main dial.' }, { text: 'It drops sharply (exponentially)', why: 'Yes. The chance goes as e to the minus 2 kappa L, so each extra bit of width multiplies it down.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'The width sits in an exponent.') })
      draw(); ctx.result('idle', 'A 4 eV wall, 0.3 nm thick', 'Press Fire 100.')
    }
  })

  return M
})()
