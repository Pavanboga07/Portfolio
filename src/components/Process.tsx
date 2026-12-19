import { PROCESS_STEPS } from "../data/portfolioData";
import "./styles/Process.css";

const Process = () => {
  return (
    <section
      className="site-section process-section"
      id="process"
      aria-labelledby="process-heading"
    >
      <div className="site-container">
        <div className="section-header reveal">
          <span className="section-eyebrow">How It Works</span>
          <h2 className="section-title" id="process-heading">
            Four simple steps from idea to <em>live website</em>
          </h2>
          <p className="section-subtitle">
            No confusing jargon or drawn-out meetings — just a clear sequence so you know what happens at every stage.
          </p>
        </div>

        <ol className="process-grid">
          {PROCESS_STEPS.map((step) => (
            <li key={step.number} className="process-card reveal">
              <span className="process-num" aria-hidden="true">
                {step.number}
              </span>
              <h3 className="process-title">{step.title}</h3>
              <p className="process-desc">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Process;
