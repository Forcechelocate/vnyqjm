# Opening range breakout: publication text

- **Title**: Opening Range Breakout - Range, Entry, Stop and Targets
- **Script**: `indicators/opening-range-breakout.pine` · open source
- **Category**: Volatility (also: Trend Analysis)
- **Tags**: opening range breakout, orb, new york open, breakout, gold, xauusd, futures, stop loss, take profit
- **Chart to publish on**: XAUUSD, 5 minutes, with one recent signal in view

No links, company names or contacts below: TradingView's rules (docs/house-rules.md).

## Description

This indicator marks the opening range breakout (ORB) as a complete trade: the range the first minutes after the New York open set, the first candle that closes outside it, and the entry, stop and three targets of that signal, each priced and measured in pips. Signals are taken at the candle's close only, so a signal on the chart is never withdrawn.

THE RULES (defaults in brackets, all settings)

- The range is the high and low of the (15) minutes from (09:30) New York, the stock market open. The New York clock is used, so it stays right through summer time.
- Buy on the first close above the range's high; sell on the first close below its low. The first break of the day only.
- No signal after (12:00) New York, none at weekends, and none on a day the range is incomplete.
- Stop at the other side of the range (or its middle, a setting). Targets at (1, 2 and 3) times the stop distance; TP3 can be turned off.

The method goes back to Toby Crabel's work on opening range breakouts in futures (1990). The 09:30 open with a 15-minute range on 5-minute candles is the version most often taught for gold and index futures; the 08:00 New York open and 30- or 60-minute ranges are one setting away.

WHAT IT DRAWS

- The opening range as a gold box, labelled with its length and size in pips, extended until the break or the last entry time.
- On each signal: the entry (white), the stop (red, with its distance in pips) and the targets (green, with theirs), and the signal on its candle.
- A panel, top right, with the latest signal.

Pips: gold one dollar, JPY pairs 0.01, other currency pairs 0.0001, anything else ten ticks. A setting overrides it.

WHAT IS ORIGINAL HERE

Many ORB scripts draw the range only. This one applies the full rule (one break a day, a close and not a touch, a last entry time, a check that the range is complete) and draws each signal's stop and targets, so that each can be checked candle by candle.

ALERTS

Three alert conditions (buy, sell, any signal) with the entry, stop and targets in the message. With "Send each signal as JSON" on, an alert on "Any alert() function call" receives one JSON object per signal (strategy, symbol, side, entry, stop, targets, time and a ready-written message), for a webhook.

LIMITS

The chart's candles must divide the range (5 minutes for a 15-minute range); a note in the corner says when they do not. Signals depend on your data feed's candles. This is an indicator, not a backtest: it shows where the rule fires and where its levels are, not how it has done, and it says nothing about future results. Not financial advice.


---

📡 Signals: [free trading signals — daily picks](https://194-242-56-10.sslip.io/m/gh)
