import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Search, Share2, MousePointerClick, FileText, ArrowRight } from "lucide-react";
import Navbar from "../components/Navbar";
import markImg from "../assets/mark.jpg";
import "./DigitalMarketing.css";

const services = [
  {
    icon: Search,
    title: "Search Engine Optimization",
    description: "Improve your search visibility and attract relevant organic traffic.",
  },
  {
    icon: Share2,
    title: "Social Media Marketing",
    description: "Build your brand and engage your audience with strategic social campaigns.",
  },
  {
    icon: MousePointerClick,
    title: "Google Ads & PPC",
    description: "Reach high-intent customers through targeted and measurable campaigns.",
  },
  {
    icon: FileText,
    title: "Content Marketing",
    description: "Create valuable content that attracts, engages and converts your audience.",
  },
];

const platforms = ["Google", "Instagram", "Facebook", "LinkedIn", "YouTube", "Email"];

const steps = [
  { title: "Research", desc: "Understand your market, audience and competitors." },
  { title: "Strategy", desc: "Create a marketing plan aligned with your goals." },
  { title: "Execute", desc: "Launch campaigns across the right channels." },
  { title: "Optimize", desc: "Measure performance and improve what works." },
];

export default function DigitalMarketing() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Navbar />

      <main className="dm-page">
        {/* ================= HERO ================= */}
        <section className="dm-hero">
          <div className="dm-container dm-hero-grid">
            <motion.div
              className="dm-hero-content"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <h1>
                <mark>Make your brand</mark> impossible to ignore
              </h1>

              <p>
                We create focused digital marketing strategies that increase visibility, reach the
                right audience and turn attention into business growth.
              </p>

              <div className="dm-hero-buttons">
                <Link to="/contact" className="dm-btn dm-btn-teal">
                  Start your campaign
                </Link>
                <Link to="/services" className="dm-btn dm-btn-outline">
                  Back to services
                </Link>
              </div>
            </motion.div>

            <div className="dm-hero-visual">
              <img src={markImg} alt="Digital marketing" />
            </div>
          </div>
        </section>

        {/* ================= SERVICES ================= */}
        <section className="dm-services">
          <div className="dm-container">
            <div className="dm-section-head">
              <h2>What we do</h2>
              <p>
                Marketing built around your growth. Choose a single service or combine them into one
                plan that fits your goals and budget.
              </p>
            </div>

            <div className="dm-cards">
              {services.map(({ icon: Icon, title, description }) => (
                <article className="dm-card" key={title}>
                  <span className="dm-card-icon">
                    <Icon size={26} />
                  </span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>

            <div className="dm-center">
              <Link to="/contact" className="dm-btn dm-btn-teal">
                Talk to us
              </Link>
            </div>
          </div>
        </section>

        {/* ================= SPLIT / CHANNELS ================= */}
        <section className="dm-split">
          <div className="dm-container dm-split-grid">
            <div className="dm-split-media">
              <img src={markImg} alt="Our marketing team at work" />
            </div>

            <div className="dm-split-panel">
              <h2>We help brands reach customers where they are</h2>
              <p>
                Strategy comes first, then execution. We choose the channels your audience already
                uses and measure every campaign, so you can see what is working.
              </p>

              <ul className="dm-chips">
                {platforms.map((platform) => (
                  <li key={platform}>{platform}</li>
                ))}
              </ul>

             
            </div>
          </div>
        </section>

        {/* ================= PROCESS ================= */}
        <section className="dm-process">
          <div className="dm-container">
            <div className="dm-section-head">
              <h2 className="dm-teal-title">Our approach</h2>
              <p>Strategy first. Results always.</p>
            </div>

            <ol className="dm-steps">
              {steps.map((step, i) => (
                <li key={step.title}>
                  <span className="dm-step-num">{i + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ================= CTA ================= */}
        <section className="dm-cta">
          <div className="dm-container dm-cta-inner">
            <div>
              <h2>Your next customer is already online.</h2>
              <p>Tell us about your business and we'll plan the right campaign.</p>
            </div>
            <Link to="/contact" className="dm-btn dm-btn-light">
              Start a conversation <ArrowRight size={15} />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}