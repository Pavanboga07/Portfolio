import { useState } from "react";
import { FiPlus } from "react-icons/fi";
import { FAQS } from "../data/portfolioData";
import "./styles/FAQ.css";

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      className="site-section faq-section"
      id="faq"
      aria-labelledby="faq-heading"
    >
      <div className="site-container faq-layout">
        <div className="section-header faq-header reveal">
          <span className="section-eyebrow">FAQ</span>
          <h2 className="section-title" id="faq-heading">
            Common <em>questions</em>
          </h2>
          <p className="section-subtitle">
            Short, honest answers before we start. If you have a different question, just email me below.
          </p>
        </div>

        <div className="faq-list reveal">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-btn-${idx}`;

            return (
              <div
                key={item.question}
                className={`faq-item${isOpen ? " is-open" : ""}`}
              >
                <h3 className="faq-question-heading">
                  <button
                    id={buttonId}
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(idx)}
                  >
                    <span>{item.question}</span>
                    <span className="faq-icon" aria-hidden="true">
                      <FiPlus />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="faq-panel"
                  hidden={!isOpen}
                >
                  <div className="faq-answer-inner">
                    <p>{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
