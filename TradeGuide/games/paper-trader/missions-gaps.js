/* PAPER TRADER: gap-closing lessons. All prices are simulated. Educational only, not financial advice. Gossip voice, no em dashes. */
const TRADE_GAPS = (() => {
  const M = []
  const GD = '#ffc233', RD = '#ff4d5e', GR = '#34d399', BL = '#60a5fa', VI = '#a78bfa', DIM = '#4a3322', MUTE = '#b89f8c'
  const txt = (ns, x, y, s, a) => { const t = ns('text', { x, y, 'font-size': 11, fill: MUTE, ...(a || {}) }); t.textContent = s; return t }
  const slider = (h, id, min, max, step, val, onIn) => h('input', { type: 'range', min, max, step, value: val, class: 'gk-range', 'data-testid': id, oninput: e => onIn(+e.target.value) })
  const sl = (h, lab, id, min, max, step, val, fn) => h('div', { style: 'flex:1;min-width:150px' }, h('div', { class: 'gk-tag' }, lab), slider(h, id, min, max, step, val, fn))
  const rng = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 }
  const gz = r => { let u = 0; while (!u) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()) }
  const sel2 = (h, id, opts, fn) => h('select', { 'data-testid': id, style: 'padding:6px;background:#02060a;color:#eafcff;border:1px solid var(--border);border-radius:8px;max-width:100%', onchange: e => fn(e.target.value) }, h('option', { value: '' }, 'choose...'), ...opts.map(([v, l]) => h('option', { value: v }, l)))
  const money0 = n => (n < 0 ? '-$' : '$') + Math.abs(Math.round(n)).toLocaleString('en-US')
  const walk = (seed, n, vol, drift = 0, start = 100) => { const r = rng(seed); const p = [start]; for (let i = 1; i < n; i++) p.push(p[i - 1] * Math.exp(drift + vol * gz(r))); return p }
  const line = (ns, arr, w, h0, x0, y0, col, lo, hi) => { lo = lo === undefined ? Math.min(...arr) : lo; hi = hi === undefined ? Math.max(...arr) : hi; return ns('polyline', { fill: 'none', stroke: col, 'stroke-width': 2, points: arr.map((v, i) => `${x0 + i / (arr.length - 1) * w},${y0 + h0 - (v - lo) / (hi - lo || 1) * h0}`).join(' ') }) }
  const box = (ctx, w, h, cls) => ctx.ns('svg', { viewBox: `0 0 ${w} ${h}`, class: 'gk-svg', style: cls || '' })
  const M1 = o => { const b = o.build; o.build = function (ctx) { let init = true; const mk = ctx.mark; ctx.mark = id => { if (!init) mk.call(ctx, id) }; const r = b.call(this, ctx); init = false; return r }; M.push(o) }
  const ND = 'Simulated prices, educational only, not financial advice.'
  const erf = x => { const s = x < 0 ? -1 : 1; x = Math.abs(x); const t = 1 / (1 + .3275911 * x); return s * (1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - .284496736) * t + .254829592) * t * Math.exp(-x * x)) }
  const ncdf = x => .5 * (1 + erf(x / Math.SQRT2))
  const bs = (S, K, T, v, r = .03) => { const d1 = (Math.log(S / K) + (r + v * v / 2) * T) / (v * Math.sqrt(T)), d2 = d1 - v * Math.sqrt(T); return { c: S * ncdf(d1) - K * Math.exp(-r * T) * ncdf(d2), delta: ncdf(d1), vega: S * Math.exp(-d1 * d1 / 2) / Math.sqrt(2 * Math.PI) * Math.sqrt(T) / 100 } }

  /* ODDS */
  const OD = { cost: 0, trades: 100 }
  M1({
    id: 'odds', title: 'The honest odds', goal: 'Why most active traders lose to a plain index fund, and what costs do to a zero-edge crowd.', teaches: 'Honest odds, costs, zero-edge trading, buy-and-hold index investing',
    job: 'Order up: 200 simulated traders with NO edge trade 100 times each. Add costs and see how few come out ahead of an index fund.',
    intro: `Okay so first, the honest part: most people who trade actively lose money, and most professionals fail to beat a plain index fund over time. Here is why. A trader with no edge wins and loses by luck, but every trade has costs. Below, 200 traders flip luck coins all year. Press Run and watch what costs do to the crowd. ${ND}`,
    concepts: ['honest-odds', 'indexes-etfs-investing'],
    steps: [{ id: 'zero', text: 'Run with zero costs and see about half the traders finish up', how: 'Leave costs at 0 and press Run.' }, { id: 'costs', text: 'Add a 0.3% cost per trade and run again', how: 'Slide costs to 0.3 and press Run. Almost everyone loses.' }, { id: 'index', text: 'Press "Buy and hold an index fund" and compare', how: 'Look at the 7% line.' }, { id: 'quiz', text: 'Answer the question', how: 'Costs are a guaranteed loss.' }],
    tea: [
      { title: 'Luck alone is a coin flip', text: `With zero costs each trader has no edge: each trade is up or down 1 percent at random. After 100 trades about half finish the year ahead and half behind, just by luck, spread widely. A few look like geniuses, and that is only the lucky tail of the crowd.` },
      { title: 'Costs tilt the table', text: `Every trade pays a spread, a fee and some slippage. At 0.3 percent per trade and 100 trades that is a 30 percent drag, while luck only moves a trader by about 10 percent either way. Nearly everyone ends below zero, and almost none beat the index. This is the arithmetic behind "most traders lose".` },
      { title: 'The boring winner', text: `A broad index fund (an ETF holding hundreds of companies) simply earns what the market earns, historically around 7 percent a year after inflation over very long periods, with tiny costs. That is not a promise, markets can fall for years. But it sets the bar: any strategy must beat it AFTER costs, taxes and your time.` },
      { title: 'What to do with this', text: `Learn to trade as a skill, risk tiny amounts, keep a journal, and keep the boring index fund as your default. If you cannot show an edge in honest testing, the index wins. ${ND}` },
    ],
    learned: ['With no edge, costs make nearly every active trader lose.', 'Luck makes a few look like geniuses.', 'An index fund is the honest benchmark.'],
    hints: ['Zero costs gives about half up.', '0.3% times 100 trades is 30%.', 'The index earns about 7%.'],
    build(ctx) {
      const { h } = ctx; Object.assign(OD, { cost: 0, trades: 100 })
      const tag = h('span', { class: 'gk-tag hot', 'data-testid': 'od-tag' }), out = h('pre', { class: 'gk-ed-out', 'data-testid': 'od-out' })
      const info = () => { tag.textContent = `${OD.trades} trades each | cost per trade ${OD.cost.toFixed(2)}% | edge: none`; ctx.refresh() }
      const run = h('button', { class: 'gk-btn', 'data-testid': 'od-run', onclick: () => { const r = rng(5 + OD.trades); let up = 0, beat = 0, tot = 0; for (let t = 0; t < 200; t++) { let ret = 0; for (let i = 0; i < OD.trades; i++) ret += (r() < .5 ? 1 : -1) - OD.cost; tot += ret; if (ret > 0) up++; if (ret > 7) beat++ }
        out.textContent = `200 traders, no edge, ${OD.trades} trades, cost ${OD.cost.toFixed(2)}% each:\nFinished positive: ${up} of 200 (${(up / 2).toFixed(0)}%)\nBeat a 7% index fund: ${beat} of 200 (${(beat / 2).toFixed(0)}%)\nAverage result: ${(tot / 200).toFixed(1)}%`; if (OD.cost === 0) ctx.mark('zero'); if (OD.cost >= .3) ctx.mark('costs') } }, 'Run')
      const ix = h('button', { class: 'gk-btn ghost', 'data-testid': 'od-index', onclick: () => { out.textContent += '\nIndex fund: +7% with almost no trading costs and no effort (not a promise, just a typical long-run average).'; ctx.mark('index') } }, 'Buy and hold an index fund')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, tag, h('div', { class: 'gk-row' }, sl(h, 'Cost per trade (%)', 'od-cost', 0, .5, .05, OD.cost, v => { OD.cost = v; info() }), sl(h, 'Trades in the year', 'od-n', 20, 200, 20, OD.trades, v => { OD.trades = v; info() }), run, ix), out), quizBox); info()
      ctx.quiz(quizBox, [{ q: 'Why do most active traders with no edge lose money over a year?', correct: 1, options: [{ text: 'Markets are rigged against everyone', why: 'The main reason is simpler and fully legal: costs.' }, { text: 'Trading costs add up on every trade, while luck averages to zero', why: 'Yes. Costs are a guaranteed loss, luck is not a profit.' }, { text: 'They trade too rarely', why: 'Trading often makes the cost problem worse.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Costs are certain, luck is not.') })
      ctx.result('idle', '200 traders', 'Press Run.')
    }
  })

  /* ASSETS */
  M1({
    id: 'assets', title: 'Sort the asset zoo', goal: 'Cash, bonds, index funds, single stocks and crypto, sorted by risk.', teaches: 'Asset classes, risk and return, diversification, liquidity',
    job: 'Order up: five assets, four risk levels. Match each asset to how bumpy its ride usually is.',
    intro: `Okay so there are many things you can buy, and they differ mainly in how bumpy the ride is. Cash is steady but earns little. Government bonds are steady-ish. A broad index fund moves a lot more. A single stock can move wildly. Crypto swings hardest. Higher possible reward usually comes with bigger possible losses. ${ND}`,
    concepts: ['asset-classes'],
    steps: [{ id: 'risk', text: 'Match all five assets to their usual risk level, then press Check', how: 'Cash lowest, crypto highest.' }, { id: 'liq', text: 'Pick the asset class that is easiest to sell instantly at a fair price', how: 'Choose the most liquid in the drop-down below.' }, { id: 'quiz', text: 'Answer the question', how: 'Diversify.' }],
    tea: [
      { title: 'Risk is the price of return', text: `Cash in a bank barely moves. Short government bonds move a little. A broad index fund can swing 20 to 50 percent in bad years. A single stock can lose half in a day on bad news. Crypto has seen 70 to 80 percent drops. Over long periods the bumpier assets have tended to pay more, which is the whole point of the trade-off, and no guarantee.` },
      { title: 'Liquidity', text: `Liquidity is how easily you can turn something into cash at a fair price. A major stock or index ETF sells in a second. A house, a rare coin or a tiny stock takes time and costs more. In a crisis, illiquid things are the hardest to sell exactly when you need to.` },
      { title: 'Diversify', text: `Spreading across assets that do not all fall together reduces the damage of any one blow-up. A single stock is a bet on one company, an index fund is a bet on hundreds. Next lessons show the numbers behind this with correlation.` },
      { title: 'Where each fits', text: `Cash is for emergencies and short-term needs, bonds for steadier income, index funds for long-term growth, single stocks and crypto only with money you can afford to lose. ${ND}` },
    ],
    learned: ['Higher possible return usually means a bumpier ride.', 'Liquidity is how easily you can sell at a fair price.', 'Diversification reduces single-bet damage.'],
    hints: ['Cash is the calmest.', 'Crypto swings the most.', 'A big index ETF is very liquid.'],
    build(ctx) {
      const { h } = ctx; const pick = {}
      const A = [['Cash in a savings account', 'low'], ['Short government bonds', 'low2'], ['A broad index fund (ETF)', 'med'], ['One single stock', 'high'], ['Crypto', 'vhigh']]
      const R = [['low', 'Very low risk'], ['low2', 'Low risk'], ['med', 'Medium risk'], ['high', 'High risk'], ['vhigh', 'Very high risk']]
      const msg = h('div', { class: 'gk-ed-msg', 'data-testid': 'as-msg' })
      const rows = A.map(([n], i) => h('div', { class: 'gk-row' }, h('span', { style: 'flex:1;min-width:200px' }, n), sel2(h, 'as-sel-' + i, R, v => { pick[i] = v })))
      const chk = h('button', { class: 'gk-btn', 'data-testid': 'as-check', onclick: () => { const bad = A.filter((a, i) => pick[i] !== a[1]).length; if (bad) { msg.className = 'gk-ed-msg bad'; msg.textContent = `${bad} wrong or empty. Order from calmest (cash) to wildest (crypto).`; ctx.mistake('as', undefined, 'sass') } else { msg.className = 'gk-ed-msg good'; msg.textContent = 'Sorted correctly.'; ctx.mark('risk') } } }, 'Check')
      const liqMsg = h('div', { class: 'gk-ed-msg', 'data-testid': 'as-liq' })
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, ...rows, h('div', { class: 'gk-row' }, chk), msg), h('div', { class: 'gk-lab', style: 'margin-top:8px' }, h('div', { class: 'gk-row' }, h('span', {}, 'Easiest to sell instantly at a fair price:'), sel2(h, 'as-liq-sel', [['etf', 'A big index ETF'], ['house', 'A house'], ['art', 'A painting'], ['tiny', 'A tiny obscure stock']], v => { if (v === 'etf') { liqMsg.className = 'gk-ed-msg good'; liqMsg.textContent = 'Right. Huge volume, tiny spread.'; ctx.mark('liq') } else { liqMsg.className = 'gk-ed-msg bad'; liqMsg.textContent = 'That one takes time or a big discount to sell.'; ctx.mistake('as2', undefined, 'sass') } })), liqMsg), quizBox)
      ctx.quiz(quizBox, [{ q: 'What is the main benefit of holding an index fund instead of one single stock?', correct: 0, options: [{ text: 'Diversification: one company blowing up hurts far less', why: 'Yes. Hundreds of companies share the risk.' }, { text: 'It can never lose value', why: 'Index funds fall in bad markets.' }, { text: 'It always beats every single stock', why: 'No, it earns the market average, no more and no less.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Think about eggs and baskets.') })
      ctx.result('idle', 'Five assets', 'Match risk levels.')
    }
  })

  /* VOLUME */
  const VL = { ev: 6.5, size: 1000 }
  M1({
    id: 'volume', title: 'How big is the crowd?', goal: 'Volume and liquidity: why trading a thin stock costs far more.', teaches: 'Volume, liquidity, bid-ask spread, market impact, order size vs daily volume',
    job: 'Order up: the same order costs very little in a busy stock and a fortune in a sleepy one. Slide the volume and the order size and read the cost.',
    intro: `Okay so volume is how many shares trade in a day, and liquidity is how easily you can trade without moving the price. In a busy stock the gap between the buy and sell price (the spread) is a penny and your order barely matters. In a thin stock the spread is wide, and a big order pushes the price against you, which is called market impact. ${ND}`,
    concepts: ['volume-liquidity'],
    steps: [{ id: 'liquid', text: 'Make it a busy stock (5 million shares a day) with a small order and see a tiny cost', how: 'Volume near 6.7 on the log slider, order 1,000.' }, { id: 'thin', text: 'Make it a thin stock (about 20,000 shares a day) and see the cost jump above 1%', how: 'Slide volume down to 4.3.' }, { id: 'big', text: 'Make your order 10% or more of the daily volume and see impact explode', how: 'Raise the order size.' }, { id: 'quiz', text: 'Answer the question', how: 'Thin stocks cost more.' }],
    tea: [
      { title: 'Volume, the crowd size', text: `A stock trading 5 million shares a day has a crowd of buyers and sellers at every price, so a 1,000 share order slips by hundredths of a percent. A stock trading 20,000 shares has a thin crowd: the spread is wide, and 5,000 shares is a quarter of the day's trading.` },
      { title: 'Spread and impact', text: `Your cost has two parts: you cross half the spread, and then your own order eats the available shares and pushes the price. Impact grows quickly when your order is a big chunk of the volume. Rule of thumb: keep orders to a small fraction of daily volume.` },
      { title: 'Open interest and the exits', text: `For futures and options, open interest counts the contracts still open, a sign of how many people hold positions. Low open interest means thin trading and wide spreads. Whenever you enter a position, ask how you will exit, especially in a panic when everyone sells at once.` },
      { title: 'Practical habit', text: `Look at average daily volume before trading anything, avoid tiny illiquid stocks (they are also where pump and dump scams live), and use limit orders in thin markets. ${ND}` },
    ],
    learned: ['Volume is shares traded, liquidity is how easily you trade at a fair price.', 'Thin markets have wide spreads and big impact.', 'Keep your order a small share of daily volume.'],
    hints: ['More volume, smaller cost.', 'Order 10% of volume is large.', 'Use limit orders in thin stocks.'],
    build(ctx) {
      const { h } = ctx; Object.assign(VL, { ev: 6.5, size: 1000 })
      const tag = h('span', { class: 'gk-tag hot', 'data-testid': 'vl-tag' }), bar = h('div', { style: 'height:16px;background:#1a120a;border:1px solid var(--border);border-radius:8px;overflow:hidden' }, h('div', { 'data-testid': 'vl-bar', style: 'height:100%;width:0;background:#ffc233' }))
      const draw = () => { const vol = Math.pow(10, VL.ev), sp = .02 * Math.sqrt(1e6 / vol), imp = 10 * Math.pow(VL.size / vol, .6), cost = sp / 2 + imp
        tag.textContent = `Daily volume ${Math.round(vol).toLocaleString()} shares | order ${VL.size.toLocaleString()} (${(VL.size / vol * 100).toFixed(2)}% of the day) | spread ${sp.toFixed(3)}% | impact ${imp.toFixed(2)}% | total cost about ${cost.toFixed(2)}%`
        bar.firstChild.style.width = Math.min(100, cost * 10) + '%'
        if (vol >= 3e6 && VL.size <= 2000 && cost < .1) ctx.mark('liquid'); if (vol <= 5e4 && cost >= 1) ctx.mark('thin'); if (VL.size / vol >= .1) ctx.mark('big'); ctx.refresh() }
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, tag, bar, h('div', { class: 'gk-row' }, sl(h, 'Daily volume (log10 shares, 4 = 10,000)', 'vl-v', 3.5, 7.5, .1, VL.ev, v => { VL.ev = Math.round(v * 10) / 10; draw() }), sl(h, 'Your order size (shares)', 'vl-s', 100, 50000, 100, VL.size, v => { VL.size = v; draw() }))), quizBox); draw()
      ctx.quiz(quizBox, [{ q: 'Which costs you more, in percent, for the same small order?', correct: 1, options: [{ text: 'A very busy stock', why: 'Busy stocks have tiny spreads.' }, { text: 'A thin, rarely traded stock', why: 'Yes. Wide spread plus market impact.' }, { text: 'They cost the same', why: 'Liquidity is exactly what makes them differ.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Think about the crowd size.') })
      ctx.result('idle', 'Busy stock', 'Slide the volume down.')
    }
  })

  /* FEAR */
  const FE = { vix: 16, event: false }
  M1({
    id: 'fear', title: 'Read the fear gauge', goal: 'The VIX, volatility regimes and event days like earnings and rate decisions.', teaches: 'VIX as expected volatility, daily move = VIX / 16, market regimes, event risk, news calendar',
    job: 'Order up: the VIX turns market fear into a number. Slide it from calm to panic, then drop a news event on the chart and see what it does to a position.',
    intro: `Okay so the VIX is the "fear gauge": a number that says how much the stock market is expected to move over the next month, as an annual percent. A handy shortcut: divide the VIX by 16 and you get the typical DAILY move in percent. VIX 16 means about 1 percent a day. VIX 40 means 2.5 percent a day, a very different animal. And scheduled news (earnings, rate decisions, jobs reports) creates sudden jumps. ${ND}`,
    concepts: ['cycles-sentiment-vix', 'news-events-calendar'],
    steps: [{ id: 'calm', text: 'Set the VIX to a calm 12 and read the typical daily move (about 0.75%)', how: 'Slide the VIX to 12.' }, { id: 'panic', text: 'Set a panic VIX of 40 and read the daily move (2.5%)', how: 'Slide the VIX to 40.' }, { id: 'event', text: 'Drop an earnings event on the chart and see the jump', how: 'Press "Earnings day".' }, { id: 'quiz', text: 'Answer the question', how: 'Divide by 16.' }],
    tea: [
      { title: 'A number for fear', text: `The VIX is calculated from option prices on the S&P 500. High option prices mean traders are paying up for protection, so they expect big moves. It sits around 12 to 20 in calm times and has shot above 80 in crashes. Divide by 16 (roughly the square root of 252 trading days) and you get the expected daily move.` },
      { title: 'Regimes: calm and storm', text: `Markets alternate between quiet stretches and stormy ones, and volatility tends to cluster: a big day is often followed by another. In a calm regime a stop 1 percent away is sensible, in a panic the same stop is hit by noise. Good traders shrink their position size when volatility is high, so each trade risks the same dollars.` },
      { title: 'Event risk', text: `Earnings reports, central bank rate decisions, inflation and jobs numbers are scheduled, so you can look them up in an economic calendar. Prices can jump past your stop with no trades in between, called a gap. Many traders simply avoid holding a position through an event, or trade it very small.` },
      { title: 'Sentiment is a thermometer, not a crystal ball', text: `Extreme fear has often been near market lows, extreme greed near highs, but it can stay extreme for a long time. Use it to size risk, not to predict. ${ND}` },
    ],
    learned: ['Daily move in percent is roughly VIX divided by 16.', 'Volatility clusters, so size down when it is high.', 'Check the event calendar, gaps can jump past stops.'],
    hints: ['VIX 16 is about 1% a day.', 'VIX 40 is 2.5% a day.', 'Events can gap past your stop.'],
    build(ctx) {
      const { h, ns } = ctx; Object.assign(FE, { vix: 16, event: false })
      const svg = box(ctx, 460, 180), g = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'fe-tag' }), out = h('pre', { class: 'gk-ed-out', 'data-testid': 'fe-out' }); svg.append(g)
      const draw = () => { const d = FE.vix / 16 / 100, p = walk(7, 80, d), pp = FE.event ? p.map((v, i) => (i >= 50 ? v * .88 : v)) : p; g.replaceChildren(txt(ns, 6, 12, 'simulated daily price path (same random shocks, scaled by volatility)'), line(ns, pp, 440, 130, 10, 28, GD)); if (FE.event) g.append(ns('line', { x1: 10 + 50 / 79 * 440, x2: 10 + 50 / 79 * 440, y1: 28, y2: 158, stroke: RD, 'stroke-dasharray': '4 3' }), txt(ns, 10 + 50 / 79 * 440 + 4, 44, 'earnings: -12% gap', { fill: RD }))
        tag.textContent = `VIX ${FE.vix} | typical daily move about ${(FE.vix / 16).toFixed(2)}% | a $10,000 position swings about ${money0(FE.vix / 16 * 100)} on a typical day`
        if (FE.vix === 12) ctx.mark('calm'); if (FE.vix === 40) ctx.mark('panic'); ctx.refresh() }
      const ev = h('button', { class: 'gk-btn ghost', 'data-testid': 'fe-event', onclick: () => { FE.event = !FE.event; draw(); if (FE.event) { out.textContent = 'Earnings day: the stock gapped down 12% overnight. A stop at -3% would have filled far lower, because there were no trades in between.'; ctx.mark('event') } } }, 'Earnings day')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, tag, h('div', { class: 'gk-row' }, sl(h, 'VIX level', 'fe-vix', 10, 60, 2, FE.vix, v => { FE.vix = v; draw() }), ev), out), quizBox); draw()
      ctx.quiz(quizBox, [{ q: 'The VIX is 32. About how big is the typical daily move?', correct: 1, options: [{ text: '0.5%', why: 'That would be a VIX near 8.' }, { text: '2%', why: 'Yes. 32 divided by 16.' }, { text: '32%', why: 'The VIX is an annual figure, divide by 16 for the day.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Divide by 16.') })
      ctx.result('idle', 'VIX 16', 'Slide the VIX.')
    }
  })

  /* RSI */
  const RS = { n: 14, trend: false }
  M1({
    id: 'rsi', title: 'Meet the RSI', goal: 'Momentum: RSI, overbought and oversold, and why it lies in a strong trend.', teaches: 'RSI formula idea, 70 and 30 levels, momentum, lag, trends vs ranges',
    job: 'Order up: compute the RSI on a simulated chart, count overbought and oversold signals, then switch to a strong trend and watch the signal keep shouting wrong.',
    intro: `Okay so momentum indicators ask: has the price been rising fast or falling fast lately? The RSI (relative strength index) squeezes the recent ups and downs into a number from 0 to 100. Above 70 is called overbought, below 30 oversold. In a sideways market that can mark turns. But in a strong trend the RSI can stay overbought for weeks, and "sell because it is overbought" loses. ${ND}`,
    concepts: ['momentum-rsi-macd'],
    steps: [{ id: 'calc', text: 'Look at the RSI(14) on the range-bound chart', how: 'Read the number and the line under the price.' }, { id: 'ob', text: 'Find a stretch where the RSI crosses above 70', how: 'Slide the period down to 7 so it reacts faster, and look for the red zone.' }, { id: 'trend', text: 'Switch to the strongly trending chart and watch the RSI stay above 70', how: 'Press "Strong uptrend".' }, { id: 'quiz', text: 'Answer the question', how: 'Overbought is not a sell button.' }],
    tea: [
      { title: 'What the RSI measures', text: `RSI = 100 - 100 / (1 + RS), where RS is the average gain divided by the average loss over the last N days (14 is standard). If every day is up, RS is huge and RSI nears 100. If gains and losses balance, RSI is 50. It is a bounded, smoothed way to read recent momentum.` },
      { title: 'Overbought is not a command', text: `70 and 30 are conventions. In a range, selling at 70 and buying at 30 can work. In a strong uptrend the RSI sits above 70 for long stretches because the price keeps climbing, and fading it loses over and over. The tool lagged, it only describes what already happened.` },
      { title: 'MACD in one breath', text: `MACD subtracts a slow moving average from a fast one and compares it to its own average. Crossovers mark momentum shifts. Like the RSI it lags and whipsaws in sideways markets. Indicators are summaries of past prices, not predictions.` },
      { title: 'How to use it honestly', text: `Pair indicators with context (trend or range?), risk limits and a tested rule. If you cannot show in an honest backtest that a signal helps after costs, it is decoration. ${ND}` },
    ],
    learned: ['RSI summarizes recent gains versus losses on a 0 to 100 scale.', 'Overbought above 70 and oversold below 30 are conventions, not commands.', 'In a strong trend RSI stays extreme, so signals mislead.'],
    hints: ['Shorter period reacts faster.', 'Trending charts keep RSI high.', 'Indicators lag.'],
    build(ctx) {
      const { h, ns } = ctx; Object.assign(RS, { n: 14, trend: false })
      const svg = box(ctx, 460, 250), g = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'rs-tag' }); svg.append(g)
      const rsi = (p, n) => p.map((_, i) => { if (i < n) return null; let up = 0, dn = 0; for (let j = i - n + 1; j <= i; j++) { const d = p[j] - p[j - 1]; if (d > 0) up += d; else dn -= d } return dn === 0 ? 100 : 100 - 100 / (1 + up / dn) })
      const draw = () => { const p = RS.trend ? walk(21, 100, .008, .012) : walk(4, 100, .012, 0), r = rsi(p, RS.n); g.replaceChildren(txt(ns, 6, 12, 'price'), line(ns, p, 440, 100, 10, 18, GD), ns('rect', { x: 10, y: 150 + 100 * .3, width: 440, height: 100 * .4 * 0 + 1, fill: 'none' }), txt(ns, 6, 138, 'RSI'), ns('line', { x1: 10, x2: 450, y1: 148 + 100 * (1 - .7), y2: 148 + 100 * (1 - .7), stroke: RD, 'stroke-dasharray': '3 3' }), ns('line', { x1: 10, x2: 450, y1: 148 + 100 * (1 - .3), y2: 148 + 100 * (1 - .3), stroke: GR, 'stroke-dasharray': '3 3' }), ns('polyline', { fill: 'none', stroke: BL, 'stroke-width': 2, points: r.map((v, i) => (v === null ? '' : `${10 + i / 99 * 440},${148 + 100 * (1 - v / 100)}`)).filter(Boolean).join(' ') }))
        const valid = r.filter(v => v !== null), above = valid.filter(v => v > 70).length, last = valid[valid.length - 1]
        tag.textContent = `RSI(${RS.n}) now ${last.toFixed(0)} | days above 70: ${above} of ${valid.length} | chart: ${RS.trend ? 'strong uptrend' : 'range-bound'}`; ctx.mark('calc'); if (!RS.trend && above > 0) ctx.mark('ob'); if (RS.trend && above >= 20) ctx.mark('trend'); ctx.refresh() }
      const tr = h('button', { class: 'gk-btn ghost', 'data-testid': 'rs-trend', onclick: () => { RS.trend = !RS.trend; tr.textContent = RS.trend ? 'Back to range-bound' : 'Strong uptrend'; draw() } }, 'Strong uptrend')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, tag, h('div', { class: 'gk-row' }, sl(h, 'RSI period', 'rs-n', 5, 30, 1, RS.n, v => { RS.n = v; draw() }), tr)), quizBox); draw()
      ctx.quiz(quizBox, [{ q: 'The RSI is above 70 in a strong uptrend. What is the honest reading?', correct: 1, options: [{ text: 'A guaranteed sell signal', why: 'In strong trends RSI can stay high for weeks.' }, { text: 'Momentum is strong, overbought alone is not a reason to sell', why: 'Yes. Context (trend or range) decides.' }, { text: 'The data is broken', why: 'It is working as designed.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Is it a trend or a range?') })
      ctx.result('idle', 'RSI(14)', 'Slide the period.')
    }
  })

  /* BANDS AND ATR */
  const BN = { vol: 12 }
  M1({
    id: 'bands', title: 'Bands and the true range', goal: 'Bollinger Bands, ATR and sizing a trade by volatility.', teaches: 'Bollinger Bands (20 day mean and 2 standard deviations), ATR, volatility-based stop and position size',
    job: 'Order up: watch the bands breathe as volatility changes, then use the ATR to place a stop and size a trade so you risk the same dollars either way.',
    intro: `Okay so Bollinger Bands wrap a 20-day average with a band two standard deviations above and below. When prices swing wildly the bands widen, when it is quiet they pinch, called a squeeze. ATR (average true range) is the typical daily range in dollars. Use it to set a stop as a multiple of the normal wiggle, then size the position so a stop-out costs the same money. ${ND}`,
    concepts: ['volatility-bollinger-atr'],
    steps: [{ id: 'wide', text: 'Crank the volatility up and see the bands widen', how: 'Slide volatility to 25 or more.' }, { id: 'squeeze', text: 'Calm it down and see the bands squeeze', how: 'Slide it to 6 or less.' }, { id: 'size', text: 'Press "Size my trade" with a $100 risk and a 2 x ATR stop', how: 'Read the number of shares.' }, { id: 'quiz', text: 'Answer the question', how: 'Shares = risk / stop distance.' }],
    tea: [
      { title: 'Bands that breathe', text: `The middle line is a 20-day average, and the outer bands sit two standard deviations away, where roughly 95 percent of days should fall if returns were normal. With high volatility the standard deviation is big, so the bands are wide. A squeeze, bands pinched in a quiet market, often comes before a bigger move, but not in a predictable direction.` },
      { title: 'ATR: the normal wiggle', text: `ATR averages the true range, the biggest of today's high-low, the gap from yesterday's close to the high, or to the low, over 14 days. It tells you how much a stock normally moves in a day in dollars. A $2 ATR means a $1 stop is inside the noise and will get hit all the time.` },
      { title: 'Volatility-based stops and sizing', text: `Put the stop 2 ATR away, outside the usual noise. Then size the position: shares = dollars you are willing to risk / stop distance in dollars. With $100 of risk and a $4 stop you buy 25 shares. In a wilder stock the stop is further, so you buy fewer shares, and the dollar risk stays the same. That is the risk lesson, automated.` },
      { title: 'Not a prediction', text: `Touching a band is not a signal to reverse. In trends, prices ride the band for days. Treat the bands and ATR as a measuring tape for volatility, not a crystal ball. ${ND}` },
    ],
    learned: ['Bollinger Bands widen with volatility and pinch in a squeeze.', 'ATR is the normal daily range in dollars.', 'Shares = dollars risked / stop distance.'],
    hints: ['High vol, wide bands.', 'Stop = 2 x ATR.', '$100 / $4 = 25 shares.'],
    build(ctx) {
      const { h, ns } = ctx; BN.vol = 12
      const svg = box(ctx, 460, 220), g = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'bn-tag' }), out = h('pre', { class: 'gk-ed-out', 'data-testid': 'bn-out' }); svg.append(g)
      let atr = 2
      const draw = () => { const p = walk(15, 90, BN.vol / 1000), mid = [], up = [], lo = []; for (let i = 0; i < p.length; i++) { const s = p.slice(Math.max(0, i - 19), i + 1), m = s.reduce((a, b) => a + b) / s.length, sd = Math.sqrt(s.reduce((a, b) => a + (b - m) ** 2, 0) / s.length); mid.push(m); up.push(m + 2 * sd); lo.push(m - 2 * sd) }
        const a = Math.min(...lo), b = Math.max(...up); g.replaceChildren(txt(ns, 6, 12, 'price (gold) with Bollinger Bands'), line(ns, up, 440, 170, 10, 20, VI, a, b), line(ns, lo, 440, 170, 10, 20, VI, a, b), line(ns, p, 440, 170, 10, 20, GD, a, b))
        const wid = (up[89] - lo[89]) / mid[89] * 100; atr = p.slice(-14).reduce((s, v, i, arr) => s + (i ? Math.abs(v - arr[i - 1]) : 0), 0) / 13
        tag.textContent = `Volatility ${BN.vol} | band width now ${wid.toFixed(1)}% of price | ATR(14) about $${atr.toFixed(2)}`; if (BN.vol >= 25) ctx.mark('wide'); if (BN.vol <= 6) ctx.mark('squeeze'); ctx.refresh() }
      const size = h('button', { class: 'gk-btn ghost', 'data-testid': 'bn-size', onclick: () => { const stop = 2 * atr, sh = Math.floor(100 / stop); out.textContent = `ATR $${atr.toFixed(2)}, stop distance 2 x ATR = $${stop.toFixed(2)}\nShares = $100 risk / $${stop.toFixed(2)} = ${sh} shares\nIf the stop hits you lose about $${(sh * stop).toFixed(0)}. In a wilder market the stop is wider and you buy fewer shares.`; ctx.mark('size') } }, 'Size my trade ($100 risk, 2 x ATR stop)')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, tag, h('div', { class: 'gk-row' }, sl(h, 'Volatility', 'bn-v', 3, 40, 1, BN.vol, v => { BN.vol = v; draw() }), size), out), quizBox); draw()
      ctx.quiz(quizBox, [{ q: 'You risk $100 per trade. The stop is $5 away. How many shares?', correct: 2, options: [{ text: '5', why: 'You divided the wrong way.' }, { text: '50', why: 'That is not 100 / 5.' }, { text: '20', why: 'Yes. 100 / 5 = 20 shares.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Shares = risk / stop distance.') })
      ctx.result('idle', 'Volatility 12', 'Slide the volatility.')
    }
  })

  /* PATTERNS */
  M1({
    id: 'patterns', title: 'Pictures in the noise', goal: 'Chart patterns, Fibonacci and why random data makes convincing shapes.', teaches: 'Pattern recognition bias, random walks, Fibonacci retracements, forward returns after a pattern',
    job: 'Order up: draw patterns on pure random data, then test what happened after hundreds of them. Spoiler: nothing special.',
    intro: `Okay so humans are pattern machines, so we see faces in clouds and head-and-shoulders in charts. Here is the awkward fact: a pure random walk, with no information in it, makes lots of convincing patterns. Fibonacci lines (38.2, 50 and 61.8 percent retracements) look scientific too. The only honest question is: what happened AFTER the pattern, compared with doing nothing? ${ND}`,
    concepts: ['patterns-fibonacci-limits'],
    steps: [{ id: 'see', text: 'Generate a random chart and find a "double top" in it', how: 'Press "New random chart" and look at the highlighted pattern.' }, { id: 'test', text: 'Test 500 random charts: what came after the pattern?', how: 'Press "Test 500 charts".' }, { id: 'fib', text: 'Draw Fibonacci levels on a random pullback and count how often price "respects" them', how: 'Press "Fibonacci test".' }, { id: 'quiz', text: 'Answer the question', how: 'Compare with doing nothing.' }],
    tea: [
      { title: 'Patterns appear in noise', text: `Anything that wiggles up and down will sometimes make two similar peaks (a double top) or a cup. In random walks, the pattern seekers find them everywhere, because we choose the lines after seeing the chart. With no rule written in advance, you can always draw a convincing story.` },
      { title: 'The forward test', text: `Run 500 random charts, find every double top, and look at what happened over the next 10 days. Roughly half went up, half down, with an average near zero. If a pattern predicted anything, the results would lean one way. In real markets the evidence for classic patterns is weak, and any edge is small after costs.` },
      { title: 'Fibonacci levels', text: `Fibonacci numbers produce 38.2, 50 and 61.8 percent retracement levels. Since there are many lines, and traders use them, price will often be near one of them by chance. In the random test price "respected" a level about as often as it did at randomly chosen levels. A level is only useful if many people act on it, not because of any magic.` },
      { title: 'How to use pictures honestly', text: `Patterns are a vocabulary for describing price, not a forecast. If you want to trade one, write the rule with exact entry and exit, test it on lots of data with costs, and compare with buy and hold, which is the backtest lesson. ${ND}` },
    ],
    learned: ['Random data produces convincing patterns.', 'Test what happens after a pattern against doing nothing.', 'Fibonacci levels are not magic, many lines are always near the price.'],
    hints: ['Half up, half down.', 'Pattern after-effects average near zero.', 'Write the rule before looking.'],
    build(ctx) {
      const { h, ns } = ctx; let seed = 3
      const svg = box(ctx, 460, 200), g = ns('g'), out = h('pre', { class: 'gk-ed-out', 'data-testid': 'pt-out' }); svg.append(g)
      const findTop = p => { for (let i = 10; i < p.length - 10; i++) { let a = i; if (p[a] === Math.max(...p.slice(a - 8, a + 1)) && p[a] > p[a - 1]) for (let j = a + 4; j < Math.min(p.length - 10, a + 20); j++) if (Math.abs(p[j] - p[a]) / p[a] < .006 && p[j] === Math.max(...p.slice(j - 3, j + 1)) && Math.min(...p.slice(a, j)) < p[a] * .97) return [a, j] } return null }
      const nw = h('button', { class: 'gk-btn', 'data-testid': 'pt-new', onclick: () => { let p, f; for (let s = seed; ; s++) { p = walk(s, 80, .012); f = findTop(p); if (f) { seed = s + 1; break } } g.replaceChildren(line(ns, p, 440, 160, 10, 20, GD)); const lo = Math.min(...p), hi = Math.max(...p), X = i => 10 + i / 79 * 440, Y = v => 20 + 160 - (v - lo) / (hi - lo) * 160; g.append(ns('line', { x1: X(f[0]), x2: X(f[1]), y1: Y(p[f[0]]), y2: Y(p[f[1]]), stroke: RD, 'stroke-width': 2, 'stroke-dasharray': '4 3' }), ns('circle', { cx: X(f[0]), cy: Y(p[f[0]]), r: 6, fill: RD }), ns('circle', { cx: X(f[1]), cy: Y(p[f[1]]), r: 6, fill: RD }), txt(ns, X(f[0]), Y(p[f[0]]) - 10, 'double top!', { fill: RD })); out.textContent = 'A convincing double top, in data that is pure random numbers.'; ctx.mark('see') } }, 'New random chart')
      const test = h('button', { class: 'gk-btn ghost', 'data-testid': 'pt-test', onclick: () => { let n = 0, up = 0, sum = 0; for (let s = 1; s <= 500; s++) { const p = walk(s * 7, 90, .012), f = findTop(p); if (!f) continue; const k = f[1] + 10; if (k >= p.length) continue; n++; const r = p[k] / p[f[1]] - 1; sum += r; if (r > 0) up++ } out.textContent = `${n} double tops found in 500 random charts.\nPrice 10 days later: UP in ${up} (${(up / n * 100).toFixed(0)}%), DOWN in ${n - up}.\nAverage move: ${(sum / n * 100).toFixed(2)}%. No predictive power, as expected.`; ctx.mark('test') } }, 'Test 500 charts')
      const fib = h('button', { class: 'gk-btn ghost', 'data-testid': 'pt-fib', onclick: () => { const r = rng(77); let hit = 0, hitR = 0, N = 400; for (let i = 0; i < N; i++) { const p = walk(i + 900, 40, .012), lo = Math.min(...p), hi = Math.max(...p), lv = [.382, .5, .618].map(x => hi - (hi - lo) * x), rl = [r(), r(), r()].map(x => hi - (hi - lo) * x), end = p[39], near = a => a.some(l => Math.abs(end - l) / end < .01); if (near(lv)) hit++; if (near(rl)) hitR++ } out.textContent = `Price ended within 1% of a Fibonacci level: ${hit} of ${N} charts.\nPrice ended within 1% of 3 RANDOM levels: ${hitR} of ${N} charts.\nAbout the same. The levels are not magic.`; ctx.mark('fib') } }, 'Fibonacci test')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, h('div', { class: 'gk-row' }, nw, test, fib), out), quizBox)
      ctx.quiz(quizBox, [{ q: 'You spot a chart pattern. What is the honest next step?', correct: 1, options: [{ text: 'Trade it with big size, the picture is clear', why: 'Pictures in noise are cheap.' }, { text: 'Write the rule exactly and test what happened after it across lots of data, with costs', why: 'Yes. Compare with doing nothing.' }, { text: 'Add more lines until it looks right', why: 'That is how we fool ourselves.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Test it, do not trust the picture.') })
      ctx.result('idle', 'Random data', 'Press New random chart.')
    }
  })

  /* FUNDAMENTALS */
  const FD = { g: 5, r: 10 }
  M1({
    id: 'fundamentals', title: 'Read a company, price a company', goal: 'The three financial statements, P/E, and a discounted cash flow (DCF).', teaches: 'Income statement, balance sheet, cash flow statement, P/E ratio, DCF and discount rate',
    job: 'Order up: sort six line items into their statements, compute a P/E, then value a company by discounting its future cash back to today.',
    intro: `Okay so fundamental analysis asks what a company is actually worth. Start with its three statements: the income statement (profit over a period), the balance sheet (what it owns and owes right now) and the cash flow statement (where cash really came from and went). Then ratios like P/E (price divided by earnings per share) and a DCF, which says a dollar next year is worth less than a dollar today. ${ND}`,
    concepts: ['financial-statements', 'valuation-ratios', 'dcf-intrinsic-value'],
    steps: [{ id: 'match', text: 'Put all six items in the right statement, then Check', how: 'Revenue, profit, debt, cash from operations...' }, { id: 'pe', text: 'Compute the P/E for a $100 stock with $5 of earnings per share and type it', how: 'P/E = price / earnings = 20.' }, { id: 'dcf', text: 'Press "Value it" with growth 5% and discount rate 10%', how: 'Read the intrinsic value.' }, { id: 'sens', text: 'Raise the discount rate to 14% and see the value fall by 20% or more', how: 'Slide the discount rate up and press Value it.' }, { id: 'quiz', text: 'Answer the question', how: 'Money today beats money later.' }],
    tea: [
      { title: 'The company group chat', text: `The income statement says what happened over a period: revenue, costs, net profit. The balance sheet is a snapshot of assets, debts (liabilities) and what is left for owners (equity). The cash flow statement shows real cash in and out, which can differ a lot from profit. Profit can be arranged by accounting choices, cash is harder to fake.` },
      { title: 'P/E, a price tag per dollar of profit', text: `P/E = price per share / earnings per share. A $100 stock earning $5 a share has a P/E of 20: you pay $20 for each $1 of yearly profit. A high P/E means the market expects growth (or is too optimistic), a low P/E can mean cheap or can mean trouble. Compare with the same industry and the company's own history, never in isolation.` },
      { title: 'DCF: future cash in today\'s money', text: `A DCF estimates a firm's future cash flows, grows them at an assumed rate, and discounts each back to today at a discount rate (your required return). $10 of cash growing 5 percent for ten years, discounted at 10 percent, plus a terminal value, comes to about $140. Raise the discount rate to 14 percent and it falls near $100, a drop of nearly a third, from changing one assumption.` },
      { title: 'Garbage in, garbage out', text: `A DCF is only as honest as its guesses, and tiny changes in growth or the discount rate swing the answer wildly. Treat it as a way to understand what you have to believe, not as a precise number. ${ND}` },
    ],
    learned: ['Income statement, balance sheet and cash flow statement answer different questions.', 'P/E = price / earnings per share.', 'A DCF discounts future cash, and is very sensitive to its assumptions.'],
    hints: ['Debt is on the balance sheet.', 'P/E of $100 over $5 is 20.', 'Higher discount rate, lower value.'],
    build(ctx) {
      const { h } = ctx; Object.assign(FD, { g: 5, r: 10 }); const pick = {}
      const IT = [['Revenue (sales)', 'inc'], ['Net profit', 'inc'], ['Total debt owed', 'bal'], ['Cash in the bank', 'bal'], ['Cash from operations', 'cf'], ['Cash spent on equipment', 'cf']]
      const ST = [['inc', 'Income statement'], ['bal', 'Balance sheet'], ['cf', 'Cash flow statement']]
      const msg = h('div', { class: 'gk-ed-msg', 'data-testid': 'fd-msg' }), pin = h('input', { 'data-testid': 'fd-pe', placeholder: 'P/E?', style: 'padding:8px;width:90px;background:#02060a;color:#eafcff;border:1px solid var(--border);border-radius:8px' })
      const rows = IT.map(([n], i) => h('div', { class: 'gk-row' }, h('span', { style: 'flex:1;min-width:200px' }, n), sel2(h, 'fd-sel-' + i, ST, v => { pick[i] = v })))
      const chk = h('button', { class: 'gk-btn', 'data-testid': 'fd-check', onclick: () => { const bad = IT.filter((a, i) => pick[i] !== a[1]).length; if (bad) { msg.className = 'gk-ed-msg bad'; msg.textContent = `${bad} wrong or empty. Debts and cash held sit on the balance sheet, sales and profit on the income statement.`; ctx.mistake('fd', undefined, 'sass') } else { msg.className = 'gk-ed-msg good'; msg.textContent = 'All sorted.'; ctx.mark('match') } if (+pin.value === 20) ctx.mark('pe') } }, 'Check')
      const tag = h('span', { class: 'gk-tag hot', 'data-testid': 'fd-tag' }), out = h('pre', { class: 'gk-ed-out', 'data-testid': 'fd-out' }); let base = 0
      const val = () => { let v = 0, cf = 10; for (let y = 1; y <= 10; y++) { cf *= 1 + FD.g / 100; v += cf / Math.pow(1 + FD.r / 100, y) } const tv = cf * 1.03 / ((FD.r / 100) - .03) / Math.pow(1 + FD.r / 100, 10); return v + tv }
      const info = () => { tag.textContent = `Growth ${FD.g}% | discount rate ${FD.r}% | current free cash flow $10 per share`; ctx.refresh() }
      const run = h('button', { class: 'gk-btn ghost', 'data-testid': 'fd-dcf', onclick: () => { const v = val(); out.textContent = `Intrinsic value per share (10 years of cash plus a terminal value): $${v.toFixed(0)}`; if (FD.g === 5 && FD.r === 10) { base = v; ctx.mark('dcf') } if (base && FD.r >= 14 && v <= base * .8) ctx.mark('sens') } }, 'Value it')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, ...rows, h('div', { class: 'gk-row' }, h('span', {}, 'P/E of a $100 stock with $5 earnings per share:'), pin), h('div', { class: 'gk-row' }, chk), msg), h('div', { class: 'gk-lab', style: 'margin-top:8px' }, tag, h('div', { class: 'gk-row' }, sl(h, 'Growth (%)', 'fd-g', 0, 10, 1, FD.g, v => { FD.g = v; info() }), sl(h, 'Discount rate (%)', 'fd-r', 6, 16, 1, FD.r, v => { FD.r = v; info() }), run), out), quizBox); info()
      ctx.quiz(quizBox, [{ q: 'Why does a higher discount rate lower a DCF value?', correct: 0, options: [{ text: 'Future cash is worth less in today\'s money when you demand a higher return', why: 'Yes. Money later is discounted harder.' }, { text: 'The company earns less', why: 'The earnings guess did not change.' }, { text: 'Taxes go up', why: 'Taxes are not in this model.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'A dollar tomorrow is worth less than a dollar today.') })
      ctx.result('idle', 'Three statements', 'Sort the items.')
    }
  })

  /* MACRO */
  const MC = { y: 3, inf: 2, nom: 5 }
  M1({
    id: 'macro', title: 'Rates, bonds and inflation', goal: 'Why bond prices fall when rates rise, and real versus nominal returns.', teaches: 'Interest rates, bond price vs yield, inflation, real return',
    job: 'Order up: a bond with a fixed 3% coupon. Slide the market interest rate and watch its price. Then see what inflation does to a 5% return.',
    intro: `Okay so interest rates are the price of money, and they move everything. A bond is a loan that pays a fixed coupon. If new bonds start paying more, yours (fixed at 3 percent) becomes less attractive, so its price falls. Rates up, bond prices down. And inflation quietly eats returns: what matters is the real return, nominal minus inflation. ${ND}`,
    concepts: ['macro-rates-inflation'],
    steps: [{ id: 'par', text: 'Set the market rate to 3%: the bond is worth exactly 100', how: 'Slide the yield to 3.' }, { id: 'up', text: 'Raise the rate to 6% and see the price drop below 90', how: 'Slide the yield up.' }, { id: 'real', text: 'Make inflation higher than your 5% return and see a negative real return', how: 'Slide inflation above 5.' }, { id: 'quiz', text: 'Answer the question', how: 'Real = nominal minus inflation.' }],
    tea: [
      { title: 'See-saw: rates and bond prices', text: `A 10-year bond paying a 3 percent coupon on 100 is worth 100 when market rates are 3 percent. If rates jump to 6 percent, nobody pays 100 for a 3 percent bond when new ones pay 6, so the price falls until its yield matches: about 78. If rates fall, the price rises above 100. Longer bonds move more.` },
      { title: 'Why stocks care too', text: `Higher rates make borrowing costlier, slow the economy and make safe bonds more attractive compared with risky stocks, and they lower the value of future profits in a DCF (higher discount rate). Central banks raising or cutting rates is one of the biggest scheduled events for markets.` },
      { title: 'Nominal versus real', text: `If your account earns 5 percent but prices rise 7 percent, you can buy 2 percent LESS. Real return is roughly nominal minus inflation. Cash in a low-interest account loses purchasing power when inflation is higher, a quiet cost of "playing safe".` },
      { title: 'The big picture', text: `Growth, inflation and interest rates drive the economic cycle. You do not need to predict them, but you should know when big announcements are scheduled and what they can do. Be humble: even experts miss. ${ND}` },
    ],
    learned: ['Bond prices fall when market rates rise.', 'Real return is roughly nominal minus inflation.', 'Rates affect stocks through borrowing costs and discounting.'],
    hints: ['Rates up, price down.', 'At 3% the price is 100.', 'Inflation above 5% makes a 5% return negative.'],
    build(ctx) {
      const { h } = ctx; Object.assign(MC, { y: 5, inf: 2, nom: 5 })
      const tag = h('span', { class: 'gk-tag hot', 'data-testid': 'mc-tag' }), tag2 = h('span', { class: 'gk-tag hot', 'data-testid': 'mc-tag2' })
      const price = y => { let p = 0; for (let t = 1; t <= 10; t++) p += 3 / Math.pow(1 + y / 100, t); return p + 100 / Math.pow(1 + y / 100, 10) }
      const draw = () => { const p = price(MC.y); tag.textContent = `Market rate ${MC.y}% | a 10-year bond with a 3% coupon is worth ${p.toFixed(1)} (it pays back 100)`; const real = MC.nom - MC.inf; tag2.textContent = `You earn ${MC.nom}% | inflation ${MC.inf}% | real return about ${real}%${real < 0 ? ' (you can buy LESS)' : ''}`
        if (MC.y === 3) ctx.mark('par'); if (MC.y >= 6 && p < 90) ctx.mark('up'); if (MC.inf > MC.nom) ctx.mark('real'); ctx.refresh() }
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, tag, h('div', { class: 'gk-row' }, sl(h, 'Market interest rate (%)', 'mc-y', 1, 10, 1, MC.y, v => { MC.y = v; draw() })), tag2, h('div', { class: 'gk-row' }, sl(h, 'Inflation (%)', 'mc-i', 0, 9, 1, MC.inf, v => { MC.inf = v; draw() }))), quizBox); draw()
      ctx.quiz(quizBox, [{ q: 'Interest rates rise sharply. What usually happens to the price of an existing fixed-coupon bond?', correct: 1, options: [{ text: 'It rises', why: 'That is the opposite.' }, { text: 'It falls', why: 'Yes. New bonds pay more, so old low-coupon bonds are worth less.' }, { text: 'It stays the same', why: 'The market reprices it right away.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Think see-saw.') })
      ctx.result('idle', 'Rate 5%', 'Slide the rate to 3.')
    }
  })

  /* OPTIONS */
  const OP = { type: 'call', K: 100, prem: 4 }
  M1({
    id: 'options', title: 'Draw the hockey stick', goal: 'Calls, puts, premiums, the 100 multiplier and basic strategies.', teaches: 'Call and put payoffs at expiry, breakeven, max loss, covered call, straddle, contract multiplier of 100',
    job: 'Order up: pick an option or a strategy and see its profit at expiry as a picture. Find the breakeven and the biggest possible loss.',
    intro: `Okay so an option is a contract. A call gives you the RIGHT to buy 100 shares at a fixed strike price, a put the right to sell. You pay a premium up front, and that is the most you can lose when you BUY one. At expiry a call is worth max(price - strike, 0), which draws a hockey stick. Strategies are just several options added up. ${ND}`,
    concepts: ['options-basics', 'option-payoffs', 'option-strategies'],
    steps: [{ id: 'call', text: 'Look at a long call and find the breakeven (strike plus premium)', how: 'Press "Long call". Breakeven is 104.' }, { id: 'put', text: 'Look at a long put', how: 'Press "Long put". It profits when the stock falls.' }, { id: 'strad', text: 'Look at a long straddle (call plus put at the same strike)', how: 'Press "Long straddle". It profits from a big move either way.' }, { id: 'quiz', text: 'Answer the question', how: 'One contract is 100 shares.' }],
    tea: [
      { title: 'The hockey stick', text: `Buy a 100-strike call for a $4 premium (a $400 contract, because one contract controls 100 shares). If the stock ends at 100 or below the call expires worthless and you lose the $400, your maximum loss. Above 100 it gains dollar for dollar, so you break even at 104 and profit beyond that. A flat line then a rising line, the hockey stick.` },
      { title: 'Puts and the other side', text: `A put gains when the stock falls: its value at expiry is max(strike - price, 0). The one who SELLS an option collects the premium but takes the other side: a short call has unlimited risk, a short put can lose a lot. Selling options is not free money, it is selling insurance.` },
      { title: 'Strategies are LEGO', text: `A covered call (own 100 shares, sell a call) caps your upside for extra income. A straddle (long call plus long put at the same strike) wins if the stock moves a lot in either direction, and loses both premiums if it stays still. Spreads combine options to limit both risk and reward.` },
      { title: 'Careful', text: `Options expire, which makes them unforgiving, and they use leverage. Many beginners lose their whole premium again and again. Paper trade them, understand the maximum loss before every trade, and remember the 100 multiplier. ${ND}` },
    ],
    learned: ['A call is the right to buy, a put the right to sell, one contract is 100 shares.', 'A buyer can lose at most the premium, and breakeven is strike plus premium for a call.', 'Strategies combine options, a straddle bets on a big move.'],
    hints: ['Call breakeven: 104.', 'Put gains when price falls.', 'Premium $4 means $400 per contract.'],
    build(ctx) {
      const { h, ns } = ctx; Object.assign(OP, { type: 'call', K: 100, prem: 4 })
      const svg = box(ctx, 460, 230), g = ns('g'), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'op-tag' }); svg.append(g)
      const pay = (S, t) => { const K = OP.K, p = OP.prem; if (t === 'call') return Math.max(S - K, 0) - p; if (t === 'put') return Math.max(K - S, 0) - p; if (t === 'strad') return Math.max(S - K, 0) + Math.max(K - S, 0) - 2 * p; return Math.max(S - K, 0) - p }
      const draw = () => { const t = OP.type, X = S => 10 + (S - 70) / 60 * 440, Y = v => 115 - v * 4.2; g.replaceChildren(ns('line', { x1: 10, x2: 450, y1: 115, y2: 115, stroke: DIM }), ns('line', { x1: X(OP.K), x2: X(OP.K), y1: 20, y2: 210, stroke: DIM, 'stroke-dasharray': '3 3' }), txt(ns, X(OP.K) + 4, 28, 'strike ' + OP.K), ns('polyline', { fill: 'none', stroke: GD, 'stroke-width': 3, points: Array.from({ length: 61 }, (_, i) => `${X(70 + i)},${Y(pay(70 + i, t))}`).join(' ') }))
        const maxLoss = t === 'strad' ? 2 * OP.prem : OP.prem, be = t === 'call' ? [OP.K + OP.prem] : t === 'put' ? [OP.K - OP.prem] : [OP.K - 2 * OP.prem, OP.K + 2 * OP.prem]
        tag.textContent = `${{ call: 'Long call', put: 'Long put', strad: 'Long straddle' }[t]} | strike ${OP.K}, premium $${OP.prem} per share = $${OP.prem * 100} per contract | max loss $${maxLoss * 100} | breakeven ${be.join(' and ')}`; ctx.mark(t); ctx.refresh() }
      const mk = (k, l) => h('button', { class: 'gk-btn ghost', 'data-testid': 'op-' + k, onclick: () => { OP.type = k; draw() } }, l)
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, tag, h('div', { class: 'gk-row' }, mk('call', 'Long call'), mk('put', 'Long put'), mk('strad', 'Long straddle')), h('div', { class: 'gk-row' }, sl(h, 'Premium per share ($)', 'op-p', 1, 8, 1, OP.prem, v => { OP.prem = v; draw() }))), quizBox)
      ctx.quiz(quizBox, [{ q: 'You buy one call contract with a $3 premium. What is the most you can lose?', correct: 1, options: [{ text: '$3', why: 'One contract is 100 shares, so multiply by 100.' }, { text: '$300', why: 'Yes. $3 x 100 shares, the whole premium.' }, { text: 'Unlimited', why: 'That is the risk of SELLING a call.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'The 100 multiplier.') }); draw()
      ctx.result('idle', 'Long call', 'Press the strategy buttons.')
    }
  })

  /* GREEKS */
  const GK = { S: 100, T: 30, iv: 40, after: false }
  M1({
    id: 'greeks', title: 'Delta, theta and the IV crush', goal: 'How an option price reacts to the stock, to time, and to volatility.', teaches: 'Delta, theta, vega, implied volatility, IV crush after events',
    job: 'Order up: a call option with sliders for the stock price, days left and volatility. See delta move the price, time melt it, and an earnings IV crush wipe out value even when the stock does not move.',
    intro: `Okay so the Greeks are just how sensitive an option's price is to things. Delta: how much the option moves per $1 in the stock. Theta: how much value melts away per day (time decay). Vega: how much it moves when implied volatility (IV, the market's guess of future swings) changes. And after a big event, IV collapses, called an IV crush. ${ND}`,
    concepts: ['the-greeks', 'implied-volatility'],
    steps: [{ id: 'delta', text: 'Raise the stock from 100 to 105 and see the call price rise by about delta times $5', how: 'Slide the stock price up.' }, { id: 'theta', text: 'Slide the days left down to 10 or fewer and watch time melt the option', how: 'Slide days to 10.' }, { id: 'crush', text: 'Press "Earnings happen": IV drops from 80% to 30% and the price collapses', how: 'Press the button. The stock price does not even move.' }, { id: 'quiz', text: 'Answer the question', how: 'Vega is about volatility.' }],
    tea: [
      { title: 'Delta, the speedometer', text: `A call with delta 0.5 gains about $0.50 when the stock rises $1 and loses $0.50 when it falls. Delta runs from 0 (far out of the money, almost never pays) to 1 (deep in the money, behaves like the stock). It is also a rough probability of finishing in the money.` },
      { title: 'Theta, the melting ice cube', text: `An option's price has two pieces: intrinsic value (what it pays now) and time value. Time value melts as expiry nears, and the melting speeds up in the last weeks. Buyers fight theta every day, sellers collect it. With 10 days left the same call is worth far less than with 30, even if the stock has not moved.` },
      { title: 'Vega and the IV crush', text: `Implied volatility is backed out of option prices: how much movement the market expects. Before earnings IV is high, so options are expensive. Right after the news, the uncertainty is gone and IV collapses, so the option loses value even if the stock moved in your favor a little. Buyers of options into earnings often get hit by this crush.` },
      { title: 'Why it matters', text: `The Greeks let you see what you actually own: direction (delta), time (theta) and volatility (vega). Many "I was right but still lost" stories are theta or IV. Trade small, and paper trade options before risking money. ${ND}` },
    ],
    learned: ['Delta is the price change per $1 in the stock.', 'Theta is time decay and speeds up near expiry.', 'IV collapses after events, hurting option buyers (IV crush).'],
    hints: ['Delta near 0.5 at the money.', 'Fewer days, lower price.', 'Vega is exposure to IV.'],
    build(ctx) {
      const { h } = ctx; Object.assign(GK, { S: 100, T: 30, iv: 40, after: false }); let first = null
      const tag = h('span', { class: 'gk-tag hot', 'data-testid': 'gk-tag' }), out = h('pre', { class: 'gk-ed-out', 'data-testid': 'gk-out' })
      const draw = () => { const v = (GK.after ? 30 : GK.iv) / 100, r = bs(GK.S, 100, GK.T / 365, GK.iv >= 60 && !GK.after ? .8 : v), p = r.c
        tag.textContent = `Stock ${GK.S}, strike 100, ${GK.T} days left, IV ${GK.after ? 30 : (GK.iv >= 60 ? 80 : GK.iv)}% | call price $${p.toFixed(2)} | delta ${r.delta.toFixed(2)} | vega $${r.vega.toFixed(2)} per 1% IV`; if (first === null) first = p
        if (GK.S === 105) ctx.mark('delta'); if (GK.T <= 10) ctx.mark('theta'); ctx.refresh() }
      const ev = h('button', { class: 'gk-btn ghost', 'data-testid': 'gk-crush', onclick: () => { const b = bs(GK.S, 100, GK.T / 365, .8).c, a = bs(GK.S, 100, GK.T / 365, .3).c; out.textContent = `Before earnings (IV 80%): call $${b.toFixed(2)}\nAfter earnings (IV 30%), stock unchanged at ${GK.S}: call $${a.toFixed(2)}\nIV crush: -${((1 - a / b) * 100).toFixed(0)}% of the option value gone, with no move in the stock.`; ctx.mark('crush') } }, 'Earnings happen')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, tag, h('div', { class: 'gk-row' }, sl(h, 'Stock price', 'gk-s', 90, 110, 1, GK.S, v => { GK.S = v; draw() }), sl(h, 'Days to expiry', 'gk-t', 3, 60, 1, GK.T, v => { GK.T = v; draw() }), ev), out), quizBox); draw()
      ctx.quiz(quizBox, [{ q: 'You bought a call before earnings. The stock barely moves, but the option loses much of its value. Why?', correct: 0, options: [{ text: 'Implied volatility collapsed after the event (IV crush) and time passed', why: 'Yes. Vega and theta both worked against you.' }, { text: 'The exchange changed the strike', why: 'Strikes do not change.' }, { text: 'Delta became 1', why: 'Delta is about direction, not this loss.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Volatility and time, not direction.') })
      ctx.result('idle', 'At the money call', 'Slide the stock to 105.')
    }
  })

  /* FUTURES */
  const FU = { n: 1, pts: 0 }
  M1({
    id: 'futures', title: 'A contract worth 50 times the index', goal: 'Futures contract sizes, leverage and margin calls in forex, futures and CFDs.', teaches: 'Contract multiplier, notional value, margin, leverage, margin call',
    job: 'Order up: one E-mini index futures contract is worth 50 dollars per point. See how a small move turns into real money, and how margin makes a loss arrive fast.',
    intro: `Okay so futures are standardized contracts to buy or sell something later. An E-mini S&P futures contract is worth $50 per index point. With the index at 5,000 one contract controls $250,000 of exposure, but you only post about $12,000 as margin. That is leverage, and it cuts both ways. Forex and CFDs work with similar leverage. ${ND}`,
    concepts: ['futures-forex-cfds'],
    steps: [{ id: 'pl', text: 'Move the index up 10 points with 1 contract and read the profit ($500)', how: 'Slide points to +10.' }, { id: 'lev', text: 'Read the exposure: 1 contract at 5,000 controls $250,000', how: 'Look at the notional line.' }, { id: 'call', text: 'Move the index against you until your account hits a margin call', how: 'Slide points down to -80 or lower.' }, { id: 'quiz', text: 'Answer the question', how: 'Multiplier is $50 per point.' }],
    tea: [
      { title: 'Points and dollars', text: `For the E-mini S&P, each index point is $50. A 10 point move on 1 contract is $500, and 100 points is $5,000. The contract has a fixed size, expiry date and rules, set by the exchange, which makes it easy to trade and compare.` },
      { title: 'Leverage and margin', text: `You do not pay $250,000. You post margin, a good-faith deposit around $12,000 here. That means a 5 percent move in the index (250 points, $12,500) can wipe the whole margin. The exposure is 20 times what you put up. Small accounts and big leverage is how most blow-ups happen.` },
      { title: 'Margin calls', text: `If losses push your account below the maintenance margin, the broker demands more money or closes your position, often at the worst moment. With a $15,000 account and 1 contract, about 80 points against you (a 1.6 percent move) triggers it. This is the leverage lesson with real numbers.` },
      { title: 'Forex and CFDs', text: `Forex trades currency pairs, usually with high leverage. CFDs are contracts for difference with a broker. They add overnight financing and wider costs, and they are banned or restricted for retail in some countries. The rule: know the exact contract size, the margin and the worst case before you click. ${ND}` },
    ],
    learned: ['Futures have a fixed contract multiplier, $50 per point for the E-mini S&P.', 'Margin is a small deposit controlling a much larger exposure.', 'A small adverse move can trigger a margin call.'],
    hints: ['10 points times $50 is $500.', 'Notional is price times multiplier.', 'About 80 points down hits the call.'],
    build(ctx) {
      const { h } = ctx; Object.assign(FU, { n: 1, pts: 0 })
      const tag = h('span', { class: 'gk-tag hot', 'data-testid': 'fu-tag' }), tag2 = h('span', { class: 'gk-tag hot', 'data-testid': 'fu-tag2' })
      const draw = () => { const pl = FU.pts * 50 * FU.n, eq = 15000 * FU.n + pl, call = eq <= 11000 * FU.n
        tag.textContent = `${FU.n} contract(s) | index moves ${FU.pts} points | profit/loss ${pl >= 0 ? '+' : '-'}$${Math.abs(pl).toLocaleString()}`; tag2.textContent = `Exposure: ${FU.n} x 5,000 x $50 = $${(FU.n * 250000).toLocaleString()} | account $${eq.toLocaleString()} | ${call ? 'MARGIN CALL: the broker closes you out' : 'ok'}`
        if (FU.pts === 10 && FU.n === 1) ctx.mark('pl'); if (FU.n >= 1) ctx.mark('lev'); if (call) ctx.mark('call'); ctx.refresh() }
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, tag, tag2, h('div', { class: 'gk-row' }, sl(h, 'Index move (points)', 'fu-p', -150, 150, 10, FU.pts, v => { FU.pts = v; draw() }), sl(h, 'Contracts', 'fu-n', 1, 3, 1, FU.n, v => { FU.n = v; draw() }))), quizBox); draw()
      ctx.quiz(quizBox, [{ q: 'One E-mini S&P contract is $50 per point. The index rises 4 points. Your profit on 1 contract is...', correct: 1, options: [{ text: '$4', why: 'Multiply by the $50 multiplier.' }, { text: '$200', why: 'Yes. 4 x $50.' }, { text: '$20,000', why: 'That is far too large.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Points times $50.') })
      ctx.result('idle', '1 contract', 'Slide the index.')
    }
  })

  /* JOURNAL */
  M1({
    id: 'journal', title: 'Your personal data set', goal: 'Journal trades, compute win rate and expectancy, and find the mistakes.', teaches: 'Trade journal, win rate, average win and loss, expectancy, following the plan vs breaking it',
    job: 'Order up: twelve simulated trades from a journal. Tag which ones followed the plan, compute the stats, and see which habit costs the most.',
    intro: `Okay so a trading journal is the cheapest edge there is. For every trade write the setup, the plan, what happened, and whether you followed your rules. After a few dozen trades you have your own data: win rate, average win, average loss, expectancy, and which mistakes cost you. Below are twelve simulated trades, results in R (multiples of the risk). ${ND}`,
    concepts: ['journaling'],
    steps: [{ id: 'stats', text: 'Press "Compute stats" for the whole journal', how: 'Read win rate and expectancy.' }, { id: 'tag', text: 'Tag all twelve trades as "followed plan" or "broke plan"', how: 'Use each drop-down. Look at the notes.' }, { id: 'insight', text: 'Press "Compare" and see which group made money', how: 'Plan followers versus plan breakers.' }, { id: 'quiz', text: 'Answer the question', how: 'The mistakes cost the most.' }],
    tea: [
      { title: 'Win rate is only half the story', text: `The twelve trades won 6 and lost 6, a 50 percent win rate, yet the account ended barely positive. Expectancy = win rate x average win - loss rate x average loss. The size of the wins and losses matters as much as how often. That connects to the reward-to-risk lesson.` },
      { title: 'Plan followers versus plan breakers', text: `Trades where the plan was followed averaged a healthy gain. Trades marked "moved my stop", "revenge trade" or "chased the move" lost much more on average. The market was not the problem, the breaking of the rules was. A journal exposes this because feelings blur memory.` },
      { title: 'What to record', text: `Date, instrument, setup, entry, stop, target, size, result in R, a one-line reason, a screenshot, and a tag for emotions and rule breaks. Review weekly, not after every trade, and look for patterns: which setup, which time of day, which mood.` },
      { title: 'Honesty tools', text: `Be careful of small samples: 12 trades prove nothing, 100 start to say something. And record the losses honestly, since the journal is only useful if you lie to nobody. ${ND}` },
    ],
    learned: ['Expectancy combines win rate with average win and loss.', 'Breaking your own rules is often the biggest cost.', 'Record every trade and review in batches.'],
    hints: ['Look at the note column.', 'Revenge and chasing broke the plan.', 'Compare the average R.'],
    build(ctx) {
      const { h } = ctx
      const T = [['Pullback to the average, textbook entry', 1.9, 1], ['Moved my stop wider, hope', -2.6, 0], ['Breakout with volume, as planned', 2.2, 1], ['Revenge trade right after a loss', -2.1, 0], ['Planned stop hit, small loss', -1, 1], ['Chased a move that already ran', -1.8, 0], ['Waited for my setup, hit target', 2.0, 1], ['Planned stop hit, small loss', -1, 1], ['Added to a loser, doubled down', -3.1, 0], ['Followed the exit rule', 1.4, 1], ['Planned stop hit, small loss', -1, 1], ['FOMO entry with no stop', -0.6, 0]]
      const pick = {}; const out = h('pre', { class: 'gk-ed-out', 'data-testid': 'jr-out' }), msg = h('div', { class: 'gk-ed-msg', 'data-testid': 'jr-msg' })
      const rows = T.map(([n, r], i) => h('div', { class: 'gk-row' }, h('span', { style: 'flex:1;min-width:230px' }, `${i + 1}. ${n}`), h('span', { class: 'gk-tag', style: `border-color:${r > 0 ? GR : RD}` }, (r > 0 ? '+' : '') + r + ' R'), sel2(h, 'jr-sel-' + i, [['1', 'Followed plan'], ['0', 'Broke plan']], v => { pick[i] = v })))
      const st = h('button', { class: 'gk-btn', 'data-testid': 'jr-stats', onclick: () => { const w = T.filter(t => t[1] > 0), l = T.filter(t => t[1] < 0), aw = w.reduce((a, t) => a + t[1], 0) / w.length, al = l.reduce((a, t) => a - t[1], 0) / l.length, wr = w.length / T.length; out.textContent = `Trades: ${T.length} | win rate ${(wr * 100).toFixed(0)}% | average win +${aw.toFixed(2)} R | average loss -${al.toFixed(2)} R\nExpectancy = ${(wr * aw - (1 - wr) * al).toFixed(2)} R per trade`; ctx.mark('stats') } }, 'Compute stats')
      const cmp = h('button', { class: 'gk-btn ghost', 'data-testid': 'jr-compare', onclick: () => { if (Object.keys(pick).length < T.length) { msg.className = 'gk-ed-msg bad'; msg.textContent = 'Tag all twelve trades first.'; return } const wrong = T.filter((t, i) => String(t[2]) !== pick[i]).length; if (wrong) { msg.className = 'gk-ed-msg bad'; msg.textContent = `${wrong} tags do not match the notes. Revenge, chasing, doubling down and moving stops break the plan.`; ctx.mistake('jr', undefined, 'sass'); return } ctx.mark('tag'); const f = T.filter(t => t[2]), b = T.filter(t => !t[2]), af = f.reduce((a, t) => a + t[1], 0) / f.length, ab = b.reduce((a, t) => a + t[1], 0) / b.length; msg.className = 'gk-ed-msg good'; msg.textContent = `Followed the plan (${f.length} trades): average ${af.toFixed(2)} R. Broke the plan (${b.length} trades): average ${ab.toFixed(2)} R. The rule-breaking cost far more than the market did.`; ctx.mark('insight') } }, 'Compare')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, ...rows, h('div', { class: 'gk-row' }, st, cmp), out, msg), quizBox)
      ctx.quiz(quizBox, [{ q: 'A trader wins half their trades. Can they still lose money overall?', correct: 0, options: [{ text: 'Yes, if the average loss is bigger than the average win', why: 'Yes. Expectancy needs both the rate and the sizes.' }, { text: 'No, 50 percent always breaks even', why: 'Only if wins and losses are equal.' }, { text: 'Only with leverage', why: 'It happens at any size.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Think about the average win and the average loss.') })
      ctx.result('idle', 'Twelve trades', 'Compute the stats.')
    }
  })

  /* RULES */
  const RL = { f: 10, s: 30, slip: 0, entry: '', exit: '', size: '', stop: '' }
  M1({
    id: 'rules', title: 'From a hunch to exact rules', goal: 'Turn an idea into precise rules, backtest it, and see slippage eat the edge.', teaches: 'What algo trading is, exact rules (entry, exit, size, stop), moving average crossover, slippage and costs',
    job: 'Order up: an idea like "buy when the trend turns up" is not a strategy. Fill in the exact rule card, backtest a moving average crossover on simulated prices, then add slippage and watch the result change.',
    intro: `Okay so algorithmic trading just means trading with rules written so exactly that a computer could follow them: what triggers an entry, what triggers an exit, how big, and where the stop is. Vague ideas fail the test of exactness. Then you backtest on history, with real-world frictions like slippage, the gap between the price you expected and the price you got. ${ND}`,
    concepts: ['what-is-algo-trading', 'idea-to-rules', 'execution-slippage', 'strategy-types'],
    steps: [{ id: 'card', text: 'Fill in all four rule fields on the rule card', how: 'Pick an entry, an exit, a size and a stop from the drop-downs.' }, { id: 'run', text: 'Run the backtest on the simulated series', how: 'Press "Run backtest".' }, { id: 'slip', text: 'Set slippage to 0.3% per trade and run again, then compare', how: 'Slide slippage up and press Run.' }, { id: 'quiz', text: 'Answer the question', how: 'Costs eat small edges.' }],
    tea: [
      { title: 'Exact means exact', text: `"Buy when the trend turns up" is an opinion. "Buy at the next open after the 10-day average crosses above the 30-day average, risk 1 percent of the account, exit on the opposite cross, hard stop 5 percent below entry" is a strategy. If two people could read the rule and take different trades, it is not exact enough to test.` },
      { title: 'Strategy families', text: `Trend following buys strength and sells weakness, and it wins big on rare long trends and bleeds in chop. Mean reversion bets that stretched prices snap back, and it wins often but can lose big when a trend does not stop. Breakouts, carry and arbitrage are other families. Each fits some markets and fails in others.` },
      { title: 'Slippage and costs', text: `The backtest assumed you trade at the price you see. Live, you pay the spread, commissions, and slippage as prices move before your order fills (and latency makes it worse). With a thin edge, a 0.3 percent cost per trade can turn a winner into a loser. Always backtest with realistic costs.` },
      { title: 'Next: honesty', text: `A good-looking backtest can still be overfitting. Test on data you did not tune on, use few parameters, and expect live results to be worse. This links straight to the backtest and Monte Carlo lessons. ${ND}` },
    ],
    learned: ['An exact rule names entry, exit, size and stop.', 'Strategy families win in some regimes and lose in others.', 'Slippage and costs can erase a thin edge.'],
    hints: ['Fill all four fields.', 'Run first without slippage.', 'Compare with buy and hold.'],
    build(ctx) {
      const { h, ns } = ctx; Object.assign(RL, { f: 10, s: 30, slip: 0, entry: '', exit: '', size: '', stop: '' })
      const svg = box(ctx, 460, 170), g = ns('g'), out = h('pre', { class: 'gk-ed-out', 'data-testid': 'rl-out' }), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'rl-tag' }); svg.append(g)
      const sma = (p, n) => p.map((_, i) => (i < n - 1 ? null : p.slice(i - n + 1, i + 1).reduce((a, b) => a + b) / n))
      const full = () => RL.entry && RL.exit && RL.size && RL.stop
      const chk = () => { if (full()) ctx.mark('card') }
      const run = h('button', { class: 'gk-btn', 'data-testid': 'rl-run', onclick: () => { if (!full()) { out.textContent = 'Fill in all four rule fields first. A computer needs exact rules.'; ctx.mistake('rl', 'Vague rules cannot be coded or tested.', 'sass'); return }
        const p = walk(33, 300, .011, .0004), a = sma(p, RL.f), b = sma(p, RL.s); let eq = 1, pos = 0, trades = 0; const curve = []
        for (let i = 1; i < p.length; i++) { if (a[i] !== null && b[i] !== null) { const want = a[i - 1] > b[i - 1] ? 1 : 0; if (want !== pos) { pos = want; trades++; eq *= 1 - RL.slip / 100 } } if (pos) eq *= p[i] / p[i - 1]; curve.push(eq) }
        const bh = p[p.length - 1] / p[0]; g.replaceChildren(txt(ns, 6, 12, 'strategy equity (gold) and buy and hold (blue)'), line(ns, curve, 440, 130, 10, 24, GD, Math.min(...curve, 1, bh), Math.max(...curve, bh)), line(ns, p.map(v => v / p[0]), 440, 130, 10, 24, BL, Math.min(...curve, 1, bh), Math.max(...curve, bh)))
        out.textContent = `Rule: ${RL.f}/${RL.s} day crossover | trades ${trades} | slippage ${RL.slip}% per trade\nStrategy: ${((eq - 1) * 100).toFixed(0)}% | buy and hold: ${((bh - 1) * 100).toFixed(0)}%`; ctx.mark('run'); if (RL.slip >= .3) ctx.mark('slip') } }, 'Run backtest')
      const fld = (id, lab, opts, key) => h('div', { class: 'gk-row' }, h('b', { style: 'min-width:80px' }, lab), sel2(h, id, opts, v => { RL[key] = v; chk() }))
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, h('div', { class: 'gk-tag hot' }, 'The rule card'), fld('rl-entry', 'Entry', [['x', 'Buy at the next open after the fast average crosses above the slow'], ['v', 'Buy when it feels strong']], 'entry'), fld('rl-exit', 'Exit', [['x', 'Sell at the next open after the fast average crosses below the slow'], ['v', 'Sell when I get nervous']], 'exit'), fld('rl-size', 'Size', [['x', 'Risk 1% of the account per trade'], ['v', 'Whatever feels right']], 'size'), fld('rl-stop', 'Stop', [['x', 'Hard stop 5% below entry'], ['v', 'Mental stop']], 'stop')), h('div', { class: 'gk-lab', style: 'margin-top:8px' }, svg, h('div', { class: 'gk-row' }, sl(h, 'Slippage per trade (%)', 'rl-slip', 0, .6, .1, 0, v => { RL.slip = v; tag.textContent = 'Slippage ' + v + '%' }), run), tag, out), quizBox)
      ctx.quiz(quizBox, [{ q: 'Which of these is an EXACT, testable rule?', correct: 1, options: [{ text: 'Buy when the stock looks strong', why: 'Two people would pick different trades.' }, { text: 'Buy at the next open when the 10-day average crosses above the 30-day, stop 5% below', why: 'Yes. A computer could follow it.' }, { text: 'Sell if I get a bad feeling', why: 'Feelings are not testable.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Could a computer follow it?') })
      ctx.result('idle', 'Rule card', 'Fill in all four fields.')
    }
  })

  /* PAIRS */
  const PR = { z: 2, broke: false }
  M1({
    id: 'pairs', title: 'Trade the rubber band', goal: 'Mean reversion and pairs trading: bet that a stretched spread snaps back, and what happens when it does not.', teaches: 'Spread, z-score, mean reversion, pairs trading, regime break',
    job: 'Order up: two related stocks drift together. When their gap stretches, bet it will shrink. Run it, then break the relationship and see the danger.',
    intro: `Okay so mean reversion bets that prices stretched far from normal tend to snap back, like a rubber band. Pairs trading applies this to two related stocks: when their price gap (the spread) is unusually wide, short the rich one and buy the cheap one, expecting the gap to close. The z-score says how many standard deviations the spread is from its average. It works until the relationship breaks. ${ND}`,
    concepts: ['mean-reversion-pairs'],
    steps: [{ id: 'z', text: 'Look at the spread and its z-score swinging around zero', how: 'Watch the z-score line.' }, { id: 'trade', text: 'Trade when |z| passes 2 and press Run', how: 'Leave the entry at 2 and press Run.' }, { id: 'break', text: 'Break it: switch on "relationship breaks" and run again', how: 'Press the button then Run.' }, { id: 'quiz', text: 'Answer the question', how: 'The danger is a permanent change.' }],
    tea: [
      { title: 'Spread and z-score', text: `Take two stocks that usually move together, like two oil companies. Their price gap wiggles around an average. The z-score = (gap - average) / standard deviation. Beyond +2 means unusually wide, beyond -2 unusually narrow. If the gap is a stable rubber band, extremes tend to revert.` },
      { title: 'The trade', text: `When z hits +2, short the expensive stock and buy the cheap one in matched dollar amounts, then exit when z returns to 0. You are betting on the relationship, not on the market going up or down, so the trade is partly hedged. Many small wins pile up, minus costs on four legs of trading.` },
      { title: 'When the band snaps', text: `If the companies change (a merger, a scandal, a new technology), the gap can drift away permanently. Your "cheap" stock keeps getting cheaper, and the loss grows without limit. In the simulation the broken relationship wiped out many small wins. This is the classic way mean-reversion strategies blow up: steady gains, rare huge loss.` },
      { title: 'Rules for sanity', text: `Test the relationship on separate data, use a stop on the z-score (exit if it passes 4), keep sizes small, and include costs and borrowing fees for shorts. Also remember that correlation can vanish exactly when you need it. ${ND}` },
    ],
    learned: ['The z-score measures how stretched the spread is.', 'Pairs trading bets on the gap closing, not on market direction.', 'If the relationship breaks, losses can be large, so use a stop.'],
    hints: ['Enter at |z| over 2.', 'Exit at 0.', 'Use a stop at 4.'],
    build(ctx) {
      const { h, ns } = ctx; Object.assign(PR, { z: 2, broke: false })
      const svg = box(ctx, 460, 200), g = ns('g'), out = h('pre', { class: 'gk-ed-out', 'data-testid': 'pr-out' }), tag = h('span', { class: 'gk-tag hot', 'data-testid': 'pr-tag' }); svg.append(g)
      const series = () => { const r = rng(PR.broke ? 91 : 61), N = 250, sp = []; let x = 0; for (let i = 0; i < N; i++) { x = x * .9 + gz(r) * .5 + (PR.broke && i > 150 ? .25 : 0); sp.push(x) } const m = sp.slice(0, 100).reduce((a, b) => a + b) / 100, sd = Math.sqrt(sp.slice(0, 100).reduce((a, b) => a + (b - m) ** 2, 0) / 100); return sp.map(v => (v - m) / sd) }
      const draw = () => { const z = series(); g.replaceChildren(txt(ns, 6, 12, 'z-score of the spread'), ns('line', { x1: 10, x2: 450, y1: 100, y2: 100, stroke: DIM }), ns('line', { x1: 10, x2: 450, y1: 100 - PR.z * 20, y2: 100 - PR.z * 20, stroke: RD, 'stroke-dasharray': '3 3' }), ns('line', { x1: 10, x2: 450, y1: 100 + PR.z * 20, y2: 100 + PR.z * 20, stroke: GR, 'stroke-dasharray': '3 3' }), ns('polyline', { fill: 'none', stroke: GD, 'stroke-width': 2, points: z.map((v, i) => `${10 + i / 249 * 440},${Math.max(10, Math.min(190, 100 - v * 20))}`).join(' ') })); tag.textContent = `Entry at |z| > ${PR.z} | relationship ${PR.broke ? 'BREAKS after day 150' : 'stable'}`; ctx.mark('z'); ctx.refresh() }
      const run = h('button', { class: 'gk-btn', 'data-testid': 'pr-run', onclick: () => { const z = series(); let pos = 0, entry = 0, pnl = 0, n = 0, wins = 0; for (let i = 0; i < z.length; i++) { if (!pos && Math.abs(z[i]) > PR.z) { pos = z[i] > 0 ? -1 : 1; entry = z[i] } else if (pos && ((pos === -1 && z[i] <= 0) || (pos === 1 && z[i] >= 0))) { const g2 = pos * (z[i] - entry) - .15; pnl += g2; n++; if (g2 > 0) wins++; pos = 0 } }
        if (pos) { const g2 = pos * (z[z.length - 1] - entry) - .15; pnl += g2; n++; out.textContent = '' }
        out.textContent = `${n} trades, ${wins} winners | total P&L ${pnl.toFixed(1)} (in z units, after costs)${pos ? '\nOne trade is STILL OPEN at the end, deep in the red.' : ''}`; ctx.mark('trade'); if (PR.broke) ctx.mark('break') } }, 'Run')
      const br = h('button', { class: 'gk-btn ghost', 'data-testid': 'pr-break', onclick: () => { PR.broke = !PR.broke; br.textContent = PR.broke ? 'Relationship stable again' : 'Relationship breaks'; draw() } }, 'Relationship breaks')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, svg, tag, h('div', { class: 'gk-row' }, sl(h, 'Entry z-score', 'pr-z', 1, 3, .5, PR.z, v => { PR.z = v; draw() }), run, br), out), quizBox); draw()
      ctx.quiz(quizBox, [{ q: 'What is the biggest danger in a mean-reversion pairs trade?', correct: 0, options: [{ text: 'The relationship changes permanently and the spread never comes back', why: 'Yes. Small steady wins, then one large loss.' }, { text: 'The z-score is too small', why: 'That just means fewer trades.' }, { text: 'It always wins too much', why: 'That would not be a danger.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'What if the band snaps?') })
      ctx.result('idle', 'Stable pair', 'Press Run.')
    }
  })

  /* PORTFOLIO */
  const PF = { rho: 1 }
  M1({
    id: 'portfolio', title: 'Two assets, one portfolio', goal: 'Correlation, diversification and portfolio-level risk rules.', teaches: 'Correlation, portfolio volatility, diversification benefit, per-position and total risk limits',
    job: 'Order up: two assets, each 20% volatile, held 50/50. Slide their correlation and watch the portfolio volatility fall, rise or vanish.',
    intro: `Okay so diversification is the one free lunch in finance, but only if the assets do not move together. Correlation runs from -1 (opposite) to +1 (identical). Two 20 percent volatile assets held 50/50 have a portfolio volatility between 0 and 20 percent depending on their correlation: sigma_p = 20 x sqrt((1 + rho) / 2). At correlation 1 you diversified nothing. ${ND}`,
    concepts: ['portfolio-rules', 'correlation-portfolios'],
    steps: [{ id: 'one', text: 'Set correlation to +1: no diversification at all (20%)', how: 'Slide to 1.' }, { id: 'zero', text: 'Set correlation to 0: volatility drops to about 14%', how: 'Slide to 0.' }, { id: 'neg', text: 'Set correlation to -0.5 or lower and see risk fall sharply', how: 'Slide to -0.5.' }, { id: 'quiz', text: 'Answer the question', how: 'Look at the formula.' }],
    tea: [
      { title: 'The diversification formula', text: `For two equal assets of volatility 20 percent held 50/50, portfolio volatility = 20 x sqrt((1 + rho) / 2). At rho = 1 it is 20, no benefit. At 0 it is 14.1, a 30 percent reduction. At -0.5 it is 10, and at -1 it is 0, perfect hedging. Same expected return, much lower risk: that is the free lunch.` },
      { title: 'Correlations are not constant', text: `In a crash, correlations jump toward 1: everything falls together, exactly when you wanted protection. Stocks across countries and sectors are far more correlated in panics. So diversification across truly different things (bonds, cash, different strategies) matters more than owning 20 similar tech stocks.` },
      { title: 'Portfolio-level rules', text: `Per-trade rules are not enough. Cap the risk per position (say 1 percent), the total risk at once (say 5 percent), the share in one sector, and the number of correlated trades. Three trades that are all really the same bet count as one big trade. A drawdown stop on the whole account stops a bad month from becoming a ruin.` },
      { title: 'Takeaway', text: `Before adding a position, ask how it correlates with what you hold. The best diversifier is not the one that wins most but the one that zigs when others zag. ${ND}` },
    ],
    learned: ['Portfolio volatility falls as correlation falls, 20 x sqrt((1 + rho) / 2) here.', 'Correlations rise toward 1 in crashes.', 'Limit risk per position, per sector and in total.'],
    hints: ['At rho = 1 nothing is gained.', 'At 0 volatility is 14%.', 'At -1 it is 0%.'],
    build(ctx) {
      const { h } = ctx; PF.rho = 1
      const tag = h('span', { class: 'gk-tag hot', 'data-testid': 'pf-tag' }), bar = h('div', { style: 'height:18px;background:#1a120a;border:1px solid var(--border);border-radius:8px;overflow:hidden' }, h('div', { 'data-testid': 'pf-bar', style: 'height:100%;width:0;background:linear-gradient(90deg,#34d399,#ffc233,#ff4d5e)' }))
      const draw = () => { const sp = 20 * Math.sqrt((1 + PF.rho) / 2); tag.textContent = `Correlation ${PF.rho.toFixed(1)} | each asset 20% volatile | 50/50 portfolio volatility = ${sp.toFixed(1)}%`; bar.firstChild.style.width = sp / 20 * 100 + '%'
        if (PF.rho === 1) ctx.mark('one'); if (PF.rho === 0) ctx.mark('zero'); if (PF.rho <= -.5) ctx.mark('neg'); ctx.refresh() }
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, tag, bar, h('div', { class: 'gk-row' }, sl(h, 'Correlation of the two assets', 'pf-r', -1, 1, .5, PF.rho, v => { PF.rho = v; draw() }))), quizBox)
      ctx.quiz(quizBox, [{ q: 'In a market crash, correlations between most risky assets tend to...', correct: 0, options: [{ text: 'Rise toward 1, so diversification helps less when you need it', why: 'Yes. Everything sells off together.' }, { text: 'Fall to -1', why: 'That would be perfect hedging, rare in a panic.' }, { text: 'Stay exactly the same', why: 'They are not constant.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Think about 2008 and 2020.') }); draw()
      ctx.result('idle', 'Correlation 1', 'Slide it down.')
    }
  })

  /* RETURNS */
  const RT = { up: 50, dn: -50 }
  M1({
    id: 'returns', title: 'Up 50, down 50', goal: 'Compounding, log returns and fat tails that break the normal curve.', teaches: 'Simple and log returns, loss recovery math, fat tails, 4-sigma days',
    job: 'Order up: up 50% then down 50% is NOT break-even. Then compare a textbook bell curve with real-looking market days and count the "impossible" ones.',
    intro: `Okay so returns multiply, they do not add. Gain 50 percent and then lose 50 percent: 100 becomes 150, then 75, you are down 25 percent. Log returns (the natural log of the price ratio) DO add, which is why quants use them. And markets have fat tails: huge days happen far more often than the neat bell curve says. ${ND}`,
    concepts: ['returns-math', 'volatility-fat-tails'],
    steps: [{ id: 'comp', text: 'Gain 50% then lose 50% and read the final value (75)', how: 'Leave 50 and -50.' }, { id: 'rec', text: 'Lose 50% and find the gain you need to get back to even (+100%)', how: 'Set the gain to 100 after a -50.' }, { id: 'tails', text: 'Sample 1,000 days from a bell curve and from fat-tailed returns and count the 4-sigma days', how: 'Press "Sample 1,000 days".' }, { id: 'quiz', text: 'Answer the question', how: 'Gain needed = loss / (1 - loss).' }],
    tea: [
      { title: 'Percentages multiply', text: `100 up 50 percent is 150. 150 down 50 percent is 75. A 50 percent loss needs a 100 percent gain to recover. In general gain needed = loss / (1 - loss): a 20 percent drop needs 25, a 90 percent drop needs 900. That asymmetry is why protecting the downside comes first.` },
      { title: 'Simple versus log', text: `Simple return = new / old - 1. Log return = ln(new / old). Log returns add across days, are symmetric (+50 then -50 in log terms is not zero either, ln 1.5 + ln 0.5 = -0.29), and are what statistics tools prefer. For small moves the two are almost equal.` },
      { title: 'Fat tails', text: `If daily returns followed a perfect bell curve, a 4-sigma day (4 standard deviations) would show up about once in 16,000 days, roughly once in 60 years. In real markets they appear every few years, and crashes of 8 or 10 sigma have happened. Fat tails mean the extreme events are far more common than the textbook says.` },
      { title: 'What to do about it', text: `Do not size positions as if the bell curve told the truth. Use stops and smaller sizes, expect a few brutal days, and stress test with the worst historical days, not average ones. This links to the ruin lesson and Monte Carlo. ${ND}` },
    ],
    learned: ['Returns multiply: up 50 and down 50 leaves you down 25.', 'Gain needed to recover = loss / (1 - loss).', 'Fat tails make extreme days much more common than a bell curve predicts.'],
    hints: ['150 x 0.5 = 75.', 'Down 50 needs up 100.', 'Fat tails give more 4-sigma days.'],
    build(ctx) {
      const { h } = ctx; Object.assign(RT, { up: 50, dn: -50 })
      const tag = h('span', { class: 'gk-tag hot', 'data-testid': 'rt-tag' }), tag2 = h('span', { class: 'gk-tag hot', 'data-testid': 'rt-tag2' }), out = h('pre', { class: 'gk-ed-out', 'data-testid': 'rt-out' })
      const draw = () => { const a = 100 * (1 + RT.up / 100), b = a * (1 + RT.dn / 100); tag.textContent = `100, then ${RT.up >= 0 ? '+' : ''}${RT.up}% = ${a.toFixed(0)}, then ${RT.dn}% = ${b.toFixed(0)}`; const need = RT.dn < 0 ? (-RT.dn / (100 + RT.dn) * 100) : 0; tag2.textContent = RT.dn < 0 ? `After a ${RT.dn}% loss you need a gain of ${need.toFixed(0)}% to get back to even` : ''
        if (RT.up === 50 && RT.dn === -50) ctx.mark('comp'); if (RT.dn === -50 && RT.up === 100) ctx.mark('rec'); ctx.refresh() }
      const samp = h('button', { class: 'gk-btn ghost', 'data-testid': 'rt-samp', onclick: () => { const r = rng(5); let n1 = 0, n2 = 0; for (let i = 0; i < 1000; i++) { const z = gz(r); if (Math.abs(z) > 4) n1++; const t = z / Math.sqrt(.3 * 3 / 3) * Math.sqrt(1 / (Math.abs(gz(r)) + .15) * .35); if (Math.abs(t) > 4) n2++ }
        out.textContent = `1,000 days from a bell curve: days beyond 4 sigma = ${n1}\n1,000 days of fat-tailed returns: days beyond 4 sigma = ${n2}\nReal markets look like the second row. The textbook bell curve badly underrates crashes.`; ctx.mark('tails') } }, 'Sample 1,000 days')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, tag, tag2, h('div', { class: 'gk-row' }, sl(h, 'First move (%)', 'rt-up', -50, 150, 10, RT.up, v => { RT.up = v; draw() }), sl(h, 'Second move (%)', 'rt-dn', -90, 50, 10, RT.dn, v => { RT.dn = v; draw() }), samp), out), quizBox); draw()
      ctx.quiz(quizBox, [{ q: 'An account falls 20%. What gain brings it back to even?', correct: 1, options: [{ text: '20%', why: 'The base is smaller now.' }, { text: '25%', why: 'Yes. 20 / 80 = 25 percent.' }, { text: '40%', why: 'Too much.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', '100 down 20% is 80. How do you get 80 back to 100?') })
      ctx.result('idle', 'Up 50, down 50', 'Read the final value.')
    }
  })

  /* CRYPTO */
  M1({
    id: 'crypto', title: 'Spot the scam, own your keys', goal: 'Crypto basics: 24/7 markets, custody and stablecoins, and the scams around them.', teaches: 'Crypto trades 24/7, custody and keys, stablecoin depeg risk, scam patterns',
    job: 'Order up: five messages land in your inbox. Spot which are scams, then answer how custody and stablecoins really work.',
    intro: `Okay so crypto never closes: markets run 24/7, prices swing wildly, and nobody is on the phone when something breaks. Two big ideas: custody (whoever controls the private keys controls the coins, "not your keys, not your coins") and stablecoins (coins pegged to a dollar that can still lose the peg). And crypto is full of scams, because transfers are irreversible. ${ND}`,
    concepts: ['crypto-basics', 'crypto-scams-security'],
    steps: [{ id: 'spot', text: 'Label all five messages as SCAM or LEGIT, then Check', how: 'Never share your seed phrase. Promises of guaranteed profit are red flags.' }, { id: 'custody', text: 'Answer who controls your coins when they sit on an exchange', how: 'Use the drop-down.' }, { id: 'quiz', text: 'Answer the question', how: 'Stablecoins can depeg.' }],
    tea: [
      { title: 'Red flags that never change', text: `"Send 1 ETH and get 2 back" is a scam, because nothing doubles. "Support" asking for your seed phrase is a scam: that phrase is the key to everything, and real support never needs it. "Guaranteed 20 percent weekly returns" is a scam, since guarantees do not exist. Urgency, secrecy, celebrity giveaways and unsolicited DMs are the usual packaging.` },
      { title: 'Irreversible means careful', text: `Bank transfers can be disputed, crypto transfers cannot. So check addresses character by character, test with a small amount, use hardware wallets for savings, enable two-factor authentication with an app (not SMS), and never sign a transaction you do not understand. Fake exchanges, fake wallet apps and phishing links are everywhere.` },
      { title: 'Custody', text: `On an exchange you hold an IOU: the exchange controls the keys, and if it fails or freezes withdrawals (as several have) you may lose everything. In a self-custody wallet you control the keys but you are also responsible: lose the seed phrase and the coins are gone. Choose consciously, and keep only trading amounts on exchanges.` },
      { title: 'Stablecoins are not savings accounts', text: `A stablecoin tries to hold $1 using reserves or algorithms. Reserves can be questionable and pegs can break, and several have collapsed to nearly zero. Treat them as useful but risky tools, not as cash in a bank. ${ND}` },
    ],
    learned: ['Guarantees, secrecy and requests for your seed phrase are scam signs.', 'Crypto transfers are irreversible, so verify everything.', 'Exchange custody is an IOU, self-custody is full responsibility.'],
    hints: ['Seed phrase is never shared.', 'Doubling your coins is a scam.', 'Exchange holds the keys.'],
    build(ctx) {
      const { h } = ctx; const pick = {}
      const MS = [['"Send me 1 ETH and I will send back 2 ETH, today only!"', 'scam'], ['"Support here: confirm your 12-word seed phrase to restore your wallet."', 'scam'], ['"Our token pays a guaranteed 20% a week. Do not tell your family."', 'scam'], ['Exchange email: "Scheduled maintenance on Sunday, no action needed." (sent to the address on file, no links)', 'legit'], ['Your hardware wallet app asks you to confirm a transaction YOU just started', 'legit']]
      const msg = h('div', { class: 'gk-ed-msg', 'data-testid': 'cr-msg' }), cm = h('div', { class: 'gk-ed-msg', 'data-testid': 'cr-cm' })
      const rows = MS.map(([t], i) => h('div', { class: 'gk-row' }, h('span', { style: 'flex:1;min-width:260px' }, t), sel2(h, 'cr-sel-' + i, [['scam', 'SCAM'], ['legit', 'LEGIT']], v => { pick[i] = v })))
      const chk = h('button', { class: 'gk-btn', 'data-testid': 'cr-check', onclick: () => { const bad = MS.filter((m, i) => pick[i] !== m[1]).length; if (bad) { msg.className = 'gk-ed-msg bad'; msg.textContent = `${bad} wrong or empty. Guarantees, doubling, and seed phrase requests are scams.`; ctx.mistake('cr', undefined, 'sass') } else { msg.className = 'gk-ed-msg good'; msg.textContent = 'All five spotted.'; ctx.mark('spot') } } }, 'Check')
      const quizBox = h('div')
      ctx.el.append(h('div', { class: 'gk-lab' }, ...rows, h('div', { class: 'gk-row' }, chk), msg), h('div', { class: 'gk-lab', style: 'margin-top:8px' }, h('div', { class: 'gk-row' }, h('span', {}, 'Coins left on an exchange are controlled by:'), sel2(h, 'cr-cust', [['me', 'Me, the exchange is just a website'], ['ex', 'The exchange, it holds the keys, I hold an IOU']], v => { if (v === 'ex') { cm.className = 'gk-ed-msg good'; cm.textContent = 'Right. That is why withdrawals freezing can be a disaster.'; ctx.mark('custody') } else { cm.className = 'gk-ed-msg bad'; cm.textContent = 'Not quite. Whoever holds the private keys controls the coins.'; ctx.mistake('cr2', undefined, 'sass') } })), cm), quizBox)
      ctx.quiz(quizBox, [{ q: 'Which statement about stablecoins is the most accurate?', correct: 1, options: [{ text: 'They are insured like bank accounts and cannot lose value', why: 'Not insured, and pegs have broken.' }, { text: 'They aim to stay at $1, but the peg can break if reserves or confidence fail', why: 'Yes. Treat them as risky tools.' }, { text: 'They always earn interest', why: 'That depends, and high yields are a warning sign.' }] }],
      { onSolved: () => ctx.mark('quiz'), onWrong: () => ctx.mistake('quiz', 'Pegs can break.') })
      ctx.result('idle', 'Five messages', 'Label each one.')
    }
  })

  return M
})()
