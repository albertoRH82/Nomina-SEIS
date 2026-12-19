// Servidor intermedio (Cloudflare Worker) entre la app y Claude.
// Variables secretas que hay que crear en Cloudflare:
//   ANTHROPIC_API_KEY  -> tu clave de console.anthropic.com
//   APP_TOKEN          -> una contraseña inventada por ti (la misma que pegas en la app)
// Variable normal opcional:
//   ALLOWED_ORIGIN     -> https://TU-USUARIO.github.io
const MODELS = { default: "claude-sonnet-5-5", complex: "claude-opus-5-5" };

export default {
  async fetch(req, env) {
    const origin = env.ALLOWED_ORIGIN || "*";
    const cors = {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Headers": "Content-Type, X-App-Token",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
    };
    if (req.method === "OPTIONS") return new Response(null, { headers: cors });
    if (req.method !== "POST") return new Response("ok", { headers: cors });
    if (!env.APP_TOKEN || req.headers.get("X-App-Token") !== env.APP_TOKEN)
      return new Response("no autorizado", { status: 401, headers: cors });
    let body;
    try { body = await req.json(); } catch { return new Response("json", { status: 400, headers: cors }); }
    const content = [];
    for (const im of body.images || []) {
      content.push({ type: "image", source: { type: "base64", media_type: im.type || "image/png", data: im.data } });
    }
    content.push({ type: "text", text: String(body.prompt || "") });
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: MODELS[body.tier] || MODELS.default,
        max_tokens: 8000,
        messages: [{ role: "user", content }],
      }),
    });
    const j = await r.json();
    if (!r.ok) return new Response(JSON.stringify(j), { status: 502, headers: { ...cors, "content-type": "application/json" } });
    const text = (j.content || []).filter(c => c.type === "text").map(c => c.text).join("");
    return new Response(JSON.stringify({ text }), { headers: { ...cors, "content-type": "application/json" } });
  },
};
