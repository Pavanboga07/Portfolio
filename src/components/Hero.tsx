import { lazy, Suspense } from "react";
import { FiArrowDownRight, FiArrowUpRight, FiCheck, FiMove } from "react-icons/fi";
import { HERO } from "../data/portfolioData";
import "./styles/Hero.css";

const HeroAvatar3D = lazy(() => import("./HeroAvatar3D"));

const Hero = () => {
  return (
    <section className="hero-section" id="top" aria-label="Introduction">
      <div className="site-container hero-grid">
        <div className="hero-copy">
          <div className="badge badge-live hero-eyebrow">
            <span className="pulse-dot" aria-hidden="true" />
            {HERO.eyebrow}
          </div>

          <h1 className="hero-title">
            {HERO.headlineLead} <em>{HERO.headlineEmphasis}</em>
          </h1>

          <p className="hero-subheadline">{HERO.subheadline}</p>

          <div className="hero-actions">
            <a href="#work" className="btn btn-primary hero-btn">
              {HERO.primaryCta}
              <FiArrowDownRight aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn-secondary hero-btn">
              {HERO.secondaryCta}
              <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>

          <ul className="hero-proof" aria-label="Key highlights">
            {HERO.proofStrip.map((item) => (
              <li key={item} className="hero-proof-item">
                <FiCheck className="hero-proof-icon" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Dramatic Studio 3D Avatar Stage — 100% original procedural Three.js */}
        <div className="hero-visual">
          <div className="hero-avatar-wrap">
            <div className="hero-avatar-frame">
              <div className="hero-stage-glow" aria-hidden="true" />
              <Suspense
                fallback={
                  <div className="avatar-loading-placeholder" aria-hidden="true">
                    <span className="avatar-loading-ring" />
                    <span>Loading 3D avatar…</span>
                  </div>
                }
              >
                <HeroAvatar3D />
              </Suspense>

              <div className="hero-stage-hint" aria-hidden="true">
                <FiMove />
                <span>Move cursor or drag to rotate</span>
              </div>
            </div>

            <div className="hero-meta-cards">
              <div className="hero-float-card">
                <span className="float-label">Hack to Future 3.0</span>
                <strong className="float-value">1st Place · 2026</strong>
                <span className="float-sub">SentinelX · AI Safety</span>
              </div>

              <div className="hero-float-card">
                <span className="float-label">Starting package</span>
                <strong className="float-value is-gold">₹4,999</strong>
                <span className="float-sub">Ready in ~3–5 days</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
