import { requireString, requireSafeInteger, requireSource } from "./validation.js";

const POSITIONS = new Set(["goalkeeper", "defender", "midfielder", "forward", "unknown"]);

export function normalizePlayer(input) {
  if (!input || typeof input !== "object") throw new TypeError("player must be an object");
  const position = input.position ?? "unknown";
  if (!POSITIONS.has(position)) throw new TypeError("player.position is invalid");
  return {
    id: requireString(input.id, "player.id"),
    name: requireString(input.name, "player.name"),
    teamId: input.teamId == null ? null : requireString(input.teamId, "player.teamId"),
    position,
    shirtNumber: input.shirtNumber == null ? null : requireSafeInteger(input.shirtNumber, "player.shirtNumber", 1),
    dateOfBirth: input.dateOfBirth ?? null,
    source: requireSource(input.source)
  };
}
