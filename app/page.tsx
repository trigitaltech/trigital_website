import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "../components/JsonLd";
import ArchitectTrigger from "../components/ArchitectTrigger";
import { CASE_STUDIES, CLIENTS } from "../lib/customers";

export const metadata: Metadata = {
  title: "Trigital Agentic Solutions: AI Agents That Automate Workflows End-to-End",
  description:
    "Trigital builds autonomous AI agents that read, decide and act across Salesforce, SAP, HubSpot, Slack and your stack — plus the Nipige Platform for no-code business apps. Since 2013.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Trigital Agentic Solutions: AI Agents That Automate Workflows End-to-End",
    description: "Autonomous AI agents that reason, decide and execute across your systems — governed, measurable and live in weeks.",
    url: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd path="/" name="Trigital Agentic Solutions" description="Autonomous AI agents that automate enterprise workflows end-to-end, plus the Nipige Platform for business apps." />

      {/* HERO */}
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero-glow" aria-hidden="true"></div>
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow reveal"><span className="dot"></span>Trigital Agentic Solutions · Since 2013</p>
            <h1 id="hero-heading" className="reveal">Your busywork,<br /><span className="grad-text">run by AI agents.</span></h1>
            <p className="lead reveal">Trigital builds autonomous agents that <strong>read, decide and act</strong> across Salesforce, SAP, HubSpot, Slack and the rest of your stack — taking repetitive workflows off your team end-to-end, with guardrails your compliance team will sign off.</p>
            <div className="hero-actions reveal">
              <ArchitectTrigger>Map my automation — 2 min</ArchitectTrigger>
              <Link href="/contact" className="btn btn-ghost btn-lg">Book a Demo</Link>
            </div>
            <ul className="hero-proof reveal" aria-label="Key facts">
              <li><strong data-count="13" data-suffix="+">13+</strong><span>Years delivering</span></li>
              <li><strong data-count="500" data-suffix="+">500+</strong><span>Enterprise clients</span></li>
              <li><strong data-count="7" data-suffix="+">7+</strong><span>Countries served</span></li>
            </ul>
          </div>
          <div className="hero-visual reveal" aria-hidden="true">
            <div className="hero-card hero-card-main">
              <div className="hc-head">
                <img src="/assets/logo-symbol.svg" alt="" width={28} height={28} />
                <span>AP Reconciliation Agent</span>
                <em className="hc-badge">Live</em>
              </div>
              <ul className="hc-log">
                <li><b className="k-read">Read</b><span>47 invoices from the AP inbox — PDFs, scans, emails</span></li>
                <li><b className="k-think">Reason</b><span>PO-8812 price variance 2.1% → within policy, approve</span></li>
                <li><b className="k-act">Act</b><span>44 invoices posted to SAP with match evidence</span></li>
                <li><b className="k-ask">Escalate</b><span>3 exceptions sent to Finance in Slack, with context</span></li>
              </ul>
              <div className="hc-foot"><span className="ok">✓ Every action logged</span><span>Human approval on payments</span></div>
            </div>
            <div className="hero-card hero-card-float a">
              <strong>126 hrs freed</strong><span>this week, across 3 agents</span>
            </div>
            <div className="hero-card hero-card-float b">
              <strong>Cross-platform</strong><span>Outlook → SAP → Slack</span>
            </div>
          </div>
        </div>
      </section>

      {/* CLIENT LOGOS */}
      <section className="logo-band" aria-label="Clients">
        <div className="container">
          <p>Trusted by enterprises across India, Africa &amp; the Americas</p>
          <ul className="logo-row">
            {CLIENTS.filter((c) => c.logo).map((c) => (
              <li key={c.company}><img src={c.logo} alt={c.company} loading="lazy" width={110} height={34} /></li>
            ))}
          </ul>
        </div>
      </section>

      {/* TRADITIONAL VS AGENTIC */}
      <section className="section" aria-labelledby="compare-heading">
        <div className="container">
          <div className="section-head reveal">
            <p className="eyebrow"><span className="dot"></span>Why Agentic</p>
            <h2 id="compare-heading">Rules automate steps. <span className="grad-text">Agents automate outcomes.</span></h2>
            <p className="section-sub">Most automation stalls on the messy 30% — odd formats, exceptions, judgement calls. That&apos;s exactly the work Trigital agents are built for.</p>
          </div>
          <div className="compare-grid">
            <article className="compare-card old reveal">
              <span className="compare-kicker">Traditional automation · RPA, scripts, rule engines</span>
              <h3>Follows a rigid script</h3>
              <ul>
                <li><strong>Breaks on change</strong> — a new invoice layout or field order stops the bot.</li>
                <li><strong>Can&apos;t handle exceptions</strong> — anything off the happy path lands back on a person.</li>
                <li><strong>Structured input only</strong> — emails, PDFs and chats need manual re-keying first.</li>
                <li><strong>One system at a time</strong> — handoffs between CRM, ERP and chat stay manual.</li>
              </ul>
            </article>
            <article className="compare-card new reveal">
              <span className="compare-kicker">Trigital Agentic AI</span>
              <h3>Reasons toward a goal</h3>
              <ul>
                <li><strong>Autonomous reasoning</strong> — understands each case the way an analyst would.</li>
                <li><strong>Decision-making within policy</strong> — approves, rejects or escalates, and explains why.</li>
                <li><strong>Reads anything</strong> — emails, scans, chats and free-text notes, in any format.</li>
                <li><strong>Cross-platform execution</strong> — acts in Salesforce, SAP, HubSpot, Slack and more in one flow.</li>
              </ul>
            </article>
          </div>
          <div className="compare-foot reveal">
            <ArchitectTrigger>Find my first agent</ArchitectTrigger>
            <Link href="/ai-agents" className="btn btn-outline btn-lg">How our agents work</Link>
          </div>
        </div>
      </section>

      {/* AGENT LOOP */}
      <section className="section section-dark" aria-labelledby="loop-heading">
        <div className="container">
          <div className="section-head reveal">
            <p className="eyebrow"><span className="dot"></span>The Trigital Agent Loop</p>
            <h2 id="loop-heading">Every workflow, <span className="grad-text-warm">three autonomous steps</span></h2>
            <p className="section-sub">Whether it&apos;s invoices, leads, tickets or orders, each agent we ship runs the same governed loop — so you can trust it on day one and scale it on day ninety.</p>
          </div>
          <div className="loop-grid">
            <article className="loop-step reveal">
              <h3>Observe &amp; understand</h3>
              <p>The agent watches where work arrives — inboxes, portals, CRM queues, chat — and turns each item into structured, verified data.</p>
              <em>Email · PDF · Chat · API</em>
            </article>
            <article className="loop-step reveal">
              <h3>Reason &amp; decide</h3>
              <p>It applies your policies, history and data to choose the right action — and knows when a human should make the call instead.</p>
              <em>Policies · Context · Guardrails</em>
            </article>
            <article className="loop-step reveal">
              <h3>Execute &amp; escalate</h3>
              <p>It completes the work across your systems, notifies owners, and routes exceptions with full context. Every action is logged.</p>
              <em>Salesforce · SAP · HubSpot · Slack</em>
            </article>
          </div>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="section" aria-labelledby="what-heading">
        <div className="container">
          <div className="section-head reveal">
            <p className="eyebrow"><span className="dot"></span>What We Do</p>
            <h2 id="what-heading">Agents, platform, data. <span className="grad-text">One accountable partner.</span></h2>
            <p className="section-sub">Senior consultants own the outcome, AI agents do the repetitive work, and the Nipige Platform keeps your teams in control after launch.</p>
          </div>
          <div className="model-grid">
            <article className="model-card reveal featured">
              <span className="model-tag">Agentic AI</span>
              <h3>Autonomous Workflow Agents</h3>
              <p>Agents that quote, reconcile, triage, chase and report inside your real systems — governed, observable and measured like employees.</p>
              <ul>
                <li>Finance, sales, support &amp; ops agents</li>
                <li>RAG on your enterprise knowledge</li>
                <li>Human-in-the-loop approval gates</li>
              </ul>
              <Link href="/ai-agents" className="btn btn-primary">Explore Agentic AI</Link>
            </article>
            <article className="model-card reveal">
              <span className="model-tag">Platform</span>
              <h3>Business Apps on Nipige</h3>
              <p>Commerce storefronts, partner portals, field ops, approvals — any business front, composed on Nipige and live in weeks. Agent-native by design.</p>
              <ul>
                <li>Commerce &amp; catalogue engine</li>
                <li>Workflow &amp; approvals studio</li>
                <li>Enterprise governance built in</li>
              </ul>
              <Link href="/platform" className="btn btn-outline">Explore Nipige</Link>
            </article>
            <article className="model-card reveal">
              <span className="model-tag">Data</span>
              <h3>Data Migration &amp; BI</h3>
              <p>Agents are only as good as their data. We move you off legacy systems without losing a record, then turn it into decision-grade dashboards.</p>
              <ul>
                <li>Zero-loss migration playbook</li>
                <li>Warehouse &amp; pipeline build</li>
                <li>Self-serve BI for every team</li>
              </ul>
              <Link href="/data-bi" className="btn btn-outline">See Data &amp; BI</Link>
            </article>
          </div>
          <div style={{ marginTop: "1.4rem" }} className="reveal">
            <article className="cta-strip">
              <div>
                <h2>Need something none of the boxes fit?</h2>
                <p>Custom development, cloud and integration services — engineered with the same transparency.</p>
              </div>
              <Link href="/custom-development" className="btn btn-primary btn-lg">Our Custom Dev Approach</Link>
            </article>
          </div>
        </div>
      </section>

      {/* INTEGRATIONS */}
      <section className="section section-tint" aria-labelledby="stack-heading">
        <div className="container">
          <div className="section-head reveal">
            <p className="eyebrow"><span className="dot"></span>Works With Your Stack</p>
            <h2 id="stack-heading">No rip-and-replace. <span className="grad-text">Agents plug into what you run.</span></h2>
          </div>
          <div className="stack-row reveal">
            <span>Salesforce</span><span>HubSpot</span><span>SAP</span><span>Oracle</span><span>Dynamics 365</span><span>NetSuite</span>
            <span>Zoho</span><span>Tally</span><span>Slack</span><span>Microsoft Teams</span><span>WhatsApp</span><span>Outlook &amp; Gmail</span>
            <span>Zendesk</span><span>ServiceNow</span><span>Jira</span><span>Shopify</span><span>Excel &amp; Sheets</span><span>Nipige</span>
          </div>
          <div className="partner-row reveal" aria-label="Cloud partners">
            <div><img src="/assets/partners/aws.svg" alt="" width={40} height={26} loading="lazy" />AWS</div>
            <div><img src="/assets/partners/azure.svg" alt="" width={26} height={26} loading="lazy" />Microsoft Azure</div>
            <div><img src="/assets/partners/google-cloud.svg" alt="" width={30} height={26} loading="lazy" />Google Cloud</div>
          </div>
        </div>
      </section>

      {/* APPROACH TEASER */}
      <section className="section" aria-labelledby="approach-heading">
        <div className="container">
          <div className="section-head reveal">
            <p className="eyebrow"><span className="dot"></span>Why Teams Check Our Work</p>
            <h2 id="approach-heading">We show ROI <span className="grad-text">before you sign.</span></h2>
            <p className="section-sub">No slideware. Every engagement starts with a working agent on a slice of your data, running in shadow mode next to your team.</p>
          </div>
          <ol className="approach-list reveal">
            <li><div><h3>Free AI opportunity assessment</h3><p>We score your workflows for agent-fit (volume × judgement × data readiness) and pick the one with provable ROI.</p></div></li>
            <li><div><h3>Working agent in shadow mode</h3><p>Within weeks, the agent runs on your real data alongside your team. You compare its output to reality before trusting it.</p></div></li>
            <li><div><h3>Graduate on evidence</h3><p>Accuracy, cost-per-task and escalation rates reviewed together. Autonomy is earned — shadow → suggest → autonomous.</p></div></li>
            <li><div><h3>Outcome-scoped contracts</h3><p>We commit to shipped capabilities with acceptance criteria — not hours on a timesheet. Your environment, your access, from day one.</p></div></li>
          </ol>
        </div>
      </section>

      {/* CASE STUDIES */}
      <section className="section section-dark" aria-labelledby="results-heading">
        <div className="container">
          <div className="section-head reveal">
            <p className="eyebrow"><span className="dot"></span>Client Outcomes</p>
            <h2 id="results-heading">Leaders measure us <span className="grad-text-warm">by what shipped</span></h2>
          </div>
          <div className="case-grid">
            {CASE_STUDIES.map((c) => (
              <article key={c.company} className="case-card reveal">
                <span className="case-meta"><img src={`/assets/flags/${c.flag}.svg`} alt="" width={20} height={14} loading="lazy" />{c.company} · {c.industry}</span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <div className="case-kpis">{c.kpis.map((k) => <span key={k}>{k}</span>)}</div>
              </article>
            ))}
          </div>
          <div className="hero-actions center reveal">
            <Link href="/customers" className="btn btn-ghost-dark btn-lg">See all customers</Link>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="cta-final" aria-labelledby="cta-heading">
        <div className="cta-glow" aria-hidden="true"></div>
        <div className="container cta-inner">
          <img src="/assets/logo-symbol.svg" alt="" width={56} height={56} className="reveal" />
          <h2 id="cta-heading" className="reveal">Which workflow should <span className="grad-text-warm">your first agent run?</span></h2>
          <p className="reveal">Tell our Solutions Architect about your stack and your most repetitive task. You&apos;ll get a 3-step agent workflow and an ROI estimate in about two minutes.</p>
          <div className="hero-actions center reveal">
            <ArchitectTrigger>Talk to the Solutions Architect</ArchitectTrigger>
            <Link href="/contact" className="btn btn-ghost-dark btn-lg">Book a Demo</Link>
          </div>
        </div>
      </section>
    </>
  );
}
