
export function initSiteStatus() {
  const statusElement = document.getElementById("site-status");
  const statusText = document.getElementById("site-status-text");

  if (!statusElement) return;

  function updateStatus() {
    const isOnline = navigator.onLine;

    statusElement.classList.toggle("is-online", isOnline);
    statusElement.classList.toggle("is-offline", !isOnline);

    statusElement.setAttribute(
      "aria-label",
      isOnline ? "Website connection available" : "You are offline"
    );

    if (statusText) {
      statusText.textContent = isOnline
        ? "Online"
        : "Offline";
    }
  }

  window.addEventListener("online", updateStatus);
  window.addEventListener("offline", updateStatus);

  updateStatus();
}
