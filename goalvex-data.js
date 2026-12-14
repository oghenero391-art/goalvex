
/* =========================================
   GOALVEX DATA PROVIDER
   Secure Football Data Connection
========================================= */

(() => {
  "use strict";

  // Render backend URL will be added after deployment.
  const API_BASE_URL =
    "https://88ae68191960dfd0f06df3e208a2d170

  async function getMatches(type = "live") {
    const allowed = ["live", "upcoming", "results"];

    if (!allowed.includes(type)) {
      throw new Error("Invalid match category.");
    }

    const response = await fetch(
      `${API_BASE_URL}/api/matches?type=${type}`
    );

    if (!response.ok) {
      throw new Error("GOALVEX connection failed.");
    }

    const result = await response.json();

    if (!result.success || !Array.isArray(result.matches)) {
      throw new Error("Invalid football data.");
    }

    return result.matches;
  }

  window.GOALVEX_DATA = {
    getMatches
  };

  console.log("GOALVEX Data Provider initialized.");

})();
