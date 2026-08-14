import React from "react";
import skillGroups from "../data/skills.js";
import useReveal from "../hooks/useReveal.js";
import "./Skills.css";

export default function Skills() {
  const ref = useReveal();

  return (
    <section id="skills" className="section skills" ref={ref}>
      <div className="container-narrow">
        <p className="eyebrow reveal">Skills</p>
        <h2 className="section-title reveal reveal-delay-1">
          The stack I build with.
        </h2>
        <p className="section-lede reveal reveal-delay-2">
          Comfortable moving across the stack — from interface to database —
          and structuring backend services the way production systems
          expect.
        </p>

        <div className="skills-grid">
          {skillGroups.map((group, i) => (
            <div
              className={`skill-card reveal reveal-delay-${Math.min(i + 1, 4)}`}
              key={group.label}
            >
              <span className="skill-card-index">{String(i + 1).padStart(2, "0")}</span>
              <h3>{group.label}</h3>
              <div className="skill-chips">
                {group.items.map((item) => (
                  <span key={item} className="skill-chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
