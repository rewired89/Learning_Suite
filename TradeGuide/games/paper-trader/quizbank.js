/* PAPER TRADER quiz bank: 5 questions per lesson. Educational only, not financial advice. Gossip voice, no em dashes. */
const GAME_QUIZ = (() => {
  const Q = (q, o, a, w) => ({ q, o, a, w })
  return {
    orders: [
      Q('The spread is...', ['The gap between the bid and the ask', 'The profit on a trade', 'A kind of order'], 0, 'It is a cost you pay every trade.'),
      Q('A market order...', ['Fills now at the available price', 'Waits for your price', 'Cancels itself'], 0, 'Speed over price.'),
      Q('A limit order...', ['Fills only at your price or better', 'Always fills instantly', 'Sets a stop'], 0, 'Price over certainty, it may never fill.'),
      Q('The bid is the price buyers...', ['Are willing to pay', 'Are asking', 'Paid yesterday'], 0, 'Sellers ask, buyers bid.'),
      Q('Why does every round trip start underwater?', ['You pay the spread and fees', 'Prices always fall', 'Orders are random'], 0, 'Costs come first, profit second.'),
    ],
    candles: [
      Q('A candle shows...', ['Open, high, low and close', 'Only the close', 'Volume only'], 0, 'Four numbers in one shape.'),
      Q('A green candle means price closed...', ['Above its open', 'Below its open', 'At zero'], 0, 'Colors can vary by platform.'),
      Q('A long upper wick shows...', ['Price pushed up but got rejected', 'Price rose and stayed', 'A bug'], 0, 'Sellers pushed it back down.'),
      Q('The body of a candle is the range between...', ['Open and close', 'High and low', 'Bid and ask'], 0, 'The wicks cover high and low.'),
      Q('Candles tell you...', ['What price did, not what it will do', 'The future', 'The best entry'], 0, 'Patterns describe, they do not promise.'),
    ],
    trend: [
      Q('A moving average...', ['Smooths price to show the trend', 'Predicts tomorrow', 'Sets your stop'], 0, 'It lags by design.'),
      Q('Support is...', ['A price zone where it bounced before', 'A guaranteed floor', 'A broker feature'], 0, 'Not a guarantee, price can break through.'),
      Q('A line on a chart...', ['Describes the past, it does not predict', 'Predicts the next move', 'Always holds'], 0, 'Lines are tools for thinking, not crystal balls.'),
      Q('A longer moving average (say 200) is...', ['Slower and smoother', 'Faster and noisier', 'The same as a short one'], 0, 'More data points, more lag.'),
      Q('Price above its moving average is often read as...', ['An uptrend, but not a promise', 'A guaranteed profit', 'A crash'], 0, 'Treat it as context only.'),
    ],
    size: [
      Q('Shares to buy = ...', ['Dollars at risk / risk per share', 'Account size / price', 'Risk x price'], 0, 'Size the bet by what you can lose.'),
      Q('A stop-loss...', ['Caps the loss at the level you chose in advance', 'Guarantees profit', 'Always fills at the exact price'], 0, 'Gaps can still slip past it.'),
      Q('You risk $100 on a trade where each share risks $2. You buy...', ['50 shares', '200 shares', '100 shares'], 0, '100 divided by 2.'),
      Q('Why do big bets hurt?', ['They turn losing streaks into disasters', 'They are taxed more', 'Brokers dislike them'], 0, 'Losing streaks happen to everyone.'),
      Q('A common beginner rule is risking...', ['A small fixed percent of the account per trade', 'Everything on one idea', 'Whatever feels right'], 0, 'Often 1 to 2 percent, educational only.'),
    ],
    rr: [
      Q('Expectancy = ...', ['Win rate x reward minus loss rate x risk', 'Win rate alone', 'Reward alone'], 0, 'Average result per trade.'),
      Q('A 40% win rate can still be profitable if...', ['Winners are much bigger than losers', 'You trade more', 'You never use stops'], 0, 'The math of reward to risk.'),
      Q('Win 50% of the time, win $1, lose $1. Expectancy before costs is...', ['Zero', 'Positive', 'Negative'], 0, '0.5 x 1 minus 0.5 x 1.'),
      Q('A short run of trades is dominated by...', ['Luck', 'Skill', 'The broker'], 0, 'You need many trades to see an edge.'),
      Q('Risk:reward of 1:3 means you risk 1 to try to make...', ['3', '1/3', '1'], 0, 'Reward is three times the risk.'),
    ],
    dd: [
      Q('A 50% loss needs what gain to recover?', ['+100%', '+50%', '+25%'], 0, 'Gain needed = loss / (100 - loss).'),
      Q('A 20% loss needs about...', ['+25%', '+20%', '+10%'], 0, '20 / 80.'),
      Q('Drawdown is...', ['The drop from a peak to a low', 'The profit', 'The spread'], 0, 'How far you fell from your best.'),
      Q('Why is protecting the downside the priority?', ['Big losses are very hard to recover', 'Gains do not matter', 'Fees are high'], 0, 'The recovery math is brutal.'),
      Q('A 90% loss needs...', ['+900%', '+90%', '+100%'], 0, '90 / 10 = 9, which is +900%.'),
    ],
    lev: [
      Q('Leverage multiplies...', ['Both gains and losses', 'Only gains', 'Only losses'], 0, 'A magnifying glass for the P&L.'),
      Q('With 10x leverage, a 10% move against you...', ['Wipes out your margin', 'Costs 1%', 'Does nothing'], 0, '10 x 10% = 100%.'),
      Q('A margin call / liquidation happens when...', ['Your equity gets too low and the broker closes you out', 'You make a profit', 'The market closes'], 0, 'It happens before equity hits zero.'),
      Q('Why do people get hurt by high leverage?', ['Normal price noise becomes account-ending', 'Fees are higher', 'Orders are slower'], 0, 'Even a small swing can liquidate you.'),
      Q('Leverage is best described as...', ['Borrowed buying power with extra risk', 'Free money', 'A guaranteed edge'], 0, 'You still owe it.'),
    ],
    fomo: [
      Q('FOMO stands for...', ['Fear of missing out', 'Free options market order', 'Forced order management'], 0, 'The itch to chase a move.'),
      Q('Moving your stop further away to avoid a loss is...', ['A plan-breaking mistake', 'Smart risk control', 'Required'], 0, 'The stop is a promise to yourself.'),
      Q('Revenge trading is...', ['Trading to win back a loss quickly', 'A strategy', 'A fee'], 0, 'Emotion, not edge.'),
      Q('What beats emotion?', ['A written plan and small size', 'Bigger size', 'More screens'], 0, 'Rules decided when calm.'),
      Q('Price rockets up and you are not in. The disciplined move is...', ['Stick to the plan, there will be other setups', 'Buy at any price', 'Double your size'], 0, 'Chasing usually buys the top.'),
    ],
    backtest: [
      Q('A good backtest should compare the strategy with...', ['Buy and hold', 'Nothing', 'A random number'], 0, 'If you cannot beat doing nothing, why bother?'),
      Q('Costs (fees, spread) can...', ['Eat small edges completely', 'Never matter', 'Add profit'], 0, 'Always include them.'),
      Q('Overfitting means...', ['Tuning to past data until it fails on new data', 'Using too little data', 'Trading too often'], 0, 'A suit tailored to one past day.'),
      Q('To check for overfitting you test...', ['Out-of-sample, on data it never saw', 'On the same data again', 'On fewer trades'], 0, 'The honest test.'),
      Q('A beautiful backtest means...', ['Nothing guaranteed about the future', 'You will profit', 'The broker approves'], 0, 'Past results do not promise anything. Educational only.'),
    ],
    ruin: [
      Q('An edge only pays if you...', ['Survive long enough', 'Trade every day', 'Use leverage'], 0, 'Ruin ends the game.'),
      Q('What helps you survive losing streaks?', ['Small bets', 'Large bets', 'No stops'], 0, 'Size is the lever you control.'),
      Q('Monte Carlo simulation shows...', ['The spread of possible futures', 'The exact future', 'The broker fees'], 0, 'Run it a thousand times with random luck.'),
      Q('Bet too big and ordinary losing streaks...', ['Can ruin you', 'Help you', 'Do not matter'], 0, 'Even a real edge cannot save oversized bets.'),
      Q('This game uses simulated prices because...', ['It is educational only, not financial advice', 'It predicts the market', 'Real data is illegal'], 0, 'Nothing here is a trading recommendation.'),
    ],
  }
})()
