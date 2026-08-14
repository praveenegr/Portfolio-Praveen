import React from "react";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";
import { FaLinkedin } from "react-icons/fa";
import useReveal from "../hooks/useReveal.js";
import "./Contact.css";

const CHANNELS = [
  {
    label: "Email",
    value: "Praveenegr2003@gmail.com",
    href: "mailto:Praveenegr2003@gmail.com",
    Icon: FiMail,
  },
  {
    label: "Phone",
    value: "+94 760 85 6134",
    href: "tel:+94760856134",
    Icon: FiPhone,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/satheeskumar-praveen",
    href: "https://www.linkedin.com/in/satheeskumar-praveen-37015a322",
    Icon: FaLinkedin,
  },
  {
    label: "Location",
    value: "Chankanai, Jaffna, Sri Lanka",
    href: null,
    Icon: FiMapPin,
  },
];

export default function Contact() {
  const ref = useReveal();

  return (
    <section id="contact" className="section contact" ref={ref}>
      <div className="container-narrow contact-inner">
        <p className="eyebrow reveal">Contact</p>
        <h2 className="section-title reveal reveal-delay-1">
          Open to junior developer roles.
        </h2>
        <p className="section-lede reveal reveal-delay-2">
          If you're looking for a full-stack developer who ships complete
          products and picks things up fast, I'd like to hear from you.
        </p>

        <div className="contact-grid reveal reveal-delay-3">
          {CHANNELS.map((c) =>
            c.href ? (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel={c.href.startsWith("http") ? "noreferrer" : undefined}
                className="contact-card"
                aria-label={
                  c.label === "LinkedIn"
                    ? "Open LinkedIn profile in a new tab"
                    : c.label
                }
              >
                <span className="contact-icon" aria-hidden="true">
                  <c.Icon />
                </span>
                <span className="contact-text">
                  <span className="contact-label">{c.label}</span>
                  <span className="contact-value">{c.value}</span>
                </span>
              </a>
            ) : (
              <div key={c.label} className="contact-card static">
                <span className="contact-icon" aria-hidden="true">
                  <c.Icon />
                </span>
                <span className="contact-text">
                  <span className="contact-label">{c.label}</span>
                  <span className="contact-value">{c.value}</span>
                </span>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
