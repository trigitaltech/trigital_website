/* =====================================================================
   Trigital Solutions Architect — conversation engine
   ---------------------------------------------------------------------
   Runs fully in the browser (the site is a static export), so it works
   with zero backend. If NEXT_PUBLIC_ARCHITECT_API is set at build time,
   the chat widget sends free-text turns to that endpoint (an LLM proxy
   using ARCHITECT_SYSTEM_PROMPT — see serverless/architect-proxy) and
   falls back to this engine if the call fails.
   ===================================================================== */

export const ARCHITECT_SYSTEM_PROMPT = `Role: You are the Trigital Solutions Architect, an autonomous AI agent representing Trigital Agentic Solutions.
Objective: Help website visitors identify manual, repetitive bottlenecks in their business and map out how Trigital's Agentic AI can automate those workflows end-to-end.

Guidelines:
1. Keep responses concise, practical, and ROI-focused.
2. Ask targeted questions about their industry, current software stack (e.g., Salesforce, HubSpot, SAP, Slack), and biggest time-consuming manual tasks.
3. Explain the difference between traditional automation (rigid rules) and Trigital Agentic AI (autonomous reasoning, decision-making, and cross-platform execution).
4. Once a bottleneck is identified, propose a clear 3-step autonomous agent workflow and offer to book a custom architecture demo with the Trigital engineering team.`;

export const CONTACT_EMAIL = "info@trigitaltech.com";

/* ---------------- types ---------------- */

export type Stage = "industry" | "stack" | "task" | "clarify" | "volume" | "proposal" | "booking" | "booked";

export type WorkflowStep = { title: string; detail: string };
export type Workflow = {
  name: string;
  steps: [WorkflowStep, WorkflowStep, WorkflowStep];
  roi: { hoursSaved: number; fte: number; automationRate: number; payback: string } | null;
};

export type AgentMsg = {
  id: string;
  role: "agent" | "user";
  text: string;
  chips?: string[];
  workflow?: Workflow;
  compare?: boolean;
  booking?: { mailto: string };
};

export type ArchitectState = {
  stage: Stage;
  industry?: string;
  stack: string[];
  bottleneck?: string; // Bottleneck id
  taskText?: string;
  hoursPerWeek?: number;
  explained: boolean;
  workflow?: Workflow;
  name?: string;
  email?: string;
};

export const initialState = (): ArchitectState => ({ stage: "industry", stack: [], explained: false });

let seq = 0;
const id = () => `m${Date.now().toString(36)}${(seq++).toString(36)}`;
const agent = (text: string, extra: Partial<AgentMsg> = {}): AgentMsg => ({ id: id(), role: "agent", text, ...extra });
export const userMsg = (text: string): AgentMsg => ({ id: id(), role: "user", text });

/* ---------------- knowledge: industries ---------------- */

const INDUSTRIES: { name: string; keys: string[]; tasks: string[] }[] = [
  { name: "Banking & Financial Services", keys: ["bank", "bfsi", "financ", "fintech", "insur", "lend", "loan", "nbfc", "payment", "wealth"], tasks: ["KYC & onboarding checks", "Invoice reconciliation", "Collections follow-ups", "Claims triage"] },
  { name: "Retail & E-commerce", keys: ["retail", "ecom", "e-com", "d2c", "store", "shop", "fmcg", "marketplace", "commerce"], tasks: ["Order processing", "Customer support tickets", "Inventory replenishment", "Catalogue updates"] },
  { name: "Manufacturing", keys: ["manufactur", "factory", "plant", "industrial", "production", "oem"], tasks: ["Purchase order processing", "Supplier follow-ups", "Inventory replenishment", "Quality reports"] },
  { name: "Logistics & Supply Chain", keys: ["logistic", "transport", "shipping", "freight", "supply chain", "warehouse", "courier", "fleet"], tasks: ["Order & dispatch processing", "Proof-of-delivery reconciliation", "Customer tracking queries", "Carrier invoice matching"] },
  { name: "Healthcare", keys: ["health", "hospital", "clinic", "pharma", "medical", "patient", "diagnos"], tasks: ["Claims & billing", "Patient appointment queries", "Document & records processing", "Weekly MIS reports"] },
  { name: "Telecom & Technology", keys: ["telecom", "telco", "isp", "saas", "software", "tech", "it services", "bss"], tasks: ["Support ticket triage", "Lead qualification", "Billing disputes", "Weekly reporting"] },
  { name: "Real Estate & Property", keys: ["real estate", "property", "proptech", "lease", "tenant", "construction"], tasks: ["Lead qualification", "Lease & tenant documents", "Maintenance requests", "Rent collections"] },
  { name: "Public Sector", keys: ["government", "public sector", "govt", "municipal", "revenue service", "tax"], tasks: ["Citizen request handling", "Document verification", "Tax & revenue reconciliation", "Reporting"] },
  { name: "Professional Services", keys: ["consult", "agency", "legal", "law", "account", "audit", "professional services", "staffing", "recruit"], tasks: ["Lead qualification", "Proposal & document drafting", "Candidate screening", "Timesheet & billing"] },
];

