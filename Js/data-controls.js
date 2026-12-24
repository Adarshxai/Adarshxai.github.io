
/* =================================
   ADARSHXAI - DATA CONTROLS
   Local browser data only
================================= */

function initDataControls() {
  const exportButton = document.getElementById("export-data");
  const deleteButton = document.getElementById("delete-data");
  const status = document.getElementById("data-status");

  const managedKeys = [
    "adarshxai_notes",
    "adarshxai_feedback",
    "adarshxai_preferences",
    "adarshxai_cookie_preferences",
    "adarshxai_language"
  ];

  // Export website-related local data.
  if (exportButton) {
    exportButton.addEventListener("click", () => {
      const exportedData = {};

      managedKeys.forEach((key) => {
        const value = localStorage.getItem(key);

        if (value !== null) {
          exportedData[key] = value;
        }
      });

      const file = new Blob(
        [JSON.stringify(exportedData, null, 2)],
        { type: "application/json" }
      );

      const url = URL.createObjectURL(file);
      const link = document.createElement("a");

      link.href = url;
      link.download = "adarshxai-my-data.json";

      document.body.appendChild(link);
      link.click();
      link.remove();

      URL.revokeObjectURL(url);

      if (status) {
        status.textContent = "Your local data export has started.";
      }
    });
  }

  // Delete managed local data.
  if (deleteButton) {
    deleteButton.addEventListener("click", () => {
      const confirmed = window.confirm(
        "Delete all AdarshXAI data stored in this browser? This cannot be undone."
      );

      if (!confirmed) return;

      managedKeys.forEach((key) => {
        localStorage.removeItem(key);
      });

      if (status) {
        status.textContent = "AdarshXAI local data has been deleted.";
      }
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initDataControls);
} else {
  initDataControls();
}
