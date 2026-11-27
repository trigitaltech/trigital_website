import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "../../components/ContactForm";
import ArchitectTrigger from "../../components/ArchitectTrigger";
import JsonLd, { type Faq } from "../../components/JsonLd";

export const metadata: Metadata = {
  title: "Contact — Book a Demo | Trigital Technologies",
  description:
    "Book a custom architecture demo, map your automation with our AI Solutions Architect, or talk to Trigital. Offices in Hyderabad, India and Texas, USA.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact — Book a Demo | Trigital Technologies",
    description: "Book a demo, request a free working blueprint, or talk to Trigital's consulting team.",
    url: "/contact",
  },
};

const FAQS: Faq[] = [
  {
    question: "How quickly will Trigital reply to my message?",
    answer: "We reply within one business day. A consultant reads your note and responds with questions worth answering, rather than a generic sales sequence.",
  },
  {
    question: "What is the free working blueprint?",
    answer: "Where your idea fits, we build a clickable, running slice of it on the Nipige Platform within days and before any contract, so the first thing you evaluate is our output instead of a slide deck.",
  },
  {
    question: "What happens in the 30-minute working session?",
    answer: "We map your use case together and tell you honestly which practice fits: business apps on Nipige, AI and agentic engineering, data migration and BI, or custom development. If none fit, we say so.",
  },
  {
    question: "Which kinds of projects can I contact you about?",
    answer: "Commerce storefronts and partner portals, workflow and approval apps, production AI agents, legacy data migration, business intelligence dashboards and custom software development.",
  },
  {
    question: "Where is Trigital Technologies based?",
    answer: "Our headquarters is in Hyderabad Knowledge City, India, with a US office in Georgetown, Texas. We serve enterprises across India, Africa and the Americas. Write to info@trigitaltech.com or call +91 70138 70575.",
  },
  {
    question: "What is the Trigital Solutions Architect?",
    answer: "It is an AI agent on this site that asks about your industry, software stack and most repetitive task, then proposes a 3-step autonomous agent workflow with an ROI estimate and drafts a demo request for our engineering team.",
  },
  {
    question: "Does the contact form store my details?",
    answer: "No. This is a static site, so submitting the form opens your email client with the message addressed to info@trigitaltech.com. Nothing is stored on the website itself.",
  },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        path="/contact"
        type="ContactPage"
        name="Contact — Book a Demo"
        description="Book a demo, request a free working blueprint, or talk to Trigital's consulting team."
        faqs={FAQS}
      />
      <section className="page-hero" aria-labelledby="ph-heading">
        <div className="hero-glow" aria-hidden="true"></div>
        <div className="container page-hero-inner">
          <p className="breadcrumbs reveal"><Link href="/">Home</Link><span>/</span>Contact</p>
          <p className="eyebrow reveal"><span className="dot"></span>Contact</p>
          <h1 id="ph-heading" className="reveal">Start with a demo.<br /><span className="grad-text">Or start with your idea.</span></h1>
          <p className="lead reveal">Tell us what you&apos;re trying to automate or ship. We&apos;ll respond within one business day — or get an instant agent design from our AI Solutions Architect right now.</p>
          <div className="hero-actions reveal">
            <ArchitectTrigger>Map my automation — 2 min</ArchitectTrigger>
            <a href="tel:+917013870575" className="btn btn-ghost btn-lg">Call +91 70138 70575</a>
          </div>
        </div>
      </section>

      <section className="section section-tint" aria-labelledby="form-heading">
        <div className="container contact-grid">
          <div className="reveal">
            <h2 id="form-heading" style={{ fontSize: "var(--text-h2)" }}>What happens <span className="grad-text">after you write</span></h2>
            <ol className="approach-list" style={{ marginTop: "1.6rem" }}>
              <li><div><h3>We reply within a day</h3><p>A consultant — not a sales sequence — reads your note and responds with questions worth answering.</p></div></li>
              <li><div><h3>30-minute working session</h3><p>We map your use case together and tell you honestly which practice fits (or if none does).</p></div></li>
              <li><div><h3>Free blueprint in days</h3><p>Where it fits, we build a working slice of your idea on Nipige — before any contract.</p></div></li>
            </ol>
            <div className="office-grid" style={{ marginTop: "1.6rem" }}>
              <div className="office-card">
                <img src="/assets/flags/in.svg" alt="" width={28} height={20} />
                <div>
                  <strong>India HQ</strong>
                  <span>Plot No 1/C, Sy No 83/1, Raidurgam Panmaktha, Hyderabad Knowledge City, Telangana 500081</span><br />
                  <a href="https://www.google.com/maps/search/?api=1&query=Raidurgam%20Panmaktha%2C%20Hyderabad%20Knowledge%20City%2C%20Telangana%20500081" target="_blank" rel="noopener noreferrer">Directions →</a>
                </div>
              </div>
              <div className="office-card">
                <img src="/assets/flags/us.svg" alt="" width={28} height={20} />
                <div>
                  <strong>US Office</strong>
                  <span>617 Hickory Bend Trl, Georgetown, Texas 78626, USA</span><br />
                  <a href="https://www.google.com/maps/search/?api=1&query=617%20Hickory%20Bend%20Trl%2C%20Georgetown%2C%20Texas%2078626" target="_blank" rel="noopener noreferrer">Directions →</a>
                </div>
              </div>
            </div>
            <ul className="commit-list" style={{ marginTop: "1rem" }} role="list">
              <li><strong>Email &amp; phone</strong><span><a href="mailto:info@trigitaltech.com" style={{ color: "var(--violet)" }}>info@trigitaltech.com</a> · <a href="tel:+917013870575" style={{ color: "var(--violet)" }}>+91 70138 70575</a></span></li>
            </ul>
          </div>
          <ContactForm />
        </div>
      </section>

      <section className="section" aria-labelledby="faq-heading">
        <div className="container">
          <div className="section-head reveal">
            <p className="eyebrow"><span className="dot"></span>FAQ</p>
            <h2 id="faq-heading">Questions <span className="grad-text">before you write</span></h2>
            <p className="section-sub">Straight answers about how we respond, what a first conversation looks like, and what you can expect from Trigital before any contract is signed.</p>
          </div>
          <div className="model-grid">
            {FAQS.map((faq) => (
              <article key={faq.question} className="model-card reveal">
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
