# MACD crossover: publication text

- **Title**: MACD Crossover - Away From Zero, 200 EMA Filter, Entry, Stop and Targets
- **Script**: `indicators/macd-crossover.pine` · open source
- **Category**: Oscillators (also: Trend Analysis)
- **Tags**: macd crossover, macd strategy, macd, 200 ema, trend filter, gold, xauusd, forex, stop loss
- **Chart to publish on**: XAUUSD, 15 minutes, with one recent signal in view

No links, company names or contacts below: TradingView's rules (docs/house-rules.md).

## Description

This indicator trades the MACD crossover on the price chart as a complete signal: the cross of the MACD line and its signal line, taken only away from zero and on the 200 EMA's side, with the entry, stop and three targets of each signal priced and measured in pips. It does not redraw MACD; it adds the rule's filters, its stop and its targets, drawn on price so that every signal can be checked. Signals are taken at the candle's close only.

THE RULES (defaults in brackets, all settings)

- MACD (12/26/9) on the close.
- Buy when the MACD line crosses above its signal line while both are below zero and the close is above the (200) EMA. Sell when it crosses below while both are above zero and the close is under the 200 EMA. Either filter can be turned off.
- None straight after a gap of more than a day.
- Stop beyond the lowest low (for a sell, the highest high) of the last (10) candles, and at least (0.5) times ATR(14) from the entry.
- Targets at (1, 1.5 and 2) times the stop distance: 1.5 is the multiple the popular version of this setup uses. TP3 can be turned off.

MACD is Gerald Appel's; the away-from-zero rule with a 200 EMA filter is the version commonly taught for 15-minute charts.

WHAT IT DRAWS

- The 200 EMA in violet.
- On each signal: the cross marked on its candle (the MACD and signal values in its tooltip, and in the Data Window), the entry (white), the stop (red, with its distance in pips) and the targets (green, with theirs), and the signal on its candle.
- A panel, top right, with the latest signal.

Pips: gold one dollar, JPY pairs 0.01, other currency pairs 0.0001, anything else ten ticks. A setting overrides it.

ALERTS

Three alert conditions (buy, sell, any signal) with the entry, stop and targets in the message. With "Send each signal as JSON" on, an alert on "Any alert() function call" receives one JSON object per signal (strategy, symbol, side, entry, stop, targets, time and a ready-written message), for a webhook.

LIMITS

Add the standard MACD in a pane below if you want to see the lines. Works on any market and timeframe; 15 minutes is the default. This is an indicator, not a backtest: it shows where the rule fires and where its levels are, not how it has done, and it says nothing about future results. Not financial advice.


---

📡 Signals: [free trading signals — daily picks](https://194-242-56-10.sslip.io/m/gh)
