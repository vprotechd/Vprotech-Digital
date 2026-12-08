import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import "./FAQ.css";

const faqs = [
  {
    question: "How can I apply for a job at VProTech Digital?",
    answer:
      "You can apply through our Careers page by selecting a suitable position and clicking the 'Apply Now' button. Our recruitment team will review your application and contact shortlisted candidates.",
  },
  {
    question: "Do you offer internship programs?",
    answer:
      "Yes. We offer industry-oriented internships in MERN Stack, AI, UI/UX Design, Digital Marketing, Cloud Computing, Cyber Security, and other emerging technologies.",
  },
  {
    question: "Can freshers apply for jobs?",
    answer:
      "Absolutely. We encourage talented fresh graduates and students with strong technical skills to apply for entry-level positions and internship opportunities.",
  },
  {
    question: "Is remote work available?",
    answer:
      "Depending on the role and project requirements, we offer on-site, hybrid, and remote work opportunities to provide flexibility for our employees.",
  },
  {
    question: "How long does the hiring process take?",
    answer:
      "The hiring process generally takes one to three weeks, depending on the position and interview stages.",
  },
];

const PlusIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="16"
    height="16"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M12 5v14M5 12h14" />
  </svg>
);

const ArrowIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="12"
    height="12"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export default function FAQ() {
  const [active, setActive] = useState(0); // first question open by default

  const toggle = (index) => {
    setActive(active === index ? null : index);
  };

  return (
    <section className="faq-section">
      {/* HEADING */}
      <motion.div
        className="faq-header"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        

        <h2 className="faq-title">Common Questions</h2>
      </motion.div>

      {/* QUESTIONS */}
      <div className="faq-list">
        {faqs.map((faq, index) => {
          const isOpen = active === index;

          return (
            <motion.div
              key={index}
              className={`faq-item ${isOpen ? "open" : ""}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <button
                type="button"
                className="faq-row"
                onClick={() => toggle(index)}
                aria-expanded={isOpen}
              >
                <span className="faq-number">{index + 1}</span>
                <span className="faq-question">{faq.question}</span>
                <span className="faq-toggle">
                  <PlusIcon />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    style={{ overflow: "hidden" }}
                  >
                    <p className="faq-answer">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* FOOTER */}
      <div className="faq-footer">
        <p>Have any other questions?</p>
        <Link to="/contact" className="faq-contact">
          Contact Us
          <span className="faq-contact-icon">
            <ArrowIcon />
          </span>
        </Link>
      </div>
    </section>
  );
}