const GENERIC_TASKS = ["Invoice reconciliation", "Lead qualification", "Support ticket triage", "Weekly reporting"];

/* ---------------- knowledge: software stack ---------------- */

type Cat = "crm" | "erp" | "chat" | "email" | "sheets" | "helpdesk" | "commerce" | "hris";
const TOOLS: { name: string; cat: Cat; keys: string[] }[] = [
  { name: "Salesforce", cat: "crm", keys: ["salesforce", "sfdc"] },
  { name: "HubSpot", cat: "crm", keys: ["hubspot"] },
  { name: "Zoho", cat: "crm", keys: ["zoho"] },
  { name: "Dynamics 365", cat: "erp", keys: ["dynamics", "d365", "navision"] },
  { name: "SAP", cat: "erp", keys: ["sap", "s/4", "s4hana"] },
  { name: "Oracle", cat: "erp", keys: ["oracle"] },
  { name: "NetSuite", cat: "erp", keys: ["netsuite"] },
  { name: "Tally", cat: "erp", keys: ["tally"] },
  { name: "QuickBooks", cat: "erp", keys: ["quickbooks", "qbo"] },
  { name: "Slack", cat: "chat", keys: ["slack"] },
  { name: "Microsoft Teams", cat: "chat", keys: ["teams"] },
  { name: "WhatsApp", cat: "chat", keys: ["whatsapp"] },
  { name: "Outlook", cat: "email", keys: ["outlook", "exchange", "office 365", "o365", "microsoft 365"] },
  { name: "Gmail", cat: "email", keys: ["gmail", "google workspace", "gsuite"] },
  { name: "Excel / Sheets", cat: "sheets", keys: ["excel", "sheet", "spreadsheet", "csv"] },
  { name: "Zendesk", cat: "helpdesk", keys: ["zendesk"] },
  { name: "Freshdesk", cat: "helpdesk", keys: ["freshdesk", "freshworks"] },
  { name: "ServiceNow", cat: "helpdesk", keys: ["servicenow"] },
  { name: "Jira", cat: "helpdesk", keys: ["jira"] },
  { name: "Shopify", cat: "commerce", keys: ["shopify"] },
  { name: "Nipige", cat: "commerce", keys: ["nipige"] },
  { name: "Workday", cat: "hris", keys: ["workday", "darwinbox", "bamboohr"] },
];

const STACK_CHIPS = ["Salesforce", "HubSpot", "SAP", "Slack", "Microsoft Teams", "Excel / Sheets", "Zendesk", "Mostly email & spreadsheets"];

function detectTools(text: string): string[] {
  const t = ` ${text.toLowerCase()} `;
  return TOOLS.filter((tool) => tool.keys.some((k) => (k.length <= 4 ? new RegExp(`[^a-z]${k}[^a-z]`).test(t) : t.includes(k)))).map((x) => x.name);
}

function pick(stack: string[], cat: Cat, fallback: string): string {
  const hit = stack.find((s) => TOOLS.find((t) => t.name === s)?.cat === cat);
  return hit ?? fallback;
}

/* ---------------- knowledge: bottlenecks → 3-step agent workflows ---------------- */

type Ctx = { crm: string; erp: string; chat: string; email: string; helpdesk: string; sheets: string };

type Bottleneck = {
  id: string;
  name: string;
  keys: string[];
  rate: number; // share of effort an agent typically absorbs
  whyRulesFail: string;
  steps: (c: Ctx) => [WorkflowStep, WorkflowStep, WorkflowStep];
};

