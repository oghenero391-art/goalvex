// ==========================================
// GOALVEX DATA CORE
// Supabase Database Connection
// ==========================================

const SUPABASE_URL =
  "https://bxjtijjjbisgrownfgut.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_5ftoZ8nrX17lK8ixw0DM8w_vcCV1Rol";

// ==========================================
// GOALVEX PLATFORM CONTENT
// ==========================================

const panelContent = {
  fixtures: {
    title: "Fixtures & Results",
    description:
      "Explore upcoming fixtures, completed matches and match information.",
    table: "fixtures",
    copy:
      "Match schedules and results will appear here when verified records are added."
  },

  statistics: {
    title: "Statistics",
    description:
      "Verified club and player performance statistics will be shown here.",
    table: "match_results",
    copy:
      "Statistics will be calculated from verified match and player records."
  },

  clubs: {
    title: "Clubs & Players",
    description:
      "Club profiles, squads and player profiles will be available here.",
    table: "teams",
    copy:
      "Club and player profiles will appear here when verified records are added."
  },

  competitions: {
    title: "Competitions",
    description:
      "Explore football leagues and tournaments from around the world.",
    table: "competitions",
    copy:
      "Competition names, seasons and standings will appear when verified records are added."
  }
};

// ==========================================
// PAGE ELEMENTS
// ==========================================

const dialog = document.querySelector("#info-dialog");
const title = document.querySelector("#dialog-title");
const description = document.querySelector("#dialog-description");

const statusTitle =
  document.querySelector("#dialog-status-title");

const statusCopy =
  document.querySelector("#dialog-status-copy");

const dataNote =
  document.querySelector(".data-note");

// ==========================================
// SUPABASE DATABASE CONNECTION
// ==========================================

async function checkDataCore(table) {
  const endpoint =
    `${SUPABASE_URL}/rest/v1/${table}?select=*&limit=1`;

  const response = await fetch(endpoint, {
    method: "GET",

    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`
    }
  });

  if (!response.ok) {
    throw new Error(
      `DataCore request failed: ${response.status}`
    );
  }

  return await response.json();
}

// ==========================================
// INTERACTIVE GOALVEX SECTIONS
// ==========================================

document.querySelectorAll("[data-panel]").forEach((button) => {

  button.addEventListener("click", async () => {

    const item = panelContent[button.dataset.panel];

    if (!item) return;

    title.textContent = item.title;

    description.textContent = item.description;

    statusTitle.textContent =
      "Connecting to GOALVEX DataCore...";

    statusCopy.textContent =
      "Checking the football database connection.";

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }

    try {

      const records = await checkDataCore(item.table);

      statusTitle.textContent =
        "Connected to GOALVEX DataCore";

      if (records.length > 0) {

        statusCopy.textContent =
          `${item.copy} Records are available.`;

      } else {

        statusCopy.textContent =
          `${item.copy} The database connection works, but no records have been added yet.`;

      }

    } catch (error) {

      console.error(
        "GOALVEX DataCore connection error:",
        error
      );

      statusTitle.textContent =
        "Connection needs attention";

      statusCopy.textContent =
        "The website could not read this database table. Check the Data API settings, table permissions and Row Level Security policies.";

    }

  });

});

// ==========================================
// CLOSE INFORMATION PANEL
// ==========================================

document
  .querySelector(".close-button")
  .addEventListener("click", () => {
    dialog.close();
  });

dialog.addEventListener("click", (event) => {

  if (event.target === dialog) {
    dialog.close();
  }

});

// ==========================================
// DATA CONNECTION STATUS
// ==========================================

if (dataNote) {

  dataNote.textContent =
    "GOALVEX DataCore connection is configured. Verified football records will appear when added.";

}

// ==========================================
// AUTOMATIC COPYRIGHT YEAR
// ==========================================

document.querySelector("#year").textContent =
  new Date().getFullYear();

// ==========================================
// END OF GOALVEX SCRIPT
// ==========================================
