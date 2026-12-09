[![make.fun](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8.svg)](https://make.fun/c/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8)
[![rank](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8/InfoScout-X/pumpfun-paper-bot/rank.svg)](https://make.fun/c/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8)
[![reward](https://make.fun/badge/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8/InfoScout-X/pumpfun-paper-bot/reward.svg)](https://make.fun/c/u-bryanphan-pump-fun-6h-paper-bot-sprint-free-ac241ad8)

# Fresh-launch scalper — Pump.fun 6H Paper Bot Sprint

Paper-trading bot for make.fun's `pumpfun-replay` template (`pumpfun-forward-6h`,
ranked by `net_pnl`). 10 SOL paper money, no real funds, no chain transactions.

## Idea

On pump.fun almost every new coin dumps, so chasing rallies loses money (the
kit's momentum baseline loses ~96% on the dev window). The only repeatable edge
is the first few slots after a launch: buy a small fixed stake in launches that
do **not** look like a bundled rug, then get out fast.

Entry (age ≤ 4 slots after `CreateEvent`):

- creator has not sold, creator's own create-slot buy ≤ 0.75 SOL
- at most 1 distinct non-creator buyer so far (a launch bundled by many wallets
  is a dump waiting to happen)
- real SOL reserves in [0.3, 30]
- price run-up since create ≤ +15%

Exit (first trigger wins): take profit +10%, stop loss −8%, trailing stop armed
at +8% with a 5% trail, max hold 20 slots, exit the moment the creator sells,
exit if no trade for 120 slots. One buy per coin, no pyramiding, max 5 open
positions. Fully deterministic: no clock, no randomness, no I/O.

## Layout

- `main.ts` — entrypoint, run by the grader as `node /bot/main.ts`
- `strategy.ts` — the strategy (own code; parameters in `DEFAULT_PARAMS`)
- `vendor/makefun-bot.ts` — the kit's SDK shim, vendored byte for byte

## Dev-window result (kit `grade-local --driver process`)

- Net PnL **−0.025 SOL** (−0.25%), max drawdown 0.28%
- 224 fills over **112 coins** (guardrails need ≥ 20 coins at ≥ 0.01 SOL
  round trips, drawdown ≤ 50% — both met with margin)
- 90% bootstrap interval over coins: [−0.043, −0.003] SOL
- Kit baselines on the same window for reference: momentum −9.61 SOL,
  reversion −3.95 SOL, sniper −0.49 SOL

The dev score is essentially breakeven; the final 6 h window is unseen data,
so the outcome there is variance-dominated. The bot is built to survive it
(tiny per-coin stakes, hard stops) rather than to squeeze the dev window.

## Grade locally

```sh
node cli/makefun.mjs grade-local --kit <kit-dir> --bot . --driver process
```
