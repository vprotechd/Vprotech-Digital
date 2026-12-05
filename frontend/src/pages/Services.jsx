import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Layers, Palette, LifeBuoy, ArrowRight, Headset, Code2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

import custom from "../assets/itand custom.jpg";
import expertiseBg from "../assets/digital.jpg";
import digital from "../assets/digi.jpg";
import fullstack from "../assets/full.jpg";
import mechanical from "../assets/design.jpg";
import internship from "../assets/interior.jpg";
import servicesBg from "../assets/services.jpg";
import { mediaService } from "../services/api";
import "./Services.css";

const services = [
  {
    id: "web-development",
    title: "Web Development",
    category: "Web solutions",
    desc: "Custom web applications, e-commerce websites, real estate platforms, hotel booking systems and business management solutions.",
    imageKey: "services_web",
    img: custom,
    path: "/webdevelopment",
    features: ["Business Websites", "Custom Web Applications", "E-Commerce Development", "Business Management Systems"],
  },
  {
    id: "android-app-development",
    title: "Android App Development",
    category: "Mobile solutions",
    desc: "Custom Android applications designed for startups, businesses and organizations with smooth, reliable digital experiences.",
    imageKey: "services_mobile",
    img: expertiseBg,
    path: "/mobile-apps",
    features: ["Custom Android Apps", "Business Applications", "API Integration", "Mobile Solutions"],
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    category: "Digital growth",
    desc: "Data-driven digital marketing strategies that help businesses improve visibility, connect with customers and generate leads.",
    imageKey: "services_marketing",
    img: digital,
    path: "/digital-marketing",
    features: ["Search Engine Optimization", "Social Media Marketing", "Google Ads", "Lead Generation"],
  },
  {
    id: "logo-designing",
    title: "Logo Designing",
    category: "Brand identity",
    desc: "Creative logo and visual identity solutions designed to give your business a professional and memorable brand presence.",
    imageKey: "services_logo",
    img: fullstack,
    path: "/logo-designing",
    features: ["Custom Logo Design", "Brand Identity", "Creative Concepts", "Marketing Graphics"],
  },
  {
    id: "website-design",
    title: "Website Design",
    category: "UI / UX design",
    desc: "Beautiful, responsive and user-focused website designs created to represent your brand and provide an engaging experience.",
    imageKey: "services_website_design",
    img: mechanical,
    path: "/website-design",
    features: ["Responsive Design", "UI / UX Design", "Corporate Websites", "Portfolio Websites"],
  },
  {
    id: "interior-designing",
    title: "Interior Designing",
    category: "Space design",
    desc: "Thoughtful residential and commercial interior design solutions that combine functionality, aesthetics and modern design.",
    imageKey: "services_interior",
    img: internship,
    path: "/interior-designing",
    features: ["Residential Interiors", "Commercial Interiors", "Space Planning", "Modern Design Concepts"],
  },
];

const whyCards = [
  {
    icon: Layers,
    title: "Business-focused",
    text: "We start with your goals and customers, then pick the technology that fits.",
  },
  {
    icon: Palette,
    title: "Modern design",
    text: "Clean, responsive interfaces that look right on every screen and match your brand.",
  },
  {
    icon: LifeBuoy,
    title: "Launch support",
    text: "We stay with you from the first idea through testing, deployment and after.",
  },
];

const steps = [
  { title: "Discover", text: "We learn about your business, goals, audience and requirements." },
  { title: "Plan", text: "We define the right technology, features and project structure." },
  { title: "Design", text: "We create interfaces and experiences aligned with your brand." },
  { title: "Develop", text: "Our team turns the approved concept into a working product." },
  { title: "Test & launch", text: "We test, deploy and help you take it live." },
];

