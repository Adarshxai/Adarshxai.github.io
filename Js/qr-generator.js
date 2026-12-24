
/* =========================================
   AdarshXAI - QR Code Generator
   Uses QR Server public API
========================================= */

(() => {
  "use strict";

  document.addEventListener("DOMContentLoaded", initQR);

  function initQR() {
    const input = document.querySelector("#qr-input");
    const generateButton = document.querySelector("#qr-generate");
    const downloadButton = document.querySelector("#qr-download");
    const preview = document.querySelector("#qr-preview");
    const status = document.querySelector("#qr-status");

    if (!input || !generateButton || !preview) return;

    let currentQRUrl = "";

    generateButton.addEventListener("click", generateQR);

    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") generateQR();
    });

    downloadButton?.addEventListener("click", downloadQR);

    function generateQR() {
      const value = input.value.trim();

      if (!value) {
        showStatus("Please enter text or a website URL.");
        input.focus();
        return;
      }

      if (value.length > 1500) {
        showStatus("Please keep your text under 1500 characters.");
        return;
      }

      const params = new URLSearchParams({
        size: "300x300",
        data: value,
        ecc: "M",
        margin: "12"
      });

      currentQRUrl =
        `https://api.qrserver.com/v1/create-qr-code/?${params}`;

      const image = document.createElement("img");

      image.alt = "Generated QR Code";
      image.width = 300;
      image.height = 300;
      image.loading = "lazy";
      image.src = currentQRUrl;

      image.addEventListener("load", () => {
        preview.replaceChildren(image);

        if (downloadButton) {
          downloadButton.hidden = false;
        }

        showStatus("QR Code generated successfully.");
      });

      image.addEventListener("error", () => {
        preview.replaceChildren();
        currentQRUrl = "";
        showStatus("Unable to generate QR. Check your connection.");
      });
    }

    async function downloadQR() {
      if (!currentQRUrl) {
        showStatus("Generate a QR Code first.");
        return;
      }

      try {
        const response = await fetch(currentQRUrl);

        if (!response.ok) {
          throw new Error("Download failed");
        }

        const blob = await response.blob();
        const objectURL = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = objectURL;
        link.download = "adarshxai-qr-code.png";

        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(objectURL);

        showStatus("QR Code download started.");

      } catch (error) {
        console.error(error);
        window.open(currentQRUrl, "_blank", "noopener,noreferrer");
        showStatus("QR opened in a new tab. Save the image from there.");
      }
    }

    function showStatus(message) {
      if (status) status.textContent = message;
    }
  }
})();
