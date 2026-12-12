// ==========================================
// GOALVEX DATA CORE
// Live Supabase Database Integration
// ==========================================

const SUPABASE_URL =
  "https://bxjtijjjbisgrownfgut.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_5ftoZ8nrX17lK8ixw0DM8w_vcCV1Rol";

// ==========================================
// PLATFORM CONFIGURATION
// ==========================================

const panelContent = {
  fixtures: {
    title: "Fixtures & Results",
    description: "Upcoming fixtures and completed matches.",
    table: "fixtures"
  },

  statistics: {
    title: "Statistics",
    description: "Match results currently stored in GOALVEX DataCore.",
    table: "match_results"
  },

  clubs: {
    title: "Clubs & Players",
    description: "Football clubs and their registered players.",
    table: "teams"
  },

  competitions: {
    title: "Competitions",
    description: "Football leagues and tournaments.",
    table: "competitions"
  }
};

// ==========================================
// PAGE ELEMENTS
// ==========================================

const dialog = document.querySelector("#info-dialog");
const title = document.querySelector("#dialog-title");
const description = document.querySelector("#dialog-description");
const statusTitle = document.querySelector("#dialog-status-title");
const statusCopy = document.querySelector("#dialog-status-copy");
const dataNote = document.querySelector(".data-note");

// Create a results area inside the existing dialog.

const recordsContainer = document.createElement("div");
recordsContainer.id = "goalvex-records";
recordsContainer.style.marginTop = "18px";

if (statusCopy) {
  statusCopy.insertAdjacentElement("afterend", recordsContainer);
}

// ==========================================
// SUPABASE REQUEST
// ==========================================

