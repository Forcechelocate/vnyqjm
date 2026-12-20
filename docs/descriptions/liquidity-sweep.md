# Liquidity sweep: publication text

- **Title**: Liquidity Sweep - Previous Day High and Low, Entry, Stop and Targets
- **Script**: `indicators/liquidity-sweep.pine` · open source
- **Category**: Volatility (also: Support and Resistance)
- **Tags**: liquidity sweep, stop hunt, previous day high, previous day low, reversal, gold, xauusd, gbpusd, forex
- **Chart to publish on**: XAUUSD, 15 minutes, with one recent signal in view

No links, company names or contacts below: TradingView's rules (docs/house-rules.md).

## Description

This indicator marks the liquidity sweep, or stop hunt, of the previous day's high and low as a complete trade: the level, the run through it where stops rest, the close back inside, and the entry, stop and three targets, priced and measured in pips. Signals are taken at the candle's close only, so a signal on the chart is never withdrawn.

THE RULES (defaults in brackets, all settings)

- The levels are the previous trading day's high and low; a trading day runs 17:00 to 17:00 New York. A previous day with under 70% of its candles gives no levels.
- Between (03:00) and (12:00) New York, the London hours and the New York morning, a candle that trades above the high sets up a sell; one that trades below the low sets up a buy.
- If a candle closes back inside the level within (4) candles of the first break (that candle included), the signal is that close. Otherwise the level is done for the day. Each level once a day.
- Stop beyond the sweep's furthest price plus (0.1) times ATR(14). Targets at (1, 2 and 3) times the stop distance; TP3 can be turned off.
- A day that follows a gap of more than (72) hours gives no levels: Monday trades Friday's high and low, and the day after a longer break is skipped.

WHAT IT DRAWS

- The previous day's high and low as faint gold lines (a setting).
- On each signal: the swept level in gold, where the stops rested, the sweep as a red zone labelled with its depth in pips, the entry (white), the stop (red, with its distance in pips) and the targets (green, with theirs), and the signal on its candle.
- A panel, top right, with the latest signal.

Pips: gold one dollar, JPY pairs 0.01, other currency pairs 0.0001, anything else ten ticks. A setting overrides it.

WHAT IS ORIGINAL HERE

Sweeps are usually spotted by eye after the fact. This script fixes the levels, the hours, how fast price must close back and where the stop goes, so each sweep is found as it closes and comes with its levels.

ALERTS

Three alert conditions (buy, sell, any signal) with the entry, stop and targets in the message. With "Send each signal as JSON" on, an alert on "Any alert() function call" receives one JSON object per signal (strategy, symbol, side, entry, stop, targets, time and a ready-written message), for a webhook.

LIMITS

Use an intraday chart of one hour or less; 15 minutes is the default. The hours are New York's clock. This is an indicator, not a backtest: it shows where the rule fires and where its levels are, not how it has done, and it says nothing about future results. Not financial advice.


---

📡 Signals: [free trading signals — daily picks](https://194-242-56-10.sslip.io/m/gh)
