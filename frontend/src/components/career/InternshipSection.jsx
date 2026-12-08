import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaLaptopCode,
  FaUserTie,
  FaRocket,
  FaLayerGroup,
  FaReact,
  FaNodeJs,
  FaBrain,
  FaPenNib,
  FaShieldAlt,
  FaBullhorn,
} from "react-icons/fa";

import "./InternshipSection.css";

const DOMAINS = [
  { icon: <FaLayerGroup />, label: "MERN Stack" },
  { icon: <FaReact />, label: "React.js" },
  { icon: <FaNodeJs />, label: "Node.js" },
  { icon: <FaBrain />, label: "AI & ML" },
  { icon: <FaPenNib />, label: "UI / UX Design" },
  { icon: <FaShieldAlt />, label: "Cyber Security" },
  { icon: <FaBullhorn />, label: "Digital Marketing" },
];

const FEATURES = [
  {
    icon: <FaLaptopCode />,
    title: "Work on Live Projects",
    text: "Apply what you learn to live projects and get hands-on experience of real-world software development.",
  },
  {
    icon: <FaUserTie />,
    title: "Learn from Expert Mentors",
    text: "Collaborate with experienced mentors who guide you through every task and clear your doubts.",
  },
  {
    icon: <FaRocket />,
    title: "Build Career-Ready Skills",
    text: "Bridge the gap between academic learning and the industry with practical, job-focused skills.",
  },
];

export default function InternshipSection() {
  return (
    <section className="intern-section">
      <div className="intern-container">
        {/* HEADING */}
        <motion.div
          className="intern-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="intern-eyebrow">Internship Program</span>

          <h2 className="intern-title">
            Launch Your Career with <span>Industry Experience</span>
          </h2>

          <p className="intern-description">
            At VProTech Digital, our internship programs are designed to bridge
            the gap between academic learning and real-world software
            development, so you can build practical skills for a successful
            career in technology.
          </p>
        </motion.div>

        {/* DOMAINS CARD */}
        <motion.div
          className="intern-domains-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <h3 className="intern-domains-title">
            Choose from our internship domains
          </h3>

          <ul className="intern-domains-row">
            {DOMAINS.map((domain) => (
              <li className="intern-domain" key={domain.label}>
                <span className="intern-domain-icon">{domain.icon}</span>
                <span className="intern-domain-label">{domain.label}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* FEATURE CARDS */}
        <div className="intern-cards">
          {FEATURES.map((feature, index) => (
            <motion.article
              className="intern-card"
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 * index }}
              viewport={{ once: true }}
            >
              <span className="intern-card-icon">{feature.icon}</span>

              <h4 className="intern-card-title">{feature.title}</h4>
              <p className="intern-card-text">{feature.text}</p>

              <Link to="/register" className="intern-card-link">
                Apply now <FaArrowRight />
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}