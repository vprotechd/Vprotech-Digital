import React from "react";

import "./ProcessSection.css";

/* ---- adjust this path to wherever your assets folder is ---- */
import shareImg from "../../assets/share.jpg";
import strategyImg from "../../assets/strategy.jpg";
import designImg from "../../assets/designn.jpg";

const steps = [
  {
    image: shareImg,
    title: "Share Your Requirements",
    desc: "Tell us about your business goals, website requirements, application needs, or digital challenges.",
  },
  {
    image: strategyImg,
    title: "Strategy & Planning",
    desc: "We prepare the perfect roadmap including design, development, timeline and execution plan.",
  },
  {
    image: designImg,
    title: "Design, Launch & Growth",
    desc: "Our experts build, test and launch your project while providing continuous support.",
  },
];

export default function ProcessSection() {
  return (
    <section className="pc-section">
      <h4 className="pc-small">WORKING PROCESS</h4>
      <h2 className="pc-title">How Can You Start?</h2>

      <div className="pc-grid">
        {steps.map((step, index) => (
          <article key={step.title} className="pc-card">
            <div className="pc-media">
              <img src={step.image} alt={step.title} draggable="false" />
              <span className="pc-step">STEP 0{index + 1}</span>
            </div>

            <div className="pc-text">
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}