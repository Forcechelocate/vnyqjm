# TradingView's rules for these publications

Read on 2 November 2026 from TradingView's own pages (sources at the end). They
change; read them again before each first publication.

## What the rules say

**Links, names and promotion are not allowed in a publication.**

- House Rules, rule 2: "All content has to be free from promotion." It bans "logos,
  links or references to any website", "company names", and "references to any
  website, social media, messaging or email contacts". [1]
- Script publishing rules: "Script publications are not advertisements." Authors may
  not "use your script's description, release notes, title, chart, or code to share
  links or references to social media" or other websites, "contact information,
  payment details, or other forms of advertisement", and may not "solicit users to
  follow or message you, or to boost and comment on your publications." [2]

**The exception is the signature and the profile.**

- House Rules, rule 2: "The only exception to this rule is for Premium subscribers,"
  who are "allowed to include contacts, links, and solicitation in their Signature
  field." [1]
- Help centre: the signature is edited in Profile Settings, shows under every
  publication, and is for "Premium and higher-tier plans"; a profile's status field,
  for "external links on your Profile page", comes with any paid plan. [3]

**The description must stand alone, in English, and say why the script is original.**

- "Users should be able to understand all key information about your script solely by
  reading your description." "Include an English explanation of your script at the
  beginning of the description." Do not use the source code "as a substitute for a
  meaningful explanation." [2]
- "Do not rehash open-source built-ins"; "sharing a setup of moving averages with
  specific lengths and no added functionality does not require a new public script";
  mashups "that serve no purpose beyond merging common indicators do not merit new
  publications." The description must "help traders understand why it is original and
  how to use it." [2]
- "Do not publish several versions of a script, with little to no differences"; a
  distinct variation must explain in its description why it is a separate publication.
  Moderators "can review a limited number of scripts per day." [2]

**Titles and charts.**

- Titles in English, "standard 7-bit ASCII characters", not all capitals except
  abbreviations (MA, BB...). [2]
- "Publish with a clean chart that is easy to read"; no extra scripts or drawings
  without a reason; the symbol, timeframe and script name visible in the status line;
  no hidden status lines. [2]

**Reused code** must credit its author and be open source; code imported from a
published library is exempt. [2]

**Strategies** (`strategy()` scripts) must use realistic capital, commission, slippage
and margin, and show a reasonable number of trades, usually more than 100. [2] These
are indicators, so no strategy report is published, which also keeps every
publication free of results, as TradingSignalBot's rule is.

## What this pack does to follow them

| Rule | In this pack |
| --- | --- |
| No links in description, title, chart or code | The Pine files contain no address. The descriptions in `docs/descriptions/` contain none. The GitHub repository and tradingsignalbot.com are linked from the README, the profile and the signature only |
| No company names or references to websites, social media or messaging | Titles and descriptions name the strategy, not TradingSignalBot, Forexia or Telegram. The chart text (labels, panel, alerts) carries no brand. The `© TradingSignalBot` line at the top of each file is the author line TradingView itself writes for the publishing account; it names the account, nothing else |
| No soliciting follows, boosts or messages | None in any description |
| Self-contained English description | Each description opens with what the script does, then the rules with every default, what it draws, the settings, the alerts and its limits |
| Original, not a rehash | Each description says what the script adds to the plain indicator: the strategy's complete rule (filters, the stop, the targets), the levels drawn and priced in pips, a signal only on a closed candle, alerts with every level. EMA crossover, MACD crossover and Supertrend are the most exposed to "rehash" (see below) |
| Not several near-identical versions | Eight strategies with different rules, one publication each; each description says what sets it apart. Updates go out as updates of the same publication |
| ASCII titles, not all capitals | `London Breakout - Asian Range, Entry, Stop and Targets` and the like |
| Clean chart | Publish each on its default market and candles with only the indicator on the chart (see the checklist) |
| Credit | Strategy authors named where the strategy has one (Crabel, Seban, Appel, Wilder). No third-party code is reused |
| No results | No win rate, profit or backtest figure anywhere, as on tradingsignalbot.com |

## Where the links go

1. **Profile**: name the publishing account `TradingSignalBot`; put
   `https://tradingsignalbot.com/strategies/?via=tv-strategies` in the profile's
   website or status field (any paid plan).
2. **Signature** (Premium plan): one line, for example
   `Rules, examples and the hosted bot: tradingsignalbot.com/strategies/?via=tv-strategies · Source: github.com/TradingSignalBot/tradingview-strategies`.
   It shows under every publication without being part of it.
3. **The repository**: the README links every strategy page with `?via=tv-strategies`.
4. **Ideas**: TradingView ideas follow the same rule 2, so they carry no links either.

## Risks to watch

- **"Rehash of built-ins"**: Supertrend reproduces `ta.supertrend`, and the EMA and MACD
  crossovers are textbook setups. Their descriptions lead with what they add. If a
  moderator hides one anyway, do not argue it back up as a new publication: merge the
  three into one publication (a "Trend signal" indicator with the setup as a setting)
  and publish that as an update of the one that stayed up.
- **The library's name**: `TSBStyle` is an abbreviation of the company's name. If a
  moderator reads it as a reference, republish it as `SignalLevels` (change the
  `library()` title; the indicators carry their own copy, so nothing else breaks).
- **Pace**: publish one a day or two, not eight at once, so each is reviewed and the
  account does not look like it is flooding the feed.

## Publishing checklist (each indicator)

1. Paste the file from `indicators/` into the Pine Editor; it must compile with no
   error. Run `node scripts/sync-style.mjs --check` first.
2. Chart: XAUUSD (or the market named in the description), the default candles, dark
   theme, only this indicator, status line on. Scroll so one recent signal with its
   levels is in view.
3. **Publish script > Public > Open**. Title: the `indicator()` title. Description:
   the text in `docs/descriptions/<file>.md` under "Description", pasted as it is.
   Category: as given in that file. Tags as given.
4. Check the published page shows no link, no company name and no contact.
5. Put the publication's TradingView address in the README table (owner).

## Sources

1. TradingView, House Rules: https://www.tradingview.com/house-rules/
2. TradingView, Script publishing rules: https://www.tradingview.com/support/solutions/43000590599-script-publishing-rules/
3. TradingView, "Am I allowed to include links to 3rd party sites in my signature?": https://in.tradingview.com/support/solutions/43000472770
4. TradingView, Vendor requirements (for paid or invite-only scripts, not used here): https://www.tradingview.com/support/solutions/43000549951-vendor-requirements/


---

📡 Signals: [free trading signals — daily picks](https://194-242-56-10.sslip.io/m/gh)
