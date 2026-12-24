
export function initResumeDownload() {
  const downloadButton = document.getElementById(
    "download-resume"
  );

  const status = document.getElementById(
    "resume-status"
  );

  if (!downloadButton) return;

  downloadButton.addEventListener("click", () => {
    const resumeURL = downloadButton.dataset.resume;

    if (!resumeURL) {
      if (status) {
        status.textContent =
          "Resume file का path अभी सेट नहीं किया गया है।";
      }
      return;
    }

    const link = document.createElement("a");

    link.href = resumeURL;
    link.download = "";

    document.body.appendChild(link);
    link.click();
    link.remove();

    if (status) {
      status.textContent = "Resume download शुरू हो गया है।";
    }
  });
}
