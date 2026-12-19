import { FiAward, FiBookOpen, FiMapPin, FiTerminal } from "react-icons/fi";
import { PROFILE } from "../data/portfolioData";
import "./styles/About.css";

const About = () => {
  return (
    <section
      className="site-section about-section"
      id="about"
      aria-labelledby="about-heading"
    >
      <div className="site-container about-grid">
        <div className="about-copy reveal">
          <span className="section-eyebrow">About</span>
          <h2 className="section-title" id="about-heading">
            Practical web design meets <em>AI engineering</em>
          </h2>

          <div className="about-paragraphs">
            <p>
              I&apos;m <strong>{PROFILE.displayName}</strong> ({PROFILE.fullName}), a final-year B.Tech student in Artificial Intelligence &amp; Data Science at {PROFILE.college}, graduating in {PROFILE.graduationYear}.
            </p>
            <p>
              I build low-cost, high-quality websites and web apps for small businesses in Solapur, Pune, and remotely. My focus is straightforward: mobile-first layouts that load quickly on mobile data, clear service and pricing presentation, Google Maps for local discovery, and WhatsApp-first enquiry and booking flows that make reaching you effortless.
            </p>
            <p>
              Alongside freelance web builds, I engineer AI products — including multi-agent LLM systems, RAG pipelines, FastAPI backends, and practical workflow automation. In 2026, I won <strong>1st place at Hack to Future 3.0</strong> with <strong>SentinelX</strong>, a verification-first AI safety and guardrail project.
            </p>
          </div>
        </div>

        <aside className="about-facts reveal" aria-label="Quick facts">
          <div className="fact-card">
            <span className="fact-icon" aria-hidden="true">
              <FiBookOpen />
            </span>
            <div>
              <span className="fact-label">Education</span>
              <strong className="fact-value">B.Tech AI &amp; Data Science</strong>
              <span className="fact-sub">
                {PROFILE.college} · Class of {PROFILE.graduationYear}
              </span>
            </div>
          </div>

          <div className="fact-card">
            <span className="fact-icon is-emerald" aria-hidden="true">
              <FiAward />
            </span>
            <div>
              <span className="fact-label">Achievement</span>
              <strong className="fact-value">1st Place · Hack to Future 3.0</strong>
              <span className="fact-sub">National Hackathon (2026) · SentinelX</span>
            </div>
          </div>

          <div className="fact-card">
            <span className="fact-icon" aria-hidden="true">
              <FiMapPin />
            </span>
            <div>
              <span className="fact-label">Based In</span>
              <strong className="fact-value">Solapur &amp; Pune</strong>
              <span className="fact-sub">Maharashtra, India · Remote friendly</span>
            </div>
          </div>

          <div className="fact-card">
            <span className="fact-icon" aria-hidden="true">
              <FiTerminal />
            </span>
            <div>
              <span className="fact-label">Focus</span>
              <strong className="fact-value">Local Business Sites &amp; AI</strong>
              <span className="fact-sub">Mobile-first, WhatsApp booking &amp; RAG</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default About;
