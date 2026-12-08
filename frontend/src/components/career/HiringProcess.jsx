import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import "./HiringProcess.css";

const process = [
  {
    number: "01",
    title: "Apply Online",
    description:
      "Submit your application through our career portal with your latest resume and portfolio.",
  },
  {
    number: "02",
    title: "Resume Screening",
    description:
      "Our recruitment team carefully evaluates your skills, experience, and qualifications.",
  },
  {
    number: "03",
    title: "Technical Interview",
    description:
      "Showcase your technical knowledge, coding ability, and problem-solving skills.",
  },
  {
    number: "04",
    title: "HR Interview",
    description:
      "Discuss your goals, culture fit, communication skills, and career aspirations.",
  },
  {
    number: "05",
    title: "Offer & Onboarding",
    description:
      "Receive your offer letter and begin your journey with VProTech Digital.",
  },
];

/* ---------------------------------------------------------
   Curve geometry (viewBox units). The dots are placed with the
   same numbers, so they always sit exactly on the line.
   --------------------------------------------------------- */
const VB_W = 1000;
const VB_H = 560;

const POINTS = [
  [60, 340],
  [250, 250],
  [440, 330],
  [630, 200],
  [800, 90],
];

const buildPath = (pts) => {
  const [firstX, firstY] = pts[0];
  let d = `M 0 290 C 30 290 30 ${firstY} ${firstX} ${firstY}`;

  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i];
    const [x1, y1] = pts[i + 1];
    const mid = (x0 + x1) / 2;
    d += ` C ${mid} ${y0} ${mid} ${y1} ${x1} ${y1}`;
  }

  const [lastX, lastY] = pts[pts.length - 1];
  d += ` C ${lastX + 100} ${lastY} ${lastX + 100} 50 ${VB_W} 50`;
  return d;
};

const CURVE_PATH = buildPath(POINTS);

export default function HiringProcess() {
  return (
    <section className="hp-section">
      <div className="hp-circle" />

      <div className="hp-container">
        {/* HEADING (left) */}
        <motion.div
          className="hp-header"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <span className="hp-small">Hiring Process</span>
          <h2 className="hp-heading">Our Recruitment Process</h2>
          <p className="hp-desc">
            A transparent hiring process focused on finding passionate,
            innovative and talented professionals.
          </p>
         
        </motion.div>

        {/* CURVED TIMELINE */}
        <div className="hp-stage">
          <svg
            className="hp-curve"
            viewBox={`0 0 ${VB_W} ${VB_H}`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <motion.path
              d={CURVE_PATH}
              fill="none"
              stroke="#4F46E5"
              strokeWidth="3"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              transition={{ duration: 2.2, ease: "easeInOut" }}
              viewport={{ once: true }}
            />
          </svg>

          {process.map((step, index) => {
            const [x, y] = POINTS[index];
            const next = POINTS[index + 1];
            // text goes above the dot when the line drops after it,
            // so the text never sits on top of the line
            const place = next && next[1] > y ? "above" : "below";

            return (
              <motion.div
                key={step.number}
                className={`hp-step ${place}`}
                style={{
                  "--x": `${(x / VB_W) * 100}%`,
                  "--y": `${(y / VB_H) * 100}%`,
                }}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 * index }}
                viewport={{ once: true }}
              >
                <span className="hp-bignum">{step.number}</span>
                <span className="hp-dot" />

                <div className="hp-text">
                  <h3 className="hp-title">{step.title}</h3>
                  <p className="hp-step-desc">{step.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}