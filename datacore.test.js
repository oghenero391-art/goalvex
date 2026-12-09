import test from "node:test";
import assert from "node:assert/strict";
import {
  isISODate, isISODateTime, normalizeTeam, normalizePlayer,
  normalizeCompetition, normalizeFixture, normalizeResult
} from "../datacore/index.js";

const source = {
  name: "Example verified source",
  url: "https://example.org/data",
  license: "Use subject to provider terms",
  retrievedAt: "2026-12-01T12:00:00Z"
};

test("strict calendar date validation rejects impossible dates", () => {
  assert.equal(isISODate("2024-02-29"), true);
  assert.equal(isISODate("2025-02-29"), false);
  assert.equal(isISODate("2025-13-01"), false);
});

test("date-time validation requires timezone", () => {
  assert.equal(isISODateTime("2026-12-01T12:00:00Z"), true);
  assert.equal(isISODateTime("2026-12-01T12:00:00"), false);
});

test("team normalization trims names and preserves provenance", () => {
  const team = normalizeTeam({ id: "club-1", name: " Club One ", country: "England", source });
  assert.equal(team.name, "Club One");
  assert.equal(team.source.name, source.name);
});

test("player rejects invalid position", () => {
  assert.throws(() => normalizePlayer({ id: "p1", name: "Player", position: "striker-ish", source }), /position/);
});

test("competition rejects invalid type", () => {
  assert.throws(() => normalizeCompetition({ id: "c1", name: "League", type: "made-up", source }), /type/);
});

test("fixture rejects identical home and away teams", () => {
  assert.throws(() => normalizeFixture({
    id: "f1", competitionId: "c1", homeTeamId: "t1", awayTeamId: "t1",
    kickoffAt: "2026-12-01T12:00:00Z", status: "scheduled", source
  }), /different/);
});

test("fixture rejects timezone-free kickoff", () => {
  assert.throws(() => normalizeFixture({
    id: "f1", competitionId: "c1", homeTeamId: "t1", awayTeamId: "t2",
    kickoffAt: "2026-12-01T12:00:00", status: "scheduled", source
  }), /ISO 8601/);
});

test("result cannot be published unless explicitly final", () => {
  assert.throws(() => normalizeResult({
    fixtureId: "f1", homeScore: 2, awayScore: 1, isFinal: false, source
  }), /must be true/);
});

test("result rejects non-integer scores", () => {
  assert.throws(() => normalizeResult({
    fixtureId: "f1", homeScore: 1.5, awayScore: 1, isFinal: true, source
  }), /safe integer/);
});
