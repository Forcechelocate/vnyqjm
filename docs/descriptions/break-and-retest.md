# Break and retest: publication text

- **Title**: Break and Retest - Swing Levels, Entry, Stop and Targets
- **Script**: `indicators/break-and-retest.pine` · open source
- **Category**: Chart Patterns (also: Support and Resistance)
- **Tags**: break and retest, support and resistance, swing high, swing low, price action, gold, xauusd, forex, stop loss
- **Chart to publish on**: XAUUSD, 15 minutes, with one recent signal in view

No links, company names or contacts below: TradingView's rules (docs/house-rules.md).

## Description

This indicator finds break and retest setups by fixed rules and draws each as a complete trade: the swing level, the candle that broke it, the retest that held, and the entry, stop and three targets, each priced and measured in pips. Signals are taken at the candle's close only, and swings are used only once confirmed, so nothing on the chart is drawn with hindsight.

THE RULES (defaults in brackets, all settings)

- The level is the latest confirmed swing high (for a buy) or swing low (for a sell): a candle whose high is above the (5) candles before it and the (5) after it. A swing is used only once the last of those candles has closed.
- The break is a close beyond the level by at least (0.75) times ATR(14), so a close that only just clears it does not count.
- The retest is a candle within (12) candles after the break that comes back to the level (for a buy, its low at or under the level plus (0.1) times ATR) and closes on the broken side. The signal is that close.
- A close back through the level before the retest voids the setup; so does a gap of more than a day. Each level is used once.
- Stop beyond the retest candle's extreme plus (0.1) times ATR, and at least (0.5) times ATR from the entry. Targets at (1, 2 and 3) times the stop distance; TP3 can be turned off.

WHAT IT DRAWS

- On each signal: the swing level in gold from the swing to the signal, the breaking candle marked, the entry (white), the stop (red, with its distance in pips) and the targets (green, with theirs), and the signal on its candle.
- A panel, top right, with the latest signal.

Pips: gold one dollar, JPY pairs 0.01, other currency pairs 0.0001, anything else ten ticks. A setting overrides it.

WHAT IS ORIGINAL HERE

Break and retest is usually drawn by eye. This script turns the level, the break and the retest into three checks on candles, sized by ATR so they adapt to the market, with a rule that voids a failed setup, and shows the stop and targets of each signal so that every one can be checked.

ALERTS

Three alert conditions (buy, sell, any signal) with the entry, stop and targets in the message. With "Send each signal as JSON" on, an alert on "Any alert() function call" receives one JSON object per signal (strategy, symbol, side, entry, stop, targets, time and a ready-written message), for a webhook.

LIMITS

Works on any market and timeframe; 15 minutes is the default. A signal comes at least five candles after the swing it uses, by design. This is an indicator, not a backtest: it shows where the rule fires and where its levels are, not how it has done, and it says nothing about future results. Not financial advice.


---

📡 Signals: [free trading signals — daily picks](https://194-242-56-10.sslip.io/m/gh)
