import React from "react";
import { motion } from "framer-motion";
import "./CareerHero.css";

import customImage from "../../assets/career.jpg";

const ShieldIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path
      d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Z"
      fill="#2563eb"
    />
    <path
      d="m8.5 12 2.5 2.5 4.5-5"
      fill="none"
      stroke="#fff"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const chips = [
  { label: "Innovative Projects", cls: "chip-1" },
  { label: "Career Growth", cls: "chip-2" },
  { label: "Great Culture", cls: "chip-3" },
  { label: "Skill Development", cls: "chip-4" },
];

export default function CareerHero() {
  return (
    <section className="career-hero">
      <div className="career-hero-container">
        {/* ================= LEFT : TEXT ================= */}
        <motion.div
          className="career-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="career-hero-badge">Careers at VProTech Digital</span>

          <h1 className="career-hero-title">
            Build Your Career With <span>VProTech Digital</span>
          </h1>

          <p className="career-hero-description">
            Discover exciting opportunities, work on innovative projects,
            develop your skills, and grow with a team that believes in
            technology, creativity, and people.
          </p>

         
        </motion.div>

        {/* ================= RIGHT : IMAGE ================= */}
        <motion.div
          className="career-hero-visual"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
        >
          <div className="career-hero-arch">
            <img src={customImage} alt="VProTech Digital team" />
          </div>

          {chips.map((c, i) => (
            <motion.div
              key={c.label}
              className={`career-hero-chip ${c.cls}`}
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 4,
                delay: i * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <ShieldIcon />
              {c.label}
            </motion.div>
          ))}

          <div className="career-hero-join">
            <span>Join Our Team</span>
            <strong>Grow With Us</strong>
            <i className="career-hero-plus">+</i>
          </div>
        </motion.div>
      </div>
    </section>
  );
}