# GOALVEX DataCore — Phase 1

Initial foundation for GOALVEX's football data system. Includes a PostgreSQL schema and dependency-free JavaScript validation/normalization helpers.

## Files
- `schema.sql`: tables for teams, players, competitions, fixtures and results.
- `teams.js`, `players.js`, `competitions.js`, `fixtures.js`, `results.js`: record normalizers.
- `data-validator.js`: shared validation helpers.

## Important
This is a foundation, not a live football-data service. It does not fetch live events or independently collect verified football information. GOALVEX will need lawful direct data sources, partnerships, a collection process and verification before publishing real-world live data.

The SQL targets PostgreSQL and does not require Supabase. JavaScript uses standard ES modules with no third-party dependencies. Keep database credentials on a server; never place them in browser JavaScript.

## Integration
1. Add this entire `datacore` folder to the root of the existing GOALVEX repository.
2. Keep the existing website files unchanged.
3. Provision and back up a PostgreSQL database before running `schema.sql`.
4. Connect the schema and helpers through a server-side application in a later phase.

All timestamps are stored in UTC. Do not publish a score or live status without verification.
