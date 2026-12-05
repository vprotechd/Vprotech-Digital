import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { PenTool, Layers, Sparkles, RefreshCw, ArrowRight } from "lucide-react";
import Navbar from "../components/Navbar";
import logoImg from "../assets/logo.jpg";
import "./LogoDesigning.css";

const services = [
  {
    icon: PenTool,
    title: "Custom Logo Design",
    description: "Unique logo concepts created to represent your brand and make it memorable.",
  },
  {
    icon: Layers,
    title: "Brand Identity",
    description: "A consistent visual identity built around your logo, colors and typography.",
  },
  {
    icon: Sparkles,
    title: "Minimalist Design",
    description: "Clean and modern logos designed to communicate more with less.",
  },
  {
    icon: RefreshCw,
    title: "Logo Redesign",
    description: "Refresh your existing identity while keeping the recognition your brand already has.",
  },
];

const styles = ["Minimalist", "Modern", "Classic", "Bold", "Elegant", "Creative"];

const steps = [
  { title: "Discover", desc: "Understand your brand and visual direction." },
  { title: "Explore", desc: "Develop concepts and creative directions." },
  { title: "Refine", desc: "Perfect the selected concept together." },
  { title: "Deliver", desc: "Prepare your final logo and brand assets." },
];

export default function LogoDesigning() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Navbar />

      <main className="ld-page">
        {/* ================= HERO ================= */}
        <section className="ld-hero">
          <div className="ld-container ld-hero-grid">
            <motion.div
              className="ld-hero-content"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <h1>Logo designs that give your brand a face</h1>

              <p>
                We create memorable logos that give your business a distinctive visual identity and a
                strong first impression.
              </p>

              <div className="ld-hero-buttons">
                <Link to="/contact" className="ld-btn ld-btn-dark">
                  Create your logo
                </Link>
                <Link to="/services" className="ld-btn ld-btn-ghost">
                  Back to services
                </Link>
              </div>
            </motion.div>

            <div className="ld-hero-visual">
              <div className="ld-circle ld-circle-hero">
                <img src={logoImg} alt="Logo design" />
              </div>
            </div>
          </div>

          <svg className="ld-wave" viewBox="0 0 1440 130" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0,70 C180,10 360,10 560,60 C780,115 960,125 1160,80 C1290,50 1380,40 1440,55 L1440,131 L0,131 Z" />
          </svg>
        </section>

        {/* ================= ROW 1: SERVICES ================= */}
        <section className="ld-row">
          <div className="ld-container ld-row-grid">
            <div className="ld-circle">
              <img src={logoImg} alt="" />
            </div>

            <div className="ld-row-text">
              <h2>What we create</h2>
              <p>
                Design that gives your brand a face. Pick one service or combine them into a complete
                identity.
              </p>

              <ul className="ld-services">
                {services.map(({ icon: Icon, title, description }) => (
                  <li key={title}>
                    <span className="ld-service-icon">
                      <Icon size={20} />
                    </span>
                    <div>
                      <h3>{title}</h3>
                      <p>{description}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <Link to="/contact" className="ld-btn ld-btn-yellow">
                Get started
              </Link>
            </div>
          </div>
        </section>

        {/* ================= ROW 2: STYLES ================= */}
        <section className="ld-row ld-row-reverse">
          <div className="ld-container ld-row-grid">
            <div className="ld-row-text">
              <h2>Different styles, one strong identity</h2>
              <p>
                Whether your brand is calm and clean or loud and confident, we design a logo that
                matches its personality and works everywhere it appears.
              </p>

              <ul className="ld-chips">
                {styles.map((style) => (
                  <li key={style}>{style}</li>
                ))}
              </ul>

              <Link to="/contact" className="ld-btn ld-btn-yellow">
                Talk to a designer
              </Link>
            </div>

            <div className="ld-circle ld-circle-right">
              <img src={logoImg} alt="" />
            </div>
          </div>
        </section>

        {/* ================= ROW 3: PROCESS ================= */}
        <section className="ld-row ld-row-cream">
          <div className="ld-container ld-row-grid">
            <div className="ld-circle ld-circle-yellow">
              <img src={logoImg} alt="" />
            </div>

            <div className="ld-row-text">
              <h2>From idea to identity</h2>
              <p>A clear, four-step process so you always know what happens next.</p>

              <ol className="ld-steps">
                {steps.map((step, i) => (
                  <li key={step.title}>
                    <span className="ld-step-num">{i + 1}</span>
                    <div>
                      <h3>{step.title}</h3>
                      <p>{step.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ================= CTA ================= */}
        <section className="ld-cta">
          <div className="ld-container ld-cta-inner">
            <div>
              <h2>Your logo is the first impression.</h2>
              <p>Tell us about your brand and we'll start sketching ideas.</p>
            </div>
            <Link to="/contact" className="ld-btn ld-btn-dark">
              Start a conversation <ArrowRight size={15} />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}