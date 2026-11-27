import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "../../components/JsonLd";
import ArchitectTrigger from "../../components/ArchitectTrigger";
import { CASE_STUDIES, CLIENTS, COMPANY_STATS } from "../../lib/customers";

export const metadata: Metadata = {
  title: "Customers & Case Studies | Trigital Agentic Solutions",
  description:
    "Telkom South Africa, POLIMERAAS, Lagos Internal Revenue Service and 500+ enterprises across India, Africa and the Americas trust Trigital to ship.",
  alternates: { canonical: "/customers" },
  openGraph: {
    title: "Customers & Case Studies | Trigital Agentic Solutions",
    description: "How enterprises across India, Africa and the Americas ship faster with Trigital.",
    url: "/customers",
  },
};

export default function CustomersPage() {
  return (
    <>
      <JsonLd path="/customers" type="CollectionPage" name="Customers & Case Studies" description="Enterprises across India, Africa and the Americas that ship with Trigital." />
      <section className="page-hero" aria-labelledby="ph-heading">
        <div className="hero-glow" aria-hidden="true"></div>
        <div className="container page-hero-inner">
          <p className="breadcrumbs reveal"><Link href="/">Home</Link><span>/</span>Customers</p>
          <p className="eyebrow reveal"><span className="dot"></span>Customers</p>
          <h1 id="ph-heading" className="reveal">13 years. 7+ countries.<br /><span className="grad-text">Measured by what shipped.</span></h1>
          <p className="lead reveal">From a telecom app spanning 38 African nations to a 150-store farm-to-home retail chain, these are the teams that trusted Trigital with work that had to go live.</p>
        </div>
      </section>

      <section className="section section-tint" aria-label="Company statistics">
        <div className="container stat-band reveal">
          {COMPANY_STATS.map((s) => (
            <div key={s.label}>
              <strong data-count={s.value} data-suffix={s.suffix}>{s.value.toLocaleString("en-US")}{s.suffix}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section section-dark" aria-labelledby="cases-heading">
        <div className="container">
          <div className="section-head reveal">
            <p className="eyebrow"><span className="dot"></span>Case Studies</p>
            <h2 id="cases-heading">Outcomes, <span className="grad-text-warm">not adjectives</span></h2>
          </div>
          <div className="case-grid">
            {CASE_STUDIES.map((c) => (
              <article key={c.company} className="case-card reveal">
                <span className="case-meta"><img src={`/assets/flags/${c.flag}.svg`} alt="" width={20} height={14} loading="lazy" />{c.country} · {c.industry}</span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <div className="case-kpis">{c.kpis.map((k) => <span key={k}>{k}</span>)}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="clients-heading">
        <div className="container">
          <div className="section-head reveal">
            <p className="eyebrow"><span className="dot"></span>Our Clients</p>
            <h2 id="clients-heading">Telecom, fintech, retail, <span className="grad-text">government &amp; more</span></h2>
          </div>
          <div className="client-grid">
            {CLIENTS.map((c) => (
              <article key={c.company} className="client-card reveal">
                <div className="client-logo">
                  {c.logo ? <img src={c.logo} alt={`${c.company} logo`} loading="lazy" width={130} height={46} /> : <span className="client-mono">{c.company}</span>}
                </div>
                <h3>{c.company}</h3>
                <div className="client-tags"><span>{c.industry}</span><span>{c.country}</span></div>
                <p>{c.description}</p>
                <p><strong>Result:</strong> {c.result}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint" aria-label="Call to action">
        <div className="container">
          <article className="cta-strip reveal">
            <div>
              <h2>Your workflow could be the next case study.</h2>
              <p>Map it with our Solutions Architect — a 3-step agent design and ROI estimate in two minutes.</p>
            </div>
            <ArchitectTrigger>Map my automation</ArchitectTrigger>
          </article>
        </div>
      </section>
    </>
  );
}
