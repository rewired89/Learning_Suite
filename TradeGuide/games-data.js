/* Games for TradeGuide. Add a game here and it shows up on games.html. EDUCATIONAL ONLY, NOT FINANCIAL ADVICE. */
const GAMES = [
  {
    id: 'paper-trader',
    title: 'PAPER TRADER',
    tag: 'Paper-money trading desk',
    icon: '🐻',
    blurb: 'Learn the basics of trading by playing with pretend money and simulated prices. You are the new rookie on a paper-trading desk: place orders, read candles, size your bets, face your emotions, test a strategy honestly and survive 100 trades. Ten short missions, narrated by a grumpy bear. Educational only, not financial advice.',
    href: 'games/paper-trader/index.html',
    saveKey: 'paper-trader-save-v1',
    controls: 'Mouse only. Press H any time for "what do I do now?". Esc closes pop-ups. A Words button explains the jargon.',
    missions: [
      { id: 'orders', no: 1, title: 'Buy and sell (paper money)', goal: 'Bid, ask, spread, market and limit orders.', concepts: ['orders-bid-ask', 'costs-taxes-regulation', 'what-is-market'] },
      { id: 'candles', no: 2, title: 'Read a candle', goal: 'Open, high, low, close, body and wick.', concepts: ['candlesticks', 'price-action', 'support-resistance'] },
      { id: 'trend', no: 3, title: 'Find the floor', goal: 'Trends, support and moving averages.', concepts: ['support-resistance', 'moving-averages', 'market-structure-trends'] },
      { id: 'size', no: 4, title: 'How big a bet?', goal: 'Position sizing and stop-losses.', concepts: ['position-sizing', 'stops-reward-risk', 'drawdown-math'] },
      { id: 'rr', no: 5, title: 'Win rate is not enough', goal: 'Reward-to-risk and expectancy.', concepts: ['expectancy', 'stops-reward-risk', 'law-of-large-numbers'] },
      { id: 'dd', no: 6, title: 'The comeback math', goal: 'Drawdown and why losses need bigger gains.', concepts: ['drawdown-math', 'portfolio-risk', 'position-sizing'] },
      { id: 'lev', no: 7, title: 'Borrowed courage', goal: 'Leverage and margin calls.', concepts: ['leverage-margin-calls', 'short-margin-leverage', 'portfolio-risk'] },
      { id: 'fomo', no: 8, title: 'Your brain vs the market', goal: 'FOMO, hope, revenge trading and the plan.', concepts: ['fear-greed-biases', 'trading-plan-discipline', 'tilt-revenge-overtrading', 'process-vs-outcome'] },
      { id: 'backtest', no: 9, title: 'Test before you trust', goal: 'Backtesting, costs and overfitting.', concepts: ['backtesting-pitfalls', 'sma-crossover-example', 'validation-pipeline', 'performance-metrics'] },
      { id: 'ruin', no: 10, title: 'Survive 100 trades', goal: 'Monte Carlo and bet size.', concepts: ['monte-carlo-bootstrap', 'portfolio-risk', 'expectancy', 'law-of-large-numbers'] },
    ],
  },
]
