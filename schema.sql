-- GOALVEX DataCore Phase 1 — PostgreSQL
-- No real-world fixtures or scores are fabricated.

CREATE TABLE IF NOT EXISTS teams (
 id TEXT PRIMARY KEY, name TEXT NOT NULL, country TEXT,
 founded_year INTEGER CHECK (founded_year IS NULL OR founded_year BETWEEN 1800 AND 2200),
 venue TEXT, crest_url TEXT, source_name TEXT, source_record_id TEXT,
 verified_at TIMESTAMPTZ, created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
 updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS players (
 id TEXT PRIMARY KEY, full_name TEXT NOT NULL, date_of_birth DATE,
 nationality TEXT, position TEXT, team_id TEXT REFERENCES teams(id) ON DELETE SET NULL,
 shirt_number INTEGER CHECK (shirt_number IS NULL OR shirt_number BETWEEN 1 AND 99),
 source_name TEXT, source_record_id TEXT, verified_at TIMESTAMPTZ,
 created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(), updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS competitions (
 id TEXT PRIMARY KEY, name TEXT NOT NULL, country TEXT, competition_type TEXT,
 season_label TEXT, source_name TEXT, source_record_id TEXT, verified_at TIMESTAMPTZ,
 created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(), updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS fixtures (
 id TEXT PRIMARY KEY, competition_id TEXT REFERENCES competitions(id) ON DELETE SET NULL,
 home_team_id TEXT NOT NULL REFERENCES teams(id), away_team_id TEXT NOT NULL REFERENCES teams(id),
 kickoff_at TIMESTAMPTZ NOT NULL,
 status TEXT NOT NULL DEFAULT 'scheduled'
 CHECK (status IN ('scheduled','live','halftime','completed','postponed','cancelled')),
 venue TEXT, source_name TEXT, source_record_id TEXT, verified_at TIMESTAMPTZ,
 created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(), updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
 CHECK (home_team_id <> away_team_id)
);

CREATE TABLE IF NOT EXISTS match_results (
 fixture_id TEXT PRIMARY KEY REFERENCES fixtures(id) ON DELETE CASCADE,
 home_score INTEGER NOT NULL CHECK (home_score >= 0),
 away_score INTEGER NOT NULL CHECK (away_score >= 0),
 is_final BOOLEAN NOT NULL DEFAULT FALSE, source_name TEXT, source_record_id TEXT,
 verified_at TIMESTAMPTZ, updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_players_team_id ON players(team_id);
CREATE INDEX IF NOT EXISTS idx_fixtures_kickoff_at ON fixtures(kickoff_at);
CREATE INDEX IF NOT EXISTS idx_fixtures_competition_id ON fixtures(competition_id);
CREATE INDEX IF NOT EXISTS idx_fixtures_status ON fixtures(status);
