import {
  FiCpu,
  FiGlobe,
  FiLayers,
  FiShoppingBag,
  FiTool,
  FiZap,
} from "react-icons/fi";
import { SERVICES } from "../data/portfolioData";
import "./styles/Services.css";

const SERVICE_ICONS: Record<string, JSX.Element> = {
  business: <FiGlobe />,
  landing: <FiZap />,
  ecommerce: <FiShoppingBag />,
  webapps: <FiLayers />,
  ai: <FiCpu />,
  care: <FiTool />,
};

const Services = () => {
  return (
    <section
      className="site-section services-section"
      id="services"
      aria-labelledby="services-heading"
    >
      <div className="site-container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Services</span>
          <h2 className="section-title" id="services-heading">
            Practical websites &amp; AI tools for <em>growing businesses</em>
          </h2>
          <p className="section-subtitle">
            Everything is built mobile-first, kept easy to understand, and focused on helping visitors take the next step.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((service, index) => (
            <article key={service.id} className="service-card reveal">
              <div className="service-card-top">
                <span className="service-icon" aria-hidden="true">
                  {SERVICE_ICONS[service.id]}
                </span>
                <span className="service-index" aria-hidden="true">
                  0{index + 1}
                </span>
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.description}</p>
              <p className="service-benefit">{service.benefit}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
