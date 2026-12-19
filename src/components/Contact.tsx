import { FormEvent, useEffect, useState } from "react";
import {
  FiArrowUp,
  FiArrowUpRight,
  FiCheck,
  FiCopy,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
} from "react-icons/fi";
import {
  BUSINESS_TYPES,
  PACKAGE_OPTIONS,
  PROFILE,
} from "../data/portfolioData";
import Logo from "./Logo";
import "./styles/Contact.css";

interface ContactProps {
  selectedPackage: string;
}

const Contact = ({ selectedPackage }: ContactProps) => {
  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [businessType, setBusinessType] = useState<string>(BUSINESS_TYPES[0]);
  const [pkg, setPkg] = useState<string>(PACKAGE_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  useEffect(() => {
    if (selectedPackage) {
      setPkg(selectedPackage);
    }
  }, [selectedPackage]);

  const buildEmailContent = () => {
    const subject = `Website enquiry — ${
      businessName.trim() || name.trim() || "New Project"
    } (${pkg})`;

    const lines = [
      "Hi Pavan,",
      "",
      "I'd like to discuss a website project.",
      "",
      `Name: ${name.trim() || "(not provided)"}`,
      `Business name: ${businessName.trim() || "(not provided)"}`,
      `Business type: ${businessType}`,
      `Package interested in: ${pkg}`,
      "",
      "Project details:",
      message.trim() || "(Please share a brief note about what you need.)",
      "",
      "Looking forward to your reply with a price and timeline.",
    ];

    return {
      subject,
      body: lines.join("\n"),
    };
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { subject, body } = buildEmailContent();
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
  };

  const copyToClipboard = async (
    text: string,
    setter: (v: boolean) => void
  ) => {
    try {
      await navigator.clipboard.writeText(text);
      setter(true);
      window.setTimeout(() => setter(false), 2200);
    } catch {
      // Fallback for older browsers / restricted clipboard
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setter(true);
      window.setTimeout(() => setter(false), 2200);
    }
  };

  const handleCopyDraft = () => {
    const { subject, body } = buildEmailContent();
    copyToClipboard(`To: ${PROFILE.email}\nSubject: ${subject}\n\n${body}`, setCopiedDraft);
  };

  return (
    <>
      <section
        className="site-section contact-section"
        id="contact"
        aria-labelledby="contact-heading"
      >
        <div className="site-container contact-grid">
          <div className="contact-info reveal">
            <span className="section-eyebrow">Contact</span>
            <h2 className="section-title" id="contact-heading">
              Let&apos;s build your <em>website</em>
            </h2>
            <p className="contact-lead">
              Tell me about your business and what you need — I&apos;ll reply with a clear price and timeline.
            </p>

            <div className="contact-direct-list">
              <div className="contact-direct-card">
                <span className="contact-direct-icon" aria-hidden="true">
                  <FiMail />
                </span>
                <div className="contact-direct-body">
                  <span className="contact-direct-label">Email</span>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="contact-direct-value"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  className="copy-icon-btn"
                  onClick={() => copyToClipboard(PROFILE.email, setCopiedEmail)}
                  aria-label="Copy email address"
                  title="Copy email address"
                >
                  {copiedEmail ? <FiCheck /> : <FiCopy />}
                </button>
              </div>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-direct-card is-link"
              >
                <span className="contact-direct-icon" aria-hidden="true">
                  <FiGithub />
                </span>
                <div className="contact-direct-body">
                  <span className="contact-direct-label">GitHub</span>
                  <span className="contact-direct-value">github.com/Pavanboga07</span>
                </div>
                <FiArrowUpRight className="contact-direct-arrow" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-direct-card is-link"
              >
                <span className="contact-direct-icon" aria-hidden="true">
                  <FiLinkedin />
                </span>
                <div className="contact-direct-body">
                  <span className="contact-direct-label">LinkedIn</span>
                  <span className="contact-direct-value">linkedin.com/in/parshuramboga07</span>
                </div>
                <FiArrowUpRight className="contact-direct-arrow" aria-hidden="true" />
              </a>

              <div className="contact-location-note">
                <FiMapPin aria-hidden="true" />
                <span>
                  {PROFILE.location} · {PROFILE.availability}
                </span>
              </div>
            </div>
          </div>

          <form
            className="enquiry-form reveal"
            onSubmit={handleSubmit}
            aria-label="Project enquiry email builder"
          >
            <div className="form-header">
              <h3 className="form-title">Project enquiry builder</h3>
              <p className="form-note">
                Opens your email app with a prefilled message to{" "}
                <span>{PROFILE.email}</span>. Nothing is stored on a server.
              </p>
            </div>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="enquiry-name">Your name</label>
                <input
                  id="enquiry-name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  placeholder="e.g. Rohan Patil"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="enquiry-business">Business name</label>
                <input
                  id="enquiry-business"
                  type="text"
                  name="businessName"
                  autoComplete="organization"
                  placeholder="e.g. Patil Dental Clinic"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="enquiry-type">Business type</label>
                <select
                  id="enquiry-type"
                  name="businessType"
                  value={businessType}
                  onChange={(e) => setBusinessType(e.target.value)}
                >
                  {BUSINESS_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="enquiry-package">Package interested in</label>
                <select
                  id="enquiry-package"
                  name="package"
                  value={pkg}
                  onChange={(e) => setPkg(e.target.value)}
                >
                  {PACKAGE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="enquiry-message">Message</label>
              <textarea
                id="enquiry-message"
                name="message"
                rows={4}
                placeholder="Tell me briefly about your services, pages you need, timeline, or any reference sites..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary form-submit">
                <FiMail aria-hidden="true" />
                Open prefilled email
              </button>
              <button
                type="button"
                className="btn btn-ghost form-copy"
                onClick={handleCopyDraft}
              >
                {copiedDraft ? (
                  <>
                    <FiCheck aria-hidden="true" />
                    Message copied
                  </>
                ) : (
                  <>
                    <FiCopy aria-hidden="true" />
                    Copy message
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </section>

      <footer className="site-footer">
        <div className="site-container footer-inner">
          <div className="footer-brand">
            <Logo size={38} className="nav-logo-mark" />
            <div>
              <strong>
                {PROFILE.displayName}{" "}
                <span className="footer-fullname">({PROFILE.fullName})</span>
              </strong>
              <span>{PROFILE.role} · Solapur &amp; Pune</span>
            </div>
          </div>

          <nav className="footer-links" aria-label="Footer navigation">
            <a href="#work">Work</a>
            <a href="#services">Services</a>
            <a href="#pricing">Pricing</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="footer-meta">
            <span>© 2026 {PROFILE.displayName}</span>
            <a href="#top" className="back-to-top" aria-label="Back to top">
              Top <FiArrowUp aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Contact;
