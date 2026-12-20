# EMA crossover: publication text

- **Title**: EMA Crossover - 9/21 with 200 EMA Filter, Entry, Stop and Targets
- **Script**: `indicators/ema-crossover.pine` · open source
- **Category**: Moving Averages (also: Trend Analysis)
- **Tags**: ema crossover, ema cross, 9 21 ema, 200 ema, moving average crossover, gold, xauusd, forex, stop loss
- **Chart to publish on**: XAUUSD, 15 minutes, with one recent signal in view

No links, company names or contacts below: TradingView's rules (docs/house-rules.md).

## Description

This indicator trades the EMA crossover as a complete signal: the 9 and 21 EMAs, the 200 EMA as the trend filter, the cross that qualifies, and the entry, stop and three targets of each signal, priced and measured in pips. It is not one more pair of moving averages: what it adds is the rest of the rule (the filter, where the stop goes, where the targets go) and the levels of every signal drawn so that each can be checked. Signals are taken at the candle's close only.

THE RULES (defaults in brackets, all settings)

- Buy when the (9) EMA closes above the (21) EMA after being at or under it, while the close is above the (200) EMA. Sell on the cross below, with the close under the 200 EMA. The filter can be turned off (0).
- One signal a cross; none straight after a gap of more than a day.
- Stop beyond the lowest low (for a sell, the highest high) of the last (10) candles. If that is closer than (0.5) times ATR(14), the stop is set at that distance instead, so ordinary noise does not reach it.
- Targets at (1, 2 and 3) times the stop distance; TP3 can be turned off.

WHAT IT DRAWS

- The fast EMA in gold, the slow in blue, the trend EMA in violet.
- On each signal: the cross marked (the three EMA values in its tooltip), the entry (white), the stop (red, with its distance in pips) and the targets (green, with theirs), and the signal on its candle.
- A panel, top right, with the latest signal.

Pips: gold one dollar, JPY pairs 0.01, other currency pairs 0.0001, anything else ten ticks. A setting overrides it.

ALERTS

Three alert conditions (buy, sell, any signal) with the entry, stop and targets in the message. With "Send each signal as JSON" on, an alert on "Any alert() function call" receives one JSON object per signal (strategy, symbol, side, entry, stop, targets, time and a ready-written message), for a webhook.

LIMITS

Crossovers lag by nature and give many signals in a range; the trend filter removes some, not all. Works on any market and timeframe; 15 minutes is the default. This is an indicator, not a backtest: it shows where the rule fires and where its levels are, not how it has done, and it says nothing about future results. Not financial advice.


---

📡 Signals: [free trading signals — daily picks](https://194-242-56-10.sslip.io/m/gh)
