import type { BotResponse, SimulatorConfig } from "./WhatsAppSimulator";

const SECTOR_BONUS = 1000;
const EXACT_BONUS = 10000;
/** Shorter keywords only match at the start of a word ("api" must not match "therapie"). */
const MIN_INNER_MATCH = 5;

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function scoreKeyword(message: string, keyword: string): number {
  if (!keyword) return 0;
  if (message === keyword) return EXACT_BONUS;
  if (` ${message}`.includes(` ${keyword}`)) return keyword.length * 2;
  return keyword.length >= MIN_INNER_MATCH && message.includes(keyword) ? keyword.length : 0;
}

/**
 * Picks the answer whose keyword fits the message best.
 * Sector answers win over generic product answers (pricing, API, booking an audit...).
 */
export function findBotResponse(
  input: string,
  config: SimulatorConfig,
  genericIntents: readonly string[] = []
): BotResponse {
  // Quick reply buttons send the exact name of an answer.
  const buttonValue = input.trim().toLowerCase();
  if (Object.hasOwn(config.intents, buttonValue)) return config.intents[buttonValue];

  const message = normalize(input);
  const generic = new Set(genericIntents);
  let best: BotResponse = config.fallback;
  let bestScore = 0;

  for (const [intent, response] of Object.entries(config.intents)) {
    const keywords = [intent, ...(config.keywords[intent] ?? [])];
    const match = Math.max(...keywords.map((keyword) => scoreKeyword(message, normalize(keyword))));
    const score = match > 0 && !generic.has(intent) ? match + SECTOR_BONUS : match;
    if (score > bestScore) {
      best = response;
      bestScore = score;
    }
  }

  return best;
}
