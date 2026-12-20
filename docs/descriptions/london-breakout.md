# London breakout: publication text

- **Title**: London Breakout - Asian Range, Entry, Stop and Targets
- **Script**: `indicators/london-breakout.pine` · open source
- **Category**: Volatility (also: Trend Analysis)
- **Tags**: london breakout, asian range, breakout, session, gold, xauusd, forex, stop loss, take profit
- **Chart to publish on**: XAUUSD, 15 minutes, with one recent signal in view

No links, company names or contacts below: TradingView's rules (docs/house-rules.md).

## Description

This indicator marks the London breakout as a complete trade: the Asian session's range, the first candle that closes outside it after London opens, and the entry, stop and three targets of that signal, each priced and measured in pips. Signals are taken at the candle's close only, so a signal on the chart is never withdrawn.

THE RULES (defaults in brackets, all settings)

- The range is the high and low from 19:00 New York to the London open at 08:00 London. New York and London clocks are used, so the range stays right when either changes to or from summer time.
- A day is skipped if its range is wider than (0.6) times the average daily range of the previous (14) trading days. A trading day runs 17:00 to 17:00 New York; a day with under 70% of its candles is not counted in the average. A range with a candle missing is skipped too.
- From the London open until (11:00) London, the first candle to close above the range is a buy, below it a sell. The first break of the day only.
- Stop at the other side of the range (or its middle, a setting). Targets at (1, 2 and 3) times the stop distance; TP3 can be turned off.

WHAT IT DRAWS

- The Asian range as a blue box, labelled with its size in pips and as a share of the average daily range. A day skipped for being too wide is labelled so.
- On each signal: the entry (white), the stop (red, with its distance in pips) and the targets (green, with theirs), and the signal on its candle.
- A panel, top right, with the latest signal.

Pips: gold one dollar, JPY pairs 0.01, other currency pairs 0.0001, anything else ten ticks. A setting overrides it.

WHAT IS ORIGINAL HERE

Most London breakout scripts draw the range and leave the rest to the eye. This one writes down the whole rule as it is commonly taught, including the two checks that are usually done by hand (a range too wide to be a range, and a session with missing candles), and draws the stop and targets of each signal so that every one can be checked candle by candle.

ALERTS

Three alert conditions (buy, sell, any signal) with the entry, stop and targets in the message. With "Send each signal as JSON" on, an alert on "Any alert() function call" receives one JSON object per signal (strategy, symbol, side, entry, stop, targets, time and a ready-written message), for a webhook.

LIMITS

Use an intraday chart of one hour or less; 15 minutes is the default. Signals depend on your data feed's candles. This is an indicator, not a backtest: it shows where the rule fires and where its levels are, not how it has done, and it says nothing about future results. Not financial advice.


---

📡 Signals: [free trading signals — daily picks](https://194-242-56-10.sslip.io/m/gh)
