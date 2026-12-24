
export function initPrivacyControls() {
  const privacyButton = document.getElementById("privacy-info");
  const privacyStatus = document.getElementById("privacy-status");

  if (!privacyButton) return;

  privacyButton.addEventListener("click", () => {
    const message = [
      "AdarshXAI Privacy Information",
      "",
      "1. This website is a static portfolio.",
      "2. Notes and preferences may be stored locally.",
      "3. No account or server-side database is used.",
      "4. Weather requests may contact Open-Meteo.",
      "5. QR generation may send entered text to its QR service.",
      "6. Contact links may open your email application.",
      "7. You can clear locally stored website data from browser settings."
    ].join("\n");

    if (privacyStatus) {
      privacyStatus.textContent =
        "Privacy information displayed in a dialog.";
    }

    window.alert(message);
  });
}
