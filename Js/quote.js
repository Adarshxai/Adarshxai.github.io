
/* =================================
   ADARSHXAI - QUOTE GENERATOR
================================= */

const quotes = [
  {
    text: "Great things are done by a series of small things brought together.",
    author: "Vincent van Gogh"
  },
  {
    text: "The secret of getting ahead is getting started.",
    author: "Mark Twain"
  },
  {
    text: "It always seems impossible until it's done.",
    author: "Nelson Mandela"
  },
  {
    text: "Simplicity is the ultimate sophistication.",
    author: "Leonardo da Vinci"
  },
  {
    text: "Success is the sum of small efforts repeated day in and day out.",
    author: "Robert Collier"
  },
  {
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt"
  },
  {
    text: "Well done is better than well said.",
    author: "Benjamin Franklin"
  },
  {
    text: "Dream big and dare to fail.",
    author: "Norman Vaughan"
  }
];

function initQuoteGenerator() {
  const quoteText = document.getElementById("quote-text");
  const quoteAuthor = document.getElementById("quote-author");
  const quoteButton = document.getElementById("new-quote");
  const copyButton = document.getElementById("copy-quote");

  if (!quoteText || !quoteButton) return;

  let currentQuote = null;

  function showRandomQuote() {
    let nextQuote;

    do {
      nextQuote = quotes[Math.floor(Math.random() * quotes.length)];
    } while (quotes.length > 1 && nextQuote === currentQuote);

    currentQuote = nextQuote;
    quoteText.textContent = `"${nextQuote.text}"`;

    if (quoteAuthor) {
      quoteAuthor.textContent = `— ${nextQuote.author}`;
    }
  }

  quoteButton.addEventListener("click", showRandomQuote);

  if (copyButton) {
    copyButton.addEventListener("click", async () => {
      if (!currentQuote) return;

      const text = `"${currentQuote.text}" — ${currentQuote.author}`;

      try {
        await navigator.clipboard.writeText(text);
        copyButton.textContent = "Copied!";
        setTimeout(() => {
          copyButton.textContent = "Copy Quote";
        }, 1500);
      } catch {
        copyButton.textContent = "Copy unavailable";
      }
    });
  }

  showRandomQuote();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initQuoteGenerator);
} else {
  initQuoteGenerator();
}
