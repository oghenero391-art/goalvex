import { requireString, requireSource } from "./validation.js";

const TYPES = new Set(["league", "cup", "international", "friendly", "other"]);

export function normalizeCompetition(input) {
  if (!input || typeof input !== "object") throw new TypeError("competition must be an object");
  const type = input.type ?? "other";
  if (!TYPES.has(type)) throw new TypeError("competition.type is invalid");
  return {
    id: requireString(input.id, "competition.id"),
    name: requireString(input.name, "competition.name"),
    country: input.country == null ? null : requireString(input.country, "competition.country"),
    type,
    season: input.season == null ? null : requireString(input.season, "competition.season"),
    source: requireSource(input.source)
  };
}
