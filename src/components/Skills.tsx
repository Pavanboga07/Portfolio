import { SKILL_GROUPS } from "../data/portfolioData";
import "./styles/Skills.css";

const Skills = () => {
  return (
    <section
      className="site-section skills-section"
      id="skills"
      aria-labelledby="skills-heading"
    >
      <div className="site-container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Skills &amp; Stack</span>
          <h2 className="section-title" id="skills-heading">
            Tools I build and <em>ship with</em>
          </h2>
          <p className="section-subtitle">
            Modern web frontend, reliable Python &amp; SQL backends, and applied AI tooling.
          </p>
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => (
            <div key={group.category} className="skill-card reveal">
              <h3 className="skill-group-title">{group.category}</h3>
              <ul className="skill-pill-list">
                {group.items.map((item) => (
                  <li key={item} className="skill-pill">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
