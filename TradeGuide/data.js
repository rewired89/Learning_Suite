/* TradeGuide content. Style rule: best-gossip-in-town. Do not change the teaching voice. EDUCATIONAL ONLY, NOT FINANCIAL ADVICE. */
const COURSE = {
  name: 'Trade',
  key: 'tradeguide_learned',
  ytSuffix: 'trading explained',
  insightLabel: 'The juicy part (key insight)',
  searchHint: 'Search: stop loss, RSI, options, Sharpe, backtest…',
  heroTitle: 'Trade<span>Guide</span>',
  heroText: 'Markets, charts, risk, psychology, options, algo trading and quant basics, told like the best gossip in town. Educational only: this is NOT financial advice, and most people who trade actively lose money. Learn how it works, protect your capital first, and never risk money you cannot afford to lose.',
  footer: 'EDUCATIONAL ONLY. NOT FINANCIAL, INVESTMENT, TAX OR LEGAL ADVICE. Trading and investing involve substantial risk of loss, including loss of all capital. Past performance does not predict future results. Examples use made-up numbers. Talk to a licensed professional before making financial decisions.'
};

const TAGS = {
  market:  { label: 'Markets',       color: '#ff5a36' },
  read:    { label: 'Reading',       color: '#ff8a3d' },
  ta:      { label: 'Technical',     color: '#fbbf24' },
  fa:      { label: 'Fundamental',   color: '#34d399' },
  deriv:   { label: 'Derivatives',   color: '#c58bff' },
  risk:    { label: 'Risk',          color: '#ff6fb1' },
  psych:   { label: 'Psychology',    color: '#60a5fa' },
  algo:    { label: 'Algo',          color: '#22d3ee' },
  quant:   { label: 'Quant',         color: '#a3e635' },
  tools:   { label: 'Tools',         color: '#9fb0c4' },
  crypto:  { label: 'Crypto',        color: '#f59e0b' },
  ref:     { label: 'Cheat sheet',   color: '#b89f8c' }
};

