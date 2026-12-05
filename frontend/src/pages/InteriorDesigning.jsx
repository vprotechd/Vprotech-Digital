// src/pages/InteriorDesigning.jsx

import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Home, Building2, Briefcase, Armchair } from "lucide-react";
import Navbar from "../components/Navbar";
import interiorImg from "../assets/interiord.jpg";
import "./InteriorDesigning.css";

const services = [
  {
    icon: Home,
    title: "Residential Interiors",
    description:
      "Thoughtful home interiors that balance comfort, functionality and your personal style.",
  },
  {
    icon: Building2,
    title: "Commercial Interiors",
    description:
      "Professional spaces designed to create the right atmosphere for customers, teams and businesses.",
  },
  {
    icon: Briefcase,
    title: "Office Interiors",
    description:
      "Modern workspaces that support productivity, collaboration and a strong professional identity.",
  },
  {
    icon: Armchair,
    title: "Kitchen & Living Spaces",
    description:
      "Beautiful, practical spaces designed around everyday living and comfortable experiences.",
  },
];

const designFocus = [
  "Space Planning",
  "Furniture Selection",
  "Material & Texture",
  "Lighting Design",
  "Color Planning",
  "Modern Aesthetics",
];

const steps = [
  { title: "Consult", desc: "Understand your space, lifestyle, preferences and requirements." },
  { title: "Concept", desc: "Develop a clear visual direction for your interior space." },
  { title: "Design", desc: "Create layouts, materials, colors and visual details." },
  { title: "Transform", desc: "Refine the final design and bring the complete vision together." },
];

export default function InteriorDesigning() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Navbar />

      <main className="id-page">
        {/* ================= HERO ================= */}
        <section className="id-hero">
          {/* big organic orange shape on the right */}
          <svg
            className="id-hero-blob"
            viewBox="0 0 700 900"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M700 0H190C120 90 250 170 300 260C350 350 320 440 410 510C500 580 610 560 700 650Z" />
          </svg>
          <span className="id-dot id-dot-navy" aria-hidden="true" />
          <span className="id-dot id-dot-orange-sm" aria-hidden="true" />

          <div className="id-container id-hero-grid">
            <motion.div
              className="id-hero-content"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <h1>
                Spaces
                <br />
                Designed
                <br />
                Around You
                <br />
                <span>Every Detail</span>
              </h1>

              <p>
                We create elegant, functional interiors that bring together thoughtful planning,
                modern aesthetics and the personality of the people who use the space.
              </p>

              <div className="id-hero-buttons">
                <Link to="/contact" className="id-btn id-btn-orange">
                  Start your project
                </Link>
                <Link to="/services" className="id-link">
                  Back to services
                </Link>
              </div>
            </motion.div>

            <div className="id-hero-visual">
              <img src={interiorImg} alt="Interior design" />
            </div>
          </div>
        </section>

        {/* ================= SERVICES ================= */}
        <section className="id-services">
          <div className="id-container">
            <h2 className="id-title">We can help you with</h2>

            <div className="id-cards">
              {services.map(({ icon: Icon, title, description }) => (
                <article className="id-card" key={title}>
                  <span className="id-card-icon">
                    <Icon size={22} />
                  </span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= NAVY FEATURE BAND ================= */}
        <section className="id-band">
          <div className="id-container id-band-grid">
            <div className="id-band-media">
              <span className="id-band-ring" aria-hidden="true" />
              <img src={interiorImg} alt="" />
            </div>

            <div className="id-band-text">
              <h2 className="id-title id-title-light">Every detail has a purpose</h2>
              <p>
                Each interior is planned around the space, the people and the way it needs to be
                experienced. Here is what we focus on in every project.
              </p>

              <ul className="id-focus">
                {designFocus.map((item) => (
                  <li key={item}>
                    <span className="id-focus-check">
                      <Check size={13} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <Link to="/contact" className="id-btn id-btn-orange">
                Talk to a designer <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>

        {/* ================= PROCESS ================= */}
        <section className="id-process">
          <div className="id-container">
            <h2 className="id-title">From empty space to your space</h2>
            <p className="id-lead">
              A clear and collaborative approach that turns your ideas into a complete interior
              concept.
            </p>

            <ol className="id-steps">
              {steps.map((step, i) => (
                <li key={step.title}>
                  <span className="id-step-num">{i + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ================= CTA ================= */}
        <section className="id-cta">
          <div className="id-container">
            <div className="id-cta-box">
              <span className="id-cta-circle" aria-hidden="true" />
              <div className="id-cta-text">
                <h2>Let's create a space that feels like you.</h2>
                <p>Tell us about your space and we'll plan the right design.</p>
              </div>
              <Link to="/contact" className="id-btn id-btn-orange">
                Start a conversation <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}