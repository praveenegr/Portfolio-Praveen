import React from "react";
import NodeNetwork from "./NodeNetwork.jsx";
import "./Hero.css";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container-narrow hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Fullstack Software Engineer · Jaffna, Sri Lanka</p>
          <h1 className="hero-title">
            Satheeskumar
            <br />
            <span>Praveen</span>
          </h1>
          <p className="hero-sub">
            I build complete, working systems — from React and React Native
            interfaces down to the Node.js, PHP and MySQL/MongoDB services
            behind them. Currently shipping full-stack products end to end,
            with a growing focus on AI-integrated web applications.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn-signal primary">
              View projects <span>→</span>
            </a>
            <a href="#contact" className="btn-signal ghost">
              Get in touch
            </a>
          </div>
          <div className="hero-meta">
            <div>
              <span className="hero-meta-num">4+</span>
              <span className="hero-meta-label">Shipped projects</span>
            </div>
            <div>
              <span className="hero-meta-num">2</span>
              <span className="hero-meta-label">Platforms — Web &amp; Mobile</span>
            </div>
            <div>
              <span className="hero-meta-num">01</span>
              <span className="hero-meta-label">Fullstack internship</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <NodeNetwork />
        </div>
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll to content">
        <span />
      </a>
    </section>
  );
}
