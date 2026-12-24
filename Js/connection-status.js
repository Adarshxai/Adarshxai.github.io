
/* =================================
   ADARSHXAI - CONNECTION STATUS
================================= */

function initConnectionStatus() {
  const indicator = document.getElementById("connection-status");
  const text = document.getElementById("connection-text");

  if (!indicator) return;

  function updateConnection() {
    const online = navigator.onLine;

    indicator.classList.toggle("online", online);
    indicator.classList.toggle("offline", !online);

    indicator.setAttribute("role", "status");
    indicator.setAttribute("aria-live", "polite");

    indicator.setAttribute(
      "aria-label",
      online ? "Internet connected" : "Internet disconnected"
    );

    if (text) {
      text.textContent = online
        ? "Internet Connected"
        : "Internet Disconnected";
    }
  }

  window.addEventListener("online", updateConnection);
  window.addEventListener("offline", updateConnection);

  updateConnection();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initConnectionStatus);
} else {
  initConnectionStatus();
}
