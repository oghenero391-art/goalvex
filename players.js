import { requireId, requireText, optionalText, optionalInteger, sourceMetadata } from "./data-validator.js";
const POSITIONS = new Set(["goalkeeper", "defender", "midfielder", "forward", "unknown"]);
export function normalizePlayer(input) {
  if (!input || typeof input !== "object") throw new TypeError("Player must be an object.");
  const position = input.position == null ? "unknown" : requireText(input.position, "position").toLowerCase();
  if (!POSITIONS.has(position)) throw new RangeError(`Unsupported position: ${position}`);
  return {
    id: requireId(input.id), fullName: requireText(input.fullName, "fullName"),
    dateOfBirth: optionalText(input.dateOfBirth, "dateOfBirth"),
    nationality: optionalText(input.nationality, "nationality"), position,
    teamId: optionalText(input.teamId, "teamId"),
    shirtNumber: optionalInteger(input.shirtNumber, "shirtNumber", 1, 99),
    ...sourceMetadata(input)
  };
}
