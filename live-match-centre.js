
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
    .gvm-centre { color: #f0f5f0; }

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

    .gvm-team:last-child { text-align: right; }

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

      button.addEventListener("click", () => {
        if (activeTab === id) return;

        activeTab = id;
        loadMatches();
      });

      tabs.appendChild(button);
    });

    panel.appendChild(tabs);

    if (loading) {
      panel.appendChild(
        createElement("div", "gvm-empty", "Loading football matches...")
      );
    } else if (!matches.length) {
      const messages = {
        live: "No live matches are currently available.",
        upcoming: "No upcoming fixtures are currently available.",
        results: "No completed match results are currently available."
      };

      panel.appendChild(
        createElement("div", "gvm-empty", messages[activeTab])
      );
    } else {
      matches.forEach(match => {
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

        const validScore =
          Number.isInteger(match.homeScore) &&
          Number.isInteger(match.awayScore);

        const score = createElement(
          "span",
          "gvm-score",
          validScore
            ? `${match.homeScore} - ${match.awayScore}`
            : "VS"
        );

        let timeText = match.statusCode || "";

        if (match.minute !== null && match.minute !== undefined) {
          timeText = `${match.minute}'`;
        } else if (match.kickoff) {
          timeText = new Date(match.kickoff).toLocaleString();
        }

        const time = createElement(
          "div",
          "gvm-time",
          timeText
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
        "GOALVEX uses connected football data sources. Scores are not invented. Live video requires authorized broadcasters."
      )
    );
  }

  async function loadMatches() {
    if (loading) return;

    const provider = window.GOALVEX_DATA;

    if (!provider || typeof provider.getMatches !== "function") {
      matches = [];
      render();
      return;
    }

    loading = true;
    matches = [];
    render();

    try {
      const data = await provider.getMatches(activeTab);

      matches = Array.isArray(data) ? data : [];

    } catch (error) {
      console.error("GOALVEX match error:", error);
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
      statusCopy.textContent = "Your worldwide football destination.";
    }

    if (records) records.replaceChildren(panel);

    if (!dialog.open) dialog.showModal();

    activeTab = "live";
    loadMatches();

  }, true);

  console.log("GOALVEX Live Match Centre initialized.");

})();
