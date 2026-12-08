import { requireId, requireText, optionalText, optionalInteger, sourceMetadata } from "./data-validator.js";
export function normalizeTeam(input) {
  if (!input || typeof input !== "object") throw new TypeError("Team must be an object.");
  return {
    id: requireId(input.id), name: requireText(input.name, "name"),
    country: optionalText(input.country, "country"),
    foundedYear: optionalInteger(input.foundedYear, "foundedYear", 1800, 2200),
    venue: optionalText(input.venue, "venue"), crestUrl: optionalText(input.crestUrl, "crestUrl"),
    ...sourceMetadata(input)
  };
}
