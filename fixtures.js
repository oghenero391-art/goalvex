import { requireString, requireISODateTime, requireSource } from "./validation.js";

const STATUSES = new Set(["scheduled", "live", "halftime", "finished", "postponed", "cancelled", "unknown"]);

export function normalizeFixture(input) {
  if (!input || typeof input !== "object") throw new TypeError("fixture must be an object");
  const status = input.status ?? "unknown";
  if (!STATUSES.has(status)) throw new TypeError("fixture.status is invalid");
  const homeTeamId = requireString(input.homeTeamId, "fixture.homeTeamId");
  const awayTeamId = requireString(input.awayTeamId, "fixture.awayTeamId");
  if (homeTeamId === awayTeamId) throw new TypeError("fixture teams must be different");
  return {
    id: requireString(input.id, "fixture.id"),
    competitionId: requireString(input.competitionId, "fixture.competitionId"),
    homeTeamId,
    awayTeamId,
    kickoffAt: requireISODateTime(input.kickoffAt, "fixture.kickoffAt"),
    status,
    source: requireSource(input.source)
  };
}
