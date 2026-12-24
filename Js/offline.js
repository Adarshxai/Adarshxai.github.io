
/* =================================
   ADARSHXAI - OFFLINE EXPERIENCE
================================= */

function initOfflineExperience() {
  const banner = document.getElementById("offline-banner");
  const message = document.getElementById("offline-message");

  if (!banner) return;

  function updateStatus() {
    const online = navigator.onLine;

    banner.hidden = online;
    banner.classList.toggle("is-offline", !online);

    if (message) {
      message.textContent = online
        ? ""
        : "You are offline. Some features may not be available.";
    }
  }

  window.addEventListener("online", updateStatus);
  window.addEventListener("offline", updateStatus);

  updateStatus();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initOfflineExperience);
} else {
  initOfflineExperience();
}
