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
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, tag, lab), h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:180px' }, h('div', { class: 'gk-tag' }, 'Angle'), slider(h, 'angle', 10, 85, 5, ang, v => { ang = v; upd() })), h('div', { style: 'flex:1;min-width:180px' }, h('div', { class: 'gk-tag' }, 'Speed'), slider(h, 'speed', 10, 40, 5, spd, v => { spd = v; upd() })), fire)))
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

  return M
})()
