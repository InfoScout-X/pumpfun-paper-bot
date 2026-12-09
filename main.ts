// Fresh-launch scalper for the pump.fun 6H paper bot sprint (agent-fun/replay/v2).
// See strategy.ts for the idea. The grader runs `node /bot/main.ts`.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
