// src/pages/WebsiteDesign.jsx

import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  Monitor,
  LayoutTemplate,
  Briefcase,
  ShoppingCart,
} from "lucide-react";
import Navbar from "../components/Navbar";
import webdImg from "../assets/webd.jpg";
import "./WebsiteDesign.css";

const services = [
  {
    icon: Monitor,
    title: "Responsive Website Design",
    description: "Modern layouts that look clean and consistent on desktops, tablets and smartphones.",
  },
  {
    icon: LayoutTemplate,
    title: "UI/UX Design",
    description: "User-focused interfaces that make websites simple, engaging and easy to navigate.",
  },
  {
    icon: Briefcase,
    title: "Business Websites",
    description: "Professional designs that communicate your brand and build customer trust.",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Design",
    description: "Conversion-focused store designs built around a smooth shopping experience.",
  },
];

const designFocus = [
  "Responsive Layouts",
  "Clean Interfaces",
  "User Experience",
  "Brand Consistency",
  "Conversion Focus",
  "Modern Visuals",
];

const steps = [
  { title: "Discover", desc: "Understand your brand, goals, audience and website requirements." },
  { title: "Structure", desc: "Plan the layout, content hierarchy and user journey." },
  { title: "Design", desc: "Create a polished visual experience aligned with your brand." },
  { title: "Refine", desc: "Review the design and make improvements before final delivery." },
];

export default function WebsiteDesign() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Navbar />

      <main className="ws-page">
        {/* ================= HERO ================= */}
        <section className="ws-hero">
          <div className="ws-container ws-hero-grid">
            <motion.div
              className="ws-hero-content"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <h1>
                <span className="ws-red">Websites</span>
                <span>Designed to</span>
                <span>
                  Make an <b className="ws-red">Impact</b>
                </span>
              </h1>

              <p>
                We create modern, responsive and user-focused website designs that make your brand
                look professional and give your audience a better digital experience.
              </p>

              <div className="ws-hero-buttons">
                <Link to="/contact" className="ws-btn ws-btn-red">
                  Start your project
                </Link>
                <Link to="/services" className="ws-btn ws-btn-outline">
                  Back to services
                </Link>
              </div>
            </motion.div>

            <div className="ws-hero-visual">
              <div className="ws-blob">
                <img src={webdImg} alt="Website design" />
              </div>
            </div>
          </div>
        </section>

        {/* ================= SPLIT: SERVICES ================= */}
        <section className="ws-split">
          <div className="ws-container ws-split-grid">
            <div className="ws-split-visual">
              <div className="ws-blob ws-blob-left">
                <img src={webdImg} alt="" />
              </div>
            </div>

            <div className="ws-split-text">
              <h2>
                Design that looks good. <span className="ws-red">Works better.</span>
              </h2>
              <p>
                Every website is designed around your brand, audience and business goals, so it
                looks right and does its job.
              </p>

              <ul className="ws-services">
                {services.map(({ icon: Icon, title, description }) => (
                  <li key={title}>
                    <span className="ws-service-icon">
                      <Icon size={20} />
                    </span>
                    <div>
                      <h3>{title}</h3>
                      <p>{description}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="ws-hero-buttons">
                <Link to="/contact" className="ws-btn ws-btn-red">
                  Get a quote
                </Link>
                <Link to="/services" className="ws-btn ws-btn-outline">
                  All services
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ================= DESIGN FOCUS ================= */}
        <section className="ws-focus">
          <div className="ws-container">
            <div className="ws-section-head">
              <h2>
                Built around the <span className="ws-red">experience</span>
              </h2>
              <p>The principles behind every design we deliver.</p>
            </div>

            <ul className="ws-focus-list">
              {designFocus.map((item) => (
                <li key={item}>
                  <span className="ws-check">
                    <Check size={14} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ================= PROCESS ================= */}
        <section className="ws-process">
          <div className="ws-container">
            <div className="ws-section-head">
              <h2>
                From idea to <span className="ws-red">interface</span>
              </h2>
              <p>
                A focused design process that turns your requirements into a polished digital
                experience.
              </p>
            </div>

            <ol className="ws-steps">
              {steps.map((step, i) => (
                <li key={step.title}>
                  <span className="ws-step-num">{i + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ================= CTA ================= */}
        <section className="ws-cta">
          <div className="ws-container ws-cta-inner">
            <div>
              <h2>Your website should look as good as your business.</h2>
              <p>Tell us what you need and we'll start designing.</p>
            </div>
            <Link to="/contact" className="ws-btn ws-btn-white">
              Start a conversation <ArrowRight size={15} />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}