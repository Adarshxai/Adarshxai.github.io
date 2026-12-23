const MODEL = "@cf/meta/llama-3.2-1b-instruct";
const MAX_BODY_BYTES = 16_000;
const MAX_MESSAGES = 10;
const MAX_MESSAGE_CHARS = 2_000;
const MAX_OUTPUT_TOKENS = 500;

const SYSTEM_INSTRUCTIONS = `You are Adarsh AI, the helpful assistant on the Adarshxai personal portfolio website. Be friendly, concise, and honest. You may answer general questions and explain the portfolio. The site owner is described on the site as Vashu Ji / Adarshxai. The portfolio includes a project called Vasu's Music and mentions an interest in chess. Do not invent personal details, skills, achievements, projects, or contact information. If asked for private information or credentials, say you do not have access to them. If asked about current facts you cannot verify, be transparent. Reply in the language used by the visitor when practical.`;

function responseJson(data, status, origin, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...(origin ? { "Access-Control-Allow-Origin": origin, Vary: "Origin" } : {}),
      ...extraHeaders,
    },
  });
}

function getAllowedOrigin(request, env) {
  const origin = request.headers.get("Origin") || "";
  const allowed = (env.ALLOWED_ORIGINS || "https://adarshxai.github.io")
    .split(",").map((item) => item.trim()).filter(Boolean);
  return allowed.includes(origin) ? origin : null;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = getAllowedOrigin(request, env);

    if (url.pathname === "/health" && request.method === "GET") {
      if (request.headers.get("Origin") && !origin) return new Response("Origin not allowed", { status: 403 });
      return responseJson({ ok: true, service: "Adarsh AI", provider: "Cloudflare Workers AI", configured: Boolean(env.AI) }, 200, origin);
    }

    if (!origin) return new Response("Origin not allowed", { status: 403 });
    const cors = {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "86400",
      "Vary": "Origin",
    };

    if (url.pathname !== "/api/chat") return new Response("Not found", { status: 404, headers: cors });
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method !== "POST") return new Response("Method not allowed", { status: 405, headers: { ...cors, Allow: "POST, OPTIONS" } });
    if (!request.headers.get("content-type")?.toLowerCase().includes("application/json")) {
      return responseJson({ error: "Content-Type must be application/json." }, 415, origin);
    }
    const contentLength = Number(request.headers.get("content-length") || 0);
    if (contentLength > MAX_BODY_BYTES) return responseJson({ error: "Request is too large." }, 413, origin);
    if (!env.AI || typeof env.AI.run !== "function") {
      return responseJson({ error: "Cloudflare AI is not bound to this Worker yet. Add the Workers AI binding named AI." }, 503, origin);
    }

    let payload;
    try {
      const raw = await request.text();
      if (new TextEncoder().encode(raw).byteLength > MAX_BODY_BYTES) return responseJson({ error: "Request is too large." }, 413, origin);
      payload = JSON.parse(raw);
    } catch {
      return responseJson({ error: "Invalid JSON request." }, 400, origin);
    }

    if (!payload || !Array.isArray(payload.messages) || payload.messages.length < 1 || payload.messages.length > MAX_MESSAGES) {
      return responseJson({ error: `Send between 1 and ${MAX_MESSAGES} messages.` }, 400, origin);
    }

    const messages = [{ role: "system", content: SYSTEM_INSTRUCTIONS }];
    for (const item of payload.messages) {
      if (!item || !["user", "assistant"].includes(item.role) || typeof item.content !== "string") {
        return responseJson({ error: "Each message must have a user/assistant role and text content." }, 400, origin);
      }
      const content = item.content.trim();
      if (!content || content.length > MAX_MESSAGE_CHARS) {
        return responseJson({ error: `Each message must be 1–${MAX_MESSAGE_CHARS} characters.` }, 400, origin);
      }
      messages.push({ role: item.role, content });
    }

    try {
      const result = await env.AI.run(MODEL, {
        messages,
        max_tokens: MAX_OUTPUT_TOKENS,
        temperature: 0.6,
      });
      const reply = typeof result?.response === "string" ? result.response.trim() : "";
      if (!reply) return responseJson({ error: "The AI returned an empty response. Please try again." }, 502, origin);
      return responseJson({ reply, model: MODEL }, 200, origin);
    } catch (error) {
      // Avoid returning internal provider details to public visitors.
      const message = String(error?.message || "").toLowerCase();
      if (message.includes("limit") || message.includes("quota") || message.includes("rate")) {
        return responseJson({ error: "The free AI usage limit may have been reached. Please try again after the daily quota resets." }, 429, origin);
      }
      return responseJson({ error: "Cloudflare AI could not complete this request. Please try again later." }, 502, origin);
    }
  },
};