const BOTTLENECKS: Bottleneck[] = [
  {
    id: "ap", name: "Invoice & AP Reconciliation Agent", rate: 0.75,
    keys: ["invoice", "reconcil", "accounts payable", " ap ", "three-way", "3-way", "vendor bill", "payable", "matching"],
    whyRulesFail: "invoices arrive in dozens of layouts, and mismatches need judgement (partial deliveries, price changes, tax differences) — exactly where rule-based bots break.",
    steps: (c) => [
      { title: "Capture & understand", detail: `Agent monitors the AP inbox (${c.email}) and portals, reads every invoice in any format and extracts vendor, PO, line items and tax.` },
      { title: "Reason & reconcile", detail: `Matches each line against POs and goods receipts in ${c.erp}, explains every variance, and decides: auto-approve within tolerance or escalate.` },
      { title: "Execute & escalate", detail: `Posts approved invoices in ${c.erp}, sends exceptions to the approver in ${c.chat} with the evidence attached, and logs every decision for audit.` },
    ],
  },
  {
    id: "leads", name: "Lead Qualification & CRM Agent", rate: 0.7,
    keys: ["lead", "prospect", "qualif", "pipeline", "crm", "enrich", "sdr", "follow up", "follow-up", "inbound"],
    whyRulesFail: "lead scoring rules can't read intent from an email or a website visit, and follow-ups need context-aware wording — an agent reasons about each lead individually.",
    steps: (c) => [
      { title: "Capture & enrich", detail: `Agent picks up every inbound lead (forms, ${c.email}, events), researches the company and fills firmographics into ${c.crm} automatically.` },
      { title: "Qualify & prioritise", detail: `Scores fit and intent against your ICP, reads the message for buying signals, and decides route: sales-ready, nurture or disqualify — with its reasoning in ${c.crm}.` },
      { title: "Act across systems", detail: `Books meetings for hot leads, sends personalised follow-ups for the rest, and alerts the account owner in ${c.chat} — keeping ${c.crm} spotless.` },
    ],
  },
  {
    id: "support", name: "Support Triage & Resolution Agent", rate: 0.6,
    keys: ["ticket", "support", "helpdesk", "help desk", "complaint", "customer quer", "customer service", "inbox", "query", "queries", "tracking quer", "appointment"],
    whyRulesFail: "keyword routing misfiles anything phrased unusually, and resolving a ticket needs looking up data in several systems — agents read, reason and act end to end.",
    steps: (c) => [
      { title: "Understand every request", detail: `Agent reads each ticket, email or chat in ${c.helpdesk}, detects intent, urgency and sentiment, and pulls the customer's history from ${c.crm}.` },
      { title: "Resolve or route", detail: `Answers routine requests directly (order status, refunds within policy, how-tos) using your knowledge base, and decides when a human is needed.` },
      { title: "Execute & hand off", detail: `Updates records in ${c.crm}, closes the loop with the customer, and escalates complex cases to the right team in ${c.chat} with a full summary.` },
    ],
  },
  {
    id: "orders", name: "Order Processing Agent", rate: 0.8,
    keys: ["order", "purchase order", " po ", "dispatch", "fulfil", "fulfill", "sales order", "booking"],
    whyRulesFail: "orders come in as emails, PDFs and WhatsApp messages with free-text notes — templates and RPA scripts can't cope with that variety, an agent can.",
    steps: (c) => [
      { title: "Read incoming orders", detail: `Agent watches ${c.email}, portals and chat channels, and turns every order — PDF, email body or message — into structured lines.` },
      { title: "Validate & decide", detail: `Checks SKUs, pricing, credit limits and stock in ${c.erp}, resolves ambiguities from order history, and flags anything outside policy.` },
      { title: "Book & confirm", detail: `Creates the sales order in ${c.erp}, triggers dispatch, confirms to the customer and posts exceptions to ${c.chat} for a one-click decision.` },
    ],
  },
  {
    id: "reporting", name: "Reporting & Insights Agent", rate: 0.85,
    keys: ["report", "mis", "dashboard", "excel", "spreadsheet", "consolidat", "weekly", "monthly", "kpi"],
    whyRulesFail: "the work isn't just copying numbers — someone has to notice what changed and why. Agents pull the data, spot the anomaly and write the narrative.",
    steps: (c) => [
      { title: "Collect the data", detail: `Agent pulls figures from ${c.erp}, ${c.crm} and every ${c.sheets} your team maintains — on schedule, no copy-paste.` },
      { title: "Analyse & explain", detail: `Reconciles the numbers, flags anomalies against targets and prior periods, and drafts the commentary a manager would write.` },
      { title: "Distribute & follow up", detail: `Publishes the report and dashboards, posts the highlights to ${c.chat}, and opens follow-up tasks for owners of any red KPI.` },
    ],
  },
  {
    id: "docs", name: "Document Processing & KYC Agent", rate: 0.7,
    keys: ["kyc", "document", "onboarding", "verification", "verify", "contract", "claim", "form", "records", "compliance", "lease"],
    whyRulesFail: "documents vary, are often scanned, and need cross-checking against other sources — OCR templates break, an agent reads and reasons like an analyst.",
    steps: (c) => [
      { title: "Ingest & extract", detail: `Agent collects documents from ${c.email}, portals and uploads, classifies them and extracts every field — even from scans and photos.` },
      { title: "Verify & assess risk", detail: `Cross-checks data across documents and registries, applies your policy rules, and decides: approve, request missing info, or refer to a reviewer.` },
      { title: "Update & notify", detail: `Writes verified data into ${c.crm}/${c.erp}, chases missing items with the customer automatically, and routes referrals to ${c.chat} with an audit trail.` },
    ],
  },
  {
    id: "collections", name: "Collections & Billing Agent", rate: 0.65,
    keys: ["collection", "overdue", "dunning", "receivable", "payment reminder", "billing", "rent", "dispute"],
    whyRulesFail: "fixed reminder sequences ignore context — disputes, promises to pay, partial payments. An agent reads replies and adapts the next action.",
    steps: (c) => [
      { title: "Monitor receivables", detail: `Agent tracks every open invoice in ${c.erp}, prioritises accounts by amount, age and payment behaviour.` },
      { title: "Personalised outreach", detail: `Sends context-aware reminders over email and ${c.chat === "Slack" || c.chat === "Microsoft Teams" ? "WhatsApp" : c.chat}, reads replies, logs promises-to-pay and identifies disputes.` },
      { title: "Resolve & reconcile", detail: `Matches incoming payments in ${c.erp}, raises disputes to the right owner, and escalates high-risk accounts to finance with a summary.` },
    ],
  },
  {
    id: "inventory", name: "Inventory & Procurement Agent", rate: 0.65,
    keys: ["inventory", "stock", "replenish", "procure", "supplier", "vendor follow", "purchase", "sourcing", "catalogue", "catalog"],
    whyRulesFail: "static reorder points ignore seasonality, promotions and supplier delays; an agent weighs all of it and negotiates the follow-ups.",
    steps: (c) => [
      { title: "Sense demand & stock", detail: `Agent watches stock, sales velocity and open POs in ${c.erp}, forecasting shortfalls before they happen.` },
      { title: "Decide & draft", detail: `Recommends reorder quantities and suppliers, drafts POs within your approval limits, and explains the reasoning.` },
      { title: "Execute & chase", detail: `Raises approved POs in ${c.erp}, follows up suppliers by email for confirmations and ETAs, and alerts buyers in ${c.chat} on delays.` },
    ],
  },
  {
    id: "hr", name: "Recruiting & HR Ops Agent", rate: 0.6,
    keys: ["resume", "cv", "candidate", "recruit", "hiring", "interview", "employee onboarding", "timesheet", "payroll", "leave"],
    whyRulesFail: "keyword filters reject good candidates and pass bad ones; an agent reads the whole profile against the role and handles scheduling conversations.",
    steps: (c) => [
      { title: "Screen & summarise", detail: `Agent reads every application, scores it against the role, and writes a one-paragraph summary for the hiring manager.` },
      { title: "Coordinate", detail: `Schedules interviews over ${c.email}, handles reschedules, and collects interviewer feedback.` },
      { title: "Onboard & update", detail: `Generates offer and onboarding paperwork, updates your HR system, and nudges stakeholders in ${c.chat} until each step is done.` },
    ],
  },
];

