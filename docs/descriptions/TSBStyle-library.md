# TSBStyle library: publication text

- **Title**: TSBStyle (library `title` is the import name; see docs/house-rules.md, "The library's name", for the fallback `SignalLevels`)
- **Script**: `library/TSBStyle.pine` · open source library
- **Category**: Utility functions
- **Tags**: library, drawing, stop loss, take profit, entry, risk reward, alerts, webhook, json
- **Chart to publish on**: XAUUSD, 15 minutes: the library's own chart draws a demonstration signal on the last candle

Publish it when the indicators should import it rather than carry their own copy. The
indicators do not need it to run.

No links, company names or contacts below: TradingView's rules (docs/house-rules.md).

## Description

A library for drawing a trade signal on the chart: the entry, the stop and up to three targets as levels from the signal candle, each tagged with its price and its distance in pips, the signal marked on its candle, and a panel with the latest signal. It also writes the signal as a message and as JSON for a webhook. Added to a chart on its own, it draws a demonstration: a buy at the last close with the stop one ATR under it.

WHAT IT EXPORTS

- drawSignal(isBuy, entry, stop, tp1, tp2, tp3, x, length, name, pipSz, lblSize, anchor): the entry (white line), stop (red, dashed) and targets (green, dashed), tagged ENTRY, STOP LOSS and TP1 to TP3 with prices and pips, and a BUY or SELL mark on the candle. Returns a Drawn object with its lines, labels and boxes.
- keepDrawn(list, d, maxKept) and deleteDrawn(d): keep the newest signals on the chart and delete the rest.
- rangeBox(), levelLine(), markLabel(): a shaded range, a dotted level with its name, a small mark on a candle.
- pipSize(ticker, symType, mintick, override): gold one dollar, JPY pairs 0.01, other currency pairs 0.0001, anything else ten ticks. pipsBetween(), priceText(), targetAt(), rsText().
- signalText(): the signal as a message (side, symbol, strategy, entry, stop and targets in pips, a line on the setup, a disclaimer).
- alertJson(): the signal as one JSON object (source, strategy, symbol, exchange, timeframe, side, entry, stop, targets, time, text and an optional secret).
- heroPanel(), notice(): the latest-signal panel and a one-cell notice.
- Colours: colInk, colGrey, colWhite, colRed, colGreen, colGold, colBlue, colViolet.

USE

import <publisher>/TSBStyle/1 as tsb
float pip = tsb.pipSize(syminfo.ticker, syminfo.type, syminfo.mintick, 0)
tsb.Drawn d = tsb.drawSignal(true, close, close - ta.atr(14), na, na, na, bar_index, 20, "My setup", pip, size.small, low)

The calling script sets max_lines_count, max_labels_count and max_boxes_count. Drawings use bar_index coordinates and can reach up to 500 candles to the right.


---

📡 Signals: [free trading signals — daily picks](https://194-242-56-10.sslip.io/m/gh)
