import React from "react";
import useReveal from "../hooks/useReveal.js";
import "./About.css";

export default function About() {
  const ref = useReveal();

  return (
    <section id="about" className="section about" ref={ref}>
      <div className="container-narrow about-grid">
        <div className="about-photo reveal">
          <div className="about-photo-frame">
            <img src="/images/profile.jpg" alt="Satheeskumar Praveen" />
          </div>
          <div className="about-photo-tag">
            <span className="dot" /> Available for junior developer roles
          </div>
        </div>

        <div className="about-copy">
          <p className="eyebrow reveal">About</p>
          <h2 className="section-title reveal reveal-delay-1">
            Fullstack by training, product-minded by habit.
          </h2>
          <p className="section-lede reveal reveal-delay-2">
            I completed my Higher National Diploma in Computing (Software
            Engineering) at BCAS Campus, Jaffna, and I'm currently pursuing a
            BSc (Hons) in Computer Science, specializing in AI and Data
            Science.
          </p>
          <p className="about-text reveal reveal-delay-3">
            During my internship as a Fullstack Engineer, I worked across the
            full stack on systems in the POS and ERP domain — building both
            the interfaces people use and the services behind them, while
            also contributing to UI/UX design and consulting. Outside of
            work, I build complete products on my own: booking platforms,
            service marketplaces, and ordering systems, each shipped as a
            working app rather than a demo.
          </p>
          <p className="about-text reveal reveal-delay-4">
            I care about systems that hold together end to end — a clean
            database schema, an API that makes sense, and an interface that
            doesn't get in the way. I'm increasingly focused on bringing AI
            into that stack in ways that are actually useful, not just
            decorative.
          </p>

          <div className="about-facts reveal reveal-delay-4">
            <div>
              <span className="fact-label">Based in</span>
              <span className="fact-value">Jaffna, Sri Lanka</span>
            </div>
            <div>
              <span className="fact-label">Focus</span>
              <span className="fact-value">Full-stack &amp; AI-integrated apps</span>
            </div>
            <div>
              <span className="fact-label">Currently</span>
              <span className="fact-value">BSc (Hons) AI &amp; Data Science</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
