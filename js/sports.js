"use strict";

(() => {
  const { managerUrl, apiUrl } = window.VVC_SPORTS || {};
  const status = document.getElementById("sportsStatus");
  const manager = document.getElementById("sportsManagerLink");

  if (/^https?:\/\//.test(managerUrl || "")) {
    manager.href = managerUrl;
    manager.hidden = false;
    document.getElementById("sportsManagerNote").hidden = true;
  }

  if (!apiUrl) return;

  const toneOf = (name) => ["val", "bar", "vip", "nav"].find((key) => name.toLowerCase().startsWith(key));

  async function load() {
    try {
      const response = await fetch(`${apiUrl}/public/leaderboard`, { cache: "no-store" });
      if (!response.ok) return; // Results are not published.
      const rows = await response.json();
      const highest = Math.max(0, ...rows.map((row) => row.points));
      for (const row of rows) {
        const card = document.querySelector(`[data-house="${toneOf(row.house)}"]`);
        if (!card) continue;
        card.querySelector(".house-points").textContent = `${row.points} points`;
        card.querySelector(".house-bar i").style.width = highest ? `${(row.points / highest) * 100}%` : "0";
        card.classList.toggle("leading", highest > 0 && row.points === highest);
      }
      status.textContent = `Live house points, updated ${new Date().toLocaleTimeString()}.`;
    } catch {
      status.textContent = "House points cannot be loaded at the moment.";
    }
  }

  load();
  window.setInterval(load, 30000);
})();