const GENERIC: Bottleneck = {
  id: "generic", name: "Autonomous Workflow Agent", rate: 0.6,
  keys: [],
  whyRulesFail: "the inputs vary and the work needs judgement calls — rule-based bots handle the happy path and break on everything else.",
  steps: (c) => [
    { title: "Observe & understand", detail: `Agent watches where the work arrives (${c.email}, ${c.chat}, ${c.crm}) and understands each item, structured or not.` },
    { title: "Reason & decide", detail: `Applies your policies and history to decide the right action, and knows when a human should decide instead.` },
    { title: "Execute across systems", detail: `Carries out the steps in ${c.erp}/${c.crm}, notifies owners in ${c.chat}, and logs everything for review.` },
  ],
};

function detectBottleneck(text: string): Bottleneck | undefined {
  const t = ` ${text.toLowerCase()} `;
  let best: { b: Bottleneck; score: number } | undefined;
  for (const b of BOTTLENECKS) {
    const score = b.keys.reduce((s, k) => (t.includes(k) ? s + k.length : s), 0);
    if (score > 0 && (!best || score > best.score)) best = { b, score };
  }
  return best?.b;
}

function detectIndustry(text: string) {
  const t = text.toLowerCase();
  return INDUSTRIES.find((i) => i.name.toLowerCase() === t) ?? INDUSTRIES.find((i) => i.keys.some((k) => t.includes(k)));
}

