# RSI divergence: publication text

- **Title**: RSI Divergence - Swing Points, Entry, Stop and Targets
- **Script**: `indicators/rsi-divergence.pine` · open source
- **Category**: Oscillators
- **Tags**: rsi divergence, bullish divergence, bearish divergence, rsi, swing points, reversal, gold, xauusd, forex
- **Chart to publish on**: XAUUSD, 15 minutes, with one recent signal in view

No links, company names or contacts below: TradingView's rules (docs/house-rules.md).

## Description

This indicator finds regular RSI divergence by fixed numbers and draws each as a complete trade on the price chart: the two swings, the RSI at each, and the entry, stop and three targets, priced and measured in pips. Divergence is easy to see and hard to write down; here every part of it is a setting, and a signal comes only once the second swing is confirmed, so nothing is drawn with hindsight.

THE RULES (defaults in brackets, all settings)

- Swing points are candles whose low (or high) is beaten by none of the (3) candles before and (3) after. A swing is used only once those candles have closed.
- Bullish: the two most recent swing lows are (5) to (40) candles apart; the second is lower in price and at least (2) points higher in RSI (14), and the RSI at the first is (35) or under. Buy on the close that confirms the second swing.
- Bearish: the mirror, with swing highs, a higher price high and a lower RSI high, the RSI at the first (65) or over.
- Two swings with a gap of more than a day between them are not compared. Each pair of swings is used once.
- Stop (0.1) times ATR(14) beyond the second swing, and at least (0.5) times ATR from the entry. Targets at (1, 2 and 3) times the stop distance; TP3 can be turned off.

Regular divergence only (a reversal setup); hidden divergence is a different rule. RSI is Welles Wilder's.

WHAT IT DRAWS

- On each signal: a violet line joining the two swings on price, the RSI written at each, the entry (white), the stop (red, with its distance in pips) and the targets (green, with theirs), and the signal on its candle.
- A panel, top right, with the latest signal.

Pips: gold one dollar, JPY pairs 0.01, other currency pairs 0.0001, anything else ten ticks. A setting overrides it.

WHAT IS ORIGINAL HERE

Most divergence scripts mark divergence in the RSI pane. This one writes the setup as a trade on price, with an oversold or overbought condition on the first swing, a minimum RSI difference, a window for the distance between swings, and a stop and targets for each signal.

ALERTS

Three alert conditions (buy, sell, any signal) with the entry, stop and targets in the message. With "Send each signal as JSON" on, an alert on "Any alert() function call" receives one JSON object per signal (strategy, symbol, side, entry, stop, targets, time and a ready-written message), for a webhook.

LIMITS

A signal comes three candles after the second swing, by design. Works on any market and timeframe; 15 minutes is the default. This is an indicator, not a backtest: it shows where the rule fires and where its levels are, not how it has done, and it says nothing about future results. Not financial advice.


---

📡 Signals: [free trading signals — daily picks](https://194-242-56-10.sslip.io/m/gh)
