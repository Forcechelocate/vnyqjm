# Supertrend: publication text

- **Title**: Supertrend Flip - Entry, Stop at the Line and Targets
- **Script**: `indicators/supertrend.pine` · open source
- **Category**: Trend Analysis
- **Tags**: supertrend, supertrend strategy, trend following, atr, gold, xauusd, usdjpy, stop loss, take profit
- **Chart to publish on**: XAUUSD, 1 hour, with one recent flip in view

No links, company names or contacts below: TradingView's rules (docs/house-rules.md).

## Description

This indicator trades the Supertrend flip as a complete signal: the line, the candle that flips it, and the entry, stop and three targets of that signal, each priced and measured in pips. The line itself is the standard Supertrend; what this script adds is the trade each flip gives and its levels, drawn so that every one can be checked. Signals are taken at the candle's close only, so a flip on the chart is never withdrawn.

THE RULES (defaults in brackets, all settings)

- Supertrend with an ATR of (10) and a multiplier of (3): bands at the middle of each candle plus and minus the multiplier times the ATR, each moving only in the trend's direction until price closes through it. The line is drawn green under price in an uptrend, red over it in a downtrend.
- Buy on the candle that closes through the line from below and flips it under price; sell on the candle that flips it over price. One signal a flip; none straight after a gap of more than a day.
- Stop at the line's value on the flip candle, on the other side of price: the level at which the indicator itself would flip back. Targets at (1, 2 and 3) times that distance; TP3 can be turned off.

Supertrend was published by Olivier Seban; ATR 10 with a multiplier of 3 are the platforms' defaults.

WHAT IT DRAWS

- The Supertrend line, green or red by trend.
- On each flip: the flip marked on the line, the entry (white), the stop (red, with its distance in pips) and the targets (green, with theirs), and the signal on its candle.
- A panel, top right, with the latest signal.

Pips: gold one dollar, JPY pairs 0.01, other currency pairs 0.0001, anything else ten ticks. A setting overrides it.

WHAT IS ORIGINAL HERE

The built-in Supertrend draws the line. This script makes each flip a priced trade, with the stop where the signal stops being true and targets set from that distance, and sends the whole of it in its alerts, so the flip can be followed or automated without reading the chart.

ALERTS

Three alert conditions (buy, sell, any signal) with the entry, stop and targets in the message. With "Send each signal as JSON" on, an alert on "Any alert() function call" receives one JSON object per signal (strategy, symbol, side, entry, stop, targets, time and a ready-written message), for a webhook.

LIMITS

On a flip the line can be far from price, so the stop and targets can be wide; that is the rule, not an error. Works on any market and timeframe; 1 hour is the default. This is an indicator, not a backtest: it shows where the rule fires and where its levels are, not how it has done, and it says nothing about future results. Not financial advice.


---

📡 Signals: [free trading signals — daily picks](https://194-242-56-10.sslip.io/m/gh)
