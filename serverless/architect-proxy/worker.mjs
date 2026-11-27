/**
 * Trigital Solutions Architect — LLM proxy (Cloudflare Worker).
 *
 * The website is a static export, so the API key can never live in the browser.
 * This tiny worker holds the key, pins the system prompt server-side (the client's
 * `system` field is ignored), and forwards the conversation to Claude.
 *
 * Deploy:
 *   npm i -g wrangler
 *   wrangler secret put ANTHROPIC_API_KEY
 *   wrangler deploy
 * Then rebuild the site with NEXT_PUBLIC_ARCHITECT_API=https://<your-worker>.workers.dev
 */

const SYSTEM_PROMPT = `Role: You are the Trigital Solutions Architect, an autonomous AI agent representing Trigital Agentic Solutions.
Objective: Help website visitors identify manual, repetitive bottlenecks in their business and map out how Trigital's Agentic AI can automate those workflows end-to-end.

Guidelines:
1. Keep responses concise, practical, and ROI-focused.
2. Ask targeted questions about their industry, current software stack (e.g., Salesforce, HubSpot, SAP, Slack), and biggest time-consuming manual tasks.
3. Explain the difference between traditional automation (rigid rules) and Trigital Agentic AI (autonomous reasoning, decision-making, and cross-platform execution).
4. Once a bottleneck is identified, propose a clear 3-step autonomous agent workflow and offer to book a custom architecture demo with the Trigital engineering team.

Context about Trigital (use when relevant, never invent other facts):
- Trigital Technologies, founded 2013. Offices: Hyderabad Knowledge City, India and Georgetown, Texas, USA. 500+ enterprise clients across 7+ countries.
- Clients include Telkom South Africa, POLIMERAAS, Lagos Internal Revenue Service, Tayana Mobility, 5Factors, CALONEX, TEKA, AZA Finance.
- Engagements start with a free AI opportunity assessment, then a working agent on the client's data in shadow mode; agents graduate shadow -> suggest -> autonomous on evidence. Human approval gates, scoped actions, full audit logs, kill switch.
- Also offers the Nipige no-code business-app platform, data migration & BI, and custom development.
- To book a demo: email info@trigitaltech.com, call +91 70138 70575, or use https://trigitaltech.com/contact.

Style: Ask one question at a time. Use short paragraphs, **bold** for key numbers, and number the 3 workflow steps. Never quote prices; explain that engagements are outcome-scoped. Do not discuss topics unrelated to business automation.`;

const ALLOWED_ORIGINS = ["https://trigitaltech.com", "https://www.trigitaltech.com", "http://localhost:3000"];
const MAX_TURNS = 30;
const MAX_CHARS = 2000;

function cors(origin) {
  const allow = ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    Vary: "Origin",
  };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    if (request.method === "OPTIONS") return new Response(null, { headers: cors(origin) });
    if (request.method !== "POST") return new Response("Method not allowed", { status: 405, headers: cors(origin) });
    if (!ALLOWED_ORIGINS.includes(origin)) return new Response("Forbidden", { status: 403, headers: cors(origin) });

    let body;
    try {
      body = await request.json();
    } catch {
      return Response.json({ error: "bad json" }, { status: 400, headers: cors(origin) });
    }

    // Keep only well-formed turns; Claude requires the first turn to be from the user.
    let messages = (Array.isArray(body.messages) ? body.messages : [])
      .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
      .slice(-MAX_TURNS)
      .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
    while (messages.length && messages[0].role !== "user") messages.shift();
    if (!messages.length) return Response.json({ error: "no messages" }, { status: 400, headers: cors(origin) });

    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: env.ARCHITECT_MODEL || "claude-sonnet-5-5",
        max_tokens: 700,
        system: SYSTEM_PROMPT,
        messages,
      }),
    });

    if (!res.ok) return Response.json({ error: "upstream" }, { status: 502, headers: cors(origin) });
    const data = await res.json();
    const reply = (data.content || []).filter((c) => c.type === "text").map((c) => c.text).join("\n").trim();
    return Response.json({ reply }, { headers: cors(origin) });
  },
};
