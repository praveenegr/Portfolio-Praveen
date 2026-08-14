import React from "react";
import useReveal from "../hooks/useReveal.js";
import "./Experience.css";

const TIMELINE = [
  {
    period: "Internship",
    title: "Fullstack Engineer Intern & UI/UX Consultant",
    org: "Pineapple AI — Jaffna, Sri Lanka",
    points: [
      "Worked across the full stack — frontend and backend — on projects in the POS (Point of Sale) and ERP domain.",
      "Contributed to UI/UX design and consulting alongside development work.",
      "Gained practical experience integrating AI-driven features into web-based business systems.",
    ],
  },
  {
    period: "In progress",
    title: "BSc (Hons) Computer Science — AI & Data Science",
    org: "Undergraduate degree",
    points: [
      "Specializing in AI and Data Science, building on a software engineering foundation.",
    ],
  },
  {
    period: "Completed",
    title: "HND in Computing (Software Engineering)",
    org: "BCAS Campus, Jaffna",
    points: [
      "Higher National Diploma covering the core of software engineering — programming, databases and system design.",
    ],
  },
];

export default function Experience() {
  const ref = useReveal();

  return (
    <section id="experience" className="section experience" ref={ref}>
      <div className="container-narrow">
        <p className="eyebrow reveal">Experience &amp; Education</p>
        <h2 className="section-title reveal reveal-delay-1">
          Where the skills came from.
        </h2>

        <div className="timeline">
          {TIMELINE.map((item, i) => (
            <div
              className={`timeline-item reveal reveal-delay-${Math.min(i + 1, 4)}`}
              key={item.title}
            >
              <div className="timeline-marker">
                <span className="timeline-dot" />
                {i !== TIMELINE.length - 1 && <span className="timeline-line" />}
              </div>
              <div className="timeline-content">
                <span className="timeline-period">{item.period}</span>
                <h3>{item.title}</h3>
                <p className="timeline-org">{item.org}</p>
                <ul>
                  {item.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
