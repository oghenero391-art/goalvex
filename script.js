const panelContent = {
  fixtures: {
    title: "Fixtures & Results",
    description: "Explore upcoming fixtures, completed matches and match information.",
    status: "Fixture data is not connected yet.",
    copy: "GOALVEX will display schedules and results after a reliable football data source is connected and verified."
  },
  statistics: {
    title: "Statistics",
    description: "Verified club and player performance statistics will be shown here.",
    status: "Statistics data is not connected yet.",
    copy: "Goals, assists, appearances and team performance figures must come from a reliable, verifiable source."
  },
  clubs: {
    title: "Clubs & Players",
    description: "Club profiles, squads and player profiles will be available here.",
    status: "Club and player records are not connected yet.",
    copy: "Profiles will be populated from verified records. No fictional players, clubs or statistics are displayed."
  },
  competitions: {
    title: "Competitions",
    description: "Explore football leagues and tournaments from around the world.",
    status: "Competition data is not connected yet.",
    copy: "Competition names, seasons, tables and standings will be added when verified records are available."
  }
};

const dialog = document.querySelector("#info-dialog");
const title = document.querySelector("#dialog-title");
const description = document.querySelector("#dialog-description");
const statusTitle = document.querySelector("#dialog-status-title");
const statusCopy = document.querySelector("#dialog-status-copy");

document.querySelectorAll("[data-panel]").forEach((button) => {
  button.addEventListener("click", () => {
    const item = panelContent[button.dataset.panel];
    if (!item) return;
    title.textContent = item.title;
    description.textContent = item.description;
    statusTitle.textContent = item.status;
    statusCopy.textContent = item.copy;
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  });
});

document.querySelector(".close-button").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
document.querySelector("#year").textContent = new Date().getFullYear();
