# Alerts

Every indicator in the pack alerts at the close of the candle that gives a signal,
in two ways.

## Alert conditions (text)

Three conditions an indicator, made with `alertcondition()`:

- `<strategy>: buy`, `<strategy>: sell`, `<strategy>: any signal`

Their message reads, for example:

```
London breakout: BUY XAUUSD (15). Entry 2650.25, stop 2625, TP1 2675.5, TP2 2700.75, TP3 2726.
```

It is built from TradingView's placeholders (`{{ticker}}`, `{{interval}}`,
`{{plot("Entry")}}`...), so it can be edited in the alert dialog. The values come
from the indicator's Data Window plots `Entry`, `Stop`, `TP1`, `TP2`, `TP3`, which
hold a value on signal candles only.

## alert() (JSON)

With **Send each signal as JSON to alert() calls** on (the default), each signal also
calls `alert()` once, at the candle's close, with one JSON object. Create the alert
with the condition **Any alert() function call**.

| Field | Type | What it is |
| --- | --- | --- |
| `source` | string | Always `"tv-strategies"`: which tool sent it |
| `strategy` | string | The strategy's id, the same as its file name and its page on tradingsignalbot.com: `london-breakout`, `opening-range-breakout`, `break-and-retest`, `supertrend`, `ema-crossover`, `macd-crossover`, `rsi-divergence`, `liquidity-sweep` |
| `symbol` | string | `syminfo.ticker`, such as `XAUUSD` |
| `exchange` | string | `syminfo.prefix`, such as `OANDA` |
| `timeframe` | string | `timeframe.period`: `"15"`, `"60"`, `"D"`... |
| `side` | string | `"buy"` or `"sell"` |
| `entry` | number | The signal candle's close (a market order) |
| `stop` | number | The stop |
| `targets` | number[] | TP1, TP2 and, unless turned off, TP3 |
| `time` | number | The signal candle's close, milliseconds since 1970 (UTC) |
| `text` | string | The signal as the bot words it: side, symbol, strategy, entry, stop and targets in pips, the strategy's line, the disclaimer. Ready to post as it is |
| `secret` | string | Only when **Webhook secret** is set |

Prices are written to the symbol's tick (`format.mintick`).

`text` for a London breakout buy on gold:

```
🟢 BUY XAUUSD · London breakout

Entry: 2650.25 (market)
Stop: 2625.00 (25 pips)
TP1: 2675.50 (+25 pips)
TP2: 2700.75 (+51 pips)
TP3: 2726.00 (+76 pips)

Asian range broken after the London open. Stop at the other side of the range; targets at 1, 2, 3 times the stop.

Not financial advice. Trade at your own risk.
```

## With the webhook bridge

`TradingSignalBot/tradingview-webhook-bridge` forwards TradingView webhooks to
Telegram, Discord or an MT5 expert advisor. A bridge that posts a message can post
`text` as it is; one that places an order on MT5 reads `side`, `entry`, `stop` and
`targets`. The bridge's own README is the authority on which fields it reads and how
it takes its secret (in the body as `secret`, or in its address). If it takes the
secret in its address, leave **Webhook secret** empty.

Notes:

- Webhooks need a paid TradingView plan and two-factor authentication on the account.
- TradingView sends the webhook from its own servers; the bridge must be reachable on
  port 80 or 443.
- One alert covers one symbol and timeframe. Make one per chart you watch.
- Signals are taken on closed candles only, so the JSON is sent once, never for a
  signal that later disappears.


---

📡 Signals: [free trading signals — daily picks](https://194-242-56-10.sslip.io/m/gh)