async function fetchData(table, query = "select=*") {
  const endpoint =
    `${SUPABASE_URL}/rest/v1/${table}?${query}`;

  const response = await fetch(endpoint, {
    method: "GET",
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`
    }
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`${table}: ${response.status} ${errorText}`);
  }

  return response.json();
}

// ==========================================
// SAFE RECORD DISPLAY
// ==========================================

function createRecordCard(heading, details) {
  const card = document.createElement("div");

  card.style.padding = "12px";
  card.style.marginBottom = "10px";
  card.style.border = "1px solid rgba(255,255,255,0.15)";
  card.style.borderRadius = "10px";
  card.style.background = "rgba(255,255,255,0.04)";

  const name = document.createElement("strong");
  name.textContent = heading;
  name.style.display = "block";
  name.style.marginBottom = "6px";

  const information = document.createElement("p");
  information.textContent = details;
  information.style.margin = "0";
  information.style.fontSize = "14px";
  information.style.lineHeight = "1.6";

  card.appendChild(name);
  card.appendChild(information);

  return card;
}

function showEmpty(message) {
  const empty = document.createElement("p");
  empty.textContent = message;
  recordsContainer.appendChild(empty);
}

// ==========================================
// CLUBS AND PLAYERS
// ==========================================

async function loadClubsAndPlayers() {
  const teams = await fetchData(
    "teams",
    "select=id,name,country&order=name.asc&limit=100"
  );

  const players = await fetchData(
    "players",
    "select=id,name,position,team_id,shirt_number,nationality&order=name.asc&limit=200"
  );

  if (teams.length === 0) {
    showEmpty("No club records are currently available.");
    return;
  }

  recordsContainer.appendChild(
    createRecordCard(
      "Clubs",
      `${teams.length} club records found.`
    )
  );

  teams.forEach((team) => {
    const country = team.country || "Country not recorded";

    recordsContainer.appendChild(
      createRecordCard(team.name, country)
    );
  });

  recordsContainer.appendChild(
    createRecordCard(
      "Players",
      `${players.length} player records found.`
    )
  );

  players.forEach((player) => {
    const team = teams.find(
      (item) => item.id === player.team_id
    );

    const details = [
      player.position || "Position not recorded",
      team ? team.name : "Club not recorded",
      player.shirt_number
        ? `Shirt number ${player.shirt_number}`
        : null,
      player.nationality || null
    ].filter(Boolean).join(" · ");

    recordsContainer.appendChild(
      createRecordCard(player.name, details)
    );
  });
}

// ==========================================
// FIXTURES
// ==========================================

async function loadFixtures() {
  const fixtures = await fetchData(
    "fixtures",
    "select=id,competition_id,season,home_team_id,away_team_id,kickoff_at,status&order=kickoff_at.asc&limit=100"
  );

  if (fixtures.length === 0) {
    showEmpty("No fixtures have been added yet.");
    return;
  }

  const teams = await fetchData(
    "teams",
    "select=id,name&limit=200"
  );

  fixtures.forEach((fixture) => {
    const home = teams.find(
      (team) => team.id === fixture.home_team_id
    );

    const away = teams.find(
      (team) => team.id === fixture.away_team_id
    );

    const homeName = home ? home.name : fixture.home_team_id;
    const awayName = away ? away.name : fixture.away_team_id;

    const kickoff = fixture.kickoff_at
      ? new Date(fixture.kickoff_at).toLocaleString()
      : "Kickoff not recorded";

    const details = [
      `${homeName} vs ${awayName}`,
      kickoff,
      fixture.status || "Status not recorded",
      fixture.season || null
    ].filter(Boolean).join(" · ");

    recordsContainer.appendChild(
      createRecordCard("Fixture", details)
    );
  });
}

// ==========================================
// MATCH RESULTS
// ==========================================

async function loadStatistics() {
  const results = await fetchData(
    "match_results",
    "select=fixture_id,home_score,away_score,is_final&limit=100"
  );

  if (results.length === 0) {
    showEmpty("No match results have been added yet.");
    return;
  }

  results.forEach((result) => {
    const score =
      `${result.home_score} - ${result.away_score}`;

    const status = result.is_final
      ? "Final result"
      : "Not marked as final";

    recordsContainer.appendChild(
      createRecordCard(
        result.fixture_id,
        `${score} · ${status}`
      )
    );
  });
}

// ==========================================
// COMPETITIONS
// ==========================================

async function loadCompetitions() {
  const competitions = await fetchData(
    "competitions",
    "select=id,name,country,type,season&order=name.asc&limit=100"
  );

  if (competitions.length === 0) {
    showEmpty("No competitions have been added yet.");
    return;
  }

  competitions.forEach((competition) => {
    const details = [
      competition.country,
      competition.type,
      competition.season
    ].filter(Boolean).join(" · ");

    recordsContainer.appendChild(
      createRecordCard(
        competition.name,
        details || "Additional details not recorded."
      )
    );
  });
}

// ==========================================
// LOAD THE SELECTED SECTION
// ==========================================

async function loadSection(section) {
  recordsContainer.replaceChildren();

  statusTitle.textContent =
    "Connecting to GOALVEX DataCore...";

  statusCopy.textContent =
    "Retrieving records from the football database.";

  try {
    if (section === "clubs") {
      await loadClubsAndPlayers();
    }

    if (section === "fixtures") {
      await loadFixtures();
    }

    if (section === "statistics") {
      await loadStatistics();
    }

    if (section === "competitions") {
      await loadCompetitions();
    }

    statusTitle.textContent =
      "GOALVEX DataCore connected";

    statusCopy.textContent =
      "Database records retrieved successfully. Records are displayed as stored; their accuracy and usage permissions have not been independently verified.";

  } catch (error) {
    console.error("GOALVEX DataCore:", error);

    statusTitle.textContent =
      "Database connection needs attention";

    statusCopy.textContent =
      "GOALVEX could not retrieve these records. Please check the table permissions, database columns and connection settings.";

    showEmpty(error.message);
  }
}

// ==========================================
// INTERACTIVE PANELS
// ==========================================

document.querySelectorAll("[data-panel]").forEach((button) => {
  button.addEventListener("click", async () => {
    const section = button.dataset.panel;
    const item = panelContent[section];

    if (!item) return;

    title.textContent = item.title;
    description.textContent = item.description;

    recordsContainer.replaceChildren();

    statusTitle.textContent =
      "Preparing GOALVEX DataCore...";

    statusCopy.textContent =
      "Please wait while the records are retrieved.";

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }

    await loadSection(section);
  });
});

// ==========================================
// CLOSE PANEL
// ==========================================

const closeButton = document.querySelector(".close-button");

if (closeButton) {
  closeButton.addEventListener("click", () => {
    dialog.close();
  });
}

if (dialog) {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
}

// ==========================================
// WEBSITE STATUS
// ==========================================

if (dataNote) {
  dataNote.textContent =
    "GOALVEX DataCore is configured to retrieve football records from Supabase.";
}

// ==========================================
// COPYRIGHT YEAR
// ==========================================

const yearElement = document.querySelector("#year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// ==========================================
// END OF GOALVEX DATA CORE
// ==========================================
