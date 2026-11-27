import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img src="/assets/logo-lockup-white.png" alt="Trigital Technologies" width={170} height={43} />
          <p>Trigital Agentic Solutions — autonomous AI agents &amp; the Nipige Platform. Enterprise technology partner since 2013.</p>
          <div className="footer-partners" aria-label="Cloud partners">
            <img src="/assets/partners/aws.svg" alt="AWS" width={44} height={26} loading="lazy" />
            <img src="/assets/partners/azure.svg" alt="Microsoft Azure" width={26} height={26} loading="lazy" />
            <img src="/assets/partners/google-cloud.svg" alt="Google Cloud" width={30} height={26} loading="lazy" />
          </div>
        </div>
        <nav aria-label="Footer — Platform">
          <p className="footer-title">Platform</p>
          <Link href="/platform">Nipige Overview</Link>
          <Link href="/platform#commerce">Commerce</Link>
          <Link href="/platform#modules">Business Apps</Link>
          <Link href="/platform#governance">Governance</Link>
        </nav>
        <nav aria-label="Footer — Services">
          <p className="footer-title">Services</p>
          <Link href="/ai-agents">Agentic AI Solutions</Link>
          <Link href="/data-bi">Data Migration &amp; BI</Link>
          <Link href="/custom-development">Custom Development</Link>
          <Link href="/services">All Services</Link>
        </nav>
        <nav aria-label="Footer — Company">
          <p className="footer-title">Company</p>
          <Link href="/company">About</Link>
          <Link href="/customers">Customers</Link>
          <Link href="/company#values">How We Work</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <div className="footer-contact">
          <p className="footer-title">Get in touch</p>
          <a href="mailto:info@trigitaltech.com">info@trigitaltech.com</a>
          <a href="tel:+917013870575">+91 70138 70575</a>
          <p className="footer-office"><strong>India</strong> Raidurgam, Hyderabad Knowledge City, Telangana 500081</p>
          <p className="footer-office"><strong>USA</strong> Georgetown, Texas 78626</p>
          <a href="https://www.linkedin.com/company/trigitaltech" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://x.com/trigitaltech" target="_blank" rel="noopener noreferrer">X (Twitter)</a>
        </div>
      </div>
      <div className="container footer-legal">
        <p>© {new Date().getFullYear()} Trigital Technologies. All rights reserved.</p>
        <p>Made with <span className="dot inline"></span> in Hyderabad &amp; Texas</p>
      </div>
    </footer>
  );
}
