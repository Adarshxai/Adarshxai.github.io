
/* =================================
   ADARSHXAI - FEEDBACK SYSTEM
   Browser LocalStorage Only
================================= */

function initFeedback() {
  const form = document.getElementById("feedback-form");
  const message = document.getElementById("feedback-message");
  const ratingInput = document.getElementById("feedback-rating");
  const status = document.getElementById("feedback-status");

  if (!form || !message || !ratingInput) return;

  const STORAGE_KEY = "adarshxai_feedback";

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const feedbackText = message.value.trim();
    const rating = Number(ratingInput.value);

    if (!feedbackText) {
      if (status) status.textContent = "Please enter your feedback.";
      return;
    }

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      if (status) status.textContent = "Please select a rating from 1 to 5.";
      return;
    }

    let feedbackList = [];

    try {
      feedbackList = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );

      if (!Array.isArray(feedbackList)) {
        feedbackList = [];
      }
    } catch {
      feedbackList = [];
    }

    feedbackList.push({
      id: Date.now(),
      rating,
      message: feedbackText,
      date: new Date().toISOString()
    });

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(feedbackList)
      );

      form.reset();

      if (status) {
        status.textContent = "Thank you! Your feedback is saved on this device.";
      }
    } catch {
      if (status) {
        status.textContent = "Unable to save feedback in this browser.";
      }
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initFeedback);
} else {
  initFeedback();
}
