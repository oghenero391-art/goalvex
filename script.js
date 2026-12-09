(() => {
  "use strict";
  const featureContent = {
    fixtures: {
      title: "Fixtures",
      description: "Upcoming fixtures and competition schedules will be shown here.",
      status: "Fixture data is not connected yet.",
      detail: "Connect a trusted football data source before publishing real match dates, kick-off times or fixture lists."
    },
    statistics: {
      title: "Statistics",
      description: "Verified club and player performance statistics will be shown here.",
      status: "Statistics data is not connected yet.",
      detail: "Goals, assists, appearances and team performance figures must come from a reliable, verifiable source."
    },
    clubs: {
      title: "Clubs & Players",
      description: "Club profiles, squads and player profiles will be available here.",
      status: "Club and player records are not connected yet.",
      detail: "Profiles will be populated from verified records. No fictional players, clubs or statistics are displayed."
    }
  };

  function init() {
    const menu = document.querySelector(".menu-toggle");
    const nav = document.querySelector("#primary-navigation");
    if (menu && nav) {
      menu.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("active");
        menu.setAttribute("aria-expanded", String(isOpen));
        menu.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
      });
      nav.addEventListener("click", event => {
        if (event.target.closest("a")) {
          nav.classList.remove("active");
          menu.setAttribute("aria-expanded", "false");
        }
      });
    }

    const panel = document.querySelector("#feature-panel");
    document.addEventListener("click", event => {
      const card = event.target.closest("[data-feature]");
      if (!card) return;
      const item = featureContent[card.getAttribute("data-feature")];
      if (!item || !panel) return;
      document.querySelector("#panel-title").textContent = item.title;
      document.querySelector("#panel-description").textContent = item.description;
      document.querySelector("#panel-status").textContent = item.status;
      document.querySelector("#panel-detail").textContent = item.detail;
      panel.hidden = false;
      panel.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    document.querySelector("#close-panel")?.addEventListener("click", () => {
      if (panel) panel.hidden = true;
    });
    const year = document.querySelector("#current-year");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
