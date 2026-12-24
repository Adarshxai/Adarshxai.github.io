
export function initStructuredData() {
  const existingSchema = document.getElementById(
    "adarshxai-structured-data"
  );

  if (existingSchema) return;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "AdarshXAI",
    "url": "https://adarshxai.github.io/",
    "description": "Personal portfolio showcasing projects and digital work.",
    "sameAs": []
  };

  const script = document.createElement("script");

  script.id = "adarshxai-structured-data";
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(structuredData);

  document.head.appendChild(script);
}
