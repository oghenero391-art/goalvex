import { requireString, requireSafeInteger, requireSource } from "./validation.js";

export function normalizeTeam(input) {
  if (!input || typeof input !== "object") throw new TypeError("team must be an object");
  const team = {
    id: requireString(input.id, "team.id"),
    name: requireString(input.name, "team.name"),
    country: requireString(input.country, "team.country"),
    foundedYear: input.foundedYear == null ? null : requireSafeInteger(input.foundedYear, "team.foundedYear", 1800),
    venue: input.venue == null ? null : requireString(input.venue, "team.venue"),
    crestUrl: input.crestUrl == null ? null : requireString(input.crestUrl, "team.crestUrl"),
    source: requireSource(input.source)
  };
  if (team.foundedYear !== null && team.foundedYear > new Date().getUTCFullYear()) throw new TypeError("team.foundedYear cannot be in the future");
  return team;
}
