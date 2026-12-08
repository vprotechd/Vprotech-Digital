import React, { useEffect, useState } from "react";
import { FaClipboardList, FaMapSigns, FaRocket } from "react-icons/fa";

import "./ProcessSection.css";

/* ---- adjust this path to wherever your assets folder is ---- */
import shareImg from "../../assets/share.jpg";
import strategyImg from "../../assets/strategy.jpg";
import designImg from "../../assets/designn.jpg";

const steps = [
  {
    image: shareImg,
    icon: <FaClipboardList />,
    title: "Share Your Requirements",
    desc: "Tell us about your business goals, website requirements, application needs, or digital challenges.",
  },
  {
    image: strategyImg,
    icon: <FaMapSigns />,
    title: "Strategy & Planning",
    desc: "We prepare the perfect roadmap including design, development, timeline and execution plan.",
  },
  {
    image: designImg,
    icon: <FaRocket />,
    title: "Design, Launch & Growth",
    desc: "Our experts build, test and launch your project while providing continuous support.",
  },
];

const AUTO_MS = 5000; // time each slide stays on screen

/* position (in % of the circle's box) on a ring just outside the photo */
const onRing = (deg, radius = 55) => {
  const r = (deg * Math.PI) / 180;
  return {
    left: `${50 + radius * Math.cos(r)}%`,
    top: `${50 + radius * Math.sin(r)}%`,
  };
};

const DOT_ANGLES = [112, 94, 76];

export default function ProcessSection() {
  const [active, setActive] = useState(0);

  /* auto-slide; restarts whenever the slide changes */
  useEffect(() => {
    const id = setTimeout(
      () => setActive((a) => (a + 1) % steps.length),
      AUTO_MS
    );
    return () => clearTimeout(id);
  }, [active]);

  return (
    <section className="pc-section">
      {/* ======================= HERO ======================= */}
      <div className="pc-hero">
        <div className="pc-hero-text">
          <h1>
            How Can You <strong>Start</strong> Your Project?
          </h1>
          <p>
            Three simple steps take your idea from a first conversation to a
            live, growing product. Tell us what you need and we handle the
            rest.
          </p>
          <a href="/contact" className="pc-btn">
            Get Started
          </a>

         
        </div>

        <div className="pc-visual">
          <div className="pc-halo" />

          <div className="pc-circle">
            {steps.map((s, i) => (
              <img
                key={s.title}
                src={s.image}
                alt={s.title}
                draggable="false"
                className={i === active ? "is-active" : ""}
              />
            ))}
          </div>

          {/* round "1/3" progress indicator */}
         

          {/* dots along the arc */}
          {steps.map((s, i) => (
            <button
              key={s.title}
              type="button"
              aria-label={`Show step ${i + 1}`}
              className={`pc-dot ${i === active ? "is-active" : ""}`}
              style={onRing(DOT_ANGLES[i], 56)}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
      </div>

      {/* ======================= STEP CARDS ======================= */}
      <div className="pc-cards-wrap" id="pc-steps">
        <h2 className="pc-heading">
          Our Simple <strong>Working Process</strong>
        </h2>

        <div className="pc-cards">
          {steps.map((s, i) => (
            <article
              key={s.title}
              className={`pc-card ${i === active ? "is-active" : ""}`}
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              <span className="pc-icon">{s.icon}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <a href="/contact">
                <u>START NOW</u>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}