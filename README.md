> 📈 **free trading signals — daily picks** — [subscribe here](https://194-242-56-10.sslip.io/m/gh)

# TradingView strategy indicators

Eight open-source Pine Script v6 indicators—one per strategy—each drawing that strategy’s levels and the trade it produces: entry, stop, and three targets, with prices and pip measurements, in the style of [TradingSignalBot](https://tradingsignalbot.com/?via=tv-strategies)'s signal charts. At the close of the signal candle, each indicator sends an alert, either as plain text or as JSON for a webhook.

They encode the same rules that TradingSignalBot's strategy templates run, with every number as a setting. These are indicators, not strategies: they mark where each rule fires and where its stop and targets sit. They do not backtest, and nothing here claims how a strategy has performed. Testing on your own market and timeframe will show the losing signals as well as the others.

| Strategy | File | Default candles | Rules and the bot's example |
| --- | --- | --- | --- |
| London breakout | [`indicators/london-breakout.pine`](indicators/london-breakout.pine) · [on TradingView](https://www.tradingview.com/script/YU1YEwTS-London-Breakout-Asian-Range-Entry-Stop-and-Targets/) | 15 min | [tradingsignalbot.com/strategies/london-breakout/](https://tradingsignalbot.com/strategies/london-breakout/?via=tv-strategies) |
| Opening range breakout | [`indicators/opening-range-breakout.pine`](indicators/opening-range-breakout.pine) | 5 min | [tradingsignalbot.com/strategies/opening-range-breakout/](https://tradingsignalbot.com/strategies/opening-range-breakout/?via=tv-strategies) |
| Break and retest | [`indicators/break-and-retest.pine`](indicators/break-and-retest.pine) | 15 min | [tradingsignalbot.com/strategies/break-and-retest/](https://tradingsignalbot.com/strategies/break-and-retest/?via=tv-strategies) |
| Supertrend | [`indicators/supertrend.pine`](indicators/supertrend.pine) | 1 hour | [tradingsignalbot.com/strategies/supertrend/](https://tradingsignalbot.com/strategies/supertrend/?via=tv-strategies) |
| EMA crossover | [`indicators/ema-crossover.pine`](indicators/ema-crossover.pine) | 15 min | [tradingsignalbot.com/strategies/ema-crossover/](https://tradingsignalbot.com/strategies/ema-crossover/?via=tv-strategies) |
| MACD crossover | [`indicators/macd-crossover.pine`](indicators/macd-crossover.pine) | 15 min | [tradingsignalbot.com/strategies/macd-crossover/](https://tradingsignalbot.com/strategies/macd-crossover/?via=tv-strategies) |
| RSI divergence | [`indicators/rsi-divergence.pine`](indicators/rsi-divergence.pine) | 15 min | [tradingsignalbot.com/strategies/rsi-divergence/](https://tradingsignalbot.com/strategies/rsi-divergence/?via=tv-strategies) |
| Liquidity sweep | [`indicators/liquidity-sweep.pine`](indicators/liquidity-sweep.pine) | 15 min | [tradingsignalbot.com/strategies/liquidity-sweep/](https://tradingsignalbot.com/strategies/liquidity-sweep/?via=tv-strategies) |

The shared drawing style is a Pine library, [`library/TSBStyle.pine`](library/TSBStyle.pine).

## Screenshots

<!-- Owner: one 1920 x 1080 PNG a strategy, XAUUSD on its default candles, dark theme, the
     latest signal panel on, saved as docs/screenshots/<file name>.png. Then replace each
     "to add" below with ![<name>](docs/screenshots/<file name>.png). -->

| Strategy | Screenshot |
| --- | --- |
| London breakout | `docs/screenshots/london-breakout.png` (to add) |
| Opening range breakout | `docs/screenshots/opening-range-breakout.png` (to add) |
| Break and retest | `docs/screenshots/break-and-retest.png` (to add) |
| Supertrend | `docs/screenshots/supertrend.png` (to add) |
| EMA crossover | `docs/screenshots/ema-crossover.png` (to add) |
| MACD crossover | `docs/screenshots/macd-crossover.png` (to add) |
| RSI divergence | `docs/screenshots/rsi-divergence.png` (to add) |
| Liquidity sweep | `docs/screenshots/liquidity-sweep.png` (to add) |

## What each one draws

Every signal, at the close of the candle that gives it:

- **Entry**: a solid white line at the close, tagged `ENTRY · BUY 2650.25`.
- **Stop**: a dashed red line, tagged `STOP LOSS · 25 PIPS · 2625.00`.
- **Targets**: dashed green lines at 1, 2 and 3 times the stop distance (MACD
  crossover: 1, 1.5 and 2), tagged `TP1 · +25 PIPS · 2675.25`. TP3 can be turned off.
- **The signal** on its candle (`BUY · London breakout`), and the strategy's own
  marks: the opening range or Asian range as a box, the swing level, the previous
  day's high or low and the sweep, the divergence line with the RSI at each swing,
  the EMA, MACD or Supertrend cross.
- **A panel** (top right) with the latest signal: strategy, side, symbol, entry,
  stop in pips, TP1.

Colours: entry white `#FFFFFF`, stop and sells red `#E5484D`, targets and buys
green `#16A34A`, a strategy's levels gold `#E8B84A`, session ranges blue `#5B8DEF`,
indicator marks violet `#B18CFF`, panels ink `#0B0B0D`.

Pips follow the bot's convention: gold one dollar, JPY pairs 0.01, other currency
pairs 0.0001, anything else ten ticks. The setting "Pip size" overrides it.

The ten most recent signals stay on the chart (a setting). Signals are taken on
closed candles only, so a signal drawn is never taken back.

## Add one to a chart

1. Open the file you want in this repository and copy all of it.
2. On TradingView, open the **Pine Editor** (bottom of the chart), choose
   **Create new > Indicator**, select everything and paste.
3. Click **Save**, then **Add to chart**.
4. Set the chart to the strategy's default candles (table above) to see the
   template's version. The session strategies tell you, bottom right, when the
   chart's candles cannot run them.

Once published on TradingView, each one can also be added from **Indicators >
Community** by its name.

## Alerts

Each indicator has three alert conditions, and sends JSON through `alert()`:

| Condition | When | Message |
| --- | --- | --- |
| `<strategy>: buy` | A buy signal | Text with the symbol, timeframe, entry, stop and targets |
| `<strategy>: sell` | A sell signal | The same |
| `<strategy>: any signal` | Either | The same |
| Any alert() function call | Either | JSON (below), with the bot's message in `text` |

Create the alert from the indicator (**Alert > Condition: the indicator's name**),
choose the condition, and **Once per bar close**.

### To Telegram, Discord or MT5 through the webhook bridge

[TradingSignalBot/tradingview-webhook-bridge](https://github.com/TradingSignalBot/tradingview-webhook-bridge)
is a small self-hosted server that takes TradingView webhooks and forwards them to
Telegram, Discord or an MT5 expert advisor. To connect an indicator to it:

1. Deploy the bridge and note the webhook address it gives you.
2. On the indicator, leave **Send each signal as JSON to alert() calls** on. If the
   bridge checks a secret in the body, put it in **Webhook secret**.
3. Create an alert with the condition **Any alert() function call**, **Once per bar
   close**, and under **Notifications** tick **Webhook URL** with the bridge's
   address. Leave the message box as it is: `alert()` writes the message.

TradingView sends webhooks on paid plans only, and asks for two-factor
authentication first. The JSON each signal sends:

```json
{
  "source": "tv-strategies",
  "strategy": "london-breakout",
  "symbol": "XAUUSD",
  "exchange": "OANDA",
  "timeframe": "15",
  "side": "buy",
  "entry": 2650.25,
  "stop": 2625.00,
  "targets": [2675.50, 2700.75, 2726.00],
  "time": 1761638400000,
  "text": "🟢 BUY XAUUSD · London breakout\n\nEntry: 2650.25 (market)\nStop: 2625.00 (25 pips)\nTP1: 2675.50 (+25 pips)\n...",
  "secret": "only if you set one"
}
```

`time` is the signal candle's close in milliseconds (UTC); `text` is ready to post
as it is. [`docs/alerts.md`](docs/alerts.md) has every field.

TradingSignalBot is the hosted version: it draws the chart for every signal, posts
it to a Telegram channel and redraws it at each target and stop.
[See the bot](https://tradingsignalbot.com/telegram-signal-bot/?via=tv-strategies).

## The library, and why each file also stands alone

`library/TSBStyle.pine` holds the drawing style: the colours, the entry, stop and
target lines and tags, the range boxes and level lines, the panel, the message and
the JSON. A TradingView library must be **published** before any script can
`import` it, and an import names the publisher and version
(`import TradingSignalBot/TSBStyle/1 as tsb`). So:

- **Each file in `indicators/` compiles on its own**: it carries a copy of the
  library between `// ---- TSBStyle:begin ----` and `// ---- TSBStyle:end ----`
  (with `export` taken off), and of the inputs and outputs all eight share
  (`src/common.pine`, `src/outputs.pine`). Paste it and it runs. These are the
  files to publish.
- **To use the published library instead**, once it is published:
  `node scripts/sync-style.mjs --import TradingSignalBot/TSBStyle/1` writes
  `dist/import/<file>.pine`, the same indicators with the copy replaced by the
  import and the library's names prefixed with `tsb.`.

Edit the style in `library/TSBStyle.pine` (or the shared parts in `src/`), never in
an indicator, then run:

```sh
node scripts/sync-style.mjs          # copy the blocks into every indicator
node scripts/sync-style.mjs --check  # fail if any indicator is out of date (CI runs this)
```

Node 18 or later; no dependencies.

To use the style in your own script: import the library and call
`tsb.drawSignal(isBuy, entry, stop, tp1, tp2, tp3, bar_index, 20, "My setup", pip, size.small, low)`,
with `pip = tsb.pipSize(syminfo.ticker, syminfo.type, syminfo.mintick, 0)`; the
library's own chart shows a demonstration.

## Where the rules come from

Each indicator follows the rules of the TradingSignalBot template of the same name,
the version of the strategy as it is commonly taught (each file's header and each
strategy page say which version). Two differences from the bot are on purpose:

- The indicator runs on the chart's own candles and timeframe; the bot runs each
  template on its set candles (Dukascopy mid prices). Your broker's candles can
  give a signal the bot's did not, or miss one.
- Where a strategy needs a full session (the ranges, the previous day), the
  indicator checks for missing candles the way the bot does and skips the day.

## Publishing (for the maintainers)

[`docs/house-rules.md`](docs/house-rules.md) is what TradingView's House Rules and
script publishing rules allow, with sources: no links, contact details or company
names in a script's title, description, chart or code. The descriptions to paste are
in [`docs/descriptions/`](docs/descriptions/). [`docs/tsb-pages.md`](docs/tsb-pages.md)
is what each strategy page on tradingsignalbot.com should show to match.

## Licence

MIT: see [LICENSE](LICENSE). Not financial advice. Trading carries risk; past
signals say nothing certain about future ones.

---

Part of the Forexia network: InterestRateDecision.com · Forexia Academy · TradingSignalBot · PropSim · OpenCharts


---

### 📡 Signals & updates

- **free trading signals — daily picks** → https://194-242-56-10.sslip.io/m/gh
- Daily picks, fresh setups. [Open →](https://194-242-56-10.sslip.io/m/gh)
