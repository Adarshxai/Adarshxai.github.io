
/* =================================
   ADARSHXAI - DAILY DATE DISPLAY
================================= */

function initDailyDate() {
  const dateElement = document.getElementById("daily-date");
  const dayElement = document.getElementById("daily-day");
  const yearElement = document.getElementById("daily-year");

  if (!dateElement && !dayElement && !yearElement) return;

  function updateDate() {
    const now = new Date();

    if (dateElement) {
      dateElement.textContent = new Intl.DateTimeFormat("en-IN", {
        day: "2-digit",
        month: "long"
      }).format(now);
    }

    if (dayElement) {
      dayElement.textContent = new Intl.DateTimeFormat("en-IN", {
        weekday: "long"
      }).format(now);
    }

    if (yearElement) {
      yearElement.textContent = now.getFullYear();
    }
  }

  updateDate();

  // Refresh at local midnight.
  function scheduleNextUpdate() {
    const now = new Date();
    const nextMidnight = new Date(now);

    nextMidnight.setHours(24, 0, 0, 50);

    setTimeout(() => {
      updateDate();
      scheduleNextUpdate();
    }, nextMidnight.getTime() - now.getTime());
  }

  scheduleNextUpdate();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initDailyDate);
} else {
  initDailyDate();
}
