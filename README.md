# GOALVEX DataCore — Stage 1

This package strengthens the data validation and database foundation. It does **not** connect to a live football provider and does not generate real-world scores or statistics.

## Requirements
- Node.js 20 or later
- PostgreSQL for the SQL schema

## Run automated tests
```bash
npm test
```

## Structure
- `datacore/validation.js` — strict field and source metadata validation
- `datacore/teams.js` — team normalization
- `datacore/players.js` — player normalization
- `datacore/competitions.js` — competition normalization
- `datacore/fixtures.js` — fixture normalization
- `datacore/results.js` — final-result normalization
- `schema.sql` — PostgreSQL tables, constraints and indexes
- `tests/datacore.test.js` — automated checks

## Data integrity rule
Every normalized record must include source provenance: source name and retrieval timestamp. A source being recorded does not by itself prove the data is accurate or licensed for redistribution. Before production use, GOALVEX must verify source authority, rights, update frequency and permitted use.

## Important
No live scores, player statistics, club records or match streams are provided by this package. Connect only lawful, verified data sources and licensed broadcast providers.
