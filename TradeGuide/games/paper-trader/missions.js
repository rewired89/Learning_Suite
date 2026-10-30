/* PAPER TRADER: trading basics and risk missions for TradeGuide. All prices are simulated. Educational only, not financial advice.
   Gossip voice, no em dashes. */
const TRADE_MISSIONS = (() => {
  const M = []
  const GD = '#ffc233', RD = '#ff4d5e', GR = '#34d399', BL = '#60a5fa', DIM = '#4a3322', MUTE = '#b89f8c'
  const txt = (ns, x, y, s, a) => { const t = ns('text', { x, y, 'font-size': 11, fill: MUTE, ...(a || {}) }); t.textContent = s; return t }
  const slider = (h, id, min, max, step, val, onIn) => h('input', { type: 'range', min, max, step, value: val, class: 'gk-range', 'data-testid': id, oninput: e => onIn(+e.target.value) })
  const money = n => (n < 0 ? '-$' : '$') + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  const money0 = n => (n < 0 ? '-$' : '$') + Math.abs(Math.round(n)).toLocaleString('en-US')
  const rng = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 }
  const gauss = r => { let u = 0, v = 0; while (!u) u = r(); while (!v) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v) }

  /* 1. ORDERS */
  const PATH = [100, 99.85, 99.7, 99.55, 99.4, 99.6, 99.9, 100.2, 100.4, 100.1, 99.9, 100.3, 100.6, 100.3]
  const OR = { i: 0, shares: 0, avg: 0, cash: 10000, pend: null, spent: 0, done: {} }
  M.push({
    id: 'orders', title: 'Buy and sell (paper money)', goal: 'Bid, ask, the spread, market orders and limit orders.', teaches: 'Bid, ask, spread, market order, limit order, trading costs',
    job: 'Order up: use $10,000 of PAPER money (pretend, no real risk) to place your first orders, and discover the hidden cost of trading.',
    intro: 'Okay so a market is just people shouting prices at each other. Buyers shout a BID (what they will pay) and sellers shout an ASK (what they want). The gap between them is the spread. All prices here are simulated, and none of this is financial advice.',
    concepts: ['orders-bid-ask', 'costs-taxes-regulation', 'what-is-market'],
    steps: [
      { id: 'buy', text: 'Market-buy 10 shares', how: 'Press "Buy 10 (market)". A market order says "fill me now at whatever price is available".' },
      { id: 'sell', text: 'Sell them right away (market sell) and see what happened', how: 'Press "Sell all (market)". Compare your cash with the start.' },
      { id: 'limit', text: 'Place a limit buy below the price and wait for it to fill', how: () => `Set the limit slider to 99.60 or lower, press "Place limit buy", then press "Next tick" until it fills. Tick ${OR.i}.` },
      { id: 'quiz', text: 'Answer the question', how: 'One question about the spread.' },
    ],
    tea: [
      { title: 'Two prices, not one', text: 'A stock does not have ONE price. There is a bid, the highest price a buyer will pay right now, and an ask, the lowest price a seller will accept. If the bid is $99.90 and the ask is $100.10, the spread is $0.20. When you market-buy you pay the ask. When you market-sell you get the bid.' },
      { title: 'The round-trip tax', text: 'You bought 10 shares at $100.10 and sold them a second later at $99.90. The price did not move, but you lost $2.00. That is the spread, a cost that every trade pays. Add commissions, taxes and slippage and you see why overtrading drains accounts. Active trading has to beat these costs before it earns a dollar.' },
      { title: 'Market vs limit', text: 'A market order is fast but you take whatever price is there. A limit order says "I will buy only at $99.60 or better". It might never fill, but you control the price. You waited for the dip and got filled at your price. Trade-off: speed and certainty (market) vs price control (limit).' },
      { title: 'Paper trading', text: 'Practicing with pretend money is called paper trading. It is how you learn mechanics risk-free. But note that real money feels very different, which is why the later missions are about psychology. Educational only, not financial advice.' },
    ],
    learned: ['Buyers bid, sellers ask, and the gap is the spread.', 'Market orders fill now at the available price, limit orders wait for your price.', 'Every trade has a cost, so the round trip starts underwater.'],
    hints: ['Buy first, then sell.', 'A limit buy must be BELOW the current ask to wait.', 'Press Next tick to let time pass.'],
    build(ctx) {
      const { h } = ctx
      Object.assign(OR, { i: 0, shares: 0, avg: 0, cash: 10000, pend: null, done: {} })
      const px = () => PATH[Math.min(OR.i, PATH.length - 1)], bid = () => +(px() - .1).toFixed(2), ask = () => +(px() + .1).toFixed(2)
      const board = h('div', { class: 'gk-big', 'data-testid': 'board' }), pos = h('div', { class: 'gk-row' }), lim = h('span', { class: 'gk-tag' }, 'Limit: 99.60'); let limit = 99.6
      const draw = () => {
        board.textContent = `Bid ${bid().toFixed(2)}  |  Ask ${ask().toFixed(2)}  |  spread ${(ask() - bid()).toFixed(2)}`
        pos.replaceChildren(h('span', { class: 'gk-tag hot' }, `Cash ${money(OR.cash)}`), h('span', { class: 'gk-tag' }, `Shares ${OR.shares}`), OR.pend ? h('span', { class: 'gk-tag hot' }, `Pending: limit buy ${OR.pend.toFixed(2)}`) : null, h('span', { class: 'gk-tag' }, `Tick ${OR.i}`)); ctx.refresh()
      }
      const buy = h('button', { class: 'gk-btn', 'data-testid': 'buy', onclick: () => { OR.cash -= ask() * 10; OR.shares += 10; OR.avg = ask(); OR.spent = ask() * 10; ctx.mark('buy'); ctx.result('idle', `Bought 10 at ${ask().toFixed(2)}`, 'A market buy pays the ask, the higher price.'); draw() } }, 'Buy 10 (market)')
      const sell = h('button', { class: 'gk-btn ghost', 'data-testid': 'sell', onclick: () => { if (!OR.shares) { ctx.result('idle', 'Nothing to sell', 'Buy some shares first.'); return } const got = bid() * OR.shares, pnl = got - OR.avg * OR.shares; OR.cash += got; OR.shares = 0; ctx.mark('sell'); ctx.result(pnl < 0 ? 'fault' : 'idle', `Sold at ${bid().toFixed(2)}: ${money(pnl)}`, pnl < 0 ? 'You lost money even though the price did not move. That is the spread. Every round trip pays it.' : 'The price moved your way enough to cover the spread.'); draw() } }, 'Sell all (market)')
      const place = h('button', { class: 'gk-btn ghost', 'data-testid': 'place', onclick: () => { if (limit >= ask()) { ctx.mistake('limit-high', 'That limit is at or above the current ask, so it would fill instantly like a market order. Set it BELOW the ask to wait for a dip.'); return } OR.pend = limit; ctx.result('idle', `Limit buy placed at ${limit.toFixed(2)}`, 'It sits there until the ask drops to your price. Press Next tick.'); draw() } }, 'Place limit buy')
      const next = h('button', { class: 'gk-btn', 'data-testid': 'tick', onclick: () => { OR.i = Math.min(OR.i + 1, PATH.length - 1); if (OR.pend != null && ask() <= OR.pend + 1e-9) { OR.cash -= OR.pend * 10; OR.shares += 10; ctx.mark('limit'); ctx.result('success', `Filled at ${OR.pend.toFixed(2)}`, 'The price dipped to your limit, so your order executed at the price you chose, better than a market buy would have given.'); OR.pend = null } draw() } }, 'Next tick')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, board, pos, h('div', { class: 'gk-row' }, buy, sell), h('div', { class: 'gk-row' }, lim, h('div', { style: 'flex:1;min-width:160px' }, slider(h, 'limit', 98.5, 100, .1, limit, v => { limit = +v.toFixed(2); lim.textContent = 'Limit: ' + limit.toFixed(2) })), place, next)), quizBox)
      ctx.quiz(quizBox, [{ q: 'You buy and instantly sell with a market order and the price has not changed. Why are you down money?', correct: 1, options: [
        { text: 'The market is rigged against you', why: 'Not rigged, just built that way: sellers ask more than buyers bid.' },
        { text: 'You bought at the ask and sold at the bid, so you paid the spread', why: 'Yes. Every trade pays at least the spread, plus commissions and taxes in real life.' },
        { text: 'Paper money always loses', why: 'Paper money behaves like real money here. The spread is a real cost.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Think bid vs ask.') })
      draw(); ctx.result('idle', 'A quiet market', 'Press Buy 10 to place your first order.')
    }
  })

  /* 2. CANDLES */
  const CANDLES = [
    ['A', 100, 106, 99, 105], ['B', 105, 107, 103, 104], ['C', 104, 104.5, 95, 96], ['D', 96, 97, 90, 96.5], ['E', 96.5, 101, 96, 100.5],
  ]
  M.push({
    id: 'candles', title: 'Read a candle', goal: 'Candlesticks: open, high, low, close, body and wick.', teaches: 'Candlestick anatomy, open/high/low/close, wicks, rejection',
    job: 'Order up: five daily candles. Answer three questions by clicking the right candle, and learn to read what each one says.',
    intro: 'A candlestick is one day (or hour) of price squeezed into one little shape. It records four prices: where it OPENED, the HIGH, the LOW and where it CLOSED. The thick part is the body, the thin lines are wicks.',
    concepts: ['candlesticks', 'price-action', 'support-resistance'],
    steps: [
      { id: 'q1', text: 'Click the red candle with the biggest body (closed LOWER than it opened)', how: 'Red means the close is below the open. Look for the tallest red body.' },
      { id: 'q2', text: 'Click the candle with a long lower wick and a tiny body', how: 'A long thin line sticking out the bottom with a small blob on top, like a hammer.' },
      { id: 'q3', text: 'Click the green candle with the biggest body (closed HIGHER)', how: 'Green means the close is above the open. Tallest green body wins.' },
    ],
    tea: [
      { title: 'One shape, four prices', text: 'The body runs from the open to the close. If the close is higher than the open, the candle is green (buyers won the day). If lower, it is red (sellers won). The wicks, also called shadows, show how far the price stretched beyond the body, up to the high and down to the low.' },
      { title: 'Big red candle C', text: 'Candle C opened at 104 and closed at 96 with a big body and a huge range. Sellers dominated all day. That is what a panic or bad news day looks like on a chart.' },
      { title: 'The hammer D', text: 'Candle D dipped to 90 but buyers pushed it back up to close near 96.5. That long lower wick means "price tried to go lower and got rejected". Hammers after a drop can hint at a bounce. A hint is not a promise, though: candles describe what happened, they do not predict.' },
      { title: 'Honest limits', text: 'Candle patterns are popular but unreliable alone. Combine them with context like trend and support, and always use risk management. A pretty candle does not protect your money. Educational only, not financial advice.' },
    ],
    learned: ['A candle shows open, high, low and close.', 'Green closes above its open, red closes below.', 'Long wicks show price that got rejected.'],
    hints: ['Body = distance between open and close.', 'Wick = how far the price poked out.', 'Click a candle to see its numbers.'],
    build(ctx) {
      const { h, ns } = ctx
      const order = ['q1', 'q2', 'q3'], answer = { q1: 'C', q2: 'D', q3: 'A' }; let q = 0
      const svg = ns('svg', { viewBox: '0 0 460 240', class: 'gk-svg' }), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'qlabel' }, 'Question 1 of 3')
      const Y = v => 220 - (v - 88) * 11
      const info = id => { const k = CANDLES.find(c => c[0] === id); return `Candle ${id}: open ${k[1]}, high ${k[2]}, low ${k[3]}, close ${k[4]} (${k[4] >= k[1] ? 'green: closed higher' : 'red: closed lower'}, body ${Math.abs(k[4] - k[1]).toFixed(1)})` }
      CANDLES.forEach((k, i) => { const x = 50 + i * 80, up = k[4] >= k[1], col = up ? GR : RD, g = ns('g', { 'data-testid': 'c-' + k[0] }); g.style.cursor = 'pointer'
        g.append(ns('rect', { x: x - 30, y: 10, width: 60, height: 220, fill: 'transparent' }), ns('line', { x1: x, x2: x, y1: Y(k[2]), y2: Y(k[3]), stroke: col, 'stroke-width': 3 }), ns('rect', { x: x - 14, y: Y(Math.max(k[1], k[4])), width: 28, height: Math.max(3, Math.abs(Y(k[1]) - Y(k[4]))), fill: col }), txt(ns, x, 236, k[0], { 'text-anchor': 'middle', fill: '#fff' }))
        g.addEventListener('click', () => { if (q >= 3) { ctx.result('idle', 'Candle ' + k[0], info(k[0])); return }
          if (k[0] === answer[order[q]]) { ctx.mark(order[q]); ctx.result('success', 'Correct', info(k[0])); q++; tag.textContent = q < 3 ? `Question ${q + 1} of 3` : 'All three found!' } else ctx.mistake('cd-' + k[0], `Not that one. ${info(k[0])}`) })
        svg.append(g) })
      ctx.el.append(h('div', { class: 'gk-lab' }, tag, svg)); ctx.result('idle', 'Five candles', 'Click candles to read their numbers.')
    }
  })

  /* 3. TREND */
  const TREND = (() => { const pts = [[0, 98], [8, 106], [12, 95], [18, 108], [26, 112], [34, 95.2], [40, 110], [50, 118], [59, 122]], r = rng(7), a = []
    for (let t = 0; t <= 59; t++) { let k = 0; while (pts[k + 1][0] < t) k++; const [t0, p0] = pts[k], [t1, p1] = pts[k + 1]; const v = p0 + (p1 - p0) * (t - t0) / (t1 - t0); a.push(v + ((t === 12 || t === 34) ? 0 : (r() - .5) * 1.4)) } return a })()
  M.push({
    id: 'trend', title: 'Find the floor', goal: 'Trends, support and moving averages.', teaches: 'Trend, support, resistance, simple moving average',
    job: 'Order up: a 60-day price chart. Turn on a moving average, then draw a support line where the price bounced twice.',
    intro: 'Price charts are full of repeating shapes. Traders look for the general direction (the trend), a floor where price keeps bouncing (support) and a smoothed line (the moving average). None of them predict the future, they just describe the past.',
    concepts: ['support-resistance', 'moving-averages', 'market-structure-trends'],
    steps: [
      { id: 'ma', text: 'Turn on the 10-day moving average', how: 'Press "Show 10-day average". It is the average of the last 10 closes, so it smooths the noise.' },
      { id: 'sup', text: 'Click the chart to draw a support line where price bounced twice', how: 'Find the two low points that bounced upward. Click the chart at that height.' },
      { id: 'quiz', text: 'Answer the question', how: 'One question about support.' },
    ],
    tea: [
      { title: 'Moving average = smoothed price', text: 'The 10-day simple moving average (SMA) adds the last 10 closing prices and divides by 10, every day. It filters noise so the trend is easier to see. In an uptrend price tends to hang above it. It always lags behind though, because it is built from the past.' },
      { title: 'Support is a memory', text: 'Price dipped to about 95, bounced, rallied, dipped to 95 again and bounced again. That repeated bounce zone is support. Why does it happen? Buyers remember "that was a bargain last time" and place orders there. It is a crowd habit, not a law of nature.' },
      { title: 'Supports break', text: 'Support is not a guarantee. If price falls through, many traders have stops there, which can speed the drop. Traders often set a stop-loss just BELOW support, so if the idea is wrong they are out with a small loss. You will do that in the risk missions.' },
      { title: 'Reality check', text: 'Levels and averages are tools for planning, not crystal balls. Plenty of traders use the same chart and lose. Educational only, not financial advice.' },
    ],
    learned: ['A moving average smooths prices and shows the trend.', 'Support is a price zone where it bounced before.', 'Lines describe the past, they do not predict.'],
    hints: ['The lows are near 95.', 'Click at the height of the lows, anywhere along the chart.', 'Two bounces make a level more meaningful.'],
    build(ctx) {
      const { h, ns } = ctx
      const svg = ns('svg', { viewBox: '0 0 460 240', class: 'gk-svg', 'data-testid': 'chart' }), line = ns('polyline', { fill: 'none', stroke: '#fff', 'stroke-width': 2 }), ma = ns('polyline', { fill: 'none', stroke: GD, 'stroke-width': 2.5, style: 'display:none' }), hl = ns('line', { x1: 0, x2: 460, stroke: GR, 'stroke-width': 2, 'stroke-dasharray': '6 4', style: 'display:none' })
      const X = i => 10 + i * 7.4, Y = v => 220 - (v - 88) * 5.8, price = y => 88 + (220 - y) / 5.8
      for (let p = 90; p <= 125; p += 5) svg.append(ns('line', { x1: 0, x2: 460, y1: Y(p), y2: Y(p), stroke: '#2a1b10' }), txt(ns, 4, Y(p) - 2, p, { 'font-size': 9 }))
      line.setAttribute('points', TREND.map((v, i) => `${X(i)},${Y(v)}`).join(' ')); ma.setAttribute('points', TREND.map((v, i) => i < 9 ? null : `${X(i)},${Y(TREND.slice(i - 9, i + 1).reduce((a, b) => a + b) / 10)}`).filter(Boolean).join(' '))
      svg.append(line, ma, hl)
      svg.addEventListener('click', e => { const r = svg.getBoundingClientRect(), y = (e.clientY - r.top) / r.height * 240, p = price(y)
        hl.setAttribute('y1', y); hl.setAttribute('y2', y); hl.style.display = ''
        if (Math.abs(p - 95.1) <= 1.6) { ctx.mark('sup'); ctx.result('success', `Support near ${p.toFixed(1)}`, 'Price bounced up from this zone twice (around day 12 and day 34). That repeated bounce is what makes it support.') }
        else ctx.result('fault', `You drew at ${p.toFixed(1)}`, p > 97 ? 'Price slices straight through that level without a clean bounce. Look lower, where it turned up twice.' : 'Price never even visited that low. Look for the dips that bounced up.') })
      const btn = h('button', { class: 'gk-btn ghost', 'data-testid': 'ma', onclick: () => { const on = ma.style.display === 'none'; ma.style.display = on ? '' : 'none'; btn.textContent = on ? 'Hide 10-day average' : 'Show 10-day average'; if (on) { ctx.mark('ma'); ctx.result('success', 'Moving average on', 'The gold line is the average of the last 10 closes. Price mostly sits above it in this uptrend. It lags, but it smooths the noise.') } } }, 'Show 10-day average')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, btn, h('span', { class: 'gk-tag' }, 'Click the chart to draw a horizontal line'))), quizBox)
      ctx.quiz(quizBox, [{ q: 'What is a support level?', correct: 0, options: [
        { text: 'A price zone where buyers stepped in and price bounced before', why: 'Yes. It is a zone with a history of buying interest. It can still break.' },
        { text: 'A price that is guaranteed never to break', why: 'There are no guarantees in markets. Supports break all the time.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Remember the two bounces you saw.') })
      ctx.result('idle', 'A 60-day chart', 'Turn on the moving average first.')
    }
  })

  /* 4. SIZE */
  const SZ = { risk: 2, stop: 48, streakDone: false }
  M.push({
    id: 'size', title: 'How big a bet?', goal: 'Position sizing: risk a small fixed percent per trade.', teaches: 'Position sizing, stop-loss, risk per trade, losing streaks',
    job: 'Order up: you have a $10,000 paper account. Work out how many shares to buy so a loss stays small, then see why small matters.',
    intro: 'The most important question in trading is not "what do I buy?", it is "how much can I lose if I am wrong?". You decide that BEFORE you enter, with a stop-loss (an order that sells automatically if price falls to your exit level).',
    concepts: ['position-sizing', 'stops-reward-risk', 'drawdown-math'],
    steps: [
      { id: 'calc', text: 'Risk 1% of the account on a trade: entry $50, stop $48', how: () => `Set the risk slider to 1 and the stop to 48. Shares now: ${szShares()}.` },
      { id: 'stop', text: 'Press "Stop gets hit" and see your loss', how: 'Take the trade and let the stop trigger. Check how much you lose.' },
      { id: 'bust', text: 'Break it: set risk to 25% or more and run "5 losses in a row"', how: 'Slide risk up to 25 or more, then press the losing-streak button.' },
      { id: 'quiz', text: 'Answer the question', how: 'One question about the stop distance.' },
    ],
    tea: [
      { title: 'The sizing formula', text: 'Shares = (account x risk %) divided by (entry - stop). With $10,000 and 1% risk you can lose $100. The stop is $2 below the entry, so $100 / $2 = 50 shares. Your stop being hit costs exactly $100, no matter how big the position looks. You chose your loss first.' },
      { title: 'Why small risk', text: 'Every trader has losing streaks. At 1% risk, 5 losses in a row cost about 5% of the account, you shrug and continue. At 25% risk, 5 losses cost about 76%. You are almost out of the game. Small risk keeps you alive long enough for any edge to matter.' },
      { title: 'A wider stop means fewer shares', text: 'If your stop is further away, the risk per share is bigger, so for the same $100 risk you buy fewer shares. Risk is set by the dollars you can lose, not by how confident you feel. Confidence is not a risk plan.' },
      { title: 'Rule of thumb', text: 'Many professionals risk 0.5 to 2 percent per trade. Not because 1% is magic, but because it survives the inevitable bad streaks. Educational only, not financial advice.' },
    ],
    learned: ['Shares = dollars at risk / risk per share.', 'A stop-loss caps the loss at the amount you chose in advance.', 'Big bets turn losing streaks into disasters.'],
    hints: ['1% of 10,000 is 100 dollars.', 'Entry minus stop is the risk per share.', 'Streak: balance x (1 - risk)^5.'],
    build(ctx) {
      const { h } = ctx
      Object.assign(SZ, { risk: 2, stop: 48 })
      const info = h('div', { class: 'gk-big', 'data-testid': 'sizeinfo' }), lab = h('div', { class: 'gk-row' })
      const draw = () => {
        const rps = 50 - SZ.stop, dollars = 10000 * SZ.risk / 100, sh = szShares()
        info.textContent = `${sh} shares`; lab.replaceChildren(h('span', { class: 'gk-tag hot' }, `Risk ${SZ.risk}% = ${money0(dollars)}`), h('span', { class: 'gk-tag' }, `Entry $50, stop $${SZ.stop} = $${rps} risk per share`), h('span', { class: 'gk-tag' }, `${money0(dollars)} / $${rps} = ${sh} shares (position ${money0(sh * 50)})`))
        if (SZ.risk === 1 && SZ.stop === 48 && sh === 50) { ctx.mark('calc') } ctx.refresh()
      }
      const stopBtn = h('button', { class: 'gk-btn', 'data-testid': 'stophit', onclick: () => { const sh = szShares(), loss = sh * (50 - SZ.stop); ctx.mark('stop'); ctx.result('success', `Stopped out: ${money(-loss)}`, `The stop capped the loss at about ${(loss / 100).toFixed(1)}% of the account (the amount you decided in advance).`) } }, 'Stop gets hit')
      const streak = h('button', { class: 'gk-btn ghost', 'data-testid': 'streak', onclick: () => { const bal = 10000 * Math.pow(1 - SZ.risk / 100, 5); const dd = (1 - bal / 10000) * 100; ctx.result(dd > 40 ? 'fault' : 'idle', `After 5 losses in a row: ${money0(bal)} (-${dd.toFixed(0)}%)`, dd > 40 ? 'Brutal. At this bet size a normal bad streak nearly ends the account, and you need a huge gain to recover.' : 'Bruised but alive. You are still in the game and can keep trading.'); if (SZ.risk >= 25) { ctx.mark('bust'); ctx.mistake('bigbets', 'See how fast big bets destroy an account? A normal losing streak does the rest.', 'sass') } } }, '5 losses in a row')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, info, lab, h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:190px' }, h('div', { class: 'gk-tag' }, 'Risk per trade (%)'), slider(h, 'risk', .5, 50, .5, SZ.risk, v => { SZ.risk = v; draw() })), h('div', { style: 'flex:1;min-width:190px' }, h('div', { class: 'gk-tag' }, 'Stop price'), slider(h, 'stop', 44, 49, 1, SZ.stop, v => { SZ.stop = v; draw() }))), h('div', { class: 'gk-row' }, stopBtn, streak)), quizBox)
      ctx.quiz(quizBox, [{ q: 'You move your stop further from your entry but still risk 1% of the account. What happens to your share count?', correct: 1, options: [
        { text: 'It goes up', why: 'A wider stop means more risk per share, so you can afford fewer shares for the same dollar risk.' },
        { text: 'It goes down', why: 'Yes. Same dollars at risk, bigger risk per share, fewer shares.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Shares = dollars at risk divided by risk per share.') })
      draw(); ctx.result('idle', 'Account $10,000 (paper)', 'Set risk to 1% and the stop to 48.')
    }
  })
  function szShares() { const rps = 50 - SZ.stop; return rps > 0 ? Math.floor(10000 * SZ.risk / 100 / rps) : 0 }

  /* 5. R:R + EXPECTANCY */
  M.push({
    id: 'rr', title: 'Win rate is not enough', goal: 'Reward-to-risk and expectancy: what a trade is worth on average.', teaches: 'Win rate, reward-to-risk (R), expectancy, edge',
    job: 'Order up: tune a win rate and a reward-to-risk ratio, and discover why a 65% win rate can still lose money.',
    intro: 'Two numbers decide whether a strategy makes money: how often you win (win rate) and how much you win versus how much you lose (reward-to-risk). Risk 1 unit (called 1R), and the reward is some multiple of it.',
    concepts: ['expectancy', 'stops-reward-risk', 'law-of-large-numbers'],
    steps: [
      { id: 'pos', text: 'Find a low win rate (45% or less) that still makes money', how: 'Try 40% wins with a reward of 3R. Watch the expectancy.' },
      { id: 'neg', text: 'Find a high win rate (65% or more) that LOSES money', how: 'Try 65% wins with a reward of 0.5R.' },
      { id: 'run', text: 'Press "Simulate 100 trades"', how: 'See three possible paths for your settings. Luck is big in the short run.' },
      { id: 'quiz', text: 'Answer the question', how: 'One expectancy question.' },
    ],
    tea: [
      { title: 'Expectancy: the average trade', text: 'Expectancy = win rate x reward - loss rate x 1. At 40% wins and a 3R reward it is 0.4 x 3 - 0.6 = +0.6R per trade. You lose most trades yet make money overall, because the winners are big. That is how many trend-following traders survive.' },
      { title: 'The trap of winning often', text: 'At 65% wins but only 0.5R reward: 0.65 x 0.5 - 0.35 = -0.03R, a slow bleed even though you win two trades out of three. Small frequent wins and the occasional big loss is the classic recipe for blowing up. Feeling right is not the same as making money.' },
      { title: 'Luck dominates short runs', text: 'The three curves with identical settings ended in different places. Over 100 trades, randomness is huge. A strategy with a real edge can look terrible for a while, and a worthless strategy can look great, which is why you need many trades and honest testing (the backtest mission).' },
      { title: 'Costs eat edge', text: 'Spread, commissions and slippage reduce each trade. A small edge can vanish after costs. Educational only, not financial advice.' },
    ],
    learned: ['Expectancy = win rate x reward - loss rate x risk.', 'A low win rate can profit if winners are much bigger than losers.', 'Short runs are dominated by luck.'],
    hints: ['Use the sliders and read the expectancy number.', '40% wins with 3R is positive.', '65% wins with 0.5R is not.'],
    build(ctx) {
      const { h, ns } = ctx
      let w = 50, rr = 1
      const svg = ns('svg', { viewBox: '0 0 460 200', class: 'gk-svg' }), tag = h('div', { class: 'gk-big', 'data-testid': 'exp' }), lab = h('span', { class: 'gk-tag' })
      const E = () => w / 100 * rr - (1 - w / 100)
      const draw = () => { const e = E(); tag.textContent = `Expectancy: ${e >= 0 ? '+' : ''}${e.toFixed(2)} R per trade`; tag.style.color = e > 0 ? GR : e < 0 ? RD : ''; lab.textContent = `Win rate ${w}%  |  reward ${rr}R, loss 1R  |  ${e > 0.001 ? 'POSITIVE edge' : e < -0.001 ? 'NEGATIVE edge' : 'breakeven'}`; ctx.refresh() }
      const check = () => { const e = E(); if (w <= 45 && e > 0.05) { ctx.mark('pos'); ctx.result('success', 'Lose often, still profit', `At ${w}% wins you lose most trades, but winners of ${rr}R make the average positive (${e.toFixed(2)}R).`) } if (w >= 65 && e < 0) { ctx.mark('neg'); ctx.result('fault', 'Winning a lot, losing money', `${w}% of trades win, but the wins are too small: the average trade is ${e.toFixed(2)}R.`) } }
      const sim = h('button', { class: 'gk-btn', 'data-testid': 'sim', onclick: () => { svg.replaceChildren(ns('line', { x1: 0, x2: 460, y1: 100, y2: 100, stroke: DIM }), txt(ns, 4, 96, 'start')); const cols = [GD, BL, RD]; let ends = []
        for (let k = 0; k < 3; k++) { let eq = 0; const pts = [`0,100`]; for (let i = 1; i <= 100; i++) { eq += Math.random() < w / 100 ? rr : -1; pts.push(`${i * 4.6},${100 - Math.max(-95, Math.min(95, eq * 3))}`) } ends.push(eq); svg.append(ns('polyline', { fill: 'none', stroke: cols[k], 'stroke-width': 2, points: pts.join(' ') })) }
        ctx.mark('run'); ctx.result('idle', `Three paths ended at ${ends.map(e => (e >= 0 ? '+' : '') + e.toFixed(0) + 'R').join(', ')}`, 'Same settings, different outcomes. Luck is big over 100 trades.') } }, 'Simulate 100 trades')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, tag, h('div', { class: 'gk-row' }, lab), svg, h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:190px' }, h('div', { class: 'gk-tag' }, 'Win rate (%)'), slider(h, 'win', 20, 80, 5, w, v => { w = v; draw(); check() })), h('div', { style: 'flex:1;min-width:190px' }, h('div', { class: 'gk-tag' }, 'Reward (R multiples)'), slider(h, 'rr', .5, 4, .5, rr, v => { rr = v; draw(); check() }))), h('div', { class: 'gk-row' }, sim)), quizBox)
      ctx.quiz(quizBox, [{ q: 'A strategy wins 30% of trades but each winner is 4R and each loser is 1R. Is it profitable on average?', correct: 0, options: [
        { text: 'Yes: 0.3 x 4 - 0.7 = +0.5R per trade', why: 'Right. Big winners can pay for many small losers.' },
        { text: 'No, you lose most trades', why: 'Losing most trades is fine if the winners are big enough. Do the expectancy math.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Compute win rate x reward minus loss rate x 1.') })
      draw(); ctx.result('idle', 'A coin-flip strategy', 'Move the sliders and watch the expectancy.')
    }
  })

  /* 6. DRAWDOWN */
  M.push({
    id: 'dd', title: 'The comeback math', goal: 'Drawdown: why a big loss needs an even bigger gain to recover.', teaches: 'Drawdown, recovery math, asymmetry of losses',
    job: 'Order up: slide a loss up and read how much gain you need just to get back to even.',
    intro: 'Losses and gains are not symmetrical. Lose 50% and you do NOT need +50% to get back. Let us see the numbers.',
    concepts: ['drawdown-math', 'portfolio-risk', 'position-sizing'],
    steps: [
      { id: 'fifty', text: 'Set the loss to 50%', how: 'Slide to 50 and read the gain needed.' },
      { id: 'ninety', text: 'Set the loss to 90%', how: 'Slide to 90. Read the number twice.' },
      { id: 'quiz', text: 'Answer the question', how: 'One recovery question.' },
    ],
    tea: [
      { title: 'The formula', text: 'Gain needed = loss / (100 - loss). Lose 50% of $10,000 and you have $5,000. To get back to $10,000 you need to DOUBLE it, a 100% gain, double the size of the loss. Lose 90% and you need +900%.' },
      { title: 'Why it is lopsided', text: 'Because after a loss you have less money to grow from. The deeper the hole, the harder the climb, and it accelerates. A 10% loss needs 11.1%, a 20% loss needs 25%, a 33% loss needs 50%.' },
      { title: 'The first rule', text: 'This is why professionals obsess over not losing big, not over winning big. Protect the downside and the upside takes care of itself. It is also why the position sizing mission mattered: small risk keeps drawdowns shallow.' },
      { title: 'A reality check', text: 'Real drawdowns also destroy confidence, not just money. Many people quit after a deep one. Educational only, not financial advice.' },
    ],
    learned: ['Gain needed = loss / (100 - loss).', 'A 50% loss needs +100% to recover.', 'Protecting the downside is the priority.'],
    hints: ['A 50% loss needs a 100% gain.', 'Try 20% and 33% too.', 'The curve gets steep fast.'],
    build(ctx) {
      const { h } = ctx
      let loss = 10
      const big = h('div', { class: 'gk-big', 'data-testid': 'dd' }), bars = h('div'), bar = (lab, pct, col) => h('div', {}, h('div', { class: 'gk-tag' }, lab), h('div', { class: 'gk-progress', style: 'flex:none;width:100%;height:14px;margin:4px 0 10px' }, h('i', { style: `width:${Math.min(100, pct / 10)}%;background:${col}` })))
      const draw = () => { const g = loss / (100 - loss) * 100; big.textContent = `Lose ${loss}%  ->  need +${g.toFixed(1)}% to get back`; bars.replaceChildren(bar(`Your loss: ${loss}%`, loss * 10, RD), bar(`Gain needed: ${g.toFixed(1)}%`, g, GD)); ctx.refresh()
        if (loss === 50) { ctx.mark('fifty'); ctx.result('success', '50% loss needs +100%', 'You must double what is left just to break even.') } if (loss === 90) { ctx.mark('ninety'); ctx.result('fault', '90% loss needs +900%', 'Ten times your remaining money. Almost nobody climbs back from here.') } }
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, big, bars, slider(h, 'loss', 5, 95, 5, loss, v => { loss = v; draw() })), quizBox)
      ctx.quiz(quizBox, [{ q: 'You lose 20%. What gain do you need to get back to even?', correct: 1, options: [
        { text: '20%', why: 'After losing 20% you have 80. Gaining 20% of 80 is only 96.' },
        { text: '25%', why: 'Yes. 80 x 1.25 = 100. Always loss / (100 - loss).' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'You have less money after a loss, so the percentage is bigger.') })
      draw(); ctx.result('idle', 'A small 10% loss', 'Slide the loss up.')
    }
  })

  /* 7. LEVERAGE */
  M.push({
    id: 'lev', title: 'Borrowed courage', goal: 'Leverage and margin calls: how borrowing magnifies both gains and losses.', teaches: 'Leverage, margin, liquidation, magnified losses',
    job: 'Order up: a $1,000 paper account and a broker offering to lend you more. Watch what leverage does to a normal price move.',
    intro: 'Leverage means trading with borrowed money. 10x leverage controls $10,000 of stock with $1,000 of your own. Your gains and losses are multiplied by 10. Brokers will force-close your position if your equity gets too low (a margin call).',
    concepts: ['leverage-margin-calls', 'short-margin-leverage', 'portfolio-risk'],
    steps: [
      { id: 'safe', text: 'Try 2x leverage and a 10% price drop', how: 'Set leverage 2 and the price move to -10.' },
      { id: 'wipe', text: 'Try 10x leverage and a 10% price drop', how: 'Set leverage 10 and the price move to -10.' },
      { id: 'lure', text: 'Try 10x leverage and a 10% price RISE', how: 'Set leverage 10 and the move to +10. See why people are tempted.' },
      { id: 'quiz', text: 'Answer the question', how: 'One question about why brokers close positions.' },
    ],
    tea: [
      { title: 'Multiply everything', text: 'At 2x, a 10% drop costs you 20% of your own money. At 10x, the same 10% drop costs 100%: the account is wiped out. Ordinary market moves of 10% happen all the time, so high leverage turns normal volatility into catastrophe.' },
      { title: 'The lure', text: 'At 10x a 10% RISE doubles your money. That is the temptation: a small account becoming big quickly. But for every winner like that there is a loss that takes the account to zero. Same coin, two sides.' },
      { title: 'Margin calls', text: 'Before your equity hits zero, the broker closes your position automatically (liquidation) so they do not lose THEIR money. You often get closed at the worst moment, right at the bottom. A margin call is the market telling you that you used too much leverage.' },
      { title: 'Rule of thumb', text: 'Beginners should usually avoid leverage entirely until they can trade a small account consistently. Educational only, not financial advice.' },
    ],
    learned: ['Leverage multiplies both gains and losses.', 'High leverage turns normal moves into account-ending ones.', 'Brokers liquidate you before your equity hits zero.'],
    hints: ['Equity = 1000 + position x price move.', 'Position = leverage x 1000.', '10x with -10% leaves nothing.'],
    build(ctx) {
      const { h } = ctx
      let lev = 1, mv = 0
      const big = h('div', { class: 'gk-big', 'data-testid': 'eq' }), lab = h('div', { class: 'gk-row' }), bar = h('div', { class: 'gk-progress', style: 'flex:none;width:100%;height:16px;margin:8px 0' }, h('i'))
      const draw = () => { const pos = lev * 1000, pnl = pos * mv / 100; let eq = 1000 + pnl; const liq = eq <= 0; if (liq) eq = 0
        big.textContent = liq ? 'LIQUIDATED: $0' : `Equity: ${money0(eq)}  (${pnl >= 0 ? '+' : ''}${(pnl / 10).toFixed(0)}%)`; big.style.color = liq ? RD : pnl > 0 ? GR : ''
        lab.replaceChildren(h('span', { class: 'gk-tag hot' }, `Leverage ${lev}x: controlling ${money0(pos)}`), h('span', { class: 'gk-tag' }, `Price move ${mv >= 0 ? '+' : ''}${mv}%`)); bar.firstChild.style.width = Math.max(0, Math.min(100, eq / 20)) + '%'; bar.firstChild.style.background = liq ? RD : GD
        if (lev === 2 && mv === -10) { ctx.mark('safe'); ctx.result('idle', 'Bruised: -20%', 'A 10% drop at 2x costs 20% of your own money. Painful but survivable.') }
        if (lev === 10 && mv === -10) { ctx.mark('wipe'); ctx.result('fault', 'Wiped out', 'A normal 10% dip at 10x leverage deletes the whole account. The broker closes your position (margin call).'); ctx.mistake('wiped', 'That is the cost of 10x leverage. Normal volatility is enough to kill you.', 'sass') }
        if (lev === 10 && mv === 10) { ctx.mark('lure'); ctx.result('success', '+100%: the temptation', 'It doubled your money. This is the lure, and the same position loses everything on a 10% drop.') }
        ctx.refresh() }
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, big, lab, bar, h('div', { class: 'gk-row' }, h('div', { style: 'flex:1;min-width:190px' }, h('div', { class: 'gk-tag' }, 'Leverage (x)'), slider(h, 'lev', 1, 20, 1, lev, v => { lev = v; draw() })), h('div', { style: 'flex:1;min-width:190px' }, h('div', { class: 'gk-tag' }, 'Price move (%)'), slider(h, 'mv', -30, 30, 5, mv, v => { mv = v; draw() })))), quizBox)
      ctx.quiz(quizBox, [{ q: 'Why does a broker force-close a leveraged position?', correct: 1, options: [
        { text: 'To punish the trader', why: 'It is not personal. It is about protecting the broker.' },
        { text: 'To make sure the borrowed money is repaid before your equity hits zero', why: 'Yes. The broker lent you money and wants it back before your losses exceed your account.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Who lent the extra money?') })
      draw(); ctx.result('idle', 'Leverage 1x', 'Slide leverage and the price move.')
    }
  })

  /* 8. FOMO */
  const SCEN = [
    { id: 's1', title: 'The rocket', story: 'A stock is up 25% in two days. Social media is screaming. You have no plan for it, but you do not want to miss out.', a: ['Chase it, buy now', 'bad', 'You bought near the top. Over the next week it fell 18% as the early buyers cashed out. Loss: about -18% on whatever you put in.'], b: ['Skip it, stick to your plan', 'good', 'You missed nothing you had a plan for. (Sometimes these keep running. Missing a trade costs you nothing, chasing one can cost a lot.) Result: 0%, capital intact, ready for your next real setup.'], why: 'FOMO, the fear of missing out, makes people buy after the move, at the worst price.' },
    { id: 's2', title: 'The red trade', story: 'Your trade is down 4%. Your planned stop is at -5%. The price keeps dipping and your gut says "it will bounce".', a: ['Move the stop lower and hold on', 'bad', 'You moved the stop to -15%. The price kept falling, hit it, and you lost 15%, three times the planned loss, plus the stress.'], b: ['Let the stop do its job', 'good', 'The stop triggered at -5%. A small, planned loss. You can trade again tomorrow with 95% of your money.'], why: 'Moving a stop turns a planned small loss into an unplanned big one. The stop is the plan.' },
    { id: 's3', title: 'The revenge trade', story: 'You just lost 3% on a trade. Another setup appears that does not meet your rules, but you want your money back NOW.', a: ['Revenge trade with double size', 'bad', 'The setup was weak. You lost again, and with double size that was -6%. Now you are down 9% in one afternoon and tilted.'], b: ['Skip it and follow the plan', 'good', 'You stepped away. Your account stays at -3%, your head is clear, and you take the next setup that actually fits your rules.'], why: 'Revenge trading is trying to win back a loss quickly, usually with more size. It is one of the most common ways accounts blow up.' },
  ]
  M.push({
    id: 'fomo', title: 'Your brain vs the market', goal: 'Emotions that wreck traders: FOMO, hope and revenge, and the plan that beats them.', teaches: 'FOMO, moving stops, revenge trading, following a trading plan',
    job: 'Order up: three emotional moments every trader faces. Try BOTH choices in each one to see what happens.',
    intro: 'Here is the plot twist: the hardest part of trading is not the charts, it is you. Fear and greed make people do the opposite of their plan. Let us walk through three classic traps with paper money.',
    concepts: ['fear-greed-biases', 'trading-plan-discipline', 'tilt-revenge-overtrading', 'process-vs-outcome'],
    steps: [{ id: 's1', text: 'Scenario 1: try both choices', how: 'Press both buttons in the first card.' }, { id: 's2', text: 'Scenario 2: try both choices', how: 'Press both buttons.' }, { id: 's3', text: 'Scenario 3: try both choices', how: 'Press both buttons.' }, { id: 'quiz', text: 'Answer the question', how: 'One question about defenses.' }],
    tea: [
      { title: 'The market is a mirror', text: 'Most losses come from breaking your own rules, not from a bad market. FOMO makes you chase, hope makes you move stops, and revenge makes you gamble bigger. All three feel completely reasonable in the moment, which is why they are dangerous.' },
      { title: 'A plan decided in a calm moment', text: 'The cure is boring: write a trading plan when you are calm. What setups do you trade, how much do you risk, where is the stop, when do you stop for the day. When emotions hit, you do not decide, you just follow the plan. It is the same idea as a pilot checklist.' },
      { title: 'Judge the process, not the outcome', text: 'A good decision can lose money, and a reckless one can win. If you judge yourself only on the result, you will repeat dumb wins and abandon smart losses. Ask: did I follow my plan? Keep a journal so you can see your patterns.' },
      { title: 'Honest note', text: 'Knowing about these traps does not make you immune. Everyone feels them. Position sizing helps because small losses hurt less, and so does stepping away after a loss. Educational only, not financial advice.' },
    ],
    learned: ['FOMO, hope and revenge make people break their plan.', 'Never move a stop to avoid a loss.', 'A written plan and small size beat emotion.'],
    hints: ['Try both buttons in every card.', 'The stop is part of the plan.', 'Step away after a loss.'],
    build(ctx) {
      const { h } = ctx
      const seen = {}; SCEN.forEach(s => { seen[s.id] = new Set() })
      const box = h('div')
      SCEN.forEach(s => {
        const out = h('div', { class: 'gk-result', 'data-testid': 'out-' + s.id }), btn = (k, o) => h('button', { class: 'gk-btn ' + (k === 'a' ? 'ghost' : ''), 'data-testid': `${s.id}-${k}`, onclick: () => { out.className = 'gk-result ' + (o[1] === 'good' ? 'success' : 'fault'); out.replaceChildren(h('b', {}, o[1] === 'good' ? 'Plan followed' : 'Emotion in charge'), o[2], h('div', { style: 'margin-top:6px;color:var(--text-muted)' }, s.why)); seen[s.id].add(k); if (o[1] === 'bad') ctx.mistake('emo-' + s.id, undefined, 'sass'); if (seen[s.id].size === 2) ctx.mark(s.id) } }, o[0])
        box.append(h('div', { class: 'gk-lab', style: 'margin-bottom:12px' }, h('div', { class: 'gk-tag hot' }, s.title), h('p', {}, s.story), h('div', { class: 'gk-row' }, btn('a', s.a), btn('b', s.b)), out))
      })
      const quizBox = h('div'); ctx.el.append(box, quizBox)
      ctx.quiz(quizBox, [{ q: 'Which habit best protects you from emotional trading?', correct: 2, options: [
        { text: 'Trusting your gut more', why: 'Your gut is exactly what is being hijacked by fear and greed.' },
        { text: 'Trading bigger so wins feel worth it', why: 'Bigger size makes emotions stronger, not weaker.' },
        { text: 'A written plan with a fixed risk per trade, decided when calm', why: 'Yes. When emotions arrive you follow the plan instead of deciding.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'What can you decide BEFORE emotions show up?') })
      ctx.result('idle', 'Three emotional moments', 'In each card, press both buttons.')
    }
  })

  /* 9. BACKTEST */
  const BT = (() => { const mk = seed => { const r = rng(seed); let p = 100; const a = [p]; for (let i = 1; i < 500; i++) { p *= 1 + 0.0002 + 0.011 * gauss(r); a.push(p) } return a }; return { A: mk(11), B: mk(29) } })()
  const sma = (a, i, w) => { if (i < w - 1) return null; let s = 0; for (let k = i - w + 1; k <= i; k++) s += a[k]; return s / w }
  const bt = (a, f, s, cost) => { let eq = 1, pos = 0; for (let i = 1; i < a.length; i++) { if (pos) eq *= a[i] / a[i - 1]; const F = sma(a, i, f), S = sma(a, i, s), want = F != null && S != null && F > S ? 1 : 0; if (want !== pos) { eq *= 1 - cost; pos = want } } return eq }
  const BH = a => a[a.length - 1] / a[0]
  const COST = 0.0025
  const BS = { best: null, costOn: false }
  M.push({
    id: 'backtest', title: 'Test before you trust', goal: 'Backtesting a moving-average strategy, costs, and the overfitting trap.', teaches: 'Backtest, buy and hold, costs, overfitting, out-of-sample testing',
    job: 'Order up: test a moving-average crossover on 2 years of SIMULATED prices, add trading costs, then tune it until it looks amazing and see if it survives new data.',
    intro: 'A backtest replays a strategy on past prices to see how it would have done. It is useful, but it is also the easiest way to fool yourself. The strategy: hold the stock when the fast average is above the slow average, otherwise sit in cash.',
    concepts: ['backtesting-pitfalls', 'sma-crossover-example', 'validation-pipeline', 'performance-metrics'],
    steps: [
      { id: 'run', text: 'Run the default 10/30 strategy on data set A', how: 'Press "Run on data A".' },
      { id: 'cost', text: 'Turn on trading costs and run again', how: 'Press "Costs: off" to turn them on, then run again.' },
      { id: 'opt', text: 'Press "Find the best settings" (the temptation)', how: 'Let the computer try every combination on data A.' },
      { id: 'oos', text: 'Test those best settings on NEW data B', how: 'Press "Test on new data B" and compare.' },
      { id: 'quiz', text: 'Answer the question', how: 'One question about overfitting.' },
    ],
    tea: [
      { title: 'Compare with buy and hold', text: 'The default strategy made money on data A (+30%), but buy-and-hold made +40%. Beating the simplest benchmark, just owning the thing, is hard. If a complicated strategy cannot beat doing nothing, it is not worth it.' },
      { title: 'Costs matter', text: 'With costs on (0.25% per trade here) the result shrank. Each switch in and out of the stock pays spread and commissions. Strategies that trade a lot need a big edge to survive costs, which is why most daytrading strategies lose after fees.' },
      { title: 'Overfitting: the big trap', text: 'The "best" settings turned +30% into about +48% on data A. Amazing! But the prices were a random walk: there was no real pattern. The optimizer simply found the combination that happened to fit the noise. On new data B the same settings lost money. This is overfitting, and it is the most common backtest sin.' },
      { title: 'How to protect yourself', text: 'Keep data the strategy has NEVER seen (out-of-sample) and test it once. Prefer simple rules with few knobs. Include costs. Be suspicious of results that look too good, and paper trade before risking money. Educational only, not financial advice.' },
    ],
    learned: ['Always compare a strategy with buy and hold.', 'Costs eat small edges.', 'A strategy tuned on past data can fail on new data (overfitting), so test out-of-sample.'],
    hints: ['Costs make every result slightly worse.', 'Optimize, then test on B.', 'The data is random on purpose, so any "edge" is fake.'],
    build(ctx) {
      const { h } = ctx
      BS.best = null; BS.costOn = false
      const out = h('div', { class: 'gk-lab' }), res = h('div', { class: 'gk-row' }); let last = ''
      const pct = v => ((v - 1) * 100).toFixed(0) + '%'
      const show = (rows) => res.replaceChildren(...rows.map(([t, v, col]) => h('div', { style: 'flex:1;min-width:150px;padding:8px 10px;border:1px solid var(--border);border-radius:10px' }, h('div', { class: 'gk-tag' }, t), h('div', { class: 'gk-big', style: `color:${col};font-size:22px` }, (v >= 1 ? '+' : '') + pct(v)))))
      const run = h('button', { class: 'gk-btn', 'data-testid': 'run', onclick: () => { const c = BS.costOn ? COST : 0, v = bt(BT.A, 10, 30, c); show([['Strategy 10/30 on A', v, v >= 1 ? GR : RD], ['Buy and hold on A', BH(BT.A), GD]]); ctx.mark('run'); if (BS.costOn) ctx.mark('cost'); ctx.result('idle', `Strategy ${pct(v)} vs buy and hold ${pct(BH(BT.A))}`, BS.costOn ? 'With costs on, the strategy gives up some return on every switch.' : 'Decent, but it did not beat just holding. Now turn costs on.') } }, 'Run on data A')
      const cost = h('button', { class: 'gk-btn ghost', 'data-testid': 'cost', onclick: () => { BS.costOn = !BS.costOn; cost.textContent = BS.costOn ? 'Costs: on (0.25% per trade)' : 'Costs: off' } }, 'Costs: off')
      const opt = h('button', { class: 'gk-btn ghost', 'data-testid': 'opt', onclick: () => { let best = null; for (let f = 5; f <= 30; f += 5) for (let s = 20; s <= 100; s += 10) { if (f >= s) continue; const v = bt(BT.A, f, s, COST); if (!best || v > best.v) best = { f, s, v } } BS.best = best; show([[`Best settings ${best.f}/${best.s} on A`, best.v, GR], ['Buy and hold on A', BH(BT.A), GD]]); ctx.mark('opt'); ctx.result('success', `Wow: ${best.f}/${best.s} gives ${pct(best.v)}`, 'Looks fantastic, right? Do not trust it yet. It was tuned on this exact data. Test it on data it has never seen.') } }, 'Find the best settings')
      const oos = h('button', { class: 'gk-btn', 'data-testid': 'oos', onclick: () => { if (!BS.best) { ctx.result('idle', 'Find the best settings first', 'Press the previous button.'); return } const v = bt(BT.B, BS.best.f, BS.best.s, COST); show([[`${BS.best.f}/${BS.best.s} on NEW data B`, v, v >= 1 ? GR : RD], ['Buy and hold on B', BH(BT.B), GD], ['Same settings on A', BS.best.v, GR]]); ctx.mark('oos'); ctx.result(v < BS.best.v ? 'fault' : 'idle', `On new data: ${pct(v)} (was ${pct(BS.best.v)} on A)`, 'The "edge" was just noise that the optimizer fit. This is overfitting. Always keep out-of-sample data.'); if (v < BS.best.v) ctx.mistake('overfit', 'Tuned on the past, failed on the future: a classic overfit.', 'sass') } }, 'Test on new data B')
      const quizBox = h('div')
      ctx.el.append(out, h('div', { class: 'gk-lab' }, res, h('div', { class: 'gk-row' }, run, cost, opt, oos)), quizBox)
      ctx.quiz(quizBox, [{ q: 'Your strategy looks great on the data you tuned it on and bad on new data. What happened?', correct: 0, options: [
        { text: 'It was overfit: tuned to noise in the old data', why: 'Yes. It memorized the past instead of finding something real.' },
        { text: 'The new data is unfair', why: 'The future is always "new data". A real strategy has to survive it.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'What does tuning on one dataset do?') })
      out.append(h('p', {}, 'Two simulated 2-year price histories, A and B (random walks, no real pattern). Strategy: own the stock when the fast average is above the slow average, else hold cash.')); ctx.result('idle', 'A fake market', 'Run the default strategy on A.')
    }
  })

  /* 10. RUIN (finale) */
  M.push({
    id: 'ruin', title: 'Survive 100 trades', goal: 'Monte Carlo: even with an edge, bet size decides who survives.', teaches: 'Risk of ruin, variance, bet sizing, Monte Carlo simulation',
    job: 'Order up: 20 simulated traders, all with the same real edge (45% win rate, winners 2x the loser). Only their bet size differs. Who survives 100 trades?',
    intro: 'Final mission. Every trader below has a genuine edge: +0.35R per trade on average. Same strategy, same luck pool. The only thing you control is how much of the account to risk per trade. Press run and watch 20 futures.',
    concepts: ['monte-carlo-bootstrap', 'portfolio-risk', 'expectancy', 'law-of-large-numbers'],
    steps: [
      { id: 'safe', text: 'Run with 1% risk per trade', how: 'Set risk to 1 and press "Run 20 traders".' },
      { id: 'risky', text: 'Run with 30% or more risk per trade', how: 'Slide risk to 30 or more and run again. Compare the survivors.' },
      { id: 'quiz', text: 'Answer the question', how: 'One question about bet size.' },
    ],
    tea: [
      { title: 'Same edge, different fates', text: 'At 1% risk, nearly every trader finished ahead, with a smooth, boring climb. At 30% risk many were wiped out or crippled, even though the edge was identical. The edge only pays if you survive long enough to collect it.' },
      { title: 'Variance is the killer', text: 'Even a good strategy loses several trades in a row. When each loss takes a big bite of the account, one bad streak ends the game. The math of drawdowns (comeback mission) and sizing (the size mission) are the same story from different sides.' },
      { title: 'Monte Carlo', text: 'This kind of experiment, running thousands of random futures to see the spread of outcomes, is called Monte Carlo simulation. It tells you what is typical, what is lucky and what is a disaster. Real traders and risk managers use it to size positions.' },
      { title: 'Your trading checklist', text: 'Know the costs. Size small. Know your reward-to-risk. Plan for your emotions. Test honestly. Paper trade first. And remember: most traders lose, and nothing here is advice. This game is a map of the dangers, not a promise of profit. Educational only, not financial advice.' },
    ],
    learned: ['An edge only pays if you survive, and small bets help you survive.', 'Bet too big and ordinary losing streaks ruin you.', 'Monte Carlo shows the spread of possible futures.'],
    hints: ['1% risk is the calm option.', '30% or more is the dangerous one.', 'Compare the number of blown-up traders.'],
    build(ctx) {
      const { h, ns } = ctx
      let risk = 1
      const svg = ns('svg', { viewBox: '0 0 460 230', class: 'gk-svg' }), stat = h('div', { class: 'gk-row' }), tag = h('span', { class: 'gk-tag' }, 'Risk per trade: 1%')
      const Y = v => 115 - Math.log10(Math.max(.01, v) / 100) * 60
      const base = () => { svg.replaceChildren(ns('line', { x1: 0, x2: 460, y1: Y(100), y2: Y(100), stroke: DIM }), txt(ns, 4, Y(100) - 3, 'start: 100'), ns('line', { x1: 0, x2: 460, y1: Y(50), y2: Y(50), stroke: RD, 'stroke-dasharray': '5 4' }), txt(ns, 4, Y(50) + 11, 'blown up (below 50)', { fill: RD })) }
      base()
      const run = h('button', { class: 'gk-btn', 'data-testid': 'runruin', onclick: () => { base(); let blown = 0, ends = []
        for (let k = 0; k < 20; k++) { let eq = 100; const pts = [`0,${Y(eq)}`]; for (let i = 1; i <= 100; i++) { eq *= Math.random() < .45 ? 1 + 2 * risk / 100 : 1 - risk / 100; pts.push(`${i * 4.6},${Math.max(5, Math.min(225, Y(eq)))}`) } ends.push(eq); if (eq < 50) blown++; svg.append(ns('polyline', { fill: 'none', stroke: eq < 50 ? RD : eq > 100 ? GD : MUTE, 'stroke-width': 1.5, opacity: .85, points: pts.join(' ') })) }
        ends.sort((a, b) => a - b); const med = ends[10]
        stat.replaceChildren(h('span', { class: 'gk-tag hot', 'data-testid': 'blown' }, `Blown up: ${blown} of 20`), h('span', { class: 'gk-tag' }, `Median ending balance: ${med.toFixed(0)}`), h('span', { class: 'gk-tag' }, `Best ${ends[19].toFixed(0)}, worst ${ends[0].toFixed(0)}`))
        if (risk <= 2) { ctx.mark('safe'); ctx.result('success', `${blown} blown up, median ${med.toFixed(0)}`, 'Small bets: nearly everyone survives and the edge shows through.') } if (risk >= 30) { ctx.mark('risky'); ctx.result('fault', `${blown} of 20 blown up`, 'Same edge, but bets this big turn ordinary losing streaks into ruin. Survival first.'); ctx.mistake('bigbet', 'Same edge, huge bets. See the red lines? That is what over-betting does.', 'sass') }
        if (risk > 2 && risk < 30) ctx.result('idle', `${blown} blown up, median ${med.toFixed(0)}`, 'In between. Try 1% and 30% for the clearest contrast.') } }, 'Run 20 traders')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, stat, h('div', { class: 'gk-row' }, tag, h('div', { style: 'flex:1;min-width:200px' }, slider(h, 'ruinrisk', 1, 50, 1, risk, v => { risk = v; tag.textContent = `Risk per trade: ${v}%` })), run)), quizBox)
      ctx.quiz(quizBox, [{ q: 'Two traders have the exact same winning strategy. One risks 1% per trade and the other risks 30%. Who is more likely to still be trading after a year?', correct: 0, options: [
        { text: 'The 1% trader, because they can survive losing streaks', why: 'Yes. Surviving is step one. An edge only pays you if you stay in the game.' },
        { text: 'The 30% trader, because they earn more per win', why: 'They also lose more per loss, and variance wipes them out long before the edge pays.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Look at the red lines you just saw.') })
      ctx.result('idle', '20 traders ready', 'Run at 1% first, then at 30%.')
    }
  })

  return M
})()
