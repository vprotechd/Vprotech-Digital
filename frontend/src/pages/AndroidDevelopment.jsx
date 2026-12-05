// src/pages/AndroidDevelopment.jsx

import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  Smartphone,
  LayoutTemplate,
  Server,
  ShieldCheck,
} from "lucide-react";
import Navbar from "../components/Navbar";
import appImg from "../assets/appp.jpg";
import "./AndroidDevelopment.css";

const services = [
  {
    icon: Smartphone,
    title: "Custom Android Apps",
    description:
      "Modern Android applications designed around your business requirements and users.",
  },
  {
    icon: LayoutTemplate,
    title: "UI/UX Development",
    description:
      "Clean and intuitive mobile interfaces focused on usability and smooth experiences.",
  },
  {
    icon: Server,
    title: "Backend Integration",
    description:
      "Secure integration with APIs, databases, authentication systems and cloud services.",
  },
  {
    icon: ShieldCheck,
    title: "Performance & Security",
    description:
      "Optimized applications with reliable performance, secure data handling and scalable architecture.",
  },
];

const technologies = [
  "Kotlin",
  "Java",
  "Android SDK",
  "Jetpack Compose",
  "Firebase",
  "Room Database",
  "Retrofit",
  "Gradle",
];

const steps = [
  { title: "Plan", desc: "Understand the idea, requirements and target users." },
  { title: "Design", desc: "Create a clear and engaging mobile experience." },
  { title: "Develop", desc: "Build the application using modern Android technologies." },
  { title: "Launch", desc: "Test, deploy and prepare the application for users." },
];

export default function AndroidDevelopment() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Navbar />

      {/* clip shape used by the hero image (four tilted capsules) */}
      <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
        <defs>
          <clipPath id="ad-capsules" clipPathUnits="objectBoundingBox">
            <rect x="0.10" y="0.02" width="0.2" height="0.5" rx="0.1" transform="rotate(35 0.20 0.27)" />
            <rect x="0.30" y="0.16" width="0.2" height="0.5" rx="0.1" transform="rotate(35 0.40 0.41)" />
            <rect x="0.50" y="0.30" width="0.2" height="0.5" rx="0.1" transform="rotate(35 0.60 0.55)" />
            <rect x="0.68" y="0.45" width="0.2" height="0.5" rx="0.1" transform="rotate(35 0.78 0.70)" />
          </clipPath>
        </defs>
      </svg>

      <main className="ad-page">
        {/* ================= HERO ================= */}
        <section className="ad-hero">
          <div className="ad-container ad-hero-grid">
            <motion.div
              className="ad-hero-content"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <h1>Android apps built around your business</h1>

              <p>
                We create modern, scalable and user-focused Android applications for real business
                needs, from the first idea to the Play Store.
              </p>

              <div className="ad-hero-buttons">
                <Link to="/contact" className="ad-btn ad-btn-dark">
                  Start your project
                </Link>
                <Link to="/services" className="ad-text-link">
                  Back to services <ArrowRight size={15} />
                </Link>
              </div>
            </motion.div>

            <div className="ad-hero-visual">
              <span className="ad-dot ad-dot-orange" />
              <span className="ad-dot ad-dot-green" />
              <span className="ad-dot ad-dot-blue" />
              <img src={appImg} alt="Android app development" />
            </div>
          </div>
        </section>

        {/* ================= SERVICES (cards) ================= */}
        <section className="ad-services">
          <div className="ad-container">
            <div className="ad-section-head">
              <h2>Our services</h2>
              <p>Everything you need to design, build and launch your Android application.</p>
            </div>

            <div className="ad-cards">
              {services.map(({ icon: Icon, title, description }) => (
                <article className="ad-card" key={title}>
                  <div className="ad-card-top">
                    <span className="ad-card-icon">
                      <Icon size={30} />
                    </span>
                  </div>
                  <div className="ad-card-body">
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <Link to="/contact" className="ad-btn ad-btn-dark ad-btn-small">
                      Ask about this
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= WELCOME / TECH ================= */}
        <section className="ad-tech">
          <div className="ad-container">
            <div className="ad-section-head ad-section-head-wide">
              <h2>Built with the modern Android stack</h2>
              <p>
                We pick the tools that fit your product, so your app stays fast, secure and easy to
                grow as your business does.
              </p>
            </div>

            <ul className="ad-tech-list">
              {technologies.map((tech) => (
                <li key={tech}>
                  <Check size={15} />
                  {tech}
                </li>
              ))}
            </ul>

            <div className="ad-tech-buttons">
              <Link to="/contact" className="ad-btn ad-btn-orange">
                Get a quote
              </Link>
              <Link to="/services" className="ad-btn ad-btn-dark">
                All services
              </Link>
            </div>
          </div>
        </section>

        {/* ================= PROCESS (split) ================= */}
        <section className="ad-process">
          <div className="ad-container ad-process-grid">
            <div className="ad-process-media">
              <img src={appImg} alt="" />
              <span className="ad-ring ad-ring-one" />
              <span className="ad-ring ad-ring-two" />
            </div>

            <div className="ad-process-text">
              <h2>From concept to launch</h2>
              <p>
                A simple, transparent process that turns your requirements into a reliable Android
                app.
              </p>

              <ol className="ad-steps">
                {steps.map((step, i) => (
                  <li key={step.title}>
                    <span className="ad-step-num">{i + 1}</span>
                    <div>
                      <strong>{step.title}</strong>
                      <p>{step.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ================= CTA ================= */}
        <section className="ad-cta">
          <div className="ad-container ad-cta-inner">
            <h2>Have an app idea? Let's build it together.</h2>
            <p>Tell us about your Android application and we'll discuss your project.</p>
            <Link to="/contact" className="ad-btn ad-btn-dark">
              Start your project
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}