
/* =================================
   ADARSHXAI - PERFORMANCE MONITOR
   Browser-only monitoring
================================= */

function initPerformanceMonitor() {
  if (!("performance" in window)) return;

  const metrics = {};

  function saveMetric(name, value) {
    if (!Number.isFinite(value)) return;

    metrics[name] = Math.round(value * 100) / 100;
  }

  function collectNavigationMetrics() {
    const navigation = performance.getEntriesByType("navigation")[0];

    if (!navigation) return;

    saveMetric(
      "DOM Content Loaded (ms)",
      navigation.domContentLoadedEventEnd -
      navigation.startTime
    );

    saveMetric(
      "Page Load Time (ms)",
      navigation.loadEventEnd -
      navigation.startTime
    );

    saveMetric(
      "Response Time (ms)",
      navigation.responseEnd -
      navigation.requestStart
    );

    console.info("AdarshXAI Performance:", { ...metrics });
  }

  function collectPaintMetrics() {
    const paints = performance.getEntriesByType("paint");

    paints.forEach((paint) => {
      saveMetric(
        `${paint.name} (ms)`,
        paint.startTime
      );
    });
  }

  function collectWebVitals() {
    if (!("PerformanceObserver" in window)) return;

    try {
      const observer = new PerformanceObserver((list) => {
        list.getEntries().forEach((entry) => {
          if (entry.entryType === "largest-contentful-paint") {
            saveMetric("LCP (ms)", entry.startTime);
          }

          if (entry.entryType === "layout-shift" && !entry.hadRecentInput) {
            saveMetric(
              "Layout Shift",
              (metrics["Layout Shift"] || 0) + entry.value
            );
          }
        });
      });

      observer.observe({
        type: "largest-contentful-paint",
        buffered: true
      });

      observer.observe({
        type: "layout-shift",
        buffered: true
      });
    } catch (error) {
      console.info("Some performance metrics are unavailable.");
    }
  }

  function startMonitoring() {
    collectPaintMetrics();
    collectNavigationMetrics();
    collectWebVitals();
  }

  if (document.readyState === "complete") {
    startMonitoring();
  } else {
    window.addEventListener("load", startMonitoring, { once: true });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPerformanceMonitor);
} else {
  initPerformanceMonitor();
}