const SECTIONS = [
{
  id: 'foundations', icon: '🏦', title: 'Markets Foundations',
  subtitle: 'What a market is, who is in it, how orders work, and the honest odds before you start.',
  concepts: [
    {
      id: 'honest-odds', title: 'Read This First: The Honest Odds', tags: ['market', 'psych'],
      chain: ["Most active traders lose", "Costs eat small edges", "Skill takes years", "Protect capital first", "Learning is the real goal"],
      blurb: 'The tea nobody puts on the ad: most people who trade actively lose money. Knowing that on day one is the best edge a beginner can get. This is education, not advice.',
      detail: `Okay, so before anything else, the honest bit. <strong>This course is educational. It is NOT financial advice.</strong> Nobody here knows your situation, and nobody can promise profits.

What studies and regulators keep finding:
• A famous study of Taiwanese day traders (Barber, Lee, Liu and Odean) found that less than <strong>1%</strong> could be predicted to earn positive returns after costs, year after year.
• Regulators in Europe and the UK require brokers to show warnings on leveraged products (CFDs, spread bets). Those warnings commonly say that roughly <strong>70% to 80% of retail accounts lose money</strong>.
• Most professional active fund managers fail to beat a plain index fund over long periods, after fees.

Why it is so hard:
• <strong>Costs</strong>: spreads, commissions, slippage and taxes tax every trade.
• <strong>Competition</strong>: you trade against professionals, computers and firms with better data and cheaper execution.
• <strong>Randomness</strong>: short-term prices are noisy. Luck and skill look the same for a long time.
• <strong>Psychology</strong>: fear, greed and boredom make people break their own rules.
• <strong>Leverage</strong>: borrowed money turns small mistakes into account-killers.

What a sensible beginner does with that:
• Treat trading as a <strong>skill to study</strong>, not a get-rich shortcut.
• Never use money you cannot afford to lose (rent, emergency fund, borrowed money).
• Start with <strong>paper trading</strong> (simulation), then tiny size.
• For most people, boring long-term investing in diversified, low-cost funds beats active trading. That is also a fact worth knowing.
• Learn <strong>risk management first</strong>, strategy second.

Red flags to run from: "guaranteed returns", signal sellers with screenshots, "turn 500 into 50,000", pressure to deposit now, secret formulas, unlicensed advisers, anyone asking for your passwords or private keys.

The upside of learning all this anyway: you understand how markets, risk, statistics and psychology work, which helps with your own savings, with reading the news and with a thousand other decisions.`,
      memory: 'Trading is a game where the house (costs) takes a bite every round, and your own head is the toughest opponent. Learn the rules before you buy a ticket.',
      examTip: 'Survival comes before profit. If you are still in the game after two bad years, you can still learn. If you blew up in month two, you cannot.',
      facts: ["Education, not advice", "Most active retail traders lose", "Leverage magnifies mistakes", "Costs reduce every edge", "Paper trade first", "Never risk money you need"]
    },
    {
      id: 'what-is-market', title: 'What a Market Is and Who Is In It', tags: ['market'],
      chain: ["Buyers and sellers meet", "Price is where they agree", "Exchanges run the meeting", "Brokers give you access", "Many different players"],
      blurb: 'A market is just a place where buyers and sellers argue about price, and the price you see is where the last argument ended.',
      detail: `A <strong>market</strong> brings together buyers and sellers. Price is the level where a buyer and a seller agreed to trade. More buyers than sellers pushes price up. More sellers pushes it down.

<strong>Where trading happens</strong>
• <strong>Exchanges</strong>: organized venues (NYSE, Nasdaq, LSE, CME for futures). They match orders under rules.
• <strong>Over-the-counter (OTC)</strong>: direct dealing (most forex, many bonds, derivatives).
• <strong>Dark pools and alternative venues</strong>: private matching for big orders.

<strong>Who you meet</strong>
• <strong>Retail traders and investors</strong>: individuals. Small size.
• <strong>Institutions</strong>: pension funds, mutual funds, insurers, hedge funds. Huge size, they move prices.
• <strong>Market makers</strong>: quote both a buy price and a sell price continuously, earning the difference, and providing liquidity.
• <strong>High-frequency traders (HFT)</strong>: algorithms trading in microseconds.
• <strong>Banks and central banks</strong>: especially in currencies and bonds.
• <strong>Corporations</strong>: buybacks, hedging.

<strong>Brokers</strong>: licensed firms that route your orders to markets. Check that yours is <strong>regulated</strong> in your country (SEC/FINRA in the US, FCA in the UK, ESMA members in the EU, ASIC in Australia). Know whether you get access to real exchanges or the broker acts as the other side of your trade.

<strong>Primary vs secondary market</strong>: IPOs and new issues (primary: money goes to the company) versus everyday trading between investors (secondary).

<strong>Market hours</strong> (US stocks): regular session 9:30 to 16:00 Eastern, plus pre-market and after-hours with thinner liquidity. Forex runs 24 hours on weekdays. Crypto trades 24/7.

<strong>Indices</strong>: baskets that measure a market: S&P 500 (500 large US companies), Dow Jones (30), Nasdaq-100, FTSE 100, DAX, Nikkei. Funds (ETFs) let you hold an index in one purchase.

<strong>Key idea</strong>: every trade has two sides. For you to buy, someone sells. Ask yourself who is on the other side and why they would do it. Often it is someone with more information or a different time horizon.

<strong>Settlement</strong>: after a trade, ownership officially moves. US stocks settle one business day after the trade (T+1, since May 2024).`,
      memory: 'Market = a giant auction house that never really closes. Price is just the last handshake between a buyer and a seller.',
      examTip: 'Always check that your broker is regulated and that your funds are protected (segregated accounts, investor compensation schemes).',
      facts: ["Price = where buyer and seller agree", "Exchanges vs OTC", "Market makers provide liquidity", "Check broker regulation", "US stocks settle T+1", "Every trade has two sides"]
    },
    {
      id: 'asset-classes', title: 'Asset Classes: What You Can Trade', tags: ['market'],
      chain: ["Stocks: ownership", "Bonds: loans", "Currencies: pairs", "Commodities: stuff", "Derivatives and crypto"],
      blurb: 'A quick tour of what is on the menu, with the one-line personality of each.',
      detail: `<strong>Stocks (equities)</strong>: a slice of ownership in a company. Returns come from price changes and dividends. Higher long-term returns, big swings. Long-run US stock returns have averaged roughly 7% to 10% per year before inflation over the last century, with several 30% to 50% drawdowns along the way (past results, no promise).

<strong>Bonds</strong>: loans to governments or companies. Pay interest (coupon) and return the principal at maturity. <strong>Bond prices fall when interest rates rise.</strong> Typically less volatile than stocks, with credit and inflation risk.

<strong>ETFs and funds</strong>: baskets you can buy as one unit (index ETFs, bond ETFs, sector ETFs). Cheap diversification, trade like stocks.

<strong>Forex (currencies)</strong>: you trade pairs like EUR/USD. The biggest market, over 7 trillion dollars traded per day. Driven by interest rates, economics, central banks. Often traded with high leverage, which is where beginners get hurt.

<strong>Commodities</strong>: oil, gold, natural gas, wheat, copper. Often traded through futures or ETFs. Supply shocks, weather, geopolitics.

<strong>Futures</strong>: standardized contracts to buy or sell something at a set price on a future date. Used for hedging and speculation, with leverage.

<strong>Options</strong>: rights to buy or sell at a set price (see Options section).

<strong>Crypto assets</strong>: Bitcoin, Ether, thousands of others. 24/7 markets, very high volatility, weaker regulation, custody and fraud risk.

<strong>Real estate (REITs)</strong>, <strong>cash and money market</strong>: other building blocks.

<strong>Risk and return, in plain words</strong>: higher potential return usually comes with higher risk. No free lunch. If something promises both high return and no risk, it is a scam or a misunderstanding.

<strong>Correlation</strong>: how assets move relative to each other. Stocks and bonds sometimes cushion each other, sometimes fall together (2022 was such a year). Diversification works best across <em>different</em> drivers.

<strong>Liquidity</strong>: how quickly you can sell without moving the price. Large-cap stocks and major currency pairs are very liquid. Small caps, exotic pairs, many altcoins are not.

<strong>Choosing</strong>: markets differ in costs, hours, volatility, leverage and regulation. A beginner learning on liquid, simple instruments (large index ETFs or major stocks, in paper mode) faces fewer traps.`,
      memory: 'Stocks = you own a slice. Bonds = you lent money. Forex = swapping currencies. Commodities = physical stuff. Derivatives = contracts about the above.',
      examTip: 'Higher return potential always means higher risk of loss somewhere. If a product hides the risk, find it before you buy.',
      facts: ["Stocks: ownership", "Bonds: loans, price falls when rates rise", "Forex: over 7 trillion USD per day", "Futures: leverage and expiry", "Crypto: 24/7, high risk", "Liquidity matters"]
    },
    {
      id: 'orders-bid-ask', title: 'Orders, Bid, Ask and the Spread', tags: ['market'],
      chain: ["Bid: highest buy price", "Ask: lowest sell price", "Spread = ask - bid", "Market vs limit orders", "Stops protect or trigger"],
      blurb: 'The vocabulary every click depends on. Choose the wrong order type and you pay a hidden fee, or get filled at a terrible price.',
      detail: `<strong>Quote</strong>: every instrument shows a <strong>bid</strong> (the highest price a buyer will pay now) and an <strong>ask</strong> (the lowest price a seller wants now).
• <strong>Spread</strong> = ask - bid. It is a cost you pay instantly. Buy at the ask, sell at the bid.
• Example: bid 50.00, ask 50.02. Buy and instantly sell: you lose 0.02 per share. Liquid stocks have 1-cent spreads, thin ones can have far more.

<strong>Order book</strong>: a list of waiting buy and sell orders at different prices. Depth shows how much is available at each level (Level 2 data).

<strong>Order types</strong>
• <strong>Market order</strong>: buy or sell right now at the best available price. Fast, certain to fill, uncertain price. In thin or fast markets you can get a bad fill (<strong>slippage</strong>).
• <strong>Limit order</strong>: buy at X or lower, sell at X or higher. Price certain, fill not guaranteed. It also usually pays less spread.
• <strong>Stop order (stop-loss)</strong>: becomes a market order when price touches the stop level. Used to exit a losing trade. Can fill far past the stop in a gap.
• <strong>Stop-limit</strong>: becomes a limit order at the trigger. Avoids bad fills but may not fill at all.
• <strong>Trailing stop</strong>: follows price at a fixed distance, locking in gains.
• <strong>OCO / bracket orders</strong>: entry with a stop and a profit target attached, one cancels the other.
• <strong>Time in force</strong>: day, GTC (good till cancelled), IOC/FOK (immediate).

<strong>Slippage example</strong>: you place a market buy of 1,000 shares when the ask has only 300 at 20.00, then 400 at 20.01, 300 at 20.03. Average fill = (300x20.00 + 400x20.01 + 300x20.03) / 1000 = 20.015. You paid 1.5 cents above the quote.

<strong>Gaps</strong>: price can jump overnight (earnings, news). A stop at 95 can fill at 88 if the stock opens there. Stops are not guarantees.

<strong>Long and short</strong>: going <strong>long</strong> = buy first, profit if price rises. Going <strong>short</strong> = sell first (borrowed shares), profit if price falls, buy back later.

<strong>Tips</strong>
• Use limit orders when price matters. Know the spread before trading.
• Avoid market orders in illiquid names and around news.
• Practice order entry in a demo account until it is automatic. Many costly errors are "fat finger" mistakes (wrong size, wrong side).`,
      memory: 'Bid is what buyers will Bid (lower), Ask is what sellers Ask (higher). You always cross the spread, buyers pay the higher, sellers receive the lower.',
      examTip: 'A stop-loss is not a guarantee. In fast markets or overnight gaps it can fill much worse than your stop price.',
      facts: ["Spread = ask - bid", "Market: certain fill, uncertain price", "Limit: certain price, uncertain fill", "Stop becomes a market order", "Slippage costs money", "Gaps skip stops"]
    },
    {
      id: 'short-margin-leverage', title: 'Short Selling, Margin and Leverage', tags: ['market', 'risk'],
      chain: ["Short: sell first, buy back later", "Margin: borrow from the broker", "Leverage multiplies gains and losses", "Margin call forces selling", "Losses can exceed deposits"],
      blurb: 'Borrowed money is a magnifying glass. It enlarges profits, and it enlarges losses faster than most beginners believe.',
      detail: `<strong>Leverage</strong> = controlling a large position with a small deposit. Leverage 10:1 means 1,000 controls 10,000.

<strong>The maths of it</strong>
• Unleveraged: price +5%, you gain 5%. Price -5%, you lose 5%.
• 10:1 leverage: price +5% gives +50%. Price -5% gives <strong>-50%</strong>. Price -10% wipes out 100% of your deposit.
• Leverage does not change the odds, only the speed of the outcome.

<strong>Margin</strong>: money you must keep as collateral. Types:
• <strong>Initial margin</strong>: needed to open.
• <strong>Maintenance margin</strong>: minimum to keep it open. Fall below and you get a <strong>margin call</strong>: add money or the broker closes positions, often at the worst moment, automatically.
• US stock accounts commonly allow 2:1. Futures and forex allow much higher. Regulators limit retail leverage in some regions (for example, 30:1 on major forex pairs in the EU and UK, and lower on other assets).

<strong>Example (made-up numbers)</strong>: 5,000 account, 4:1 leverage buys 20,000 of stock. A 12% drop is -2,400, nearly half the account, from a move that happens routinely.

<strong>Short selling</strong>: borrow shares, sell them, hope to buy back cheaper, return them.
• Profit = sell price - buy-back price. Example: short at 50, cover at 40, profit 10 per share.
• <strong>Loss is theoretically unlimited</strong>: a stock can rise 100%, 300%, 1,000%. A long position can lose at most 100%.
• <strong>Short squeeze</strong>: price rises, shorts rush to buy back, which pushes price up more (GameStop, January 2021).
• Costs: borrow fees, dividends owed, and availability of shares to borrow.

<strong>Rules of thumb for survival</strong>
• Size positions by how much you can lose, not by how much margin you are offered.
• Keep effective leverage low. Many professionals rarely exceed 2:1 to 3:1 on whole portfolios.
• Know your broker's margin call and liquidation rules before you need them.
• Leveraged ETFs reset daily and decay in choppy markets: they are not simple long-term holds.
• Some products (CFDs, spread bets, margin forex) can produce losses beyond deposits unless negative balance protection applies.

<strong>Reality check</strong>: the fastest way to leave the game is leverage plus a losing streak. Small positions let you survive the streak.`,
      memory: 'Leverage is a speed boost for your account. Great downhill, deadly into a wall. And the wall in markets is called a gap.',
      examTip: 'With leverage, the question is not "how much can I make?" but "how small a move wipes me out?" Compute that first.',
      facts: ["10:1 leverage: a 10% drop = 100% loss", "Margin call forces selling", "Short loss can be unlimited", "Short squeeze pushes prices up", "Leveraged ETFs decay when choppy", "Size by loss, not by margin"]
    },
    {
      id: 'costs-taxes-regulation', title: 'Costs, Taxes and Regulation', tags: ['market'],
      chain: ["Spread and commissions", "Slippage and fees", "Financing costs", "Taxes on gains", "Regulation protects (some)"],
      blurb: 'The small fees that quietly decide whether a strategy works. A 0.1% cost per trade sounds tiny until you trade 200 times a year.',
      detail: `<strong>Costs of trading</strong>
• <strong>Commissions</strong>: many brokers charge zero for stocks, but not for options contracts, futures, forex lots or international markets.
• <strong>Spread</strong>: paid on every round trip. A "zero commission" broker may earn from wider spreads or payment for order flow.
• <strong>Slippage</strong>: fills worse than expected, bigger in fast or thin markets.
• <strong>Financing / overnight fees</strong> on leveraged positions and shorts (borrow rates).
• <strong>Data and platform fees</strong>, <strong>currency conversion</strong>, <strong>withdrawal fees</strong>, <strong>inactivity fees</strong>.
• <strong>Fund expense ratios</strong>: 0.03% for big index ETFs to 1%+ for active funds. 1% per year over 30 years can eat about a quarter of your final wealth.

<strong>Cost maths</strong>: if a strategy earns 0.15% per trade before costs and costs total 0.10% round trip, only 0.05% remains, a 67% cut. High-frequency strategies need very low costs, or they vanish.
Example: 250 trades a year at 0.2% round-trip cost = 50% of capital paid out in costs before you earn anything.

<strong>Taxes (general, varies by country, not tax advice)</strong>
• Profits are usually taxable. <strong>Short-term gains</strong> (assets held under a year in the US) are typically taxed at higher ordinary rates than <strong>long-term gains</strong>. Many countries have different rules, allowances or exemptions.
• <strong>Wash-sale rules</strong> (US): selling at a loss and rebuying the same or a very similar security within 30 days disallows the loss for that moment.
• Derivatives, futures, forex and crypto often have special tax treatments.
• <strong>Keep records</strong>: dates, prices, fees, transfers. Use broker tax reports. Consider a tax professional.
• Tax-advantaged accounts (retirement accounts, ISAs) may shelter gains but may limit trading or withdrawals.

<strong>Regulation and protection</strong>
• Regulators set rules for brokers and disclosures: SEC and FINRA (US), FCA (UK), ESMA and national bodies (EU), ASIC (Australia). In the US, the <strong>pattern day trader</strong> rule has required 25,000 minimum equity for frequent day trading in margin accounts (rules can change, check current ones).
• <strong>Investor protection schemes</strong> (like SIPC in the US, FSCS in the UK) cover broker failure up to limits, not trading losses.
• Offshore, unregulated brokers offer high leverage and little recourse. Avoid.
• Insider trading and market manipulation (spoofing, pump-and-dump) are illegal.

<strong>Habit</strong>: put costs into every backtest and every plan. "Would this still work after fees?" is a more honest question than "is it profitable?"`,
      memory: 'Costs are a toll booth on every trade. A strategy has to earn enough to pay the toll and still have something left for you.',
      examTip: 'Always model costs in a backtest. Many "profitable" strategies turn negative once spread, slippage and fees are included.',
      facts: ["Spread is paid every round trip", "250 trades at 0.2% = 50% in costs", "Short-term vs long-term tax", "Wash-sale rule (US): 30 days", "Pattern day trader: 25,000 (check current)", "Use regulated brokers"]
    },
    {
      id: 'indexes-etfs-investing', title: 'Investing vs Trading and Index Funds', tags: ['market'],
      chain: ["Investing: own for years", "Trading: profit from short moves", "Index funds are cheap diversification", "Compounding does the work", "Pick the game that fits you"],
      blurb: 'Two different sports that share a stadium. Knowing which one you are playing decides your tools, your costs and your sleep.',
      detail: `<strong>Investing</strong>: buy assets expecting them to grow in value over years, using diversification and low costs. Time and compounding do most of the work.
<strong>Trading</strong>: seek profit from shorter-term price moves (minutes to months), using analysis, discipline and risk control. Needs time, skill, attention and tolerance for losing streaks.
<strong>Speculation</strong>: taking risk for a potential payoff without an analysis edge. Often gambling in disguise.

<strong>Index funds / ETFs</strong>: track a market index. Low fees (0.03% to 0.2%), instant diversification (hundreds of companies). Many long-term studies (S&P SPIVA reports) show that most active managers underperform their index over 10 to 15 years.

<strong>Compounding</strong>: growth on growth.
• 10,000 at 7% per year: after 10 years about 19,700, after 20 years 38,700, after 30 years 76,100. (Rule of 72: 72 / 7 = about 10 years to double.)
• Time in the market beats timing the market: missing the handful of best days in a decade can cut returns sharply, and the best days often come right after the worst days.

<strong>Dollar-cost averaging</strong>: invest a fixed amount regularly. Reduces the stress of picking a moment. It does not guarantee profit.

<strong>Asset allocation</strong>: the split between stocks, bonds, cash. Matches your goals and time horizon. Rebalance occasionally.

<strong>Emergency fund first</strong>: several months of expenses in cash before taking market risk. Pay off high-interest debt, because a 20% credit card rate beats most expected returns.

<strong>Behavior beats picking</strong>: the investors who do best are often those who stay put in crashes. Selling at the bottom is the classic wealth-destroying move.

<strong>If you still want to trade</strong>
• Keep the bulk of your savings in a boring long-term portfolio.
• Use a small "learning account" of money you can fully afford to lose.
• Track your results honestly against simply holding an index.
• Treat it as study, not income.

<strong>Questions to ask yourself</strong>: What is my goal? What is my time horizon? How much loss can I stomach? How many hours per week can I give? Do I beat a passive index after costs and taxes?`,
      memory: 'Investing is planting an orchard and waiting. Trading is selling fruit at the market every day. Both can work, the second needs far more skill and time.',
      examTip: 'Before any trading account, check that you have an emergency fund, no expensive debt and a long-term investment plan. Those beat any trade idea.',
      facts: ["Investing vs trading vs speculation", "Index funds are cheap diversification", "7% doubles in about 10 years", "Most active funds trail their index long-term", "Emergency fund first", "Behavior matters most"]
    }
  ]
},
{
  id: 'reading', icon: '👀', title: 'Reading the Market',
  subtitle: 'Price, volume, trends and the story behind the squiggles.',
  concepts: [
    {
      id: 'price-action', title: 'Price Action: What the Market Actually Did', tags: ['read'],
      chain: ["Price is the final truth", "Open, high, low, close", "Ranges and breakouts", "Momentum and exhaustion", "Context beats signals"],
      blurb: 'Every indicator is a remix of price and volume. Learn to read the raw track first.',
      detail: `<strong>Price action</strong> means studying how price moves directly, without leaning on lots of indicators.

<strong>The four numbers (OHLC)</strong> of each time period: <strong>Open, High, Low, Close</strong>. The close is the most watched price, since it is the market's last word for that period.

<strong>Timeframes</strong>: one-minute to monthly charts. Shorter = more noise, more trades, higher costs. Longer = clearer trends, fewer signals. Higher timeframes dominate: a daily downtrend can swallow a 5-minute uptrend.
• <strong>Multi-timeframe analysis</strong>: check the big picture (weekly/daily), find the setup (hourly), time the entry (shorter).

<strong>What to look at</strong>
• <strong>Trend</strong>: direction of the series of highs and lows.
• <strong>Range</strong>: price oscillating between a floor and a ceiling.
• <strong>Breakout</strong>: price leaves the range with volume. Many breakouts fail (false breakouts).
• <strong>Pullback</strong>: a pause inside a trend.
• <strong>Gaps</strong>: price jumps between close and the next open.
• <strong>Momentum</strong>: how strongly and quickly price moves. Long wicks and shrinking bodies can warn of exhaustion.
• <strong>Reaction at key levels</strong>: does price bounce or break through?

<strong>Context questions</strong>
1. What is the higher-timeframe trend?
2. Where are nearby support and resistance?
3. Is volume confirming?
4. What news is scheduled?
5. Where would I be wrong? (Define this before entering.)

<strong>Chart types</strong>: candlesticks (most popular), bars, line charts (closing prices), Heikin-Ashi (smoothed). Log scale for long-term charts, so percentage moves look equal.

<strong>Warning</strong>: charts invite pattern-seeing in randomness (apophenia). Humans see faces in clouds. A pattern needs a testable rule and enough examples, not just a feeling.

<strong>Honest note</strong>: price patterns carry no guarantee. At best they give odds you can measure and risks you can define.`,
      memory: 'Price is the footprint, indicators are other people describing the footprint. Start with the footprint.',
      examTip: 'Always define the invalidation point ("if price goes there, my idea is wrong") before you enter. That one question makes risk measurable.',
      facts: ["OHLC: open, high, low, close", "Higher timeframes dominate", "Breakouts often fail", "Define where you are wrong first", "Charts invite pattern illusions", "Use log scale for long-term charts"]
    },
    {
      id: 'market-structure-trends', title: 'Market Structure: Trends, Ranges and Swings', tags: ['read', 'ta'],
      chain: ["Uptrend: higher highs and higher lows", "Downtrend: lower highs and lower lows", "Range: sideways", "Break of structure signals change", "Trade with the trend more often"],
      blurb: 'The skeleton of every chart. Knowing which of three states the market is in decides which tools make sense.',
      detail: `<strong>Swing points</strong>: local highs and lows where price turned.

<strong>Three states</strong>
• <strong>Uptrend</strong>: a sequence of <strong>higher highs (HH)</strong> and <strong>higher lows (HL)</strong>. Buyers keep winning.
• <strong>Downtrend</strong>: <strong>lower highs (LH)</strong> and <strong>lower lows (LL)</strong>.
• <strong>Range / consolidation</strong>: price bounces between a lower boundary (support) and an upper boundary (resistance).

<strong>Trend change</strong>: in an uptrend, the first <em>lower low</em> (breaking the last swing low) is a warning, a "break of structure". Not a certainty, a warning.

<strong>Trending vs ranging markets</strong> need different approaches:
• Trending: trend-following (moving averages, breakouts, pullbacks). Mean-reversion strategies get run over.
• Ranging: mean-reversion (fade the edges). Trend strategies get chopped up by false signals.
• Many markets spend a surprising share of time in ranges (some estimates say 60% to 70%), which is why trend systems often have low win rates and rely on a few big winners.

<strong>Measuring trend strength</strong>: ADX (above 25 often means trending), slope of a moving average, how deep pullbacks are.

<strong>Higher-timeframe alignment</strong>: trades in the direction of the bigger trend tend to have better odds than against it.

<strong>Trendlines and channels</strong>: lines connecting swing lows (uptrend) or highs (downtrend). A break of a well-tested trendline is a warning, not a command.

<strong>Phases (Dow theory, Wyckoff)</strong>: accumulation (smart money builds a position quietly), markup (trend), distribution (selling into strength), markdown. The idea: trends have life cycles. Useful as a framework, hard to use as a precise tool.

<strong>Practice</strong>: print charts of different markets, mark swing highs and lows, label the state at 20 random points, then check what happened next. You will feel the limits of prediction.

<strong>Key idea</strong>: "the trend is your friend... until the bend at the end". Trends end, and nobody rings a bell.`,
      memory: 'Staircase up = HH and HL. Staircase down = LH and LL. Flat landing = range. The skill is naming which one you are standing on.',
      examTip: 'Do not use a range tool in a trend, or a trend tool in a range. First classify the market, then choose the method.',
      facts: ["Uptrend: HH and HL", "Downtrend: LH and LL", "Range between support and resistance", "Break of structure is a warning", "ADX above 25: trending (rule of thumb)", "Align with higher timeframes"]
    },
    {
      id: 'volume-liquidity', title: 'Volume, Liquidity and Open Interest', tags: ['read'],
      chain: ["Volume = how many traded", "Confirms or doubts a move", "Liquidity = ease of trading", "Open interest in futures and options", "Thin markets are dangerous"],
      blurb: 'Price tells you where. Volume tells you how many people meant it.',
      detail: `<strong>Volume</strong> = number of shares/contracts traded in a period.

<strong>How traders read it</strong>
• <strong>Breakout with high volume</strong>: more convincing than on thin volume.
• <strong>Trend on falling volume</strong>: may be running out of steam.
• <strong>Volume spikes</strong> at turning points can mark capitulation (panic selling) or climaxes.
• <strong>Relative volume</strong>: today's volume vs the average (RVOL). 2x or more means unusual interest, often around news.
• <strong>Volume profile</strong>: shows prices where most trading happened (high-volume nodes act as magnets or support/resistance).
• <strong>VWAP</strong> (volume-weighted average price): the day's average price weighted by volume. Institutions benchmark executions against it.
• <strong>On-balance volume (OBV)</strong> and accumulation/distribution: running volume totals.

<strong>Liquidity</strong>: how easily you can trade without moving the price.
• Signs of good liquidity: tight spreads, deep order book, high average volume.
• Big stocks, major forex pairs, index futures: very liquid.
• Small caps, penny stocks, thin altcoins, wide-spread options: illiquid.
• Illiquid = wide spreads, slippage, price manipulation risk ("pump and dump"), hard to exit when you need to.

<strong>Rule</strong>: your position should be small relative to typical volume. If you hold 10% of average daily volume, you are the market.

<strong>Open interest (OI)</strong> (futures and options): the number of outstanding contracts. Rising OI with rising price suggests new money entering. Falling OI suggests positions closing. Useful context for derivatives.

<strong>Forex note</strong>: there is no central volume, since it is OTC. Tick volume from a broker is only a proxy.

<strong>Time-of-day patterns</strong>: volume is highest around the open and close of the main session, and thinner at lunch hours and overnight. Spreads widen when it is thin.

<strong>Caution</strong>: volume is useful context, but no signal works alone.`,
      memory: 'Volume is the crowd noise. A big move in a silent stadium is suspicious. A big move with a roaring crowd means people mean it.',
      examTip: 'Check average volume before trading any stock. If you cannot get out quickly and cheaply, the setup does not matter.',
      facts: ["Volume confirms moves", "VWAP = volume-weighted average price", "Relative volume 2x = unusual interest", "Illiquid = wide spreads and traps", "Open interest counts open contracts", "Forex has no central volume"]
    },
    {
      id: 'cycles-sentiment-vix', title: 'Cycles, Sentiment and the VIX', tags: ['read', 'psych'],
      chain: ["Markets move in cycles", "Fear and greed swing", "VIX measures expected volatility", "Extremes can mark turning points", "Crowds are often late"],
      blurb: 'The mood of the crowd is a market in itself. When everybody is euphoric or terrified, listen carefully, and do not just copy them.',
      detail: `<strong>Market cycles</strong>: expansions and contractions in the economy and in prices.
• <strong>Bull market</strong>: rising prices (often defined as +20% from a low). <strong>Bear market</strong>: falling prices (-20% from a high).
• Since 1950, the S&P 500 has had around a dozen bear markets, with average falls of roughly 30% to 35%, and bulls that lasted years. (Historical, not a forecast.)
• <strong>Corrections</strong>: 10% to 20% drops, fairly common (about once a year on average).

<strong>Sentiment</strong>: how optimistic or pessimistic participants are.
• <strong>VIX</strong> ("fear index"): market's expected 30-day volatility of the S&P 500, derived from option prices. Around 12 to 15 = calm. 20 to 30 = nervous. Above 40 = panic (2008, March 2020 reached 80+). It tends to spike when stocks fall.
• <strong>Put/call ratio</strong>, <strong>AAII investor surveys</strong>, <strong>CNN Fear and Greed Index</strong>, fund flows, margin debt, news headlines, social media buzz.

<strong>Contrarian idea</strong>: extreme fear sometimes coincides with bottoms, and extreme greed with tops. Buffett's line: be fearful when others are greedy, and greedy when others are fearful. In practice, timing is very hard, and "cheap" can get cheaper.

<strong>Bubbles</strong>: prices detach from fundamentals as stories and fear of missing out grow: Dutch tulips (1637), dot-com (1999-2000), housing (2007), various crypto surges. Stages: displacement, boom, euphoria, profit-taking, panic. They feel brilliant while inflating.

<strong>Seasonality and calendar effects</strong>: such as "sell in May", January effect, end-of-quarter flows. Weak and unstable. Treat with suspicion.

<strong>Interest rates and liquidity</strong> drive cycles: cheap money lifts asset prices, tightening pressures them.

<strong>Herding</strong>: people copy the crowd. Social media amplifies it, and "meme stock" moves show how fast it can go.

<strong>Using sentiment sensibly</strong>
• As context, not a trigger. A high VIX says "risk is high now", so reduce size.
• Combine with price action and risk limits.
• Be wary of narratives that explain moves only after they happen.

<strong>Personal sentiment check</strong>: if you feel certain, excited or desperate, step back. Those feelings are data about you, not the market.`,
      memory: 'VIX high = the crowd is scared, and scared crowds swing wildly. Lower your size when the weather turns stormy.',
      examTip: 'VIX measures expected volatility, not direction. A rising VIX means bigger expected swings, which usually go with falling stocks, but not by law.',
      facts: ["Bear market: -20% from a high", "Correction: 10% to 20% drop", "VIX = expected 30-day volatility", "VIX above 40 = panic", "Bubbles feel brilliant inflating", "Sentiment is context, not a trigger"]
    },
    {
      id: 'news-events-calendar', title: 'News, Economic Events and Earnings', tags: ['read', 'fa'],
      chain: ["Scheduled events move prices", "Central banks, jobs, inflation", "Earnings season", "Surprise matters, not the news itself", "Reduce risk around big events"],
      blurb: 'Prices do not react to good news. They react to news that is better or worse than what was already expected.',
      detail: `<strong>Key scheduled events</strong> (check an economic calendar):
• <strong>Central bank decisions</strong>: Fed (FOMC), ECB, BoE, BoJ. Interest rate changes and guidance move all markets.
• <strong>Inflation reports</strong>: CPI, PPI, PCE.
• <strong>Jobs data</strong>: US Non-Farm Payrolls (first Friday of the month), unemployment, jobless claims.
• <strong>Growth</strong>: GDP, PMIs, retail sales, consumer confidence.
• <strong>Housing</strong>, <strong>trade balance</strong>.
• <strong>Company earnings</strong>: quarterly results with revenue, EPS, guidance.
• <strong>Other</strong>: elections, OPEC meetings, index rebalances, option expiry days (monthly, quarterly "triple witching").

<strong>Expectations are priced in</strong>: forecasts are already in prices. What matters is the <strong>surprise</strong> vs consensus.
• Example: a company reports earnings up 10% when analysts expected 15%. The stock can fall despite "good" growth.
• "Buy the rumor, sell the news" captures the idea that anticipation can drive moves before the event.

<strong>Volatility around events</strong>: spreads widen, gaps happen, stops slip. Many traders reduce size or stay out until the dust settles. Options prices (implied volatility) rise before earnings and collapse afterwards ("IV crush").

<strong>Earnings season</strong>: four times a year, mega waves of reports. Typical single-stock earnings-day moves are 3% to 10%, sometimes 20%+ for smaller or growth names.

<strong>Reading headlines carefully</strong>
• Headlines are often noise. Prices usually react in seconds, before you finish reading.
• Rumors and social media posts can be false or part of manipulation.
• Check the source, the date and whether it is new information.
• Different outlets frame the same event differently.

<strong>Using news sensibly</strong>
• Know the calendar before opening positions.
• Decide ahead: hold through, reduce, or close.
• Avoid revenge trades right after a surprise.
• Use official sources (company filings, central bank statements, government statistics).

<strong>Insider information</strong>: trading on material non-public information is illegal in most countries.

<strong>Tie to the Math course</strong>: surprise, expectations and distributions. A "3 standard deviation" surprise is rare and moves markets a lot.`,
      memory: 'Markets trade the gap between what happened and what people expected. News itself is old by the time you read it.',
      examTip: 'Check the economic calendar every morning. Many nasty surprises are on the schedule, you just did not look.',
      facts: ["Prices react to surprises vs consensus", "FOMC, CPI, payrolls move markets", "IV crush after earnings", "Spreads widen around news", "Triple witching: quarterly expiry", "Insider trading is illegal"]
    }
  ]
},
{
  id: 'ta', icon: '📈', title: 'Technical Analysis',
  subtitle: 'Charts, indicators and patterns: useful tools with famous limits.',
  concepts: [
    {
      id: 'candlesticks', title: 'Candlestick Charts', tags: ['ta'],
      chain: ["Body: open to close", "Wicks: high and low", "Green up, red down", "Patterns show tug-of-war", "Context matters"],
      blurb: 'One little candle tells a whole fight between buyers and sellers: where they started, how far each side pushed, and who won.',
      detail: `A <strong>candlestick</strong> shows one time period (a minute, hour, day).
• <strong>Body</strong>: from open to close. Colored by direction (commonly green/white up, red/black down).
• <strong>Wicks (shadows)</strong>: thin lines to the high and low.

<strong>What shapes suggest</strong>
• <strong>Long body</strong>: strong one-sided move. <strong>Small body</strong>: indecision.
• <strong>Long upper wick</strong>: buyers pushed up, sellers pushed it back down (rejection of higher prices).
• <strong>Long lower wick</strong>: sellers pushed down, buyers rejected lower prices.

<strong>Well-known patterns</strong>
• <strong>Doji</strong>: open about equal to close. Indecision.
• <strong>Hammer</strong> (small body at the top, long lower wick) after a decline, and <strong>shooting star</strong> (small body at the bottom, long upper wick) after a rise.
• <strong>Engulfing</strong>: a candle whose body covers the previous one. Bullish engulfing after a fall, bearish after a rise.
• <strong>Morning star / evening star</strong>: three-candle reversal ideas.
• <strong>Marubozu</strong>: full body, almost no wicks, strong conviction.
• <strong>Inside bar</strong>: range within the previous bar, compression before a move.

<strong>Honest limits</strong>
• Studies of candlestick patterns across many markets generally find weak or inconsistent predictive power once costs are included. They work best as <em>context</em> at meaningful levels (support/resistance, trend), not as standalone signals.
• Patterns are subjective. Two traders see different candles in the same chart.
• Time frame matters: a daily pattern carries more weight than a one-minute one.

<strong>How to use them sensibly</strong>
1. Identify the trend and key level.
2. Look for confirmation (next candle, volume).
3. Define the stop (beyond the wick) and target.
4. Test the idea on past data with fixed rules before trusting it.

<strong>Origin</strong>: Japanese rice traders in the 1700s (Homma Munehisa), brought to the West by Steve Nison in the 1990s.

<strong>Bonus</strong>: calculate candle statistics yourself in Python (see Tools): average range, body-to-wick ratio, percent of green days. It builds a feel for what is normal.`,
      memory: 'Candle = a mini story. Body shows who won the round, wicks show how hard each side fought and was pushed back.',
      examTip: 'A pattern at a meaningful level beats the same pattern in the middle of nowhere. Location, location, location.',
      facts: ["Body: open to close", "Wicks: high and low", "Doji = indecision", "Engulfing patterns", "Weak alone, better with context", "Japanese rice traders, 1700s"]
    },
    {
      id: 'support-resistance', title: 'Support, Resistance and Trendlines', tags: ['ta'],
      chain: ["Support: price floors", "Resistance: price ceilings", "Why levels form", "Broken levels flip roles", "Zones, not exact lines"],
      blurb: 'The invisible floors and ceilings that traders talk about. They exist because lots of people remember the same price.',
      detail: `<strong>Support</strong>: a price area where buyers have repeatedly stepped in, stopping a decline.
<strong>Resistance</strong>: a price area where sellers have repeatedly appeared, stopping a rise.

<strong>Why they form</strong>
• People remember prices: "I will sell when it gets back to my buy price" (break-even selling).
• Orders cluster at round numbers (100, 50, 1.2000), previous highs and lows, moving averages.
• Institutions leave orders at specific levels.
• Self-fulfilling attention: many traders watch the same level.

<strong>Role reversal</strong>: once resistance breaks, it often becomes support (and the other way). A ceiling you crashed through becomes your new floor.

<strong>Zones, not lines</strong>: price reacts around an area (say 49.80 to 50.20), rarely at a single tick. Draw bands.

<strong>Strength clues</strong>: more touches, higher timeframe, high volume at the level, recent relevance.
<strong>More touches also weaken a level</strong>: each test uses up buyers, so repeated tests increasingly often break.

<strong>False breakouts</strong>: price pokes through a level, then reverses (a "stop run"), trapping breakout traders. Wait for a close beyond the level, or a retest, to reduce traps (at the cost of a worse entry).

<strong>Trendlines</strong>: line along higher lows (uptrend) or lower highs (downtrend). Use at least 3 touches, adjust to price, and expect lines to be redrawn. Parallel lines form a <strong>channel</strong>.

<strong>Other level tools</strong>: round numbers, previous day/week high and low, <strong>pivot points</strong>, <strong>VWAP</strong>, <strong>moving averages</strong>, <strong>Fibonacci retracements</strong> (next concepts).

<strong>Trading with levels (illustrative, not advice)</strong>
• Bounce play: buy near support with a stop just below it. Risk is small if it fails, since a break below invalidates the idea.
• Breakout play: buy a close above resistance with a stop back inside the range.
• In both cases, you define the risk by the level, which gives a clear stop and a measurable reward-to-risk ratio.

<strong>Reality</strong>: levels are not magic. They fail often. Their value is in giving you a clear place to be wrong.`,
      memory: 'Support = a floor that buyers defend. Resistance = a ceiling sellers defend. Break the ceiling and it can become your new floor.',
      examTip: 'Draw levels as zones. Price rarely respects an exact number, and treating a zone as a line causes needless stop-outs.',
      facts: ["Support: floor", "Resistance: ceiling", "Broken levels flip roles", "Use zones, not lines", "Repeated tests weaken levels", "False breakouts trap traders"]
    },
    {
      id: 'moving-averages', title: 'Moving Averages: SMA and EMA', tags: ['ta'],
      chain: ["Average of recent prices", "SMA treats all equally", "EMA weights recent more", "Smooths noise but lags", "Crossovers and slope"],
      blurb: 'The most popular indicator in the world: a smoothed line that hides the jitter so you can see direction, at the cost of arriving late.',
      detail: `<strong>Simple moving average (SMA)</strong>: the average of the last N closes. 5-day SMA of 10, 11, 12, 13, 14 = <strong>12</strong>.
<strong>Exponential moving average (EMA)</strong>: gives more weight to recent prices. Multiplier = 2 / (N + 1). For N = 10: 2/11 = 0.1818. EMA_today = price x 0.1818 + EMA_yesterday x 0.8182. Reacts faster than SMA.

<strong>Popular lengths</strong>: 9, 20, 50, 100, 200 periods. The <strong>200-day</strong> is a classic long-term trend line.

<strong>Uses</strong>
• <strong>Trend filter</strong>: price above the 200 SMA = long-term uptrend bias. Below = downtrend bias.
• <strong>Dynamic support/resistance</strong>: price often bounces off the 20 or 50 in strong trends.
• <strong>Crossovers</strong>: a short MA crossing above a long MA (such as 50 above 200, the "golden cross") is read as bullish. Crossing below ("death cross") is bearish.
• <strong>Slope</strong>: steep = strong trend, flat = range.
• <strong>Distance from the average</strong>: stretched far from it, price often snaps back (mean reversion).

<strong>Strengths</strong>: simple, objective, easy to code and test.

<strong>Weaknesses</strong>
• <strong>Lag</strong>: always late. Averaging N prices delays the signal by roughly N/2 bars (SMA).
• <strong>Whipsaws</strong> in ranges: many false crossovers, each costing a small loss.
• Parameters are arbitrary, and tuning them to past data creates fake edges (overfitting).
• Works in trends, bleeds in ranges.

<strong>Worked example (illustrative)</strong>: a 20/50 SMA crossover system might have a 35% win rate, but the average winner is 3 times the average loser. Expectancy = 0.35 x 3 - 0.65 x 1 = +0.40R per trade before costs. Costs and slippage reduce this, and results vary by market and period.

<strong>Variants</strong>: weighted MA (WMA), Hull MA (less lag), VWMA, adaptive MAs (KAMA).

<strong>Maths link</strong>: a moving average is a low-pass filter (Signals and Circuit courses). Longer window = lower cutoff frequency = smoother and later.

<strong>Tip</strong>: use MAs to describe the trend, then decide your plan around risk rather than expecting the line to predict.`,
      memory: 'Moving average = squinting at the chart. You lose the jitters, and you also lose a bit of the present.',
      examTip: 'The smoother the line, the later the signal. You cannot have no lag and no noise at the same time. Pick your trade-off on purpose.',
      facts: ["SMA = simple average of N closes", "EMA multiplier = 2/(N+1)", "200-day is a classic trend line", "Golden cross: 50 above 200", "Whipsaws in ranges", "A moving average is a low-pass filter"]
    },
    {
      id: 'momentum-rsi-macd', title: 'Momentum: RSI and MACD', tags: ['ta'],
      chain: ["Momentum = speed of price change", "RSI scales 0 to 100", "Over 70 'overbought', under 30 'oversold'", "MACD compares two EMAs", "Divergence hints at weakness"]
,
      blurb: 'Gauges for how hard the market is pushing. Useful for context, famously bad as automatic buy and sell buttons.',
      detail: `<strong>RSI (Relative Strength Index)</strong>, J. Welles Wilder (1978), usually 14 periods.
• <strong>RS = average gain / average loss</strong> over N periods. <strong>RSI = 100 - 100 / (1 + RS)</strong>.
• Example: average gain 1.2, average loss 0.8: RS = 1.5, RSI = 100 - 100/2.5 = <strong>60</strong>.
• Above <strong>70</strong>: "overbought". Below <strong>30</strong>: "oversold". These are rules of thumb. In strong trends RSI can stay above 70 for weeks, and "overbought" can keep going up.
• In uptrends, RSI often holds 40 to 80. In downtrends, 20 to 60. Use it to read the regime.
• <strong>Divergence</strong>: price makes a higher high but RSI makes a lower high = momentum fading (bearish divergence). Not a signal by itself.

<strong>MACD</strong> (Gerald Appel), usually 12, 26, 9:
• <strong>MACD line</strong> = EMA(12) - EMA(26).
• <strong>Signal line</strong> = EMA(9) of the MACD line.
• <strong>Histogram</strong> = MACD - signal.
• MACD above zero = short-term average above long-term (upward bias). Signal-line crossovers are read as momentum shifts.
• Lagging, and prone to false signals in ranges.

<strong>Others</strong>: Stochastic oscillator, rate of change (ROC), CCI, Williams %R.

<strong>Mean reversion vs momentum</strong>: RSI extremes can mean "stretched, likely to snap back" in ranging markets, or "strong, likely to continue" in trending ones. Which one applies depends on the regime. That ambiguity is the trap.

<strong>Cautions</strong>
• Indicators are derived from price, so they add little new information, mostly a different view.
• Stacking many indicators gives "confirmation" that is the same information repeated.
• Default parameters are not sacred. Optimizing them to history creates overfitting.
• Backtests of simple RSI "buy under 30, sell over 70" rules on many markets and periods give mixed results.

<strong>Better uses</strong>: judge trend strength, spot divergences as a warning to tighten risk, and filter other setups (for example, only take long setups when RSI is above 50).

<strong>Maths tie</strong>: RSI squashes ratios into a 0 to 100 range, like a sigmoid does. MACD is a band-pass of price changes (EMA difference).`,
      memory: 'RSI = a speedometer, MACD = the difference between a fast and a slow average. Neither tells you where the road goes next.',
      examTip: 'Overbought is not "sell" and oversold is not "buy". In a strong trend, they mean "strong". Check the regime first.',
      facts: ["RSI = 100 - 100/(1+RS)", "Common thresholds 70 and 30", "MACD = EMA12 - EMA26", "Signal = EMA9 of MACD", "Divergence = warning", "Defaults are not magic"]
    },
    {
      id: 'volatility-bollinger-atr', title: 'Volatility Tools: Bollinger Bands and ATR', tags: ['ta', 'risk'],
      chain: ["Volatility = size of moves", "Bollinger: 20 SMA +/- 2 SD", "Squeezes precede big moves", "ATR measures typical range", "Use ATR to size stops"],
      blurb: 'How wild is this thing? Volatility tools answer that, and they decide how wide your stop should be and how many shares you can afford.',
      detail: `<strong>Volatility</strong> = how much price moves. High volatility = wide swings = more risk and more opportunity.

<strong>Bollinger Bands</strong> (John Bollinger):
• Middle band: 20-period SMA.
• Upper/lower: middle +/- 2 standard deviations of the last 20 closes.
• Roughly 95% of prices fall inside, if distributions were normal (they are not exactly, they have fat tails).
• Bands widen when volatility rises and narrow when it falls.
• <strong>Squeeze</strong>: very narrow bands often precede a big move (direction unknown).
• "Walking the band": strong trends can hug the upper or lower band.
• Touching a band is not a signal alone. It says "price is far from average".

<strong>ATR (Average True Range)</strong> (Wilder): the average of the "true range" over N periods (usually 14).
• True range = the largest of: high - low, |high - previous close|, |low - previous close|. Includes gaps.
• Example: a stock with ATR 2.00 usually moves about 2 per day.

<strong>Using ATR</strong>
• <strong>Stop placement</strong>: for example, 2 x ATR below entry, so normal noise does not stop you out. Entry 50, ATR 2, stop 46.
• <strong>Position sizing</strong>: risk 100 and stop 4 away = 25 shares. Volatile assets get fewer shares, calm ones more, so each trade risks the same money.
• <strong>Profit targets</strong>, <strong>trailing stops</strong> (chandelier exit), and judging if a move is unusual.

<strong>Other measures</strong>
• <strong>Historical (realized) volatility</strong>: standard deviation of returns, annualized: daily SD x sqrt(252). A daily SD of 1.2% = 19% annual.
• <strong>Implied volatility</strong>: the market's expectation, from options prices.
• <strong>Keltner channels</strong> (ATR-based), <strong>Donchian channels</strong> (highest high/lowest low).

<strong>Volatility clusters</strong>: calm periods follow calm, storms follow storms (GARCH models describe this). Volatility mean-reverts over time.

<strong>Insight</strong>: you cannot control the market's volatility, but you can scale your position to it. Many professionals target a constant risk per trade, rather than a constant number of shares.

<strong>Caution</strong>: low volatility is a quiet period, not a safe one. Leverage built during calm times has caused many blow-ups when volatility returned.`,
      memory: 'ATR is the market\'s typical stride. Your stop should be a few strides away, or normal wobbles will kick you out.',
      examTip: 'Size positions with volatility in mind. If a market is twice as wild, hold half the position to risk the same amount.',
      facts: ["Bollinger: 20 SMA +/- 2 SD", "Squeeze precedes big moves", "ATR includes gaps", "Stop = entry - 2 x ATR (example)", "Annual vol = daily SD x sqrt(252)", "Volatility clusters"]
    },
    {
      id: 'patterns-fibonacci-limits', title: 'Chart Patterns, Fibonacci and the Limits of Technical Analysis', tags: ['ta', 'quant'],
      chain: ["Patterns: triangles, flags, head and shoulders", "Fibonacci retracements", "Subjective and flexible", "Test before trusting", "Edge must survive costs"],
      blurb: 'The famous shapes and magic ratios, with an honest scoreboard about how well they have actually worked.',
      detail: `<strong>Classic chart patterns</strong>
• <strong>Continuation</strong>: flags, pennants, triangles (ascending, descending, symmetrical), rectangles. A pause in a trend, then a move in the same direction (supposedly).
• <strong>Reversal</strong>: head and shoulders, double top/bottom, triple top/bottom, rounding bottom. Signal trend change after a break of the neckline.
• Measured-move targets: height of the pattern projected from the breakout.
• Typical claim: breakout on rising volume is more reliable.

<strong>Fibonacci retracements</strong>
• Numbers from the sequence 1, 1, 2, 3, 5, 8, 13... Ratios: 23.6%, <strong>38.2%</strong>, <strong>50%</strong> (not Fibonacci but used), <strong>61.8%</strong> (the "golden ratio"), 78.6%.
• Idea: after a move up from 100 to 150, pullbacks stall at 38.2% (about 131), 50% (125) or 61.8% (about 119).
• Extensions (127.2%, 161.8%) as targets.
• Popular because many people watch the same levels, which can create real order clusters. There is little evidence that the ratios have natural power.

<strong>Other frameworks</strong>: Elliott Wave (very subjective), Wyckoff, Ichimoku, Gann, harmonic patterns.

<strong>The honest scoreboard</strong>
• <strong>Subjectivity</strong>: different people draw different patterns. Hindsight makes everything look obvious.
• <strong>Survivorship</strong>: gurus show the ones that worked.
• <strong>Academic findings</strong>: mixed. Some simple technical rules showed modest profits in older data, but many edges have faded or disappear after costs. Momentum and trend-following have the best long-run evidence among technical ideas, at the portfolio level, with long drawdowns.
• <strong>Markets adapt</strong>: widely known patterns get arbitraged away.
• <strong>Random walks</strong> can produce impressive-looking patterns. Humans are wired to find shapes.

<strong>How to use TA responsibly</strong>
1. Convert ideas into <strong>precise, testable rules</strong> (entry, exit, stop, size).
2. <strong>Backtest</strong> on lots of data and many markets, include costs.
3. <strong>Out-of-sample</strong> test, then paper trade, then small live size.
4. Look at <strong>expectancy and drawdown</strong>, not just win rate.
5. Keep it simple: a few robust ideas beat many tweaked ones.
6. Use TA mainly as <strong>risk definition</strong> (where am I wrong) and context.

<strong>Mental model</strong>: TA does not predict the future. At best it tells you where the crowd may act, and gives you a clear point to cut a losing idea.

<strong>Remember</strong>: educational only. No pattern, indicator or ratio guarantees an outcome.`,
      memory: 'Patterns are Rorschach tests for traders. The shapes are real, the meaning is partly in the eye of the beholder, so insist on numbers.',
      examTip: 'If a pattern cannot be written as exact rules and tested on many past examples, you do not have a strategy, you have a story.',
      facts: ["Flags, triangles, head and shoulders", "Fib levels: 38.2, 50, 61.8", "Patterns are subjective", "Trend-following has the best evidence", "Test with costs and out-of-sample data", "TA defines where you are wrong"]
    }
  ]
},
{
  id: 'fa', icon: '📑', title: 'Fundamental Analysis',
  subtitle: 'What a business is actually worth, from the numbers and the big economic picture.',
  concepts: [
    {
      id: 'financial-statements', title: 'Financial Statements: The Company Group Chat', tags: ['fa'],
      chain: ["Income statement: profit over a period", "Balance sheet: snapshot of what it owns and owes", "Cash flow: real cash moving", "Three statements link together", "Read the trend, not one number"],
      blurb: 'Three reports tell you if a company is healthy: the income statement, the balance sheet and the cash flow statement. Together they are the company group chat, and they rarely lie all at once.',
      detail: `Okay so a public company has to publish its numbers. Three documents matter.

• <strong>Income statement</strong>: revenue (sales) minus costs equals profit, over a period like a quarter. Top line = revenue, bottom line = net income. Example: revenue 1,000, costs 900, net income 100, so net margin is 10%.
• <strong>Balance sheet</strong>: a photo on one day. <strong>Assets = Liabilities + Equity</strong>. What it owns, what it owes, what is left for owners.
• <strong>Cash flow statement</strong>: real cash in and out, split into operating, investing and financing.

Plot twist: profit is an opinion, cash is a fact. Accounting lets a company book a sale before the money arrives. A firm can show profit and still run out of cash. So always check <strong>operating cash flow</strong> against net income. If profit keeps rising and cash does not, ask why.

Quick health checks:
• Is revenue growing steadily?
• Are margins stable or rising?
• Is debt manageable compared to earnings?
• Is free cash flow (operating cash flow minus capex) positive?

In the US, filings live on the SEC site (10-K yearly, 10-Q quarterly). Free and public. Educational only, not advice.`,
      memory: 'Income statement = the movie, balance sheet = the photo, cash flow = the bank app. You need all three to know the story.',
      examTip: 'Assets = Liabilities + Equity always. If a question asks why profit and cash differ, think timing of payments and non-cash items.',
      facts: ["Income statement: revenue minus costs", "Balance sheet: A = L + E", "Cash flow: operating, investing, financing", "Free cash flow = operating CF minus capex", "10-K yearly, 10-Q quarterly", "Profit is opinion, cash is fact"]
    },
    {
      id: 'valuation-ratios', title: 'Valuation Ratios: Is the Price Tag Fair?', tags: ['fa'],
      chain: ["Price alone means nothing", "P/E: price per earnings", "P/S, P/B, EV/EBITDA", "Compare to peers and history", "Cheap can be a trap"],
      blurb: 'A 500 dollar stock can be cheaper than a 5 dollar one. Ratios divide price by something real so you can compare. Plot twist: cheap-looking is often cheap for a reason.',
      detail: `Okay so the share price alone tells you nothing. What matters is what you pay <em>relative to what you get</em>.

• <strong>P/E</strong> = price / earnings per share. Price 50, EPS 2.5, so P/E = 20. You pay 20 dollars for each 1 dollar of yearly profit.
• <strong>P/S</strong> = price / sales per share. Useful when profits are tiny or negative.
• <strong>P/B</strong> = price / book value per share. Common for banks.
• <strong>EV/EBITDA</strong>: enterprise value (market cap + debt - cash) over operating earnings. Ignores capital structure so firms are easier to compare.
• <strong>Dividend yield</strong> = yearly dividend / price.
• <strong>PEG</strong> = P/E divided by growth rate. Tries to adjust for growth.

How to use them:
• Compare with <strong>peers in the same industry</strong>, not across industries. Software and utilities live on different planets.
• Compare with the company's own history.
• A high P/E says the market expects growth. A low P/E may mean a bargain or a business in trouble (a <strong>value trap</strong>).

Warnings: earnings can be manipulated or one-off, and the ratio says nothing about the future by itself. Educational only.`,
      memory: 'Ratios are price per unit of something real. Like price per kilo at the market, not price per bag.',
      examTip: 'P/E = price / EPS. Remember to compare within the same sector, and know that low is not automatically cheap.',
      facts: ["P/E = price / EPS", "P/S for unprofitable firms", "P/B common for banks", "EV = market cap + debt - cash", "Compare within sector", "Value trap: cheap for a reason", "Dividend yield = dividend / price"]
    },
    {
      id: 'dcf-intrinsic-value', title: 'DCF: What Is the Future Cash Worth Today?', tags: ['fa', 'quant'],
      chain: ["Business value = future cash", "Money later is worth less now", "Discount rate sets the haircut", "Growth rate drives the result", "Small input changes swing the answer"],
      blurb: 'A company is worth the cash it will hand you in the future, shrunk back to today. Elegant, but the answer is only as good as your guesses, and tiny guesses swing it wildly.',
      detail: `Okay so a business is basically a machine that spits out cash. Its value is all that future cash, discounted back to today, because a dollar later is worth less than a dollar now (you could invest it, and inflation exists).

<strong>Present value</strong> = cash / (1 + r)^t, where r is the discount rate and t the years.

Simple version, the <strong>Gordon growth model</strong> for cash growing forever:
Value = FCF next year / (r - g)
Example: FCF next year 10, discount rate r = 10%, growth g = 3%. Value = 10 / (0.10 - 0.03) = <strong>142.9</strong>.

Now the plot twist. Change g to 4%: value = 10 / 0.06 = 166.7. One point of growth moved the answer by about 17%. And r must be bigger than g or the formula breaks.

Why this matters:
• DCF forces you to state your assumptions out loud.
• It shows why rising interest rates hurt growth stocks: higher r shrinks far-away cash the most.
• Most of the value often sits in the "terminal" far future, which is the least certain part.

Use ranges (pessimistic, base, optimistic), and a <strong>margin of safety</strong> (buy only well under your estimate). Educational only.`,
      memory: 'DCF is a time machine with a tax: bring future cash back to today, and the longer the trip, the bigger the discount.',
      examTip: 'Gordon: V = FCF1 / (r - g), needs r > g. Higher r or lower g lowers value.',
      facts: ["PV = cash / (1 + r)^t", "Gordon: V = FCF1 / (r - g)", "Example: 10 / 0.07 = 142.9", "Higher rates shrink distant cash most", "Terminal value dominates", "Use ranges and a margin of safety"]
    },
    {
      id: 'macro-rates-inflation', title: 'Macro: Rates, Inflation and the Big Picture', tags: ['fa', 'market'],
      chain: ["Central bank sets the policy rate", "Rates change borrowing cost", "Inflation erodes money", "Yield curve hints at the mood", "Everything is priced off rates"],
      blurb: 'Interest rates are the gravity of finance. When central banks move them, nearly every asset price feels it. Knowing the basics explains a lot of market drama.',
      detail: `Okay so the central bank (the Fed in the US, the ECB in Europe) sets a short-term interest rate. That rate is the price of money.

• <strong>Rates up</strong>: borrowing costs more, spending slows, inflation cools. Bonds already issued fall in price, growth stocks usually suffer (remember the DCF haircut).
• <strong>Rates down</strong>: cheaper credit, more spending, assets often rise, inflation risk grows.
• <strong>Inflation</strong>: prices rising over time. If it is 3% a year, 100 dollars buys what 97 did. Central banks often target about 2%.
• <strong>Bond yields</strong>: the return on government debt. They move opposite to bond prices.
• <strong>Yield curve</strong>: yields across maturities. Normally long rates are higher. When short rates exceed long ones (an <strong>inversion</strong>), it has often come before recessions, though not perfectly.
• Other drivers: GDP growth, jobs data, the dollar, oil.

Reality check: markets are forward-looking. News is usually priced in before you read it, so "good news, stock falls" happens all the time. Knowing macro helps you understand the weather. It does not give you a reliable timing tool. Educational only.`,
      memory: 'Interest rates are gravity. Raise gravity and everything heavy (expensive, far-future assets) falls harder.',
      examTip: 'Bond prices and yields move in opposite directions. Higher discount rates reduce the present value of future cash.',
      facts: ["Central bank targets about 2% inflation", "Rates up: bonds fall, growth stocks pressured", "Bond price and yield move oppositely", "Inverted curve: short above long", "Markets price in expectations", "CPI measures inflation"]
    },
    {
      id: 'business-quality-moat', title: 'Business Quality, Moats and Catalysts', tags: ['fa'],
      chain: ["Moat protects profits", "Management and incentives", "Balance sheet strength", "Catalysts move prices", "Story plus numbers"],
      blurb: 'Numbers tell you what happened. Quality and catalysts tell you whether it can keep happening and what might wake the market up.',
      detail: `Okay so two companies with the same P/E can be totally different animals.

<strong>Moat</strong> = a lasting advantage that protects profits from competitors. Common types:
• Brand (people pay extra)
• Network effects (more users, more value)
• Switching costs (painful to leave)
• Cost advantage (scale)
• Regulation or patents

<strong>Other quality checks</strong>:
• Return on equity and return on invested capital: does the company turn money into more money?
• Debt level: can it survive a bad year? Check interest coverage (earnings / interest).
• Management: do leaders own stock? Is there a history of honest reporting?
• Customer concentration: one client = one big risk.

<strong>Catalysts</strong> are events that can change the market's view: earnings, product launches, regulation, mergers, index inclusion. A cheap stock with no catalyst can stay cheap for years.

Plot twist: a great company can be a bad investment if you overpay, and a mediocre one can be great if bought very cheap. Price and quality both matter. Educational only.`,
      memory: 'Moat = the water around the castle. The wider it is, the longer the castle keeps its gold.',
      examTip: 'List the main moat types and remember that a great company at a silly price can still be a poor investment.',
      facts: ["Moats: brand, network, switching, cost, regulation", "ROE and ROIC measure efficiency", "Interest coverage = earnings / interest", "Catalysts trigger repricing", "Customer concentration is risk", "Quality and price both matter"]
    }
  ]
},
{
  id: 'deriv', icon: '🎲', title: 'Options & Derivatives',
  subtitle: 'Contracts whose value comes from something else. Powerful, tricky, easy to misuse.',
  concepts: [
    {
      id: 'options-basics', title: 'Options Basics: Calls, Puts and the 100 Multiplier', tags: ['deriv'],
      chain: ["Option = right, not obligation", "Call: right to buy", "Put: right to sell", "Premium is the price paid", "Expiry makes it a ticking clock"],
      blurb: 'An option is a coupon that gives you the right, not the duty, to buy or sell at a fixed price before a date. Buyers can only lose the premium. Plot twist: most options expire worthless.',
      detail: `Okay so an <strong>option</strong> is a contract. One standard stock option controls <strong>100 shares</strong>.

• <strong>Call</strong>: right to <em>buy</em> at the strike price.
• <strong>Put</strong>: right to <em>sell</em> at the strike price.
• <strong>Strike</strong>: the fixed price. <strong>Expiry</strong>: the deadline. <strong>Premium</strong>: what you pay for the contract.

Moneyness for a call (flip it for puts):
• <strong>ITM</strong> (in the money): stock above strike.
• <strong>ATM</strong>: stock near strike.
• <strong>OTM</strong>: stock below strike.

Option price = <strong>intrinsic value</strong> (what it is worth if exercised now) + <strong>time value</strong> (the chance it gets better). Time value melts toward zero at expiry.

Worked example: stock at 100. You buy a call, strike 100, premium 3.00. Cost = 3 x 100 = <strong>300</strong>. Breakeven at expiry = 100 + 3 = <strong>103</strong>. Max loss = 300 (the premium). Stock at 110: value 10 x 100 = 1,000, profit 700. Stock at 98: expires worthless, you lose 300.

Sellers (writers) have the opposite deal: they collect premium but can face big or even unlimited losses. Options are risky. Educational only.`,
      memory: 'A call is a reservation at a fixed price. If the price jumps, your reservation is gold. If not, you lose the booking fee.',
      examTip: 'Standard contract = 100 shares. Option price = intrinsic + time value. Long call breakeven = strike + premium.',
      facts: ["1 contract = 100 shares", "Call = right to buy, put = right to sell", "Long call max loss = premium", "Breakeven call = strike + premium", "Price = intrinsic + time value", "ITM, ATM, OTM", "Writers carry the big risk"]
    },
    {
      id: 'option-payoffs', title: 'Payoffs: Reading the Hockey Stick', tags: ['deriv'],
      chain: ["Payoff diagram at expiry", "Long call: capped loss, open upside", "Long put: profit when price falls", "Short options flip the picture", "Probability matters too"],
      blurb: 'A payoff diagram shows profit or loss at expiry for each possible price. Learn to read it and you can understand any option strategy at a glance.',
      detail: `Okay so a payoff diagram has the stock price on the bottom and profit on the side. At expiry:

• <strong>Long call</strong>: profit = max(0, S - K) - premium. Flat loss until the strike, then climbs. That is the hockey stick.
• <strong>Long put</strong>: profit = max(0, K - S) - premium. Wins when price falls. Max profit if S goes to 0.
• <strong>Short call</strong>: mirror image of the long call. Small gain (premium), then losses grow without limit as price rises.
• <strong>Short put</strong>: collects premium, loses a lot if the stock crashes.

Example: put with strike 50, premium 2. Breakeven = 50 - 2 = 48. Stock at 40: payoff 10 - 2 = 8 per share, 800 per contract. Stock at 55: lose the 2, or 200.

Plot twist: a payoff diagram shows <em>what happens</em>, not <em>how likely</em>. Selling options often wins small amounts often and loses big rarely, which feels great until it doesn't. Buying options loses small often and wins big rarely.

Always ask: what is my max loss, my max gain and my breakeven? If you cannot answer, do not place the trade. Educational only.`,
      memory: 'Long options: pay a small ticket, maybe win big. Short options: sell tickets, collect small, hope the big event never shows up.',
      examTip: 'Know the long call, long put, short call and short put profit formulas and their breakevens.',
      facts: ["Long call profit = max(0, S-K) - premium", "Long put profit = max(0, K-S) - premium", "Put breakeven = strike - premium", "Short call loss is unlimited", "Short put loses if stock crashes", "Diagram shows outcome, not probability"]
    },
    {
      id: 'the-greeks', title: 'The Greeks: Option Sensitivities', tags: ['deriv', 'quant'],
      chain: ["Delta: price sensitivity", "Gamma: delta changes", "Theta: time decay", "Vega: volatility sensitivity", "Rho: interest rate sensitivity"],
      blurb: 'The Greeks measure how an option price reacts to the stock moving, time passing, volatility changing and rates shifting. They are the dashboard of the option world.',
      detail: `Okay so each Greek answers one question: "if X changes, how much does my option price change?"

• <strong>Delta</strong>: change in option price per 1 dollar move in the stock. A call with delta 0.50 gains about 0.50 if the stock rises 1 dollar. Roughly also the odds of finishing ITM. Calls: 0 to 1. Puts: 0 to -1.
• <strong>Gamma</strong>: how fast delta itself changes. Highest for ATM options near expiry.
• <strong>Theta</strong>: time decay, the money you lose each day just from waiting. Option buyers pay it, sellers collect it.
• <strong>Vega</strong>: sensitivity to a 1 point change in implied volatility. Long options gain when volatility rises.
• <strong>Rho</strong>: sensitivity to interest rates. Usually the least important.

Example: call delta 0.50, theta -0.05 per day, bought for 3.00. Next day the stock is flat, but the option is worth about 2.95. Time stole 5 cents.

Plot twist: you can be right about direction and still lose, because theta and falling volatility ate the gain. Contracts have 100 multiplier, so delta 0.50 means about 50 dollars per 1 dollar stock move per contract. Educational only.`,
      memory: 'Delta = speed, gamma = acceleration, theta = the meter running, vega = the weather (volatility).',
      examTip: 'Match each Greek to its input: delta to price, gamma to delta, theta to time, vega to volatility, rho to rates.',
      facts: ["Delta: 0 to 1 calls, 0 to -1 puts", "Gamma: change in delta", "Theta: time decay per day", "Vega: per 1 point of IV", "Rho: interest rates", "ATM near expiry has highest gamma"]
    },
    {
      id: 'implied-volatility', title: 'Implied Volatility and the IV Crush', tags: ['deriv', 'quant'],
      chain: ["Volatility = size of moves", "Implied vol is priced into options", "Black-Scholes inputs", "Earnings inflate IV", "IV crush after the event"],
      blurb: 'Implied volatility is the market\'s guess for how wild a stock will be, baked into option prices. Plot twist: after big news it collapses, and option buyers can lose even when they guessed direction right.',
      detail: `Okay so <strong>volatility</strong> measures how much a price swings. <strong>Implied volatility (IV)</strong> is what the option's current price says the market expects, quoted as a yearly percent.

The <strong>Black-Scholes</strong> model prices options from five inputs: stock price, strike, time to expiry, interest rate and volatility. Four are known. Volatility is the guess. So traders flip the model around: take the market price, solve for the volatility. That is IV.

Rules of thumb:
• IV of 30% means the market expects roughly a 30% / sqrt(252), about <strong>1.9% daily</strong> move (one standard deviation). Yearly one-sigma range: stock x (1 +/- 0.30).
• High IV = expensive options. Low IV = cheap options.
• <strong>IV rank</strong>/percentile compares today's IV with its past year.

<strong>IV crush</strong>: before earnings, IV is pumped up because uncertainty is high. After the announcement uncertainty vanishes, IV drops fast, and option prices fall even if the stock moved your way. Classic beginner trap.

Also: <strong>VIX</strong> is the implied volatility of the S&P 500, often called the fear gauge. Educational only.`,
      memory: 'IV is the price of uncertainty. Before the exam the stress is high, after the results it drops, even if you passed.',
      examTip: 'Black-Scholes inputs: S, K, T, r, sigma. IV is solved backwards from the market price. Daily move is about annual vol / 16.',
      facts: ["IV is solved from the market price", "Inputs: S, K, T, r, sigma", "Daily move is about IV / sqrt(252)", "High IV means pricey options", "IV crush follows earnings", "VIX is S&P 500 implied vol"]
    },
    {
      id: 'option-strategies', title: 'Option Strategies: Building Blocks', tags: ['deriv', 'risk'],
      chain: ["Covered call", "Protective put", "Vertical spreads", "Straddle and strangle", "Iron condor"],
      blurb: 'Strategies combine options to shape risk: cap the loss, cap the gain, bet on movement or on calm. Every one trades something away for something gained.',
      detail: `Okay so you can mix calls and puts like Lego to shape the payoff.

• <strong>Covered call</strong>: own 100 shares, sell a call against them. Collect premium, but your upside is capped at the strike. Downside is still the stock falling.
• <strong>Protective put</strong>: own shares, buy a put. Insurance. You pay premium to floor your loss.
• <strong>Vertical spread</strong>: buy one option and sell another at a different strike, same expiry. Example bull call spread: buy 100 call for 5, sell 110 call for 2. Net cost 3, max loss 3, max gain 10 - 3 = <strong>7</strong>. Cheaper, but gain is capped.
• <strong>Straddle</strong>: buy a call and a put at the same strike. Wins on a big move either way, loses if the stock sits still (and theta bites).
• <strong>Strangle</strong>: like a straddle with different strikes, cheaper.
• <strong>Iron condor</strong>: sell an OTM call spread and an OTM put spread. Profits if the stock stays in a range, max loss is limited to the spread width minus the credit.

No free lunch: defined risk usually means defined (capped) reward. Strategies with high win rates often have large losses when they lose. Assignment risk, early exercise and fees add complexity. Paper trade first. Educational only.`,
      memory: 'Options are Lego: covered call = rent out your upside, protective put = buy insurance, spread = trim both ends.',
      examTip: 'For any spread compute max loss, max gain and breakeven. Spread max gain = width - net debit.',
      facts: ["Covered call caps upside", "Protective put sets a floor", "Bull call spread: max gain = width - debit", "Straddle bets on big movement", "Iron condor bets on range", "Defined risk means capped reward"]
    },
    {
      id: 'futures-forex-cfds', title: 'Futures, Forex and CFDs', tags: ['deriv', 'market'],
      chain: ["Futures: obligation at a future date", "Contract size and tick value", "Forex: currency pairs", "Pips and lots", "CFDs: leveraged bets on price"],
      blurb: 'Other instruments with leverage built in. Contract sizes and tick values turn small moves into real money fast, in both directions.',
      detail: `Okay so beyond stocks and options, three popular playgrounds.

<strong>Futures</strong>: a standardized contract to buy or sell something at a set price on a future date, traded on exchanges. Used by hedgers (farmers, airlines) and speculators.
• Example E-mini S&P 500 (ES): multiplier <strong>$50 per index point</strong>, minimum tick 0.25 = <strong>$12.50</strong>. A 10 point move = 500 dollars per contract. One contract can control well over 200,000 dollars of exposure, held with a fraction as margin.
• Most speculators close before expiry. Settlement is cash or physical depending on the contract.

<strong>Forex</strong>: trading currency pairs like EUR/USD. Decentralized, nearly 24 hours on weekdays.
• <strong>Pip</strong> = 0.0001 for most pairs. A standard lot is 100,000 units, so one pip is about <strong>$10</strong>. EUR/USD from 1.0800 to 1.0850 is 50 pips, 500 dollars per standard lot.
• Retail leverage can be high where allowed, which is how accounts blow up quickly.

<strong>CFDs</strong> (contracts for difference): you bet on the price change without owning the asset, with leverage. Banned for retail in the US, common elsewhere, with mandatory loss warnings that most clients lose.

Core idea: leverage multiplies both results. Know the tick value before you click. Educational only.`,
      memory: 'Leverage is a magnifying glass for the sun: handy for lighting a spark, terrible if you hold it over your own hand.',
      examTip: 'Be able to convert ticks and pips to money: ES tick 0.25 = $12.50, standard lot pip about $10.',
      facts: ["ES multiplier $50 per point", "ES tick 0.25 = $12.50", "Pip = 0.0001 for most pairs", "Standard lot = 100,000 units", "Forex trades nearly 24h on weekdays", "CFDs restricted in the US", "Margin is a deposit, not a cost"]
    }
  ]
},
{
  id: 'risk', icon: '🛡️', title: 'Risk Management',
  subtitle: 'The part that keeps you in the game. Boring, unglamorous, and what separates survivors.',
  concepts: [
    {
      id: 'position-sizing', title: 'Position Sizing: How Much, Not Just What', tags: ['risk'],
      chain: ["Risk per trade as a % of account", "Entry minus stop = risk per share", "Shares = money at risk / risk per share", "Kelly gives the math ceiling", "Small size survives streaks"],
      blurb: 'Position size, not the entry, decides whether one bad trade is a scratch or a disaster. Risk a small fixed slice and you survive the losing streaks that always come.',
      detail: `Okay so here is the formula pros obsess over.

<strong>Shares = (account x risk %) / (entry - stop)</strong>

Example: account 10,000, risk 1% = <strong>100 dollars</strong> max loss. Buy at 50 with a stop at 48, so risk per share = 2. Shares = 100 / 2 = <strong>50 shares</strong>. Position value 2,500, but if the stop hits you lose only 100.

Why small matters: after 10 losses in a row (it happens), at 1% risk you are down about 9.6%. At 10% risk you are down about 65%. Streaks are normal even for good strategies.

<strong>Kelly criterion</strong>: the bet fraction that maximizes long-run growth for a known edge.
f = p - q / b, where p = win rate, q = 1 - p, b = win/loss ratio.
Example: p = 0.55, b = 1, so f = 0.55 - 0.45 = 0.10, or 10%. Plot twist: real edges are uncertain, and full Kelly gives wild swings. Many people use <strong>half Kelly or less</strong>.

Rule of thumb: many professionals risk well under 1% to 2% per trade. Educational only, not advice.`,
      memory: 'Position size is the seatbelt. You never plan to crash, but the seatbelt decides whether a crash is survivable.',
      examTip: 'Shares = risk dollars / (entry - stop). Kelly f = p - q/b. Remember most people use a fraction of Kelly.',
      facts: ["Shares = risk $ / (entry - stop)", "1% of 10,000 = 100", "Entry 50, stop 48 gives 50 shares", "Kelly: f = p - q/b", "Half Kelly reduces swings", "Losing streaks are normal"]
    },
    {
      id: 'stops-reward-risk', title: 'Stops and Reward-to-Risk', tags: ['risk'],
      chain: ["Stop-loss defines the exit", "Place stops by structure or volatility", "Reward-to-risk ratio R", "Gaps can jump past stops", "Never move a stop wider"],
      blurb: 'Decide where you are wrong before you enter. The stop is the price at which your idea is dead, and the reward-to-risk ratio tells you if the trade is even worth taking.',
      detail: `Okay so a <strong>stop-loss</strong> is a pre-set exit that caps your loss. You decide it <em>before</em> entering, when you are calm.

Where to put it:
• Beyond a structural level (below support for a long).
• Using volatility: for example 2 x ATR below entry, so normal noise does not stop you out.
• Not at a random round percent.

<strong>Reward-to-risk (R)</strong>: Risk 2 per share, target 6 per share, so the trade is <strong>3R</strong>. 1R = what you risk.

Why it matters: with 3R winners, you can be right only 30% of the time and still break even-ish (0.3 x 3 - 0.7 x 1 = +0.2R).

Real-life catches:
• <strong>Slippage</strong> and <strong>gaps</strong>: if news hits overnight, price can open far beyond your stop. A stop is a plan, not a guarantee.
• A <strong>stop-market</strong> order fills at the next price. A <strong>stop-limit</strong> may not fill at all.
• <strong>Never move a stop further away</strong> to avoid a loss. That is how small losses become account-enders.

Plot twist: tight stops get hit by noise, wide stops need smaller size. Always size from the stop, not the other way round. Educational only.`,
      memory: 'A stop is the emergency exit marked before the fire starts. You do not design it while the room is burning.',
      examTip: 'R = reward / risk. Stops can be hit with slippage or gaps. Size from the stop distance.',
      facts: ["Decide the stop before entry", "2 x ATR is a common volatility stop", "3R trade: risk 2, target 6", "Gaps can skip stops", "Stop-market vs stop-limit", "Never widen a stop"]
    },
    {
      id: 'expectancy', title: 'Expectancy: Does the Math Work?', tags: ['risk', 'quant'],
      chain: ["Win rate alone is misleading", "Average win and average loss", "Expectancy per trade", "Sample size matters", "Costs reduce expectancy"],
      blurb: 'A 90% win rate can lose money and a 40% win rate can print it. Expectancy folds win rate and payoff size into one number: what you make per trade on average.',
      detail: `Okay so beginners obsess over win rate. Pros ask about <strong>expectancy</strong>.

<strong>Expectancy = (win rate x avg win) - (loss rate x avg loss)</strong>

Example A: win rate 40%, avg win 2R, avg loss 1R. E = 0.4 x 2 - 0.6 x 1 = <strong>+0.2R</strong> per trade. Risking 100 per R, that is about +20 dollars per trade on average.

Example B: win rate 90%, avg win 1R, avg loss 10R. E = 0.9 x 1 - 0.1 x 10 = <strong>-0.1R</strong>. Wins constantly, loses overall. This is the profile of selling options carelessly.

Catches:
• You need a big enough <strong>sample</strong> (hundreds of trades). With 20 trades, luck dominates.
• Subtract real <strong>costs</strong> (spread, fees, slippage) per trade. A +0.1R edge can vanish after costs.
• Edges can fade when markets change.

A small positive expectancy plus tight risk control, repeated many times, is how a strategy earns, thanks to the law of large numbers. Educational only.`,
      memory: 'Expectancy is the average snack you get per coin flip, not whether the last flip won.',
      examTip: 'E = pW x avgWin - pL x avgLoss. Be ready to compute it, and to explain why win rate alone misleads.',
      facts: ["E = pW x W - pL x L", "40% win, 2R wins: +0.2R", "90% win with 10R losses is negative", "Needs hundreds of trades", "Subtract costs", "Edges can decay"]
    },
    {
      id: 'drawdown-math', title: 'Drawdown Math: The Hole Gets Deeper', tags: ['risk', 'quant'],
      chain: ["Drawdown = fall from peak", "Losses need bigger gains to recover", "50% loss needs 100% gain", "Max drawdown is a key metric", "Plan for the drawdown you will face"],
      blurb: 'Losing is not symmetric. A 50% loss needs a 100% gain to get back to even. This single piece of math is why protecting capital beats chasing returns.',
      detail: `Okay so <strong>drawdown</strong> is the drop from a peak to a later low. If your account goes 10,000 to 7,000, that is a <strong>30% drawdown</strong>.

Recovery math: gain needed = 1 / (1 - loss) - 1.
• -10% needs +11.1%
• -20% needs +25%
• -30% needs +42.9%
• -50% needs <strong>+100%</strong>
• -80% needs +400%

Plot twist: it is a hole where each foot down makes the climb out longer. That is why large losses are brutally hard to repair.

Metrics:
• <strong>Max drawdown</strong>: worst peak-to-trough fall in a period.
• <strong>Calmar ratio</strong>: annual return divided by max drawdown.

Practical use:
• Backtests understate the drawdown you will meet live. A common caution is to expect future drawdown to be worse than the historical worst.
• Set a rule up front: for example, cut size or pause if the account falls a set percent.
• Ask honestly: could you stick to your plan through a 30% drawdown, with real money?

Educational only.`,
      memory: 'Falling down a hill is easy. Climbing back up needs more effort than the fall, and the steeper the fall the worse it gets.',
      examTip: 'Recovery gain = 1/(1 - loss) - 1. Memorize: -50% needs +100%.',
      facts: ["Drawdown = peak to trough", "-10% needs +11.1%", "-50% needs +100%", "-80% needs +400%", "Calmar = return / max drawdown", "Live drawdown often exceeds backtest"]
    },
    {
      id: 'leverage-margin-calls', title: 'Leverage, Margin and Margin Calls', tags: ['risk', 'market'],
      chain: ["Leverage borrows exposure", "Margin is the deposit", "Maintenance level triggers a call", "Forced liquidation", "Gap risk beats stops"],
      blurb: 'Leverage lets a small deposit control a big position, which also lets a small move erase the deposit. A margin call is the broker telling you the loan is in danger.',
      detail: `Okay so <strong>leverage</strong> = controlling more exposure than your cash. 10:1 leverage means 1,000 controls 10,000.

Example: you put 1,000 and open a 10,000 position.
• Price +5%: position gains 500, which is a <strong>+50%</strong> return on your 1,000.
• Price -10%: position loses 1,000, which is <strong>-100%</strong>. Account gone.

<strong>Margin</strong> is the collateral deposit. If losses shrink your equity below the broker's <strong>maintenance margin</strong>, you get a <strong>margin call</strong>: add money or the broker closes positions. Often they liquidate automatically at the worst moment, and some contracts can leave you owing more than you deposited.

US stock margin accounts commonly allow 2:1 initially (Reg T, 50%). Futures and forex can be much higher. Crypto exchanges sometimes offer 100x, which means a 1% move wipes you out.

Plot twist: stops do not fully protect leveraged traders. Weekend gaps and fast markets can blow through them.

Safer habits: use far less than the maximum, size by risk (not by margin available), and keep spare cash. Educational only.`,
      memory: 'Leverage is walking a tightrope with a heavier backpack: the same wobble that was fine before now means a fall.',
      examTip: 'At L:1 leverage, a move of 1/L against you wipes out the margin. Know the margin call chain.',
      facts: ["10:1 means 10% move wipes margin", "Maintenance margin triggers a call", "Reg T allows 50% initial", "Brokers can liquidate without asking", "100x means 1% to zero", "Gaps defeat stops"]
    },
    {
      id: 'portfolio-risk', title: 'Portfolio Risk: Diversification, Sharpe and VaR', tags: ['risk', 'quant'],
      chain: ["Do not put it all in one thing", "Correlation decides diversification", "Sharpe ratio: return per unit of risk", "VaR: a rough loss threshold", "Tail events break models"],
      blurb: 'Risk lives at the portfolio level, not in single trades. Diversification, the Sharpe ratio and Value at Risk are the standard tools, each with real limits.',
      detail: `Okay so five trades that all fail together are really one trade.

<strong>Diversification</strong> works when assets are not perfectly correlated. Correlation runs from -1 to +1. Plot twist: in a crisis, correlations spike toward 1, and everything falls together.

<strong>Sharpe ratio</strong> = (portfolio return - risk-free rate) / volatility.
Example: return 12%, risk-free 4%, volatility 16%. Sharpe = (12 - 4) / 16 = <strong>0.5</strong>. Roughly: below 1 is mediocre, 1 to 2 is good, higher in a backtest should make you suspicious.

<strong>Value at Risk (VaR)</strong>: a loss level you do not expect to exceed on a given share of days. With normal assumptions, 95% VaR is about <strong>1.65 x daily volatility</strong>. Daily vol 1.2% on a 100,000 portfolio: VaR = 1.65 x 1.2% x 100,000 = about <strong>1,980</strong>. It says nothing about how bad the other 5% of days get.

Other tools:
• <strong>Concentration limits</strong> (max percent in any one idea or sector).
• Total open risk cap: sum of all stop-out risks, for example not above 5% to 6% of the account.
• Stress tests: what if 2008, 2020 or a 30% drop happens?

Models assume tidy markets. Real tails are fatter. Educational only.`,
      memory: 'Diversification is not owning ten umbrellas of the same brand. It is owning an umbrella, sunscreen and a boat.',
      examTip: 'Sharpe = (R - Rf) / sigma. 95% VaR is about 1.65 sigma. Correlation rises in crashes.',
      facts: ["Sharpe = (R - Rf) / sigma", "Example Sharpe 0.5", "95% VaR is about 1.65 sigma", "Correlation spikes in crises", "VaR ignores the extreme tail", "Cap total open risk"]
    }
  ]
},
{
  id: 'psych', icon: '🧠', title: 'Psychology & Behavioral Finance',
  subtitle: 'The market is not your biggest opponent. Your own brain is.',
  concepts: [
    {
      id: 'fear-greed-biases', title: 'Fear, Greed and the Bias Zoo', tags: ['psych'],
      chain: ["Loss aversion", "Overconfidence", "FOMO", "Confirmation bias", "Biases cost real money"],
      blurb: 'Humans are wired for survival, not for markets. Loss aversion, overconfidence and FOMO quietly steer people into buying high, selling low and ignoring their own rules.',
      detail: `Okay so your brain evolved to dodge lions, not to read charts. The tea on the main biases:

• <strong>Loss aversion</strong>: a loss hurts about <strong>2x</strong> as much as an equal gain feels good (Kahneman and Tversky). Result: people sell winners too early (lock the good feeling) and hold losers too long (avoid the pain).
• <strong>Overconfidence</strong>: after a few wins, you think it is skill. You size up, right before the average catches up.
• <strong>FOMO</strong> (fear of missing out): chasing a move that already ran, because everyone is talking about it.
• <strong>Confirmation bias</strong>: you only read opinions that agree with your position.
• <strong>Anchoring</strong>: stuck on your entry price ("I will sell when it gets back to what I paid"). The market does not know your entry.
• <strong>Recency bias</strong>: assuming the last few days describe the future.
• <strong>Herding</strong>: doing what the crowd does because it feels safe.
• <strong>Sunk cost</strong>: "I have already lost so much, I cannot sell now."

Plot twist: knowing the biases does not remove them. What helps is <strong>rules and checklists made in advance</strong>, so decisions are not made in the heat of the moment. Educational only.`,
      memory: 'Your brain is a smoke alarm: great for real fires, but it screams at toast too. Rules are the manual override.',
      examTip: 'Loss aversion is roughly 2x. Name the bias that matches the behavior: selling winners early, holding losers, chasing, anchoring.',
      facts: ["Loss aversion about 2x", "Disposition effect: sell winners, hold losers", "Overconfidence follows streaks", "Anchoring to entry price", "FOMO fuels chasing", "Pre-set rules beat in-the-moment decisions"]
    },
    {
      id: 'trading-plan-discipline', title: 'The Trading Plan: Rules Before Emotions', tags: ['psych', 'risk'],
      chain: ["Write rules while calm", "Setup, entry, stop, target", "Risk per trade and daily limits", "Checklist before each trade", "Follow the plan or fix the plan"],
      blurb: 'A plan is a contract with your future stressed self. If it is not written, it will be rewritten mid-trade by fear and greed.',
      detail: `Okay so the plan is made when you are calm, and followed when you are not.

A solid plan covers:
• <strong>Markets and times</strong> you trade (and the ones you skip).
• <strong>Setup</strong>: exact conditions that qualify a trade.
• <strong>Entry, stop, target</strong> and the minimum reward-to-risk (for example 2R).
• <strong>Position size</strong> rule (for example 1% risk).
• <strong>Daily and weekly loss limits</strong>: lose 3% in a day and you are done.
• <strong>Review schedule</strong>.

A pre-trade checklist stops impulsive clicks: Does it match my setup? Is the stop placed? Is size calculated? Any major news coming? Am I calm, rested and not chasing?

Discipline means executing the plan <em>even when the trade loses</em>, because a good process loses sometimes. And when the plan itself seems broken, fix it <strong>between sessions</strong> with data, never mid-trade.

Plot twist: boredom is a hidden enemy. Many bad trades are taken just because nothing was happening. "No trade" is a valid position. Educational only.`,
      memory: 'The plan is the recipe. Improvising while the kitchen is on fire is how you burn the house down.',
      examTip: 'A plan has setup, entry, stop, target, size and limits, all written before the trade.',
      facts: ["Plan includes setup, entry, stop, target, size", "Daily loss limit stops spirals", "Checklist before each trade", "Edit plans between sessions", "No trade is a position", "Discipline is following rules after losses"]
    },
    {
      id: 'tilt-revenge-overtrading', title: 'Tilt, Revenge Trading and Overtrading', tags: ['psych'],
      chain: ["A loss stings", "Urge to win it back", "Bigger size and sloppy setups", "Spiral of losses", "Circuit breakers stop it"],
      blurb: 'The scariest losses are not the first one, but the ones that follow it. Tilt turns a normal loss into a blown account by making you break every rule at once.',
      detail: `Okay so <strong>tilt</strong> (a poker term) is when emotion hijacks your decisions after a bad result.

The classic spiral:
1. A stop gets hit. It stings.
2. You want it back <em>right now</em> (<strong>revenge trading</strong>).
3. You skip the setup, double the size, ignore the stop.
4. Bigger loss. Repeat.

<strong>Overtrading</strong> is similar: too many trades, from boredom, excitement or the need for action. Each trade pays costs, so more activity often means worse results (remember the Taiwan study: heavy traders lost the most).

Warning signs: heart pounding, ignoring your checklist, thinking "just one more", moving stops, trading bigger than usual.

Circuit breakers that work:
• Hard daily loss limit and a maximum number of trades per day.
• After 2 or 3 losses in a row, <strong>step away</strong> for the day.
• Sleep, food, no trading when angry, tired or drunk.
• Write down what you feel before clicking.

Plot twist: algorithms do not tilt, which is one reason some people automate. Educational only.`,
      memory: 'Tilt is trying to unspill milk by dumping the whole carton. Step away from the fridge.',
      examTip: 'Recognize the spiral: loss, urge, bigger size, bigger loss. The cure is pre-set limits and a forced break.',
      facts: ["Tilt: emotion overrides rules", "Revenge trading doubles size after a loss", "Overtrading adds costs", "Daily loss limit is a circuit breaker", "Stop after 2 to 3 straight losses", "Automation removes emotion but not errors"]
    },
    {
      id: 'journaling', title: 'Journaling: Your Personal Data Set', tags: ['psych', 'quant'],
      chain: ["Record every trade", "Reasons and emotions", "Review weekly", "Find patterns in mistakes", "Improve the plan with evidence"],
      blurb: 'A trade journal turns random experience into data. Most traders cannot say what they are good or bad at because they never wrote it down.',
      detail: `Okay so memory is a bad accountant. It remembers the big win and forgets the ten small leaks. A journal fixes that.

Log for each trade:
• Date, market, direction, setup name.
• Entry, stop, target, exit, size.
• Result in <strong>R</strong> and in money.
• A screenshot of the chart.
• Why you took it, how you felt, whether you followed the plan.
• Costs paid.

Weekly review questions:
• Win rate, average win, average loss, <strong>expectancy</strong> by setup.
• Which trades broke the plan, and how much did that cost?
• Which time of day or market gives the best (and worst) results?
• Are losses coming from bad luck (good process) or bad process?

Plot twist: separating <strong>good trade / bad trade</strong> from <strong>win / loss</strong> is the whole game. A rule-following trade that lost is good. A rule-breaking trade that won is bad, and it trains you to repeat it.

A spreadsheet is enough. Educational only.`,
      memory: 'The journal is your dashcam. Without it, every accident is a mystery and every argument is your word against your memory.',
      examTip: 'Journal includes the result in R, the reason, emotion and plan adherence. Review expectancy per setup.',
      facts: ["Record entry, stop, target, exit, size", "Track results in R", "Log emotion and plan adherence", "Weekly review by setup", "Separate process from outcome", "A spreadsheet is enough"]
    },
    {
      id: 'process-vs-outcome', title: 'Process vs Outcome: Luck Wears a Skill Costume', tags: ['psych', 'quant'],
      chain: ["Outcomes are noisy", "Good process can lose", "Bad process can win", "Judge decisions, not results", "Long run reveals the edge"],
      blurb: 'In noisy fields, results mislead. A great decision can lose and a terrible one can win. The pros judge the decision, not the outcome.',
      detail: `Okay so poker players call it <strong>resulting</strong>: judging a decision by how it turned out. Wrong move.

Example: you take a trade with a real +0.3R edge. It loses. Was it a bad trade? No. You still made the right decision, you just landed on the unlucky side of the odds. Another day you break your rules, chase a rumor, and win big. Great result, terrible decision, and now your brain is rewarded for doing the wrong thing.

How noisy is it? Say your system wins 55% of the time. Over 20 trades the number of winners can easily range from about 8 to 14. Over 1,000 trades it settles near 550. That is the <strong>law of large numbers</strong>, and it means short-term results tell you very little about skill.

What to do:
• Measure <strong>process</strong>: did I follow the plan, size correctly, place the stop?
• Judge strategies over big samples.
• Avoid celebrating lucky wins or beating yourself up over unlucky losses.
• Be suspicious of anyone showing a short winning streak as proof.

Educational only.`,
      memory: 'Running a red light and arriving safely does not make it a good decision. It just means no truck came by.',
      examTip: 'Define resulting. A good decision can have a bad outcome, and large samples are needed to see an edge.',
      facts: ["Resulting: judging decisions by outcomes", "Variance is large in small samples", "55% edge over 20 trades varies a lot", "Law of large numbers", "Reward process, not luck", "Short streaks prove little"]
    }
  ]
},
{
  id: 'algo', icon: '🤖', title: 'Algo Trading Foundations',
  subtitle: 'Rules, code and data instead of gut feelings. Still no magic.',
  concepts: [
    {
      id: 'what-is-algo-trading', title: 'What Algo Trading Actually Is', tags: ['algo'],
      chain: ["Rules written as code", "Data in, orders out", "Speed levels differ", "Removes emotion not risk", "Edge still required"],
      blurb: 'Algo trading means a program follows your trading rules. It removes emotion and adds consistency, but it will happily execute a bad idea faster than you ever could.',
      detail: `Okay so <strong>algorithmic trading</strong> = rules turned into code that watches data and sends orders.

The pipeline: <strong>data</strong> (prices, news) → <strong>signal</strong> (rule says buy/sell) → <strong>risk check</strong> (size, limits) → <strong>execution</strong> (order to broker) → <strong>monitoring</strong>.

Different worlds:
• <strong>High-frequency trading</strong>: microseconds, co-located servers, huge capital. Not a beginner game.
• <strong>Systematic retail/mid-frequency</strong>: signals on daily or hourly bars, running on a laptop or cloud server. This is the realistic playground.
• <strong>Execution algos</strong>: used by big funds to slice big orders (VWAP, TWAP) so they do not move the price.

Benefits: consistency, no emotion, testability, scale across many markets.
Limits: bad rules lose faster. Bugs lose real money. Data errors, broken connections and overfitting are real. Markets change, so an edge can fade.

Plot twist: most of the work is <strong>not</strong> the clever signal. It is data cleaning, testing, risk controls and monitoring. Educational only, no returns promised.`,
      memory: 'An algo is a very obedient intern: perfect at following instructions, terrible at noticing the instructions are dumb.',
      examTip: 'Know the pipeline: data, signal, risk, execution, monitoring. Algos remove emotion, not risk.',
      facts: ["Pipeline: data, signal, risk, execution, monitor", "HFT needs extreme speed and capital", "Retail algos use slower bars", "VWAP and TWAP slice large orders", "Bugs can cost real money", "Most work is testing and risk"]
    },
    {
      id: 'strategy-types', title: 'Strategy Families: Trend, Mean Reversion and Friends', tags: ['algo', 'quant'],
      chain: ["Trend following", "Mean reversion", "Momentum", "Arbitrage", "Market making"],
      blurb: 'Almost every strategy is a flavor of a handful of ideas. Knowing the families tells you what market conditions each one loves and hates.',
      detail: `Okay so the main families:

• <strong>Trend following</strong>: buy strength, sell weakness, ride moves. Wins rarely but big, loses often but small. Hates choppy sideways markets.
• <strong>Mean reversion</strong>: prices that stretch too far snap back. Wins often but small, with risk of a rare big loss when the stretch continues. Hates strong trends.
• <strong>Momentum</strong> (cross-sectional): buy the recent winners among many assets, avoid the losers. Documented for decades, but it suffers sharp reversals.
• <strong>Arbitrage</strong>: exploit the same thing priced differently in two places. Tiny margins, needs speed and low costs. Includes statistical arbitrage (pairs).
• <strong>Market making</strong>: quote buy and sell, earn the spread, manage inventory risk. Needs infrastructure.
• <strong>Carry</strong>: earn the yield difference (for example in currencies), risk of sudden unwinds.
• <strong>Event-driven</strong>: trade around earnings, mergers.

Plot twist: strategies are complementary. Trend and mean reversion tend to win in opposite environments, so combining them smooths the ride.

Any edge you find is shared with competitors, so it decays when too crowded. Educational only.`,
      memory: 'Trend follower = surfer riding the wave. Mean reverter = bouncing back the rubber band. Different weather, different winners.',
      examTip: 'Match the strategy to its regime: trend likes trends, mean reversion likes ranges. Arbitrage needs speed and low costs.',
      facts: ["Trend: low win rate, big winners", "Mean reversion: high win rate, tail risk", "Momentum: buy winners, avoid losers", "Arbitrage: tiny edges, speed", "Market making earns the spread", "Edges decay when crowded"]
    },
    {
      id: 'backtesting-pitfalls', title: 'Backtesting and Its Traps', tags: ['algo', 'quant'],
      chain: ["Test rules on history", "Look-ahead bias", "Survivorship bias", "Overfitting", "Costs and out-of-sample reality"],
      blurb: 'A backtest replays your rules on past data. It is easy to make a gorgeous backtest, and almost all gorgeous backtests are lies the code told you.',
      detail: `Okay so backtesting asks: "how would these rules have done in the past?" Useful, but full of traps.

• <strong>Look-ahead bias</strong>: using information that was not available at the time (like today's close to decide at today's open).
• <strong>Survivorship bias</strong>: testing only on companies that still exist. The bankrupt ones are missing, so results look better.
• <strong>Overfitting</strong> (curve fitting): tuning parameters until they match the past noise. With enough tries, anything looks great. Test 100 random strategies and a few will look brilliant by luck alone.
• <strong>Ignoring costs</strong>: spreads, commissions, slippage and taxes. A strategy trading often can lose its entire edge here.
• <strong>Data snooping</strong>: reusing the same data to pick and judge.
• <strong>Regime change</strong>: the future may not resemble the sample.

Defenses:
• Split data: <strong>in-sample</strong> (build) and <strong>out-of-sample</strong> (judge, touched once).
• <strong>Walk-forward testing</strong>.
• Few parameters, simple ideas, results stable across nearby settings.
• Add realistic costs, test on other markets and periods.

If it looks too good (Sharpe above 3 on daily strategy), assume a bug first. Educational only.`,
      memory: 'Overfitting is memorizing last year\'s exam answers and calling it understanding the subject.',
      examTip: 'List the biases: look-ahead, survivorship, overfitting, snooping, costs. Remedy: out-of-sample and walk-forward.',
      facts: ["Look-ahead uses future info", "Survivorship drops failed companies", "Overfitting fits noise", "Costs can erase edges", "Out-of-sample is used once", "Too good means a bug"]
    },
    {
      id: 'execution-slippage', title: 'Execution: Slippage, Latency and APIs', tags: ['algo', 'tools'],
      chain: ["Signal is not a fill", "Slippage", "Spread and liquidity", "Latency", "Broker APIs and order handling"],
      blurb: 'The backtest fills you at the perfect price. Real markets do not. Execution is where paper profits quietly leak away.',
      detail: `Okay so a signal is just an idea. Getting filled at a good price is a separate challenge.

• <strong>Slippage</strong>: difference between expected and actual fill price. Market orders in thin or fast markets slip the most.
• <strong>Spread</strong>: you buy at the ask and sell at the bid, paying the gap every round trip.
• <strong>Market impact</strong>: big orders move the price against themselves.
• <strong>Latency</strong>: delay between signal and fill. Matters little for daily bars, hugely for HFT.
• <strong>Order types</strong>: limit orders control price but may not fill, market orders fill but at any price.

Example: strategy gains 0.20% per trade on paper. Spread plus slippage cost 0.12% each way = 0.24% round trip. Net: <strong>-0.04% per trade</strong>. The edge died in execution.

Using a broker API (REST/WebSocket), your bot must handle:
• Rate limits, disconnects, timeouts.
• Partial fills and rejected orders.
• Duplicate orders (idempotency) and state reconciliation: does my program agree with the broker about positions?
• A kill switch.

Start in a paper account to see real behavior. Educational only.`,
      memory: 'Backtest prices are the menu photo. Execution is the plate that arrives at the table.',
      examTip: 'Net edge = gross edge minus round-trip costs. Limit orders give price control, not fill certainty.',
      facts: ["Slippage = expected vs actual price", "Round trip pays the spread", "Latency matters most for fast strategies", "Handle partial fills and rejections", "Reconcile positions with the broker", "Use a kill switch"]
    },
    {
      id: 'performance-metrics', title: 'Performance Metrics: Judging a Strategy', tags: ['algo', 'quant', 'risk'],
      chain: ["Return and CAGR", "Volatility", "Sharpe and Sortino", "Max drawdown", "Profit factor and win stats"],
      blurb: 'One number never tells the story. Judge a strategy with return, risk, drawdown and trade stats together, and be suspicious when all look perfect.',
      detail: `Okay so here is the scoreboard.

• <strong>CAGR</strong> (compound annual growth rate) = (end / start)^(1/years) - 1. Grew 10,000 to 16,000 in 4 years: (1.6)^(0.25) - 1 = about <strong>12.5%</strong> a year.
• <strong>Volatility</strong>: standard deviation of returns (annualized).
• <strong>Sharpe</strong> = (return - risk-free) / volatility. <strong>Sortino</strong> only penalizes downside volatility.
• <strong>Max drawdown</strong> and <strong>Calmar</strong> (CAGR / max drawdown).
• <strong>Profit factor</strong> = gross profit / gross loss. Above 1 is profitable, around 1.5 to 2 is decent, extremely high values in a backtest are suspicious.
• <strong>Win rate</strong>, average win/loss, <strong>expectancy</strong>.
• <strong>Exposure</strong>: how much of the time you are invested.
• <strong>Number of trades</strong>: tiny samples are meaningless.

Always compare with a <strong>benchmark</strong> (like just holding an index). Beating zero is not beating buy-and-hold.

Plot twist: annual Sharpe gets inflated by smoothing, selling tails or overfitting. Ask what hidden risk is behind the smooth line. Educational only.`,
      memory: 'Judging a strategy by return alone is judging a car by top speed without checking the brakes.',
      examTip: 'CAGR = (End/Start)^(1/years) - 1. Know Sharpe, Sortino, Calmar and profit factor definitions.',
      facts: ["CAGR formula", "10,000 to 16,000 in 4 years is about 12.5%", "Sortino uses downside volatility", "Calmar = CAGR / max drawdown", "Profit factor = gross profit / gross loss", "Compare to buy and hold"]
    }
  ]
},
{
  id: 'build', icon: '🔧', title: 'Building Strategies',
  subtitle: 'From a fuzzy idea to rules you can test, validate and (maybe) trust with small money.',
  concepts: [
    {
      id: 'idea-to-rules', title: 'From Idea to Exact Rules', tags: ['algo'],
      chain: ["Start with a reason", "Define universe and timeframe", "Entry, exit, filters", "Risk and sizing rules", "No ambiguity allowed"],
      blurb: 'A strategy is an idea with every vague word removed. If two people could read your rules and trade differently, it is not finished.',
      detail: `Okay so "buy when it looks strong" is not a strategy. A strategy must be so exact a computer could run it.

Checklist:
• <strong>Why might this work?</strong> A reason rooted in behavior, risk compensation or structure (for example, trends exist because investors react slowly). No reason, probably noise.
• <strong>Universe</strong>: which instruments?
• <strong>Timeframe</strong>: daily, hourly?
• <strong>Entry</strong>: exact condition.
• <strong>Exit</strong>: stop, target, time stop, signal flip.
• <strong>Filters</strong>: trade only in certain conditions.
• <strong>Sizing</strong>: risk per trade, max positions.
• <strong>Costs</strong> assumed.

Example rule set: "On daily bars for a liquid ETF, go long at the next open when the 50-day average is above the 200-day average. Exit when it crosses below. Risk 1% with a 2 x ATR stop."

Plot twist: simpler wins. Every extra rule is another chance to overfit. Prefer ideas that work roughly the same with slightly different settings. Educational only.`,
      memory: 'If the recipe says "add some salt," it is a vibe. If it says "5 grams," it is a recipe.',
      examTip: 'A testable strategy specifies universe, timeframe, entry, exit, sizing and costs. Start from a logical reason.',
      facts: ["Needs a reason to exist", "Specify universe and timeframe", "Define entry, exit and stops", "Define size and costs", "Fewer parameters is better", "Robust to nearby settings"]
    },
    {
      id: 'sma-crossover-example', title: 'Worked Example: Moving Average Crossover', tags: ['algo', 'ta'],
      chain: ["Fast MA and slow MA", "Cross up means long", "Cross down means exit", "Whipsaws hurt in ranges", "Test it honestly"],
      blurb: 'The classic starter strategy. Simple, understandable, and a perfect way to learn why even simple rules need testing and honesty.',
      detail: `Okay so let us walk through the textbook example, purely for learning (not a recommendation).

<strong>Rule</strong>: compute a 50-day and a 200-day simple moving average (SMA) on daily closes. When the 50 crosses above the 200, buy at the next open. When it crosses below, sell.

How it behaves:
• In long, smooth trends it catches big moves and avoids deep crashes.
• In choppy sideways markets it gets <strong>whipsawed</strong>: buy, small loss, sell, buy, small loss.
• Signals come late: you give back part of every move before it signals.

What a careful test would do:
• Use the next bar's open for fills (avoid look-ahead).
• Include costs and slippage.
• Compare to buy-and-hold, the honest benchmark.
• Check many instruments and decades, not one lucky chart.
• Try neighbors (40/180, 60/220) to see if results hold.

Tiny pseudo-logic in Python-like terms: <code>signal = sma50 > sma200</code>, then <code>position = signal.shift(1)</code>. That shift is what prevents look-ahead.

Plot twist: the usual finding is that such rules can reduce drawdowns but do not always beat holding, especially after costs. Educational only.`,
      memory: 'A moving average cross is a rearview mirror: it tells you cleanly where you have been, a bit late.',
      examTip: 'Remember to shift the signal by one bar to avoid look-ahead, and to benchmark against buy-and-hold.',
      facts: ["50/200 SMA crossover", "Whipsaws in sideways markets", "Signals lag", "shift(1) avoids look-ahead", "Benchmark against buy-and-hold", "Test neighbors of parameters"]
    },
    {
      id: 'mean-reversion-pairs', title: 'Mean Reversion and Pairs Trading', tags: ['algo', 'quant'],
      chain: ["Prices stretch from average", "Z-score measures the stretch", "Pairs: two related assets", "Spread should revert", "Relationship can break"],
      blurb: 'Rubber-band logic: when something stretches far from normal, bet it snaps back. Pairs trading applies this to the gap between two related assets.',
      detail: `Okay so mean reversion = "far from average tends to come back." Measure the stretch with a <strong>z-score</strong>:

z = (price - average) / standard deviation

If a stock's price is 106, its 20-day average is 100 and the standard deviation is 3, then z = 6 / 3 = <strong>2</strong>. A simple rule might sell/short at z above 2 and exit near z of 0. Remember the risk: strong trends keep going and rubber bands snap.

<strong>Pairs trading</strong>: pick two assets that historically move together (like two similar companies). Track their <strong>spread</strong> (or ratio). If it widens abnormally, go long the cheap one and short the expensive one. Because you are long and short, you are partly protected from the overall market.

Needs:
• A real link (same industry, similar business) plus statistical tests such as <strong>cointegration</strong>, not just correlation.
• Costs for two legs plus borrowing fees on shorts.
• A stop for when the relationship breaks (merger, scandal, new technology).

Plot twist: the pair that looked tight for years can split permanently. "It will come back" is the sentence that kills accounts. Educational only.`,
      memory: 'Two dogs on a leash: they wander apart and back together, until the leash snaps.',
      examTip: 'z = (x - mean) / sd. Pairs need cointegration, not just correlation, and a rule for relationship breakdown.',
      facts: ["z-score = (price - mean) / sd", "z of 2 is a common trigger", "Pairs: long cheap, short expensive", "Cointegration beats correlation", "Shorts carry borrow fees", "Relationships can break"]
    },
    {
      id: 'portfolio-rules', title: 'Portfolio-Level Rules for Strategies', tags: ['algo', 'risk'],
      chain: ["Several uncorrelated strategies", "Cap per-trade and total risk", "Limit correlated positions", "Volatility-based sizing", "Kill switches"],
      blurb: 'One strategy is fragile. A few different ones with firm portfolio rules are sturdier. The rules that stop the damage matter as much as the ones that find the trades.',
      detail: `Okay so managing a bunch of trades needs a layer above single signals.

• <strong>Diversify across logic</strong>: trend plus mean reversion, different markets, different timeframes.
• <strong>Per-trade risk cap</strong> (like 0.5% to 1%).
• <strong>Total open risk cap</strong>: all stops combined, say no more than 5%.
• <strong>Correlation limits</strong>: ten tech longs is one big bet.
• <strong>Volatility targeting</strong>: size positions inversely to volatility so each contributes similar risk. Example: asset A vol 10%, asset B vol 30%. For equal risk, hold 3x more A than B.
• <strong>Max drawdown rule</strong>: cut size or pause at a preset drawdown (for example -15%).
• <strong>Rebalancing</strong> rules.
• <strong>Kill switch</strong>: automated shutdown if abnormal behavior (too many orders, huge loss, data feed down).

Plot twist: in a crisis, strategies that looked independent can lose together. Stress-test the portfolio, not just each strategy. Educational only.`,
      memory: 'A portfolio is a band, not a soloist. If everyone plays the same note, one wrong note ruins the whole song.',
      examTip: 'Vol targeting: weight is proportional to 1/volatility. Cap per-trade and total risk, and limit correlated bets.',
      facts: ["Cap risk per trade and in total", "Vol-targeting weight is about 1/vol", "Correlated trades act as one", "Drawdown rule pauses trading", "Rebalance by rule", "Stress-test the portfolio"]
    },
    {
      id: 'validation-pipeline', title: 'The Validation Pipeline: Test Before You Trust', tags: ['algo', 'risk'],
      chain: ["Backtest honestly", "Out-of-sample check", "Walk-forward", "Paper trading", "Tiny live size"],
      blurb: 'Between a promising backtest and real money sits a ladder of tests. Each rung catches a different kind of lie.',
      detail: `Okay so think of it as a gauntlet. A strategy must survive every stage.

1. <strong>Backtest</strong> in-sample with realistic costs. Does the idea even show an edge?
2. <strong>Out-of-sample test</strong> on data you never touched. Performance should be similar, not magical.
3. <strong>Walk-forward analysis</strong>: repeatedly optimize on a window, test on the next, roll forward. Mimics real life.
4. <strong>Robustness checks</strong>: nearby parameters, other markets, extra costs, <strong>Monte Carlo</strong> reshuffling of trades to see the range of drawdowns.
5. <strong>Paper trading</strong> for weeks or months: reveals bugs, data issues, real fills.
6. <strong>Tiny live size</strong>: the amount where the loss would not matter. Compare live vs expected.
7. <strong>Scale slowly</strong>, only if reality matches expectations.
8. <strong>Monitor</strong>: set rules for when to switch it off (for example live drawdown beyond what testing said was plausible).

Plot twist: most ideas die at stages 2 to 4. That is not failure, that is the filter working and saving you real money. Educational only.`,
      memory: 'Airplanes get wind tunnels, simulators and test flights before passengers. Strategies deserve the same.',
      examTip: 'Order the pipeline: backtest, out-of-sample, walk-forward, robustness, paper, tiny live, scale.',
      facts: ["Out-of-sample data is untouched", "Walk-forward rolls the window", "Monte Carlo shows drawdown range", "Paper trading finds bugs", "Start live with tiny size", "Define a shutdown rule"]
    }
  ]
},
{
  id: 'quant', icon: '📐', title: 'Quant & Math Basics',
  subtitle: 'The small toolbox of math that shows up everywhere in trading.',
  concepts: [
    {
      id: 'returns-math', title: 'Returns: Simple vs Log', tags: ['quant'],
      chain: ["Simple return", "Compounding", "Log return adds up", "Arithmetic vs geometric mean", "Volatility drag"],
      blurb: 'Percent returns do not add the way your brain expects. Up 10% then down 10% leaves you below where you started.',
      detail: `Okay so <strong>simple return</strong> = (end - start) / start.

Plot twist example: 100 → 110 (+10%) → 99 (-10%). You are at <strong>99</strong>, not 100. The second move applies to a bigger base.

Averages lie:
• Arithmetic average of +50% and -50% = 0%. But 100 → 150 → 75, a real loss of 25%.
• The honest average is the <strong>geometric mean</strong> (the compounded one).

<strong>Log return</strong> = ln(end / start). Why use it?
• Log returns <strong>add up</strong> across periods (simple ones multiply).
• Works nicely with statistics.
• For small moves the two are almost equal: +1% simple ≈ 0.995% log.

<strong>Volatility drag</strong>: high volatility lowers compounded growth. Approximately, geometric return ≈ arithmetic return - (volatility²) / 2. A strategy with 10% average and 30% vol: drag = 0.09 / 2 = 4.5%, so compounded is closer to 5.5%.

Annualizing: daily vol x sqrt(252) gives yearly vol (about 252 trading days). Educational only.`,
      memory: 'Percent changes are like stepping on an escalator that changes height: +10% then -10% lands you lower.',
      examTip: 'Simple returns multiply, log returns add. Annual vol = daily vol x sqrt(252). Geometric return is below arithmetic.',
      facts: ["100 to 110 to 99", "+50% then -50% is -25%", "Log return = ln(end/start)", "Log returns add across time", "Drag about sigma squared / 2", "Annual vol = daily x sqrt(252)"]
    },
    {
      id: 'volatility-fat-tails', title: 'Volatility, Normal Curves and Fat Tails', tags: ['quant', 'risk'],
      chain: ["Standard deviation", "Bell curve intuition", "Real markets have fat tails", "Volatility clusters", "Black swans happen"],
      blurb: 'The bell curve is a handy fiction. Real markets throw 5-sigma events far more often than the textbook says, and that is where the damage is.',
      detail: `Okay so <strong>standard deviation</strong> (sigma) measures typical spread of returns.

On a perfect <strong>normal distribution</strong>:
• ~68% of days within 1 sigma
• ~95% within 2 sigma
• ~99.7% within 3 sigma

A 3-sigma day should happen about once in 370 days. A 5-sigma day should be nearly never (once in thousands of years).

Plot twist: real markets have <strong>fat tails</strong> (high kurtosis). Extreme days happen way more often. In the 1987 crash the S&P 500 fell about 20% in a day, a move that models called effectively impossible. 2008 and March 2020 delivered several huge days too.

Other real features:
• <strong>Volatility clustering</strong>: calm periods follow calm, wild follows wild (GARCH models capture this).
• <strong>Skew</strong>: stocks fall faster than they rise, so crashes are sharper than rallies.
• <strong>Correlations jump</strong> in stress.

Practical lessons: do not trust a model that assumes normality for tail risk, use stress tests, size small enough to survive extreme days, and be careful selling insurance-like payoffs (short options) for small steady income. Educational only.`,
      memory: 'The bell curve is a weather forecast that says hurricanes are impossible. Fat tails are the hurricane that did not read it.',
      examTip: 'Normal: 68/95/99.7 for 1/2/3 sigma. Real returns have fat tails and volatility clustering.',
      facts: ["68-95-99.7 rule", "Fat tails: extreme days are common", "1987: about -20% in one day", "Volatility clusters", "Returns are negatively skewed", "Correlations rise in stress"]
    },
    {
      id: 'law-of-large-numbers', title: 'Law of Large Numbers and Ruin', tags: ['quant', 'risk'],
      chain: ["Edge shows up over many trials", "Short runs are random", "Variance can bankrupt you first", "Risk of ruin", "Survive to reach the average"],
      blurb: 'A positive edge only pays if you live long enough to collect it. The law of large numbers works for you only if you do not go broke on the way.',
      detail: `Okay so the <strong>law of large numbers</strong> says that the average of many trials approaches the true expected value. A casino has a 1.4% edge on roulette and still prints money, because it plays millions of spins.

Your catch: the average arrives only <em>in the long run</em>, and the short run is wild.

Example: a coin that pays +1 on heads, -1 on tails but with 55% heads. Expected +0.10 per flip. After 100 flips, the expected profit is 10, but the standard deviation is about 10 (1 x sqrt(100)), so ending anywhere from -10 to +30 is plausible. Real traders see losing months from winning systems.

<strong>Risk of ruin</strong>: the chance of hitting a fatal loss before the edge plays out. It rises sharply with bigger bet size. A system with an edge but a bet size of 25% per trade can go bust, while the same system at 1% cruises.

Takeaways:
• Small bet size = survive variance.
• Edge needs a big sample to be visible: with a 55% win rate you need hundreds of trades to separate luck from skill.
• No edge plus the house costs = ruin guaranteed, just slower.

Educational only.`,
      memory: 'A casino survives a lucky gambler because it can afford a bad night. You need a bankroll that can afford yours.',
      examTip: 'Standard deviation of n bets grows with sqrt(n), the expected profit grows with n. Smaller size lowers risk of ruin.',
      facts: ["Averages converge with many trials", "Std dev of sum grows like sqrt(n)", "Roulette edge about 1.4%", "Bigger bets raise ruin risk", "Hundreds of trades to see an edge", "No edge plus costs loses slowly"]
    },
    {
      id: 'correlation-portfolios', title: 'Correlation and Portfolio Math', tags: ['quant', 'risk'],
      chain: ["Correlation from -1 to +1", "Diversification reduces volatility", "Two-asset volatility formula", "Correlation is not causation", "Beta to the market"],
      blurb: 'How assets move together decides how risky a mix is. Mixing two imperfectly correlated assets lowers risk without lowering average return as much.',
      detail: `Okay so <strong>correlation</strong> (rho) from -1 (opposite) through 0 (unrelated) to +1 (identical).

Two-asset portfolio volatility: sigma_p = sqrt(w1²s1² + w2²s2² + 2 w1 w2 rho s1 s2).

Example: 50/50 mix of two assets each with 20% vol.
• rho = +1: portfolio vol = 20% (no benefit).
• rho = 0: sqrt(0.25 x 0.04 + 0.25 x 0.04) = sqrt(0.02) = about <strong>14.1%</strong>.
• rho = -1: 0%.

That drop in risk for free is the "only free lunch in finance" (diversification).

Cautions:
• Correlations are <strong>unstable</strong> and tend to rise in crashes.
• Correlation measures linear co-movement. It says nothing about cause.
• Spurious correlations are everywhere (two trending series look correlated).

<strong>Beta</strong> = sensitivity to a benchmark. Beta 1.5 means a stock tends to move 1.5% when the market moves 1%. <strong>Alpha</strong> is the return left after accounting for beta. Most "alpha" is really hidden beta. Educational only.`,
      memory: 'Two friends who always disagree, mixed together, make a quiet room. Two twins make the same noise doubled.',
      examTip: 'For equal weights and equal vols at rho = 0, portfolio vol is vol / sqrt(2). Beta measures market sensitivity.',
      facts: ["Correlation from -1 to +1", "Two 20% assets at rho 0 give 14.1%", "Correlation rises in crashes", "Correlation is not causation", "Beta: sensitivity to the market", "Alpha: return beyond beta"]
    },
    {
      id: 'monte-carlo-bootstrap', title: 'Monte Carlo and Bootstrapping', tags: ['quant', 'algo'],
      chain: ["One history is one sample", "Reshuffle the trades", "Simulate many futures", "See the range of outcomes", "Plan for the bad ones"],
      blurb: 'Your backtest is one path out of countless possible ones. Simulation shows the range of results luck could have handed you.',
      detail: `Okay so history happened once, but it could have gone many ways. <strong>Monte Carlo</strong> uses random sampling to explore that.

Common approach (trade reshuffling / bootstrap):
1. Take your list of historical trade results (in R).
2. Randomly draw trades with replacement to build a new sequence of the same length.
3. Repeat 1,000 to 10,000 times.
4. Look at the spread: final return, max drawdown, longest losing streak.

Example insight: your backtest showed a 12% max drawdown. After 5,000 reshuffles, the 95th percentile drawdown is 24%. Ouch, but now you know to size for 24%, not 12%.

Other uses:
• Simulate price paths with random returns (geometric Brownian motion) to price options or test portfolios.
• Estimate the probability of ruin or hitting a profit target.

Limits: it assumes the future trades look like the past ones and that they are independent. If your edge has died, simulation cannot show it. Garbage in, garbage out.

Educational only.`,
      memory: 'Replay the same season a thousand times with shuffled luck. The standings that change show how much was luck.',
      examTip: 'Bootstrap = resample with replacement. Use percentiles of simulated drawdown for sizing and expectations.',
      facts: ["Resample trades with replacement", "Run thousands of simulations", "Read 95th percentile drawdown", "Estimates probability of ruin", "Assumes independent, stable trades", "Cannot fix a dead edge"]
    }
  ]
},
{
  id: 'tools', icon: '🧰', title: 'Tools & Tech',
  subtitle: 'The software and plumbing behind charts, data and bots.',
  concepts: [
    {
      id: 'charting-platforms', title: 'Charting Platforms and Screeners', tags: ['tools', 'ta'],
      chain: ["Charts show price and indicators", "Screeners filter markets", "Alerts replace screen staring", "Replay for practice", "Tool is not edge"],
      blurb: 'Charting platforms are your workbench. They are cheap or free, wonderful for learning, and utterly incapable of giving you an edge on their own.',
      detail: `Okay so you need somewhere to look at prices.

• <strong>Charting platforms</strong>: web and desktop tools (TradingView is a well-known web one, and most brokers ship their own) with indicators, drawing tools, multi-timeframe views and scripting languages for custom indicators.
• <strong>Screeners</strong>: filter thousands of stocks by rules (price above 200-day average, P/E below 15, volume spike).
• <strong>Alerts</strong>: get pinged at a price or condition so you do not stare at the screen.
• <strong>Replay / paper modes</strong>: step through past charts bar by bar to practice without hindsight.
• <strong>Economic calendar</strong> and earnings calendar.
• <strong>Fundamentals sources</strong>: company filings (SEC EDGAR is free), financial data sites.

Habits that help:
• Keep charts clean: two or three indicators beat twelve.
• Use consistent templates and timeframes.
• Check data quality (adjusted for splits and dividends?).
• Beware of paid "magic indicators".

Plot twist: more tools can mean more confusion. A bigger cockpit does not make you a better pilot. Educational only.`,
      memory: 'A fancy kitchen does not make you a chef. It only gives you more ways to burn dinner.',
      examTip: 'Know the purpose of each tool: charts for visuals, screeners for filtering, alerts for monitoring, replay for practice.',
      facts: ["Charts, screeners, alerts, replay", "SEC EDGAR has free filings", "Use adjusted price data", "Fewer indicators, cleaner decisions", "Economic calendar tracks events", "Tools do not create an edge"]
    },
    {
      id: 'python-data-stack', title: 'The Python Data Stack for Trading', tags: ['tools', 'algo'],
      chain: ["Python is the common choice", "pandas for time series", "numpy for math", "matplotlib for charts", "Notebooks for experiments"],
      blurb: 'Python plus a few libraries lets you download data, test ideas and plot results in an afternoon. This is the most common starter kit for quant learners.',
      detail: `Okay so most beginner quants use <strong>Python</strong> because it is readable and has great libraries.

• <strong>pandas</strong>: tables and time series. <code>df['close'].rolling(50).mean()</code> gives a 50-day moving average.
• <strong>numpy</strong>: fast array math, returns, statistics.
• <strong>matplotlib</strong> (or plotly): charts of prices, equity curves, drawdowns.
• <strong>scipy / statsmodels</strong>: statistics, regressions, cointegration tests.
• <strong>Jupyter notebooks</strong>: run code in chunks with notes and plots. Great for exploring.
• Backtesting libraries exist (backtrader, vectorbt, zipline forks), but understanding a hand-written vectorized backtest first makes you sharper.

A mini vectorized backtest, in plain steps:
1. Load daily closes.
2. <code>ret = close.pct_change()</code>
3. <code>sig = (sma50 > sma200).shift(1)</code> (shift avoids look-ahead)
4. <code>strat = sig * ret</code>
5. <code>equity = (1 + strat).cumprod()</code>
6. Subtract costs when the signal changes.

Gotchas: timezones, missing bars, unadjusted splits, and index alignment bugs.

Plot twist: a bug can look like a miracle. Always sanity check weird results by hand on a few rows. Educational only.`,
      memory: 'pandas is Excel on steroids that remembers what you did and can repeat it a million times without clicking.',
      examTip: 'Know pct_change for returns, rolling for indicators, shift(1) to avoid look-ahead, cumprod for equity curves.',
      facts: ["pandas for time series", "numpy for fast math", "rolling(50).mean() is an SMA", "shift(1) prevents look-ahead", "cumprod builds equity", "Check data adjustments"]
    },
    {
      id: 'brokers-apis-data', title: 'Brokers, Data and APIs', tags: ['tools', 'market'],
      chain: ["Broker holds your account", "Commission and spread vary", "Data feeds: free vs paid", "REST and WebSocket APIs", "Paper accounts for safe testing"],
      blurb: 'Choosing a broker and a data source decides your costs, your tools and your risk of getting scammed. Boring homework, big impact.',
      detail: `Okay so picking where you trade.

<strong>Broker checklist</strong>:
• <strong>Regulated</strong> in a serious jurisdiction (for the US: SEC/FINRA registered, SIPC protection for securities; check your own country's regulator).
• Costs: commissions, spreads, margin rates, data fees, withdrawal fees.
• Markets you can access.
• Platform stability and good order types.
• API availability and a paper trading account.
• Client money segregated.

<strong>Data</strong>:
• Free data (delayed quotes, daily bars) is fine for learning.
• Paid data gives clean history, corporate-action adjustments and real-time feeds.
• Check for survivorship bias and gaps.

<strong>APIs</strong>:
• <strong>REST</strong>: request/response for orders and account info.
• <strong>WebSocket</strong>: streaming live prices.
• Authenticate with keys. Respect rate limits.

Red flags: unregulated offshore brokers promising bonuses, withdrawal troubles, pressure to deposit more, "account managers" you met on social media.

Plot twist: payment for order flow and "free" commissions mean costs are hidden in execution quality. Compare fills, not just fees. Educational only.`,
      memory: 'A broker is your bank for trading. You would not hand your savings to a stranger with a nice website, so do the same check here.',
      examTip: 'Check regulation, costs, segregation of funds, APIs and paper trading. REST for requests, WebSocket for streams.',
      facts: ["Check regulator and investor protection", "Costs include spread and margin rates", "Segregated client funds", "REST vs WebSocket", "Paper account for testing", "Beware unregulated brokers"]
    },
    {
      id: 'infra-security', title: 'Infrastructure and Security for Traders', tags: ['tools', 'risk'],
      chain: ["API keys are money keys", "2FA and unique passwords", "Least privilege", "Logging and alerts", "Backups and kill switch"],
      blurb: 'If a bot can trade, a thief with your keys can too. Basic security hygiene is part of risk management, not an extra.',
      detail: `Okay so connecting code to money makes you a target. Treat keys like cash.

• <strong>API keys</strong>: never hard-code them in scripts, never commit them to GitHub (bots scan public repos within minutes). Use environment variables or a secrets manager.
• <strong>Least privilege</strong>: give a key only the permissions needed. Read-only for data, trade-only for a bot, <strong>withdrawals disabled</strong>. Restrict by IP when offered.
• <strong>2FA</strong> with an authenticator app or hardware key, not SMS where possible. Unique, long passwords in a password manager.
• <strong>Phishing</strong>: fake broker sites and fake support are common. Type the address yourself.
• <strong>Logging</strong>: record every signal, order, fill and error with timestamps.
• <strong>Monitoring</strong>: alerts if the bot stops, loses connection or places unusual orders.
• <strong>Kill switch</strong> and maximum order size limits in code.
• <strong>Backups</strong> and a plan for if your laptop or server dies mid-position.
• <strong>Time sync</strong>, restarts and state recovery.

Plot twist: most blown bot accounts are not from clever hackers but from bugs, like a loop sending the same order 500 times. Limits in code are a seatbelt. Educational only.`,
      memory: 'API keys are a debit card with the PIN taped on it. Limit what it can do and never leave it lying around.',
      examTip: 'Disable withdrawals on API keys, never commit secrets, use 2FA, and add order-size limits and a kill switch.',
      facts: ["Never commit API keys", "Disable withdrawal permission", "Use authenticator 2FA", "Log all orders and fills", "Max order size limits", "Bugs cause many blowups"]
    }
  ]
},
{
  id: 'crypto', icon: '🪙', title: 'Crypto & Practical Logistics',
  subtitle: 'The 24/7 wild west, plus the real-world admin nobody mentions: taxes, accounts and a sane roadmap.',
  concepts: [
    {
      id: 'crypto-basics', title: 'Crypto Basics: 24/7, Custody and Stablecoins', tags: ['crypto', 'market'],
      chain: ["Blockchain-based assets", "Trades 24/7", "Exchange vs self custody", "Stablecoins aim at a peg", "Extreme volatility"],
      blurb: 'Crypto is a market that never closes, has no circuit breakers to speak of, and swings far harder than stocks. The upside stories are loud, the wipeouts are quiet.',
      detail: `Okay so a quick map, no hype.

• <strong>Crypto assets</strong> run on blockchains (shared ledgers). Bitcoin is the oldest. Ether powers smart contracts. Thousands of other tokens exist, most of them dying.
• <strong>24/7 trading</strong>: no closing bell, so gaps happen as sudden crashes, and sleep deprivation is a risk.
• <strong>Volatility</strong>: moves of 10% in a day are normal for smaller coins. Drawdowns of 70% to 80% have happened repeatedly in major coins.
• <strong>Custody</strong>: on an exchange, they hold your coins (counterparty risk, exchanges have collapsed, FTX is the famous case). In <strong>self custody</strong> you hold the private keys: "not your keys, not your coins", but lose the seed phrase and it is gone forever.
• <strong>Stablecoins</strong>: tokens aiming to track 1 dollar. Backing differs and some have lost their peg.
• <strong>Fees and slippage</strong> in thin tokens can be brutal. Some derivatives offer huge leverage.
• Rules are changing and differ by country.

Plot twist: price history is short and dominated by a few boom/bust cycles, so statistics are shaky. Anything promising guaranteed yield deserves deep suspicion. Educational only.`,
      memory: 'Stock market = a shop with opening hours and a security guard. Crypto = an open-air bazaar at 3 a.m., great deals and great pickpockets.',
      examTip: 'Know custody trade-offs (exchange risk vs key loss), 24/7 gap risk, and that stablecoins can depeg.',
      facts: ["24/7 trading", "70-80% drawdowns have happened", "Exchange custody has counterparty risk", "Self custody: you hold the keys", "Stablecoins can lose the peg", "Regulation varies by country"]
    },
    {
      id: 'crypto-scams-security', title: 'Crypto Scams and Staying Safe', tags: ['crypto', 'risk'],
      chain: ["Rug pulls and pump and dumps", "Phishing and fake sites", "Seed phrase is everything", "Fake support and romance scams", "Verify before you sign"],
      blurb: 'Crypto is where irreversible payments meet professional scammers. The best defense is knowing the playbook, which is the same social engineering you learn about in CyberGuide.',
      detail: `Okay so crypto payments cannot be reversed. No bank to call. Scammers love that.

The usual suspects:
• <strong>Rug pull</strong>: developers hype a token, then drain the liquidity and vanish.
• <strong>Pump and dump</strong>: groups push a thin coin, then sell to latecomers.
• <strong>Phishing</strong>: fake wallet or exchange sites, fake airdrops, malicious links in ads.
• <strong>Wallet drainers</strong>: you "sign" a transaction that gives a contract permission to empty your wallet.
• <strong>Fake support</strong>: someone DMs offering help and asks for your seed phrase. Real support never will.
• <strong>Pig butchering</strong>: a friendly stranger builds trust, shows fake profits on a fake platform, then you cannot withdraw.
• <strong>Impersonation</strong>: celebrity deepfakes promoting giveaways.
• <strong>Guaranteed returns</strong>: if it promises steady high yield, it is a Ponzi until proven otherwise.

Defenses:
• Seed phrase offline, never typed into any site, never photographed.
• Hardware wallet for larger amounts. Separate "hot" wallet for small tests.
• Bookmark real sites, check URLs, double-check addresses.
• Read what you sign, revoke old approvals.
• Be allergic to urgency and secrecy.

This links straight to the social engineering concepts in CyberGuide. Educational only.`,
      memory: 'Sending crypto is like handing over cash in an alley. If the deal is wrong, there is no refund desk.',
      examTip: 'Never share a seed phrase. Real support does not DM you first. Guaranteed returns means scam.',
      facts: ["Crypto transfers are irreversible", "Rug pulls drain liquidity", "Pig butchering builds fake trust", "Seed phrase never shared", "Hardware wallets for savings", "Revoke old approvals"]
    },
    {
      id: 'accounts-taxes-records', title: 'Accounts, Taxes and Records', tags: ['market', 'tools'],
      chain: ["Account types matter", "PDT rule in the US", "Wash sale rule", "Taxes on gains", "Keep clean records"],
      blurb: 'The unsexy admin side: account rules, taxes and records. Mistakes here cost real money even when your trades were fine.',
      detail: `Okay so rules vary a lot by country. This is a US-flavored sample, and you must check your own rules or ask a tax professional. This is NOT tax advice.

• <strong>Cash vs margin account</strong>: cash needs settled funds. Margin allows leverage and short selling.
• <strong>Pattern Day Trader (PDT) rule</strong> (US): if you make 4 or more day trades within 5 business days in a margin account, you are flagged and need at least <strong>25,000 dollars</strong> in equity. (Rules can change, check current ones.)
• <strong>Settlement</strong>: US stocks settle T+1 (one business day).
• <strong>Taxes</strong>: gains on assets held under a year are often taxed higher (as ordinary income in the US) than long-term holdings. Losses can usually offset gains within limits.
• <strong>Wash sale rule</strong> (US): if you sell at a loss and buy the same or a substantially identical security within 30 days before or after, the loss is disallowed for now.
• <strong>Futures, options and crypto</strong> can have special tax treatment.
• <strong>Records</strong>: keep trade logs, statements and cost basis. Brokers send forms, but crypto across wallets is on you.
• <strong>Paper trading</strong> costs nothing and has no taxes.

Plot twist: frequent trading creates a tax bill on short-term gains, so after-tax returns are lower than they look. Educational only.`,
      memory: 'The tax office is the silent partner who shares your wins and not your losses, so keep receipts.',
      examTip: 'PDT: 4+ day trades in 5 days needs 25,000. Wash sale: 30 days before or after. US stocks settle T+1.',
      facts: ["PDT needs 25,000 equity", "Wash sale: 30-day window", "T+1 settlement", "Short-term gains taxed higher", "Keep cost basis records", "Check local rules"]
    },
    {
      id: 'realistic-roadmap', title: 'A Realistic Roadmap', tags: ['market', 'psych'],
      chain: ["Learn the basics", "Paper trade", "Tiny real money", "Journal and review", "Long-term investing as a base"],
      blurb: 'A sober path for a beginner: learn, simulate, risk tiny amounts, keep records and keep your real wealth in boring diversified places.',
      detail: `Okay so here is a sensible order, with no promise at the end.

1. <strong>Foundations first</strong>: markets, orders, costs, risk. (You are doing this.)
2. <strong>Secure the basics</strong>: emergency fund, no high-interest debt, retirement and long-term investing in diversified low-cost funds. This is where most wealth actually gets built.
3. <strong>Pick one small area</strong> to study deeply rather than ten.
4. <strong>Paper trade</strong> for months with a written plan and a journal.
5. <strong>Go live tiny</strong>: an amount you would be fine losing completely. Your goal is to learn execution and emotions, not make money.
6. <strong>Review monthly</strong>: expectancy, mistakes, costs, drawdown.
7. <strong>Scale slowly</strong> only if the results are consistent across many trades.
8. <strong>Keep the edge honest</strong>: markets change.
9. Consider that the skill itself (quant math, coding, risk thinking) is valuable even if you never trade for a living.

Plot twist: many successful professionals are not "traders" but risk managers, researchers and engineers. The learning pays off in several careers. Educational only, never advice.`,
      memory: 'Learning to trade is like learning to fly: simulator hours first, instructor next, short trips last, and a checklist always.',
      examTip: 'Order: foundations, financial safety net, paper trading, tiny live, review, scale slowly.',
      facts: ["Emergency fund first", "Long-term index investing as base", "Paper trade for months", "Go live with tiny size", "Review expectancy monthly", "Skills transfer to many careers"]
    }
  ]
},
{
  id: 'ref', icon: '📋', title: 'Quick Reference',
  subtitle: 'Formulas, order types and checklists on one page. Educational only.',
  concepts: [
    {
      id: 'formula-sheet', title: 'Formula Sheet', tags: ['ref', 'quant'],
      chain: ["Risk and sizing", "Expectancy and Kelly", "Returns and drawdown", "Valuation", "Option payoffs"],
      blurb: 'Every formula from the course in one place. Skim it before you test yourself.',
      detail: `<strong>Position sizing</strong>
• Shares = (account x risk %) / (entry - stop)
• R multiple = profit / initial risk

<strong>Expectancy and Kelly</strong>
• E = pW x avgWin - pL x avgLoss
• Kelly f = p - q / b (use a fraction of it)

<strong>Returns</strong>
• Simple = (end - start) / start
• Log = ln(end / start)
• CAGR = (End / Start)^(1/years) - 1
• Annual vol = daily vol x sqrt(252)
• Recovery gain = 1 / (1 - loss) - 1

<strong>Risk-adjusted</strong>
• Sharpe = (R - Rf) / sigma
• Calmar = CAGR / max drawdown
• Profit factor = gross profit / gross loss
• 95% VaR is about 1.65 x sigma

<strong>Statistics</strong>
• z = (x - mean) / sd
• 68 / 95 / 99.7 for 1 / 2 / 3 sigma
• Two-asset vol: sqrt(w1²s1² + w2²s2² + 2 w1 w2 rho s1 s2)

<strong>Valuation</strong>
• P/E = price / EPS
• Gordon value = FCF1 / (r - g)
• PV = cash / (1 + r)^t
• EV = market cap + debt - cash

<strong>Options (per share)</strong>
• Long call profit = max(0, S - K) - premium
• Long put profit = max(0, K - S) - premium
• Call breakeven = K + premium, put breakeven = K - premium
• 1 contract = 100 shares

<strong>Futures / forex</strong>
• ES: $50 per point, tick 0.25 = $12.50
• Standard lot 100,000 units, 1 pip about $10`,
      memory: 'Formulas are the tools in the drawer. The skill is knowing which one the problem is asking for.',
      examTip: 'Practice by plugging real numbers into each one. If you can do the worked examples without notes, you own them.',
      facts: ["Shares = risk $ / (entry - stop)", "E = pW x W - pL x L", "Recovery = 1/(1-loss) - 1", "Sharpe = (R - Rf) / sigma", "Gordon = FCF1 / (r - g)", "ES tick = $12.50"]
    },
    {
      id: 'order-types-indicators', title: 'Order Types and Indicator Cheat Sheet', tags: ['ref', 'ta', 'market'],
      chain: ["Market and limit orders", "Stop and stop-limit", "Trend indicators", "Momentum indicators", "Volatility indicators"],
      blurb: 'The orders you can send and the indicators you will see, each in one line.',
      detail: `<strong>Orders</strong>
• <strong>Market</strong>: fill now at the best available price. Fast, price not guaranteed.
• <strong>Limit</strong>: fill only at your price or better. Price guaranteed, fill not.
• <strong>Stop (stop-market)</strong>: becomes a market order once the trigger price trades.
• <strong>Stop-limit</strong>: becomes a limit order at the trigger. May not fill.
• <strong>Trailing stop</strong>: follows price by a set distance.
• <strong>Bracket / OCO</strong>: entry with a linked stop and target, one cancels the other.
• <strong>Time in force</strong>: day, GTC (good till canceled), IOC, FOK.

<strong>Indicators</strong>
• <strong>SMA / EMA</strong>: trend and dynamic support. EMA reacts faster.
• <strong>RSI (14)</strong>: momentum, above 70 hot, below 30 cold. In strong trends it can stay extreme.
• <strong>MACD</strong>: difference of two EMAs (12 and 26) with a signal line (9).
• <strong>Bollinger Bands</strong>: 20-period average +/- 2 standard deviations.
• <strong>ATR (14)</strong>: average true range, a volatility measure for stops and sizing.
• <strong>Volume / VWAP</strong>: participation and the average price paid.
• <strong>Fibonacci retracements</strong>: 38.2%, 50%, 61.8% pullback levels, subjective.

Indicators describe the past. None predicts the future with certainty.`,
      memory: 'Market order = speed, limit order = price. You can never have guaranteed both at once.',
      examTip: 'Match each order to its guarantee: market guarantees fill, limit guarantees price, stop-limit guarantees neither.',
      facts: ["Market: fill, not price", "Limit: price, not fill", "Stop-limit may not fill", "RSI 14: 70 and 30", "MACD uses 12, 26, 9", "Bollinger: 20 period, 2 sd", "ATR measures volatility"]
    },
    {
      id: 'pre-trade-checklist-glossary', title: 'Pre-Trade Checklist and Glossary', tags: ['ref', 'psych', 'risk'],
      chain: ["Setup matches the plan", "Stop and size set", "Costs and news checked", "Mind state checked", "Glossary of core words"],
      blurb: 'The one-minute checklist that saves accounts, and the plain-English glossary of terms you will keep hearing.',
      detail: `<strong>Pre-trade checklist</strong>
1. Does this match a setup in my written plan?
2. Where is the stop, and does the idea die there?
3. What is my size from the formula (not from the gut)?
4. Reward-to-risk acceptable (for example 2R or better)?
5. Total open risk and correlated positions within limits?
6. Spread, liquidity and costs fine?
7. Any earnings, central bank or major news soon?
8. Am I calm, rested, not chasing and not revenge trading?
9. Could I accept the full loss of this trade without drama?

<strong>Glossary</strong>
• <strong>Bid / ask</strong>: highest buyer price / lowest seller price.
• <strong>Spread</strong>: ask minus bid.
• <strong>Liquidity</strong>: how easily you can trade without moving the price.
• <strong>Volatility</strong>: how much price swings.
• <strong>Long / short</strong>: betting on a rise / fall.
• <strong>Leverage / margin</strong>: borrowed exposure / collateral.
• <strong>Slippage</strong>: gap between expected and actual fill.
• <strong>Drawdown</strong>: fall from a peak.
• <strong>Alpha / beta</strong>: return beyond the market / sensitivity to it.
• <strong>Hedge</strong>: a position that offsets another risk.
• <strong>Edge</strong>: a repeatable positive expectancy.
• <strong>Overfitting</strong>: tuning to noise.
• <strong>FOMO / tilt</strong>: emotional traps.

Final reminder: educational only, NOT financial advice. Most traders lose, so protect capital first.`,
      memory: 'Pilots do the checklist every flight, however many hours they have. Be as boring as a pilot.',
      examTip: 'Be able to recite the checklist order: setup, stop, size, reward-to-risk, total risk, costs, news, mindset.',
      facts: ["Checklist before every trade", "Stop and size before entry", "Check news and costs", "Check your own emotional state", "Spread = ask minus bid", "Edge = positive expectancy", "Educational only, not advice"]
    }
  ]
}
];

const ALL_CONCEPTS = SECTIONS.flatMap(s => s.concepts);
