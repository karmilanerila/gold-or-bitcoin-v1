# STATUS — gold-or-bitcoin-v1

- Competition: `u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223` — "Gold or Bitcoin: One Line, One Year Out", $2 winner-takes-all, FREE, blind rounds (anchors 3 / swiss 3 / finalists 3).
- Deadline: 2026-12-06T16:15:00Z (23:15 WIB 6 Dec 2026). Live check 23:25 WIB 5 Dec: `acceptingSubmissions: true`, status open, 20 submissions.
- Entry (122 chars, 1 line): "Gold wins: when it fell 32% from its peak, central banks bought 321 tonnes; when Bitcoin fell, its ETFs sold $6.2 billion."
- Pick: GOLD — mechanism: the dip buyer (central banks buy more as gold falls, 321t Q3) vs the exit queue (BTC ETFs −$6.2B Nov, $3.8B liquidated 5 Dec).
- Commit: `b29c911e4724f698c6f56101241b6ac96ab93bc6` (pushed to origin/main; this STATUS.md update is a follow-up commit)
- Local verification: PASS — `node main.ts` run 2x with MAKEFUN_OUTPUT_DIR set, outputs byte-identical; 122 chars, 1 line, UTF-8, mode 0644; gate check (1–140 chars) enforced in code + read-back verify.

## Per-dimension local scores (1–5, Strict Judge)

| Dimension | Score | Note |
|---|---|---|
| Hook (first 5 words) | 4 | "Gold wins: when it fell…" — pick named in word 1, fall named by word 5 |
| Specificity (numbers/mechanism) | 5 | 32%, 321 tonnes, $6.2B — three checkable numbers, two-sided flow contrast |
| Reasoning strength | 5 | Symmetric dip test: same shock, opposite buyer behaviour — the store-of-value test |
| Format compliance | 5 | 122/140 chars, single line, UTF-8, no padding/hedging |
| Anti-cliché | 5 | No "digital gold" / "all-weather hedge" slogan; own buyer-vs-seller angle |
| Faces own risk (judge criterion 5) | 5 | Opens with gold's own 32% fall, then shows the buyer absorbed it |

## Pairwise summary (documentation, not a gate)

- Final angle beat all 4 other top-5 candidates head-to-head (symmetric fall contrast + risk-facing beat "floor is a buyer", "no stop-loss buyer", "worst year", "liquidation vs buying").
- Vs closed-comp top-3 (makefun-tagline-01: "Plain promise, then a dare" 769,676; "Tagline v6" 747,440; "Yours versus everyone" 746,575): WIN vs #2 and #3 (concrete two-sided mechanism + numbers beats short promise/dare lines on this judge's criterion 2); LOSE vs #1 (769,676, 18W/5D/4L — a tighter 99-byte line with a dare structure; our line is longer and data-heavier, which this judge's criterion 4 can punish). See REPORT.md for the full verdicts.
- Advisors: CrowLLM minimax 500 (upstream down), OpenRouter flint-v1.0 404 (model retired) + 429 daily free limit exhausted — pool unavailable; builder's own 18-candidate pool used instead. No advisor output in counted files.
