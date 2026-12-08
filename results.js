import { requireId, optionalInteger, sourceMetadata } from "./data-validator.js";
export function normalizeResult(input) {
  if (!input || typeof input !== "object") throw new TypeError("Result must be an object.");
  const homeScore = optionalInteger(input.homeScore, "homeScore", 0);
  const awayScore = optionalInteger(input.awayScore, "awayScore", 0);
  if (homeScore == null || awayScore == null) throw new TypeError("Both homeScore and awayScore are required.");
  if (typeof input.isFinal !== "boolean") throw new TypeError("isFinal must be true or false.");
  return {
    fixtureId: requireId(input.fixtureId, "fixtureId"), homeScore, awayScore,
    isFinal: input.isFinal, ...sourceMetadata(input)
  };
}
