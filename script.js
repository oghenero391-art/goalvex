// GOALVEX DataCore connection

const SUPABASE_URL = "https://bxjtijjjbisgrownfgut.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "YOUR_PUBLISHABLE_KEY";

const panelContent = {
  fixtures: {
    title: "Fixtures & Results",
    description: "Explore upcoming fixtures, completed matches and match information.",
    table: "fixtures",
    copy: "Match schedules and results will appear here when verified records are added."
  },
  statistics: {
    title: "Statistics",
    description: "Verified club and player performance statistics will be shown here.",
    table: "match_results",
    copy: "Statistics will be calculated from verified match and player records."
  },
  clubs: {
    title: "Clubs & Players",
    description: "Club profiles, squads and player profiles will be available here.",
    table: "teams",
    copy: "Club and player profiles will appear here when verified records are added."
  },
  competitions: {
    title: "Competitions",
    description: "Explore football leagues and tournaments from around the world.",
    table: "competitions",
    copy: "Competition names, seasons and standings will appear when verified records are added."
  }
};

const dialog = document.querySelector("#info-dialog");
const title = document.querySelector("#dialog-title");
const description = document.querySelector("#dialog-description");
const statusTitle = document.querySelector("#dialog-status-title");
const statusCopy = document.querySelector("#dialog-status-copy");
const dataNote = document.querySelector(".data-note");

async function checkDataCore(table) {
  const response = await fetch(
    `${SUPABASE_URL}/rest/v1/${table}?select=*&limit=1`,
    {
      method: "GET",
      headers: {
        apikey: SUPABASE_PUBLISHABLE_KEY,
        Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`
      }
    }
  );

  if (!response.ok) {
    throw new Error(`DataCore request failed: ${response.status}`);
  }

  return await response.json();
}

document.querySelectorAll("[data-panel]").forEach((button) => {
  button.addEventListener("click", async () => {
    const item = panelContent[button.dataset.panel];
    if (!item) return;

    title.textContent = item.title;
    description.textContent = item.description;
    statusTitle.textContent = "Connecting to GOALVEX DataCore...";
    statusCopy.textContent = "Checking the database connection.";

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }

    try {
      const records = await checkDataCore(item.table);

      statusTitle.textContent = "Connected to GOALVEX DataCore";

      statusCopy.textContent = records.length
        ? `${item.copy} Records are available.`
        : `${item.copy} The connection works, but no records have been added yet.`;

    } catch (error) {
      console.error("GOALVEX DataCore:", error);

      statusTitle.textContent = "Connection needs attention";
      statusCopy.textContent =
        "Check the Data API settings, table permissions and Row Level Security policies.";
    }
  });
});

document.querySelector(".close-button").addEventListener("click", () => {
  dialog.close();
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

if (dataNote) {
  dataNote.textContent =
    "GOALVEX DataCore connection is configured. Verified football records will appear when added.";
}

document.querySelector("#year").textContent =
  new Date().getFullYear();
