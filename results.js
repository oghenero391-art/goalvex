import { requireString, requireSafeInteger, requireSource } from "./validation.js";

export function normalizeResult(input) {
  if (!input || typeof input !== "object") throw new TypeError("result must be an object");
  if (input.isFinal !== true) throw new TypeError("result.isFinal must be true before publishing a final result");
  return {
    fixtureId: requireString(input.fixtureId, "result.fixtureId"),
    homeScore: requireSafeInteger(input.homeScore, "result.homeScore"),
    awayScore: requireSafeInteger(input.awayScore, "result.awayScore"),
    isFinal: true,
    source: requireSource(input.source)
  };
}
