
/* ==========================================
   GOALVEX LIVE MATCH CENTRE
   Every Match. Every Goal. Everywhere.
========================================== */

(() => {
  "use strict";

  const trigger = document.querySelector('[data-goalvex="live"]');
  const dialog = document.querySelector("#info-dialog");

  if (!trigger || !dialog) {
    console.error("GOALVEX: Live Match Centre elements not found.");
    return;
  }

  const style = document.createElement("style");

  style.textContent = `
    .gvm-centre {
      color: #f0f5f0;
    }

    .gvm-tabs {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      margin: 24px 0;
    }

    .gvm-tab {
      padding: 12px 17px;
      border: 1px solid #294331;
      border-radius: 30px;
      background: #07100b;
      color: #aab8ad;
      font-weight: 700;
      cursor: pointer;
    }

    .gvm-tab.active {
      background: #75e98c;
      color: #07100b;
      border-color: #75e98c;
    }

    .gvm-match {
      padding: 20px;
      margin-bottom: 13px;
      background: #0a130d;
      border: 1px solid #294331;
      border-radius: 15px;
    }

    .gvm-competition {
      color: #8ee99b;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 2px;
      margin-bottom: 16px;
    }

    .gvm-teams {
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      align-items: center;
      gap: 10px;
      font-weight: 700;
    }

    .gvm-team:last-child {
      text-align: right;
    }

    .gvm-score {
      font-size: 22px;
      white-space: nowrap;
    }

    .gvm-time {
      color: #aab8ad;
      font-size: 13px;
      margin-top: 14px;
    }

    .gvm-empty {
      padding: 25px;
      background: #07100b;
      border: 1px solid #294331;
      border-radius: 15px;
      color: #aab8ad;
      line-height: 1.7;
    }

    .gvm-live-label {
      color: #75e98c;
      font-weight: 800;
    }

    .gvm-refresh {
      display: block;
      width: 100%;
      padding: 15px;
      margin-top: 20px;
      border: 1px solid #75e98c;
      border-radius: 12px;
      background: transparent;
      color: #75e98c;
      font-weight: 700;
      cursor: pointer;
    }

    .gvm-note {
      margin-top: 20px;
      color: #aab8ad;
      font-size: 12px;
      line-height: 1.7;
    }
  `;

  document.head.appendChild(style);

  let activeTab = "live";
  let matches = [];
  let loading = false;

  const panel = document.createElement("div");
  panel.className = "gvm-centre";

  function createElement(tag, className, content) {
    const el = document.createElement(tag);

    if (className) el.className = className;
    if (content !== undefined) el.textContent = content;

    return el;
  }

  function render() {
    panel.replaceChildren();

    const tabs = createElement("div", "gvm-tabs");

    const options = [
      ["live", "🔴 LIVE"],
      ["upcoming", "UPCOMING"],
      ["results", "RESULTS"]
    ];

    options.forEach(([id, label]) => {
      const button = createElement("button", "gvm-tab", label);

      button.type = "button";
      button.classList.toggle("active", activeTab === id);
      button.setAttribute("aria-pressed", String(activeTab === id));

      button.addEventListener("click", () => {
        activeTab = id;
        render();
        loadMatches();
      });

      tabs.appendChild(button);
    });

    panel.appendChild(tabs);

    const filtered = matches.filter(match => {
      const status = String(match.status || "").toLowerCase();

      if (activeTab === "live") {
        return status === "live" || status === "halftime";
      }

      if (activeTab === "upcoming") {
        return status === "scheduled" || status === "upcoming";
      }

      return status === "finished";
    });

    if (loading) {
      panel.appendChild(
        createElement("div", "gvm-empty", "Loading football matches...")
      );
    } else if (!filtered.length) {
      const messages = {
        live: "No live matches are currently available from the connected football data source.",
        upcoming: "No upcoming fixtures are currently available.",
        results: "No completed match results are currently available."
      };

      panel.appendChild(
        createElement("div", "gvm-empty", messages[activeTab])
      );
    } else {
      filtered.forEach(match => {
        const card = createElement("article", "gvm-match");

        const competition = createElement(
          "div",
          "gvm-competition",
          match.competition || "FOOTBALL"
        );

        const teams = createElement("div", "gvm-teams");

        const home = createElement(
          "span",
          "gvm-team",
          match.homeTeam || "Home team"
        );

        const away = createElement(
          "span",
          "gvm-team",
          match.awayTeam || "Away team"
        );

        const score = createElement(
          "span",
          "gvm-score",
          Number.isInteger(match.homeScore) &&
          Number.isInteger(match.awayScore)
            ? `${match.homeScore} - ${match.awayScore}`
            : "VS"
        );

        const time = createElement(
          "div",
          "gvm-time",
          match.minute
            ? `${match.minute}'`
            : match.kickoff
              ? new Date(match.kickoff).toLocaleString()
              : match.status || "Match information"
        );

        teams.append(home, score, away);
        card.append(competition, teams, time);
        panel.appendChild(card);
      });
    }

    const refresh = createElement(
      "button",
      "gvm-refresh",
      "Refresh matches ↻"
    );

    refresh.type = "button";
    refresh.addEventListener("click", loadMatches);

    panel.appendChild(refresh);

    panel.appendChild(
      createElement(
        "p",
        "gvm-note",
        "GOALVEX uses connected football data sources. Scores are not invented. Live video is available only through authorized broadcasters."
      )
    );
  }

  async function loadMatches() {
    if (loading) return;

    const provider = window.GOALVEX_DATA;

    if (!provider || typeof provider.getMatches !== "function") {
      matches = [];
      loading = false;
      render();
      return;
    }

    loading = true;
    render();

    try {
      const data = await provider.getMatches();

      matches = Array.isArray(data) ? data : [];

    } catch (error) {
      console.error("GOALVEX match loading error:", error);
      matches = [];
    } finally {
      loading = false;
      render();
    }
  }

  trigger.addEventListener("click", event => {
    event.preventDefault();
    event.stopImmediatePropagation();

    const title = dialog.querySelector("#dialog-title");
    const description = dialog.querySelector("#dialog-description");
    const statusTitle = dialog.querySelector("#dialog-status-title");
    const statusCopy = dialog.querySelector("#dialog-status-copy");
    const records = dialog.querySelector("#goalvex-records");

    if (title) title.textContent = "Live Match Centre";

    if (description) {
      description.textContent =
        "Follow live football, upcoming fixtures and completed results from around the world.";
    }

    if (statusTitle) {
      statusTitle.textContent = "GOALVEX MATCH CENTRE";
    }

    if (statusCopy) {
      statusCopy.textContent =
        "Your worldwide football destination.";
    }

    if (records) {
      records.replaceChildren(panel);
    }

    if (!dialog.open) {
      dialog.showModal();
    }

    activeTab = "live";
    render();
    loadMatches();

  }, true);

  console.log("GOALVEX Live Match Centre initialized.");

})();