export default function Services() {
  const navigate = useNavigate();
  const [cloudinaryImages, setCloudinaryImages] = useState({});

  useEffect(() => {
    let isMounted = true;

    const loadServiceImages = async () => {
      try {
        const response = await mediaService.getMedia();
        const mediaItems = response.media || [];
        const imageMap = {};

        mediaItems.forEach((item) => {
          if (item.key.startsWith("services_")) {
            imageMap[item.key] = item.imageUrl;
          }
        });

        if (isMounted) setCloudinaryImages(imageMap);
      } catch (error) {
        console.error("Failed to load Services images:", error);
      }
    };

    loadServiceImages();
    return () => {
      isMounted = false;
    };
  }, []);

  const scrollToServices = () => {
    document.getElementById("services-list")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="sv-page">
      {/* ================= HERO ================= */}
      <section
        className="sv-hero"
        style={{ backgroundImage: `url("${cloudinaryImages.services_hero || servicesBg}")` }}
      >
        <div className="sv-hero-overlay" />

        <motion.div
          className="sv-hero-content"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="sv-hero-tag">Our services</p>
          <h1>Digital solutions built around your business</h1>
          <p className="sv-hero-text">
            Websites, mobile apps, digital marketing, branding and design — practical work that helps
            your business move forward.
          </p>

          <div className="sv-hero-actions">
            <button className="sv-btn sv-btn-primary" onClick={scrollToServices}>
              Get started <ArrowRight size={15} />
            </button>
            <button className="sv-btn sv-btn-light" onClick={() => navigate("/contact")}>
              Contact us
            </button>
          </div>
        </motion.div>

        <svg
          className="sv-wave"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0,50 C200,95 420,118 720,104 C1040,88 1230,20 1440,38 L1440,121 L0,121 Z" />
        </svg>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="sv-why">
        <div className="sv-container sv-why-grid">
          <div className="sv-why-intro">
            <span className="sv-kicker">Why choose us</span>
            <h2>Why people choose our services</h2>
            <p>
              We combine technology, creativity and business understanding to deliver solutions
              designed around your requirements, from the first idea to the final product.
            </p>
          </div>

          <div className="sv-why-cards">
            {whyCards.map(({ icon: Icon, title, text }) => (
              <div className="sv-why-card" key={title}>
                <span className="sv-why-icon">
                  <Icon size={22} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
                <button className="sv-link" onClick={scrollToServices}>
                  See services
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= ABOUT / SPLIT ================= */}
      <section className="sv-split">
        <div className="sv-container sv-split-grid">
          <div className="sv-split-media">
            <img
              className="sv-split-img-main"
              src={cloudinaryImages.services_about || custom}
              alt="Our team at work"
            />
            <img
              className="sv-split-img-small"
              src={cloudinaryImages.services_about_small || digital}
              alt=""
            />
            <div className="sv-badge">
              <Layers size={26} />
              <div>
                <strong>6 services</strong>
                <span>under one roof</span>
              </div>
            </div>
          </div>

          <div className="sv-split-text">
            <span className="sv-kicker">What we offer</span>
            <h2>Connecting people and technology</h2>
            <p>
              Everything you need for your digital journey is handled by one team, so your website,
              app, marketing and branding all work together instead of being pieced together from
              different vendors.
            </p>

            <div className="sv-split-points">
              <div>
                <span className="sv-point-icon"><Code2 size={20} /></span>
                <p>Skilled developers and designers</p>
              </div>
              <div>
                <span className="sv-point-icon"><Headset size={20} /></span>
                <p>Responsive support for clients</p>
              </div>
            </div>

            <button className="sv-btn sv-btn-primary" onClick={() => navigate("/contact")}>
              Get a quote <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="sv-services" id="services-list">
        <div className="sv-container">
          <div className="sv-section-head">
            <span className="sv-kicker">Our expertise</span>
            <h2>Explore our services</h2>
            <p>Choose the solution that fits your business needs.</p>
          </div>

          <div className="sv-grid">
            {services.map((service) => (
              <article className="sv-card" key={service.id}>
                <div className="sv-card-image">
                  <img src={cloudinaryImages[service.imageKey] || service.img} alt={service.title} />
                </div>

                <div className="sv-card-body">
                  <span className="sv-card-cat">{service.category}</span>
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>

                  <ul className="sv-features">
                    {service.features.map((feature) => (
                      <li key={feature}>
                        <CheckCircle2 size={15} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    className="sv-link"
                    onClick={() => navigate(service.path)}
                    aria-label={`Explore ${service.title}`}
                  >
                    Read details <ArrowRight size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROCESS ================= */}
      <section className="sv-process">
        <div className="sv-container">
          <div className="sv-section-head">
            <span className="sv-kicker">How we work</span>
            <h2>From idea to launch</h2>
            <p>A simple, transparent process that turns your requirements into a reliable product.</p>
          </div>

          <ol className="sv-steps">
            {steps.map((step, i) => (
              <li key={step.title}>
                <span className="sv-step-num">{i + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="sv-cta">
        <div className="sv-container sv-cta-inner">
          <div>
            <h2>Have an idea? Let's bring it to life.</h2>
            <p>Tell us what you want to build and we'll help you find the right solution.</p>
          </div>
          <button className="sv-btn sv-btn-light" onClick={() => navigate("/contact")}>
            Start a conversation <ArrowRight size={15} />
          </button>
        </div>
      </section>
    </main>
  );
}