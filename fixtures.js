import { requireId, requireText, optionalText, requireIsoDateTime, sourceMetadata } from "./data-validator.js";
const STATUSES = new Set(["scheduled", "live", "halftime", "completed", "postponed", "cancelled"]);
export function normalizeFixture(input) {
  if (!input || typeof input !== "object") throw new TypeError("Fixture must be an object.");
  const status = input.status == null ? "scheduled" : requireText(input.status, "status").toLowerCase();
  if (!STATUSES.has(status)) throw new RangeError(`Unsupported fixture status: ${status}`);
  const homeTeamId = requireText(input.homeTeamId, "homeTeamId");
  const awayTeamId = requireText(input.awayTeamId, "awayTeamId");
  if (homeTeamId === awayTeamId) throw new RangeError("A team cannot play itself.");
  return {
    id: requireId(input.id), competitionId: optionalText(input.competitionId, "competitionId"),
    homeTeamId, awayTeamId, kickoffAt: requireIsoDateTime(input.kickoffAt, "kickoffAt"),
    status, venue: optionalText(input.venue, "venue"), ...sourceMetadata(input)
  };
}
