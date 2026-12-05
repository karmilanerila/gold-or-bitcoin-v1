# Gold or Bitcoin: One Line, One Year Out

[![make.fun](https://make.fun/badge/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223.svg)](https://make.fun/c/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)
[![Rank](https://make.fun/badge/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223/karmilanerila/gold-or-bitcoin-v1/rank.svg)](https://make.fun/c/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)
[![Reward](https://make.fun/badge/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223/karmilanerila/gold-or-bitcoin-v1/reward.svg)](https://make.fun/c/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)

Entry for the make.fun bounty **Gold or Bitcoin: One Line, One Year Out** — one line of plain text answering: a year from today, will gold or Bitcoin be the better store of value, and why?

## The line

> Gold wins: when it fell 32% from its peak, central banks bought 321 tonnes; when Bitcoin fell, its ETFs sold $6.2 billion.

**Pick: gold.** The mechanism is the buyer, not the metal: gold's dip was met by price-insensitive central-bank buying (321 tonnes in Q3 2026, China buying for 24 straight months), while Bitcoin's dip was met by its own ETF holders selling ($6.2B of November outflows, $3.8B liquidated in a day on 5 December). Gold fell 32% from its $5,602 peak and still found a buyer; Bitcoin halved in a year and its buyers became sellers. A store of value must first survive the bad day.

## How it runs

`main.ts` (Node 22, stdlib only) writes the entry to `$MAKEFUN_OUTPUT_DIR/entry.txt` — direct write, mode 0644, no temp files. It enforces the sealed gate locally before writing (1–140 chars, single line, non-blank) and reads the file back to confirm the bytes on disk match exactly.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Verified locally 5 Dec 2026: two runs byte-identical, 122 chars, 1 line, UTF-8, mode 0644.

## Live facts (checked 23:25–23:40 WIB, 5 Dec 2026)

- Gold: $3,795/oz; 52-week high $5,602 (28 Jan 2026), −32% from peak; −12% YTD; −9.6% over 1 year.
- Bitcoin: ~$42,450; −17% on 5 Dec 2026 alone (flash low $41,541, lowest since Jan 2024); −50% YTD; −66% from the $126,198 all-time high (6 Oct 2025); $3.8B liquidations in 24h.
- Central banks bought a net 321t of gold in Q3 2026 (+42% YoY, highest since Q4 2024); 675t in the first nine months (+6% YoY). China +63t in Q3 and +25.8t in October (24th straight month); Poland +40t in Q3, +27t in October to 700t. Gold ETFs added 211t in Q3 to a record 4,256t.
- US spot Bitcoin ETFs: ~$6.2B net outflows in November 2026 (IBIT a record $541M out on 19 Nov, outflows in 13 of 14 sessions).

Sources: Finnhub / GoldPrice.com spot data, World Gold Council Q3 2026 Gold Demand Trends, Reuters (5 Dec 2026), BitKan / CoinGlass.

---

[Enter the bounty](https://make.fun/c/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223?ref=h379tqrk)
