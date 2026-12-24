
let deferredInstallPrompt = null;

const installButton = document.getElementById("install-app");
const installStatus = document.getElementById("install-status");

function showInstallStatus(message) {
  if (installStatus) {
    installStatus.textContent = message;
  }
}

if (installButton) {
  installButton.hidden = true;

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;

    installButton.hidden = false;
    showInstallStatus("आपकी डिवाइस पर ऐप इंस्टॉल किया जा सकता है।");
  });

  installButton.addEventListener("click", async () => {
    if (!deferredInstallPrompt) {
      showInstallStatus(
        "इंस्टॉल विकल्प अभी उपलब्ध नहीं है।"
      );
      return;
    }

    deferredInstallPrompt.prompt();

    const choice = await deferredInstallPrompt.userChoice;

    if (choice.outcome === "accepted") {
      showInstallStatus("इंस्टॉल अनुरोध स्वीकार किया गया।");
    } else {
      showInstallStatus("इंस्टॉलेशन रद्द किया गया।");
    }

    deferredInstallPrompt = null;
    installButton.hidden = true;
  });

  window.addEventListener("appinstalled", () => {
    installButton.hidden = true;
    showInstallStatus("AdarshXAI सफलतापूर्वक इंस्टॉल हो गया!");
    deferredInstallPrompt = null;
  });
}
