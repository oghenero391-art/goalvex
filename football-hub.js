
/* =========================================
   GOALVEX FOOTBALL HUB
   Live Football • Highlights • News
========================================= */

(() => {
  "use strict";

  const discoverGrid = document.querySelector(".discover-grid");
  const dialog = document.querySelector("#info-dialog");

  if (!discoverGrid || !dialog) {
    console.error("GOALVEX Football Hub: Required elements missing.");
    return;
  }

  const title = document.querySelector("#dialog-title");
  const description = document.querySelector("#dialog-description");
  const statusTitle = document.querySelector("#dialog-status-title");
  const statusCopy = document.querySelector("#dialog-status-copy");
  const records = document.querySelector("#goalvex-records");

  const features = [
    {
      id: "live",
      icon: "▶",
      tag: "LIVE FOOTBALL",
      name: "Watch Live Football",
      description:
        "Discover live football broadcasts and watch matches inside GOALVEX.",
      status:
        "GOALVEX LIVE",
      message:
        "The live football centre is ready for integration. Licensed broadcasting feeds must be connected before matches can be streamed."
    },
    {
      id: "highlights",
      icon: "▶",
      tag: "MATCH MOMENTS",
      name: "Football Highlights",
      description:
        "Watch goals, assists, saves, match highlights and replays.",
      status:
        "GOALVEX HIGHLIGHTS",
      message:
        "The highlights centre is ready for integration. Verified video sources and publishing permissions are required."
    },
    {
      id: "news",
      icon: "▤",
      tag: "FOOTBALL NEWS",
      name: "Latest Football News",
      description:
        "Follow breaking news, transfer updates and football stories worldwide.",
      status:
        "GOALVEX NEWS",
      message:
        "The football news centre is ready for integration. A verified football news provider will supply current stories."
    }
  ];

  function openFeature(feature) {
    title.textContent = feature.name;
    description.textContent = feature.description;

    statusTitle.textContent = feature.status;
    statusCopy.textContent = feature.message;

    if (records) {
      records.replaceChildren();
    }

    if (typeof dialog.showModal === "function") {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  }

  features.forEach((feature) => {
    const card = document.createElement("article");
    card.className = "feature-card";

    const top = document.createElement("div");
    top.className = "card-top";

    const icon = document.createElement("span");
    icon.className = "card-icon";
    icon.textContent = feature.icon;

    const tag = document.createElement("span");
    tag.className = "card-tag";
    tag.textContent = feature.tag;

    top.append(icon, tag);

    const heading = document.createElement("h3");
    heading.textContent = feature.name;

    const copy = document.createElement("p");
    copy.textContent = feature.description;

    const button = document.createElement("button");
    button.className = "text-button";
    button.type = "button";
    button.textContent = "Explore " + feature.name + " →";

    button.addEventListener("click", () => {
      openFeature(feature);
    });

    card.append(top, heading, copy, button);
    discoverGrid.appendChild(card);
  });

  console.log("GOALVEX Football Hub loaded successfully.");

})();
