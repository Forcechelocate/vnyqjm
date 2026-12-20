# What tradingsignalbot.com should show to match

For the site's maintainers (`sites/tradingsignalbot/`). Each strategy page,
`/strategies/<id>/`, is where these indicators send people (the README, the
TradingView profile and signature, all with `?via=tv-strategies`). The visit should
land on the same strategy, drawn the same way, with a reason to want the hosted bot.

## On every strategy page

1. **A "Free TradingView indicator" section**, after the rules and the example:
   - one sentence: the same rules as this template, as an open-source indicator that
     draws the entry, stop and targets on your own TradingView chart and alerts at the
     close;
   - the TradingView publication's link and the file on GitHub
     (`github.com/TradingSignalBot/tradingview-strategies/blob/main/indicators/<id>.pine`);
   - its screenshot (`docs/screenshots/<id>.png` from this repository), beside or under
     the bot's own chart, so the two look alike: entry white, stop red, targets green,
     the strategy's level gold, labels `ENTRY · BUY`, `STOP LOSS · N PIPS`, `TP1 · +N PIPS`;
   - the line that sells the bot: the indicator marks the signal on one chart; the bot
     runs it on every market you choose, draws the chart, posts it to your Telegram
     channel and redraws it at each target and stop.
2. **The same names and defaults.** The page's rules table and the indicator's
   settings must agree. Today they do (checked 2 November 2026 against
   `strategies/<id>.mjs`). Changing a template's `params` means changing the indicator's
   input defaults in the same commit, and the description in `docs/descriptions/`.
3. **The same words.** The indicators say "stop hunt" and "liquidity sweep", never
   "ICT" or "SMC"; nothing on the page or in the repo gives a win rate, profit or
   backtest figure.
4. **Count the visits.** `?via=tv-strategies` must be kept through to the early-access
   form (as Forexia counts `via`): phase 1 of the network plan adds `via` counting to
   TSB; until then these visits cannot be told apart.
5. **The differences, said once** (a sentence under the indicator section): the
   indicator runs on your chart's candles and timeframe, the bot on its own set candles
   (Dukascopy mid prices), so a signal can differ by a candle or appear on one and not
   the other.

## Strategy by strategy

| Page | Indicator | Match today | To add or settle |
| --- | --- | --- | --- |
| `/strategies/london-breakout/` | `london-breakout.pine` | Range 19:00 New York to 08:00 London, last entry 11:00 London, 0.6 × 14-day average range, stop other side, 1/2/3 | Show the Asian range box in blue on the page's chart as the indicator does (the bot's chart already does) |
| `/strategies/opening-range-breakout/` | `opening-range-breakout.pine` | 09:30 New York, 15 minutes on 5-minute candles, last entry 12:00, stop other side, 1/2/3 | None |
| `/strategies/break-and-retest/` | `break-and-retest.pine` | Swing 5/5, break 0.75 × ATR, retest within 12, buffer 0.1 × ATR, smallest stop 0.5 × ATR, 1/2/3 | The page's "What counts as a retest?" answer should add that a gap of more than a day drops a waiting setup (the code does it) |
| `/strategies/supertrend/` | `supertrend.pine` | ATR 10 × 3, 1-hour, stop at the line, 1/2/3 | Add that no signal is taken on the first candle after a gap of more than a day (the code does it) |
| `/strategies/ema-crossover/` | `ema-crossover.pine` | 9/21 with the 200 EMA, stop beyond 10 candles, 0.5 × ATR minimum, 1/2/3 | Same gap sentence as Supertrend |
| `/strategies/macd-crossover/` | `macd-crossover.pine` | 12/26/9, away from zero, 200 EMA, stop beyond 10 candles, 0.5 × ATR minimum, 1/1.5/2 | Same gap sentence |
| `/strategies/rsi-divergence/` | `rsi-divergence.pine` | RSI 14, swings 3/3, 5 to 40 apart, 35/65, 2 points, stop 0.1 × ATR past the swing, 0.5 × ATR minimum, 1/2/3 | Add that two swings with a gap of more than a day between them are not compared (the code's "hole" check; the indicator does it too) |
| `/strategies/liquidity-sweep/` | `liquidity-sweep.pine` | Previous day's high and low, 03:00 to 12:00 New York, close back within 4, buffer 0.1 × ATR, 1/2/3 | Decided 2026-11-02: Monday trades Friday's levels (`detect()` allows up to 3 days between the two days; the page's rules say so). The indicator's default is 72 hours to match |

## The hub, `/strategies/`

- One line under the grid: "Every template here, except the concept setups, is also a
  free open-source TradingView indicator", linking the GitHub repository.
- The concept setups (fair value gap, order block, Judas swing, silver bullet) have no
  indicator in this pack, on purpose: the plan keeps them on the site only.

## The bot page, `/telegram-signal-bot/`

- Under "bring your own strategy": the indicators are where a channel owner can try a
  rule on their own chart before asking for it to be automated.

## Not to do

- No link from this repository, the indicators or the TradingView profile to
  InterestRateDecision.com (the network plan's rule 5).
- No TradingView "performance" or strategy report, now or later, unless the site's no
  results rule changes first.


---

📡 Signals: [free trading signals — daily picks](https://194-242-56-10.sslip.io/m/gh)
