
/* =========================================
   AdarshXAI - World Clock
========================================= */

(() => {
  "use strict";

  const cities = [
    { name: "India", zone: "Asia/Kolkata" },
    { name: "London", zone: "Europe/London" },
    { name: "New York", zone: "America/New_York" },
    { name: "Dubai", zone: "Asia/Dubai" },
    { name: "Tokyo", zone: "Asia/Tokyo" },
    { name: "Singapore", zone: "Asia/Singapore" },
    { name: "Sydney", zone: "Australia/Sydney" },
    { name: "Paris", zone: "Europe/Paris" }
  ];

  document.addEventListener("DOMContentLoaded", () => {
    const container = document.querySelector("#world-clock");
    if (!container) return;

    renderClocks(container);
    updateClocks(container);

    setInterval(() => updateClocks(container), 1000);
  });

  function renderClocks(container) {
    container.replaceChildren();

    cities.forEach((city) => {
      const card = document.createElement("article");
      card.className = "world-clock-card";
      card.dataset.zone = city.zone;

      const name = document.createElement("h3");
      name.textContent = city.name;

      const time = document.createElement("p");
      time.className = "world-clock-time";

      const date = document.createElement("small");
      date.className = "world-clock-date";

      card.append(name, time, date);
      container.appendChild(card);
    });
  }

  function updateClocks(container) {
    container.querySelectorAll(".world-clock-card").forEach((card) => {
      const zone = card.dataset.zone;

      try {
        const now = new Date();

        card.querySelector(".world-clock-time").textContent =
          new Intl.DateTimeFormat("en-IN", {
            timeZone: zone,
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true
          }).format(now);

        card.querySelector(".world-clock-date").textContent =
          new Intl.DateTimeFormat("en-IN", {
            timeZone: zone,
            weekday: "short",
            day: "2-digit",
            month: "short",
            year: "numeric"
          }).format(now);

      } catch (error) {
        card.querySelector(".world-clock-time").textContent =
          "Time unavailable";
      }
    });
  }
})();