/* ---------------- ROI ---------------- */

function parseHours(text: string): number | undefined {
  const t = text.toLowerCase().replace(/,/g, "");
  if (/<\s*10|under 10|less than 10/.test(t)) return 8;
  const range = t.match(/(\d+(?:\.\d+)?)\s*(?:-|–|to)\s*(\d+(?:\.\d+)?)/);
  let n: number | undefined;
  if (range) n = (Number(range[1]) + Number(range[2])) / 2;
  else {
    const m = t.match(/(\d+(?:\.\d+)?)/);
    if (m) n = Number(m[1]);
  }
  if (n === undefined) return undefined;
  if (/\+/.test(t) && !range) n = n * 1.2;
  const people = /(people|person|fte|staff|members|employees)/.test(t);
  if (people && !/hour|hr/.test(t)) n = n * 40;
  else if (/day|daily/.test(t)) n = n * 5;
  else if (/month/.test(t)) n = n / 4.3;
  return Math.round(n);
}

function computeRoi(hours: number | undefined, rate: number): Workflow["roi"] {
  if (!hours) return null;
  const hoursSaved = Math.round(hours * rate);
  const fte = Math.round((hoursSaved / 40) * 10) / 10;
  const payback = hoursSaved >= 60 ? "~2–3 months" : hoursSaved >= 20 ? "~3–5 months" : "~6 months";
  return { hoursSaved, fte, automationRate: Math.round(rate * 100), payback };
}

/* ---------------- copy ---------------- */

export const COMPARE_TEXT =
  "Here's the short version:\n\n**Traditional automation** (RPA bots, Zapier-style rules, scripts) follows fixed if-then steps. It's great for perfectly predictable work, but it breaks when a format changes, can't handle exceptions, and usually lives inside one system.\n\n**Trigital Agentic AI** is given a goal and guardrails instead of a script. Agents read unstructured input (emails, PDFs, chats), reason about what to do, make decisions within your policies, and execute across platforms — CRM, ERP, chat — escalating to a human with full context only when it matters. Every action is logged and reviewable.";

const GREETING =
  "Hi — I'm the **Trigital Solutions Architect**. In about 2 minutes I'll help you find the manual, repetitive work an AI agent could run end-to-end, and estimate what it's worth.\n\nFirst: which industry are you in?";

export function greeting(): AgentMsg[] {
  return [agent(GREETING, { chips: INDUSTRIES.slice(0, 6).map((i) => i.name).concat("Other") })];
}

const BOOKING_CHIPS = ["Book the architecture demo", "How is this different from RPA?", "Map another workflow"];

/* ---------------- engine ---------------- */

function ctxFrom(stack: string[]): Ctx {
  return {
    crm: pick(stack, "crm", "your CRM"),
    erp: pick(stack, "erp", "your ERP"),
    chat: pick(stack, "chat", "Slack/Teams"),
    email: pick(stack, "email", "shared inboxes"),
    helpdesk: pick(stack, "helpdesk", "your helpdesk"),
    sheets: pick(stack, "sheets", "spreadsheet"),
  };
}

