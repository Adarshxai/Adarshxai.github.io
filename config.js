/* Replace YOUR-WORKER-NAME and YOUR-SUBDOMAIN with your deployed Cloudflare Worker URL. */
const WORKER_BASE_URL = "https://adarshxai-ai.YOUR-SUBDOMAIN.workers.dev";

window.ADARSH_CONFIG = {
  AI_ENDPOINT: `${WORKER_BASE_URL}/api/chat`,
  AI_HEALTH_ENDPOINT: `${WORKER_BASE_URL}/api/health`,
  CONTACT_EMAIL: "mishraadarsh0800@gmail.com"
};
