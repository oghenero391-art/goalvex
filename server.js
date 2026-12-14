
import http from "node:http";
import { URL } from "node:url";

const PORT = Number(process.env.PORT || 10000);
const API_KEY = process.env.API_FOOTBALL_KEY;

const ALLOWED_ORIGIN =
  process.env.GOALVEX_ORIGIN ||
  "https://oghenero391-art.github.io";

const API_BASE = "https://v3.football.api-sports.io";
const TIMEZONE = "Africa/Lagos";

const LIVE_STATUSES = new Set([
  "1H", "HT", "2H", "ET", "BT", "P",
  "LIVE", "SUSP", "INT"
]);

const FINISHED_STATUSES = new Set([
  "FT", "AET", "PEN"
]);

const cache = new Map();

function dateInLagos(offset = 0) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date());

  const values = Object.fromEntries(
    parts.map(part => [part.type, part.value])
  );

  const date = new Date(
    `${values.year}-${values.month}-${values.day}T00:00:00Z`
  );

  date.setUTCDate(date.getUTCDate() + offset);

  return date.toISOString().slice(0, 10);
}

function normalizeFixture(item) {
  const fixture = item.fixture || {};
  const league = item.league || {};
  const teams = item.teams || {};
  const goals = item.goals || {};
  const status = fixture.status || {};

  const code = status.short || "";

  let category = "other";

  if (LIVE_STATUSES.has(code)) {
    category = "live";
  } else if (code === "NS" || code === "TBD") {
    category = "upcoming";
  } else if (FINISHED_STATUSES.has(code)) {
    category = "finished";
  }

  return {
    id: fixture.id,
    competition: league.name || "Football",
    country: league.country || "",
    homeTeam: teams.home?.name || "Home",
    awayTeam: teams.away?.name || "Away",
    homeScore: goals.home,
    awayScore: goals.away,
    kickoff: fixture.date || null,
    minute: status.elapsed ?? null,
    status: category,
    statusCode: code,
    venue: fixture.venue?.name || ""
  };
}

async function fetchFootball(endpoint, params = {}) {
  if (!API_KEY) {
    throw new Error("API_FOOTBALL_KEY is not configured.");
  }

  const url = new URL(`${API_BASE}/${endpoint}`);

  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, String(value));
  }

  const response = await fetch(url, {
    method: "GET",
    headers: {
      "x-apisports-key": API_KEY
    },
    signal: AbortSignal.timeout(15000)
  });

  if (!response.ok) {
    throw new Error(
      `Football provider returned HTTP ${response.status}.`
    );
  }

  const data = await response.json();

  if (data.errors && Object.keys(data.errors).length > 0) {
    console.error(
      "API-FOOTBALL DETAILS:",
      JSON.stringify(data.errors)
    );

    throw new Error("Football provider rejected the request.");
  }

  if (!Array.isArray(data.response)) {
    console.error(
      "API-FOOTBALL INVALID RESPONSE:",
      JSON.stringify(data)
    );

    throw new Error("Invalid football data response.");
  }

  return data.response.map(normalizeFixture);
}

async function getMatches(type) {
  const now = Date.now();

  const ttl = type === "live"
    ? 60 * 1000
    : 15 * 60 * 1000;

  const cached = cache.get(type);

  if (cached && now - cached.time < ttl) {
    return cached.data;
  }

  let matches = [];

  if (type === "live") {
    const today = dateInLagos(0);

    const all = await fetchFootball("fixtures", {
      from: today,
      to: today,
      timezone: TIMEZONE
    });

    matches = all.filter(
      match => match.status === "live"
    );

  } else if (type === "upcoming") {
    const data = await fetchFootball("fixtures", {
      from: dateInLagos(0),
      to: dateInLagos(7),
      timezone: TIMEZONE
    });

    matches = data.filter(
      match => match.status === "upcoming"
    );

  } else if (type === "results") {
    const data = await fetchFootball("fixtures", {
      from: dateInLagos(-7),
      to: dateInLagos(0),
      timezone: TIMEZONE
    });

    matches = data.filter(
      match => match.status === "finished"
    );

  } else {
    throw new Error("Invalid match category.");
  }

  cache.set(type, {
    time: now,
    data: matches
  });

  return matches;
}

function sendJson(res, status, data) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });

  res.end(JSON.stringify(data));
}

const server = http.createServer(async (req, res) => {
  const origin = req.headers.origin;

  if (origin && origin !== ALLOWED_ORIGIN) {
    return sendJson(res, 403, {
      error: "Origin not allowed."
    });
  }

  if (origin) {
    res.setHeader(
      "Access-Control-Allow-Origin",
      ALLOWED_ORIGIN
    );
    res.setHeader("Vary", "Origin");
  }

  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    });

    return res.end();
  }

  if (req.method !== "GET") {
    return sendJson(res, 405, {
      error: "Only GET requests are allowed."
    });
  }

  const url = new URL(
    req.url,
    `http://${req.headers.host || "localhost"}`
  );

  if (url.pathname === "/health") {
    return sendJson(res, 200, {
      success: true,
      service: "GOALVEX Football API",
      configured: Boolean(API_KEY)
    });
  }

  if (url.pathname !== "/api/matches") {
    return sendJson(res, 404, {
      error: "Route not found."
    });
  }

  try {
    const type = url.searchParams.get("type") || "live";
    const matches = await getMatches(type);

    return sendJson(res, 200, {
      success: true,
      type,
      count: matches.length,
      matches
    });

  } catch (error) {
    console.error(
      "GOALVEX API error:",
      error.message
    );

    return sendJson(res, 502, {
      success: false,
      error: "Football data is temporarily unavailable."
    });
  }
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(
    `GOALVEX API running on port ${PORT}`
  );
});
