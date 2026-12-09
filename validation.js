export function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

export function isSafeInteger(value, minimum = 0) {
  return Number.isSafeInteger(value) && value >= minimum;
}

export function isISODate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

export function isISODateTime(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?(?:Z|[+-]\d{2}:\d{2})$/.test(value)) return false;
  return !Number.isNaN(Date.parse(value));
}

export function requireString(value, field) {
  if (!isNonEmptyString(value)) throw new TypeError(`${field} must be a non-empty string`);
  return value.trim();
}

export function requireSafeInteger(value, field, minimum = 0) {
  if (!isSafeInteger(value, minimum)) throw new TypeError(`${field} must be a safe integer >= ${minimum}`);
  return value;
}

export function requireISODateTime(value, field) {
  if (!isISODateTime(value)) throw new TypeError(`${field} must be an ISO 8601 date-time with timezone`);
  return value;
}

export function requireSource(source) {
  if (!source || typeof source !== "object") throw new TypeError("source metadata is required");
  return {
    name: requireString(source.name, "source.name"),
    url: source.url == null ? null : requireString(source.url, "source.url"),
    retrievedAt: requireISODateTime(source.retrievedAt, "source.retrievedAt"),
    license: source.license == null ? null : requireString(source.license, "source.license")
  };
}
