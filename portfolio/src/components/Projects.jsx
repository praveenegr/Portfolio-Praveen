import React, { useState } from "react";
import projects from "../data/projects.js";
import useReveal from "../hooks/useReveal.js";
import "./Projects.css";

export default function Projects() {
  const ref = useReveal();
  const [openIds, setOpenIds] = useState(() => new Set(projects.map((project) => project.id)));

  const toggleProject = (projectId) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(projectId)) {
        next.delete(projectId);
      } else {
        next.add(projectId);
      }
      return next;
    });
  };

  return (
    <section id="projects" className="section projects" ref={ref}>
      <div className="container-narrow">
        <p className="eyebrow reveal">Projects</p>
        <h2 className="section-title reveal reveal-delay-1">
          Things I've built end to end.
        </h2>
        <p className="section-lede reveal reveal-delay-2">
          Each of these was designed and built solo, front end through
          database. Open a project for the full breakdown.
        </p>

        <div className="project-list">
          {projects.map((project, i) => {
            const isOpen = openIds.has(project.id);
            return (
              <article
                key={project.id}
                className={`project-item reveal reveal-delay-${Math.min(i + 1, 4)} ${
                  isOpen ? "is-open" : ""
                }`}
                style={{ "--accent-line": project.color }}
              >
                <button
                  type="button"
                  className="project-item-head"
                  onClick={() => toggleProject(project.id)}
                  aria-expanded={isOpen}
                >
                  <span className="project-index">{project.index}</span>
                  <span className="project-heading">
                    <span className="project-name">{project.name}</span>
                    <span className="project-tagline">{project.tagline}</span>
                  </span>
                  <span className="project-type-group">
                    <span className="project-type">{project.type}</span>
                    {project.status && (
                      <span className="project-status">{project.status}</span>
                    )}
                  </span>
                  <span className="project-toggle" aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                <div className="project-item-body">
                  <div className="project-item-body-inner">
                    <p className="project-summary">{project.summary}</p>

                    <div className="project-detail-grid">
                      <div>
                        <h4>What it does</h4>
                        <ul>
                          {project.highlights.map((h) => (
                            <li key={h}>{h}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="project-side">
                        <div>
                          <h4>Stack</h4>
                          <div className="project-stack">
                            {project.stack.map((s) => (
                              <span key={s} className="skill-chip">
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4>Role</h4>
                          <p className="project-role">{project.role}</p>
                        </div>
                        <div>
                          <h4>Year</h4>
                          <p className="project-role">{project.year}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
