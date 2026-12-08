// Shared validation helpers for GOALVEX DataCore.
export function requireText(value, fieldName) {
  if (typeof value !== "string" || value.trim() === "") throw new TypeError(`${fieldName} must be a non-empty string.`);
  return value.trim();
}
export function optionalText(value, fieldName) {
  if (value == null || value === "") return null;
  if (typeof value !== "string") throw new TypeError(`${fieldName} must be a string when provided.`);
  return value.trim() || null;
}
export function requireId(value, fieldName = "id") { return requireText(value, fieldName); }
export function optionalInteger(value, fieldName, min = 0, max = Number.MAX_SAFE_INTEGER) {
  if (value == null) return null;
  if (!Number.isInteger(value) || value < min || value > max) throw new RangeError(`${fieldName} must be an integer from ${min} to ${max}.`);
  return value;
}
export function requireIsoDateTime(value, fieldName = "dateTime") {
  requireText(value, fieldName);
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) throw new TypeError(`${fieldName} must be a valid date/time.`);
  return date.toISOString();
}
export function sourceMetadata(record) {
  return {
    sourceName: optionalText(record.sourceName, "sourceName"),
    sourceRecordId: optionalText(record.sourceRecordId, "sourceRecordId"),
    verifiedAt: record.verifiedAt ? requireIsoDateTime(record.verifiedAt, "verifiedAt") : null
  };
}
