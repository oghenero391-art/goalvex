import { requireId, requireText, optionalText, sourceMetadata } from "./data-validator.js";
const TYPES = new Set(["league", "cup", "international", "friendly", "other"]);
export function normalizeCompetition(input) {
  if (!input || typeof input !== "object") throw new TypeError("Competition must be an object.");
  const competitionType = input.competitionType == null ? "other" : requireText(input.competitionType, "competitionType").toLowerCase();
  if (!TYPES.has(competitionType)) throw new RangeError(`Unsupported competition type: ${competitionType}`);
  return {
    id: requireId(input.id), name: requireText(input.name, "name"),
    country: optionalText(input.country, "country"), competitionType,
    seasonLabel: optionalText(input.seasonLabel, "seasonLabel"), ...sourceMetadata(input)
  };
}
