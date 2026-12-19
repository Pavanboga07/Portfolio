import { FiArrowUpRight, FiCheck, FiShield } from "react-icons/fi";
import { PRICING_PACKAGES, PRICING_TERMS } from "../data/portfolioData";
import "./styles/Pricing.css";

interface PricingProps {
  onSelectPackage: (pkgId: string) => void;
}

const Pricing = ({ onSelectPackage }: PricingProps) => {
  const handleSelect = (pkgId: string) => {
    onSelectPackage(pkgId);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      className="site-section pricing-section"
      id="pricing"
      aria-labelledby="pricing-heading"
    >
      <div className="site-container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Pricing &amp; Packages</span>
          <h2 className="section-title" id="pricing-heading">
            Clear packages, <em>honest upfront pricing</em>
          </h2>
          <p className="section-subtitle">
            Fixed starting prices in USD for international clients, with no surprise retainers or hidden lock-ins. India pricing available on request. Pick a starting point and I&apos;ll confirm exact scope before we begin.
          </p>
        </div>

        <div className="pricing-grid">
          {PRICING_PACKAGES.map((pkg) => (
            <article
              key={pkg.id}
              className={`pricing-card reveal${pkg.highlight ? " is-highlight" : ""}`}
            >
              <div className="pricing-card-head">
                <div className="pricing-tag-row">
                  <h3 className="pricing-name">{pkg.name}</h3>
                  {pkg.tag && (
                    <span
                      className={`badge ${
                        pkg.highlight ? "badge-live" : "badge-demo"
                      } pricing-badge`}
                    >
                      {pkg.tag}
                    </span>
                  )}
                </div>

                <div className="pricing-price-row">
                  {pkg.period === "starting from" && (
                    <span className="pricing-prefix">From</span>
                  )}
                  <strong className="pricing-price">{pkg.price}</strong>
                  {pkg.period === "/month" && (
                    <span className="pricing-suffix">/month</span>
                  )}
                </div>

                <p className="pricing-summary">{pkg.summary}</p>
              </div>

              <ul className="pricing-features">
                {pkg.features.map((feat) => (
                  <li key={feat}>
                    <FiCheck className="pricing-check" aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className={`btn ${
                  pkg.highlight ? "btn-primary" : "btn-secondary"
                } pricing-cta`}
                onClick={() => handleSelect(pkg.id)}
              >
                {pkg.ctaLabel}
                <FiArrowUpRight aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>

        <div className="pricing-terms reveal" role="note">
          <FiShield className="pricing-terms-icon" aria-hidden="true" />
          <p>{PRICING_TERMS}</p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
