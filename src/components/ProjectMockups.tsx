import { ProjectItem } from "../data/portfolioData";
import "./styles/ProjectMockups.css";

interface Props {
  id: ProjectItem["id"];
  url: string;
}

const stripProtocol = (url: string) =>
  url.replace(/^https?:\/\//, "").replace(/\/$/, "");

export const ProjectMockup = ({ id, url }: Props) => {
  return (
    <div className={`mockup-frame mockup-${id}`} aria-hidden="true">
      <div className="mockup-chrome">
        <div className="mockup-dots">
          <span />
          <span />
          <span />
        </div>
        <div className="mockup-address">{stripProtocol(url)}</div>
      </div>

      <div className="mockup-screen">
        {id === "vasundhara" && <VasundharaScreen />}
        {id === "solis" && <SolisScreen />}
        {id === "noma" && <NomaScreen />}
        {id === "relayops" && <RelayOpsScreen />}
      </div>
    </div>
  );
};

const VasundharaScreen = () => (
  <div className="vm-screen">
    <div className="vm-nav">
      <span className="vm-logo">Vasundhara</span>
      <div className="vm-links">
        <span>Services</span>
        <span>Bridal</span>
        <span>Makeup</span>
        <span>Contact</span>
      </div>
    </div>

    <div className="vm-hero">
      <div className="vm-hero-text">
        <span className="vm-kicker">Solapur · Beauty Parlour &amp; Studio</span>
        <div className="vm-title">
          Bridal &amp; Salon <em>Artistry</em>
        </div>
        <div className="vm-chips">
          <span>Hair</span>
          <span>Skin</span>
          <span>Makeup</span>
          <span className="is-active">Bridal</span>
          <span>+3 more</span>
        </div>
      </div>
      <div className="vm-cta-box">
        <span>Structured Booking</span>
        <div className="vm-wa-btn">Book on WhatsApp</div>
      </div>
    </div>

    <div className="vm-packages">
      <div className="vm-pkg">
        <span className="vm-pkg-name">Classic Bridal</span>
        <strong className="vm-pkg-price">₹14,999</strong>
        <span className="vm-pkg-sub">Bridal makeup &amp; styling</span>
      </div>
      <div className="vm-pkg is-featured">
        <span className="vm-pkg-name">Signature Bridal</span>
        <strong className="vm-pkg-price">₹19,999</strong>
        <span className="vm-pkg-sub">Salon or on-location</span>
      </div>
      <div className="vm-pkg">
        <span className="vm-pkg-name">Royal Bridal</span>
        <strong className="vm-pkg-price">₹24,999</strong>
        <span className="vm-pkg-sub">Complete bridal package</span>
      </div>
    </div>

    <div className="vm-footer-bar">
      <span>56 priced services · 7 categories</span>
      <span>Maps · Reels · 6 Pages</span>
    </div>
  </div>
);

const SolisScreen = () => (
  <div className="sl-screen">
    <div className="sl-nav">
      <span className="sl-brand">
        <span className="sl-mark" />
        Solis Dental Studio
      </span>
      <span className="sl-btn-sm">Book Visit</span>
    </div>

    <div className="sl-hero">
      <span className="sl-kicker">Calm Care · Clear INR Pricing</span>
      <div className="sl-title">Modern dentistry built around comfort.</div>
    </div>

    <div className="sl-rows">
      <div className="sl-row">
        <span>Consultation &amp; Scan</span>
        <span className="sl-tag">Transparent INR</span>
      </div>
      <div className="sl-row">
        <span>Preventive Cleaning</span>
        <span className="sl-tag">Transparent INR</span>
      </div>
      <div className="sl-row">
        <span>Cosmetic Care</span>
        <span className="sl-tag">Transparent INR</span>
      </div>
    </div>

    <div className="sl-meta">
      <span>Specialist Profiles</span>
      <span>Clinic Hours &amp; Map</span>
    </div>
  </div>
);

const NomaScreen = () => (
  <div className="nm-screen">
    <div className="nm-nav">
      <span className="nm-logo">NOMA</span>
      <div className="nm-links">
        <span>Carry</span>
        <span>Desk</span>
        <span>Materials</span>
      </div>
    </div>

    <div className="nm-products">
      <div className="nm-card">
        <div className="nm-art">
          <svg viewBox="0 0 80 56" fill="none">
            <rect x="16" y="12" width="48" height="34" rx="6" stroke="#2c2a26" strokeWidth="2" />
            <path d="M28 12V9a4 4 0 0 1 4-4h16a4 4 0 0 1 4 4v3" stroke="#2c2a26" strokeWidth="2" />
            <line x1="16" y1="26" x2="64" y2="26" stroke="#8a7c65" strokeWidth="1.5" />
          </svg>
        </div>
        <span className="nm-name">Day Pack</span>
        <span className="nm-meta">Canvas · INR</span>
      </div>

      <div className="nm-card">
        <div className="nm-art">
          <svg viewBox="0 0 80 56" fill="none">
            <rect x="14" y="20" width="52" height="22" rx="4" stroke="#2c2a26" strokeWidth="2" />
            <line x1="26" y1="20" x2="26" y2="42" stroke="#8a7c65" strokeWidth="1.5" />
            <line x1="54" y1="20" x2="54" y2="42" stroke="#8a7c65" strokeWidth="1.5" />
          </svg>
        </div>
        <span className="nm-name">Desk Tray</span>
        <span className="nm-meta">Walnut · INR</span>
      </div>

      <div className="nm-card">
        <div className="nm-art">
          <svg viewBox="0 0 80 56" fill="none">
            <rect x="20" y="14" width="40" height="28" rx="5" stroke="#2c2a26" strokeWidth="2" />
            <circle cx="40" cy="28" r="6" stroke="#8a7c65" strokeWidth="1.5" />
          </svg>
        </div>
        <span className="nm-name">Tech Pouch</span>
        <span className="nm-meta">Nylon · INR</span>
      </div>
    </div>

    <div className="nm-footer">
      <span>Materials Breakdown</span>
      <span>Shipping &amp; Warranty</span>
    </div>
  </div>
);

const RelayOpsScreen = () => (
  <div className="ro-screen">
    <div className="ro-nav">
      <span className="ro-logo">
        <span className="ro-dot" />
        RelayOps AI
      </span>
      <span className="ro-pill">Join Waitlist</span>
    </div>

    <div className="ro-hero">
      <span className="ro-kicker">AI Agents SaaS · Concept Demo</span>
      <div className="ro-title">Automate multi-step workflows with confidence.</div>
    </div>

    <div className="ro-pipeline">
      <div className="ro-node">
        <span>01</span>
        <strong>Trigger</strong>
      </div>
      <span className="ro-line" />
      <div className="ro-node is-active">
        <span>02</span>
        <strong>Agent</strong>
      </div>
      <span className="ro-line" />
      <div className="ro-node">
        <span>03</span>
        <strong>Output</strong>
      </div>
    </div>

    <div className="ro-tiers">
      <span>How It Works</span>
      <span>Features</span>
      <span>Pricing Tiers</span>
    </div>
  </div>
);
