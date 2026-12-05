import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, AppWindow, ShoppingCart, Globe, Workflow, Check } from "lucide-react";
import Navbar from "../components/Navbar";
import vector from "../assets/vector.jpg";
import "./WebDevelopment.css";

const services = [
  {
    icon: AppWindow,
    title: "Custom Web Applications",
    description: "Scalable web applications designed around your business requirements and users.",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Development",
    description: "Modern online stores with smooth shopping experiences and secure integrations.",
  },
  {
    icon: Globe,
    title: "Business Websites",
    description: "Professional websites that build trust, showcase your brand and generate leads.",
  },
  {
    icon: Workflow,
    title: "Management Systems",
    description: "Web-based systems that simplify business operations, data and daily workflows.",
  },
];

const technologies = [
  "React",
  "JavaScript",
  "Node.js",
  "Express",
  "MongoDB",
  "ASP.NET",
  "SQL Server",
  "REST APIs",
];

const steps = [
  { title: "Plan", desc: "Understand your goals and requirements." },
  { title: "Design", desc: "Create a clean and user-focused interface." },
  { title: "Develop", desc: "Build with scalable and reliable technology." },
  { title: "Launch", desc: "Test, deploy and support your website." },
];

export default function WebDevelopment() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Navbar />

      <main className="wd-page">
        {/* ================= HERO ================= */}
        <section className="wd-hero">
          <div className="wd-container wd-hero-grid">
            <motion.div
              className="wd-hero-content"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <h1>
                Websites that move your <em>business</em> forward
              </h1>
              <span className="wd-dash" aria-hidden="true" />

              <p>
                We build modern, responsive and scalable websites that turn your ideas into
                dependable digital experiences.
              </p>

              <div className="wd-hero-buttons">
                <Link to="/contact" className="wd-btn wd-btn-primary">
                  Start your project <ArrowRight size={15} />
                </Link>
                <Link to="/services" className="wd-btn wd-btn-outline">
                  Back to services
                </Link>
              </div>
            </motion.div>

            <div className="wd-hero-visual">
              <div className="wd-hero-shape">
                <img src={vector} alt="Web development" />
              </div>
            </div>
          </div>
        </section>

        {/* ================= FEATURE CARDS (overlap hero) ================= */}
        <section className="wd-features">
          <div className="wd-container wd-features-grid">
            {services.map(({ icon: Icon, title, description }) => (
              <article className="wd-feature-card" key={title}>
                <span className="wd-feature-icon">
                  <Icon size={26} />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
               
              </article>
            ))}
          </div>
        </section>

        {/* ================= ABOUT: TECH + PROCESS ================= */}
        <section className="wd-about">
          <div className="wd-container wd-about-grid">
            <div className="wd-about-text">
              <span className="wd-small-label">Our approach</span>
              <h2>
                We are here to build your website with <em>experience</em>
              </h2>
              <p>
                We choose the technology that fits your project, not the other way around. Every
                site is built to be fast, secure and easy to grow as your business does.
              </p>

              <ul className="wd-checks">
                {technologies.map((tech) => (
                  <li key={tech}>
                    <Check size={16} />
                    <span>{tech}</span>
                  </li>
                ))}
              </ul>

              <Link to="/contact" className="wd-btn wd-btn-primary">
                Get a quote <ArrowRight size={15} />
              </Link>
            </div>

            <div className="wd-process-panel">
              <h3>How we work</h3>
              <ol>
                {steps.map((step, i) => (
                  <li key={step.title}>
                    <span className="wd-step-num">{i + 1}</span>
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
        <section className="wd-cta">
          <div className="wd-container wd-cta-inner">
            <div>
              <h2>Have a web idea? Let's bring it to life.</h2>
              <p>Tell us what you need and we'll suggest the right solution.</p>
            </div>
            <Link to="/contact" className="wd-btn wd-btn-light">
              Start a conversation <ArrowRight size={15} />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}