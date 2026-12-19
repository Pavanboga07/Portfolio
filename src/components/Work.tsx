import { FiArrowUpRight, FiAward, FiCheck, FiExternalLink, FiGithub, FiInfo } from "react-icons/fi";
import { AI_PROJECTS, FEATURED_PROJECTS } from "../data/portfolioData";
import { ProjectMockup } from "./ProjectMockups";
import "./styles/Work.css";

const Work = () => {
  const [flagship, ...demos] = FEATURED_PROJECTS;

  return (
    <section className="site-section work-section" id="work" aria-labelledby="work-heading">
      <div className="site-container">
        <div className="section-header reveal">
          <span className="section-eyebrow">Selected Work</span>
          <h2 className="section-title" id="work-heading">
            Built to convert visitors into <em>real enquiries</em>
          </h2>
          <p className="section-subtitle">
            One live client website built for a local business in Solapur, three live demo builds showcasing different industries, and three AI &amp; software projects.
          </p>
        </div>

        {/* Flagship Client Project */}
        <article className="project-card project-featured reveal">
          <div className="project-featured-visual">
            <ProjectMockup id={flagship.id} url={flagship.liveUrl} />
          </div>

          <div className="project-featured-body">
            <div className="project-meta-row">
              <span className="badge badge-live">
                <span className="pulse-dot" aria-hidden="true" />
                {flagship.label}
              </span>
              <span className="project-category">{flagship.category}</span>
            </div>

            <h3 className="project-title project-title-lg">{flagship.title}</h3>
            <p className="project-desc">{flagship.description}</p>

            <ul className="project-features">
              {flagship.features.map((feat) => (
                <li key={feat}>
                  <FiCheck className="project-feat-icon" aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <ul className="tag-list project-tags">
              {flagship.tags.map((tag) => (
                <li key={tag} className="tag-pill">
                  {tag}
                </li>
              ))}
            </ul>

            <div className="project-actions">
              <a
                href={flagship.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Live site
                <FiExternalLink aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>

        {/* Three Live Demo Builds */}
        <div className="demo-grid">
          {demos.map((project) => (
            <article key={project.id} className="project-card project-demo reveal">
              <div className="project-demo-visual">
                <ProjectMockup id={project.id} url={project.liveUrl} />
              </div>

              <div className="project-demo-body">
                <div className="project-meta-row">
                  <span className="badge badge-demo">{project.label}</span>
                  <span className="project-category">{project.category}</span>
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>

                <ul className="project-features compact">
                  {project.features.map((feat) => (
                    <li key={feat}>
                      <FiCheck className="project-feat-icon" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {project.disclaimer && (
                  <p className="project-disclaimer">
                    <FiInfo aria-hidden="true" />
                    <span>{project.disclaimer}</span>
                  </p>
                )}

                <ul className="tag-list project-tags">
                  {project.tags.map((tag) => (
                    <li key={tag} className="tag-pill">
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="project-actions">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    Live site
                    <FiExternalLink aria-hidden="true" />
                  </a>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost btn-sm"
                    >
                      <FiGithub aria-hidden="true" />
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* AI & Software Projects Subsection */}
        <div className="ai-projects-wrap reveal">
          <div className="ai-projects-head">
            <div>
              <span className="section-eyebrow">Engineering Depth</span>
              <h3 className="ai-projects-title">AI &amp; software projects</h3>
            </div>
            <a
              href="https://github.com/Pavanboga07"
              target="_blank"
              rel="noopener noreferrer"
              className="ai-github-link"
            >
              View GitHub profile
              <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>

          <div className="ai-projects-grid">
            {AI_PROJECTS.map((item) => (
              <article key={item.title} className="ai-card">
                <div className="ai-card-top">
                  <h4 className="ai-card-title">{item.title}</h4>
                  {item.badge && (
                    <span className="badge badge-live ai-award-badge">
                      <FiAward aria-hidden="true" />
                      1st Place · 2026
                    </span>
                  )}
                </div>
                {item.badge && (
                  <p className="ai-card-award-text">{item.badge}</p>
                )}
                <p className="ai-card-desc">{item.description}</p>
                <ul className="tag-list ai-card-tags">
                  {item.stack.map((tech) => (
                    <li key={tech} className="tag-pill">
                      {tech}
                    </li>
                  ))}
                </ul>
                <a
                  href={item.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ai-card-link"
                >
                  <FiGithub aria-hidden="true" />
                  <span>Explore on GitHub</span>
                  <FiArrowUpRight aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Work;
