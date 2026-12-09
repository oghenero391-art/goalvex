-- GOALVEX DataCore Stage 1 - PostgreSQL
CREATE TABLE IF NOT EXISTS data_sources (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  url TEXT,
  license TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS competitions (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL CHECK (length(trim(name)) > 0),
  country TEXT,
  type TEXT NOT NULL CHECK (type IN ('league','cup','international','friendly','other')),
  season TEXT,
  source_id BIGINT REFERENCES data_sources(id),
  source_retrieved_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS teams (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL CHECK (length(trim(name)) > 0),
  country TEXT NOT NULL,
  founded_year INTEGER CHECK (founded_year IS NULL OR founded_year BETWEEN 1800 AND 2100),
  venue TEXT,
  crest_url TEXT,
  source_id BIGINT REFERENCES data_sources(id),
  source_retrieved_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS players (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL CHECK (length(trim(name)) > 0),
  team_id TEXT REFERENCES teams(id),
  position TEXT NOT NULL CHECK (position IN ('goalkeeper','defender','midfielder','forward','unknown')),
  shirt_number INTEGER CHECK (shirt_number IS NULL OR shirt_number BETWEEN 1 AND 99),
  date_of_birth DATE,
  source_id BIGINT REFERENCES data_sources(id),
  source_retrieved_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS fixtures (
  id TEXT PRIMARY KEY,
  competition_id TEXT NOT NULL REFERENCES competitions(id),
  home_team_id TEXT NOT NULL REFERENCES teams(id),
  away_team_id TEXT NOT NULL REFERENCES teams(id),
  kickoff_at TIMESTAMPTZ NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('scheduled','live','halftime','finished','postponed','cancelled','unknown')),
  source_id BIGINT REFERENCES data_sources(id),
  source_retrieved_at TIMESTAMPTZ,
  CHECK (home_team_id <> away_team_id)
);

CREATE TABLE IF NOT EXISTS match_results (
  fixture_id TEXT PRIMARY KEY REFERENCES fixtures(id),
  home_score INTEGER NOT NULL CHECK (home_score >= 0),
  away_score INTEGER NOT NULL CHECK (away_score >= 0),
  is_final BOOLEAN NOT NULL DEFAULT FALSE,
  source_id BIGINT REFERENCES data_sources(id),
  source_retrieved_at TIMESTAMPTZ,
  CHECK (is_final = TRUE)
);

CREATE INDEX IF NOT EXISTS idx_players_team_id ON players(team_id);
CREATE INDEX IF NOT EXISTS idx_fixtures_kickoff_at ON fixtures(kickoff_at);
CREATE INDEX IF NOT EXISTS idx_fixtures_competition_kickoff ON fixtures(competition_id, kickoff_at);
CREATE INDEX IF NOT EXISTS idx_fixtures_status ON fixtures(status);