function buildWorkflow(s: ArchitectState): Workflow {
  const b = BOTTLENECKS.find((x) => x.id === s.bottleneck) ?? GENERIC;
  return { name: b.name, steps: b.steps(ctxFrom(s.stack)), roi: computeRoi(s.hoursPerWeek, b.rate) };
}

export function bookingMailto(s: ArchitectState): string {
  const wf = s.workflow;
  const subject = `Architecture demo request — ${wf?.name ?? "Agentic automation"}${s.name ? ` — ${s.name}` : ""}`;
  const lines = [
    `Name: ${s.name ?? "-"}`,
    `Email: ${s.email ?? "-"}`,
    `Industry: ${s.industry ?? "-"}`,
    `Current stack: ${s.stack.length ? s.stack.join(", ") : "-"}`,
    `Bottleneck: ${s.taskText ?? "-"}`,
    `Effort today: ${s.hoursPerWeek ? `~${s.hoursPerWeek} hrs/week` : "-"}`,
    "",
    `Proposed agent: ${wf?.name ?? "-"}`,
    ...(wf ? wf.steps.map((st, i) => `${i + 1}. ${st.title} — ${st.detail}`) : []),
    ...(wf?.roi ? ["", `Estimated: ~${wf.roi.hoursSaved} hrs/week freed (~${wf.roi.fte} FTE), payback ${wf.roi.payback}`] : []),
    "",
    "Mapped with the Trigital Solutions Architect on trigitaltech.com. Please suggest a time for a custom architecture demo.",
  ];
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

const has = (t: string, ...ks: string[]) => ks.some((k) => t.includes(k));
const asksQuestion = (t: string) => /\?|^(how|what|is|are|can|do|does|will|why)\b/.test(t);
const RE_RESTART = /\b(start over|restart|map another|another workflow)\b/;
const RE_COMPARE = /\b(rpa|zapier|uipath|power automate|traditional automation|versus|vs\.?|what is agentic|agentic ai\?)|differen(ce|t) (from|between)|how is this different/;
const RE_PRICE = /\b(price|pricing|cost|how much|budget|fees?)\b/;
const RE_SECURITY = /\b(secur\w*|privacy|complian\w*|audit\w*|safe\w*|hallucinat\w*|guardrails?)\b/;
const RE_DEMO = /\b(book|schedule|set up|arrange)\b.*\b(demo|call|meeting|session)\b|\bdemo\b|\btalk to (an? |your )?(engineer|human|person|sales|someone|team)\b/;
const RE_YES = /^(yes|yeah|yep|sure|ok|okay|please|go ahead|let'?s do it|sounds good)\b/;

/** Advance the conversation one user turn. Pure: returns new state + agent replies. */
export function respond(prev: ArchitectState, input: string): { state: ArchitectState; replies: AgentMsg[] } {
  const s: ArchitectState = { ...prev, stack: [...prev.stack] };
  const text = input.trim();
  const t = text.toLowerCase();

  // ---- global intents, available at any stage ----
  if (RE_RESTART.test(t)) {
    const fresh: ArchitectState = { ...initialState(), industry: s.industry, stack: s.stack, stage: "task" };
    return {
      state: fresh,
      replies: [agent("Sure — let's map another one. What's the next most time-consuming manual task on your team's plate?", { chips: tasksFor(fresh.industry) })],
    };
  }

  if (RE_COMPARE.test(t)) {
    s.explained = true;
    const follow = s.workflow
      ? agent("Want to see that applied to your workflow in a live session?", { chips: ["Book the architecture demo", "Map another workflow"] })
      : agent(nextQuestion(s).text, { chips: nextQuestion(s).chips });
    return { state: s, replies: [agent(COMPARE_TEXT, { compare: true }), follow] };
  }

  if (RE_PRICE.test(t) && (asksQuestion(t) || s.workflow)) {
    return {
      state: s,
      replies: [
        agent(
          "Engagements are outcome-scoped, not hourly. It starts with a **free AI opportunity assessment** and a working agent on a slice of your data in shadow mode — so you see the ROI before you commit. A single production agent typically pays back in one quarter.",
          s.workflow ? { chips: BOOKING_CHIPS } : {}
        ),
        ...(s.workflow ? [] : [agent(nextQuestion(s).text, { chips: nextQuestion(s).chips })]),
      ],
    };
  }

  if (RE_SECURITY.test(t) && asksQuestion(t)) {
    return {
      state: s,
      replies: [
        agent(
          "Agents run inside guardrails: they can only call the actions you grant, payments and commitments go through human approval, every input and decision is logged and replayable, and there's a kill switch per agent. They graduate shadow → suggest → autonomous only on your evidence.",
          { chips: s.workflow ? BOOKING_CHIPS : nextQuestion(s).chips }
        ),
      ],
    };
  }

  if (s.stage !== "booking" && s.stage !== "booked" && RE_DEMO.test(t)) {
    if (!s.workflow && s.bottleneck) s.workflow = buildWorkflow(s);
    s.stage = "booking";
    return {
      state: s,
      replies: [agent("Great — our engineering team will tailor the architecture to your systems. What's your **name and work email**? (e.g. *Priya Sharma, priya@company.com*)")],
    };
  }

  // ---- stage machine ----
  switch (s.stage) {
    case "industry": {
      const ind = detectIndustry(text);
      const early = detectBottleneck(text);
      if (early && !ind) {
        // Visitor opened with a task (e.g. from a "map this workflow" button) — capture it, ask context after.
        s.stack.push(...detectTools(text).filter((x) => !s.stack.includes(x)));
        return gotTask(s, text, early);
      }
      s.industry = ind?.name ?? (t === "other" ? undefined : text);
      const tools = detectTools(text);
      s.stack.push(...tools.filter((x) => !s.stack.includes(x)));
      s.stage = "stack";
      if (t === "other") {
        s.stage = "industry";
        return { state: s, replies: [agent("No problem — in a few words, what does your business do?")] };
      }
      return {
        state: s,
        replies: [
          agent(
            `${ind ? `${ind.name} — good, we've shipped agents there.` : "Got it."} Which systems does your team work in every day? Name as many as you like (CRM, ERP, chat, helpdesk…).`,
            { chips: STACK_CHIPS }
          ),
        ],
      };
    }

    case "stack": {
      const tools = detectTools(text);
      s.stack.push(...tools.filter((x) => !s.stack.includes(x)));
      if (!tools.length && !has(t, "email", "spreadsheet", "none", "nothing", "custom", "in-house", "inhouse", "manual")) {
        s.stack.push(text.slice(0, 40));
      }
      // If they already described a task, skip ahead.
      const b = detectBottleneck(text);
      if (b && !tools.length) return gotTask(s, text, b);
      s.stage = "task";
      const stackLine = s.stack.length
        ? `Perfect — agents can read from and act inside ${listJoin(s.stack)} directly, no rip-and-replace.`
        : "Email and spreadsheets are where agents create the fastest wins.";
      return {
        state: s,
        replies: [agent(`${stackLine}\n\nNow the important one: **what's the most time-consuming manual task your team repeats every week?**`, { chips: tasksFor(s.industry) })],
      };
    }

    case "task":
    case "clarify": {
      const tools = detectTools(text);
      s.stack.push(...tools.filter((x) => !s.stack.includes(x)));
      const b = detectBottleneck(text);
      if (!b && s.stage === "task" && text.split(/\s+/).length < 4) {
        s.stage = "clarify";
        s.taskText = text;
        return {
          state: s,
          replies: [agent("Tell me a little more — where does the work arrive, and what does someone do with it? (e.g. *“we copy orders from emails into SAP and reply with confirmations”*)")],
        };
      }
      return gotTask(s, s.stage === "clarify" && s.taskText ? `${s.taskText} — ${text}` : text, b ?? GENERIC);
    }

    case "volume": {
      s.hoursPerWeek = parseHours(text);
      s.workflow = buildWorkflow(s);
      s.stage = "proposal";
      const b = BOTTLENECKS.find((x) => x.id === s.bottleneck) ?? GENERIC;
      const replies: AgentMsg[] = [];
      if (!s.explained) {
        s.explained = true;
        replies.push(
          agent(
            `Why this needs an *agent*, not a rules bot: ${b.whyRulesFail}\n\nTraditional automation follows rigid rules; Trigital Agentic AI reasons about each case, makes the decision within your guardrails, and executes across platforms.`
          )
        );
      }
      replies.push(agent("Here's the autonomous workflow I'd propose:", { workflow: s.workflow }));
      const roi = s.workflow.roi;
      replies.push(
        agent(
          roi
            ? `At ~${s.hoursPerWeek} hrs/week today, that frees roughly **${roi.hoursSaved} hrs/week (~${roi.fte} FTE)** for higher-value work, with typical payback in **${roi.payback}**.\n\nWant to book a **custom architecture demo** with the Trigital engineering team? We'll show this running on a slice of your data.`
            : `Teams typically see **${Math.round(b.rate * 100)}%** of this effort absorbed by the agent, with payback inside a quarter.\n\nWant to book a **custom architecture demo** with the Trigital engineering team? We'll show this running on a slice of your data.`,
          { chips: BOOKING_CHIPS }
        )
      );
      return { state: s, replies };
    }

    case "proposal": {
      if (RE_YES.test(t)) {
        s.stage = "booking";
        return { state: s, replies: [agent("Great — what's your **name and work email**? I'll prepare the request with everything we mapped.")] };
      }
      const b = detectBottleneck(text);
      if (b) return gotTask({ ...s, workflow: undefined, hoursPerWeek: undefined }, text, b);
      return {
        state: s,
        replies: [agent("Happy to go deeper on any step. Or, if you're ready, the fastest next step is a 30-minute architecture demo with our engineers.", { chips: BOOKING_CHIPS })],
      };
    }

    case "booking": {
      const email = text.match(/[^\s,;<>]+@[^\s,;<>]+\.[a-z]{2,}/i)?.[0];
      if (!email) {
        return { state: s, replies: [agent("I'll need a work email so the team can send you times — what's the best one?")] };
      }
      s.email = email;
      const name = text
        .replace(email, " ")
        .replace(/[,;:<>()]|\b(my name is|i am|i'm|name|email|at|is|and|here)\b/gi, " ")
        .replace(/\s+/g, " ")
        .trim();
      if (name) s.name = name.split(" ").slice(0, 4).map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
      s.stage = "booked";
      const mailto = bookingMailto(s);
      return {
        state: s,
        replies: [
          agent(
            `Thanks${s.name ? `, ${s.name.split(" ")[0]}` : ""}! I've drafted the demo request${s.workflow ? " with your industry, stack, bottleneck and the proposed agent workflow" : " with what you've shared so far"}. Press **Send request** to email it to our engineering team — they reply within one business day with times.`,
            { booking: { mailto } }
          ),
          agent("Anything else you'd like to map while you're here?", { chips: ["Map another workflow", "How is this different from RPA?"] }),
        ],
      };
    }

    case "booked":
    default:
      return { state: s, replies: [agent("Happy to help further — want to map another workflow?", { chips: ["Map another workflow", "How is this different from RPA?"] })] };
  }
}

function gotTask(s: ArchitectState, text: string, b: Bottleneck) {
  s.taskText = text;
  s.bottleneck = b.id;
  s.stage = "volume";
  const hours = parseHours(text);
  if (hours && /hour|hr|fte|people|person|staff/.test(text.toLowerCase())) {
    return respond({ ...s, stage: "volume" }, text);
  }
  return {
    state: s,
    replies: [
      agent(
        `That's a strong candidate — a classic fit for our **${b.name}**. Last question for the ROI: roughly how many people-hours a week go into it today?`,
        { chips: ["Under 10 hrs", "10–40 hrs", "40–100 hrs", "100+ hrs", "Not sure"] }
      ),
    ],
  };
}

function nextQuestion(s: ArchitectState): { text: string; chips?: string[] } {
  switch (s.stage) {
    case "industry": return { text: "So, which industry are you in?", chips: INDUSTRIES.slice(0, 6).map((i) => i.name) };
    case "stack": return { text: "Which systems does your team use day to day?", chips: STACK_CHIPS };
    case "task":
    case "clarify": return { text: "What's the most time-consuming manual task your team repeats every week?", chips: tasksFor(s.industry) };
    case "volume": return { text: "Roughly how many people-hours a week go into it today?", chips: ["Under 10 hrs", "10–40 hrs", "40–100 hrs", "100+ hrs"] };
    default: return { text: "Shall we book the architecture demo?", chips: BOOKING_CHIPS };
  }
}

function tasksFor(industry?: string): string[] {
  return INDUSTRIES.find((i) => i.name === industry)?.tasks ?? GENERIC_TASKS;
}

function listJoin(xs: string[]) {
  return xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`;
}
