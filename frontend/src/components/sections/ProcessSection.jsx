import React, { useEffect, useState } from "react";
import {
  FaClipboardList,
  FaMapSigns,
  FaRocket,
  FaTrophy,
} from "react-icons/fa";

import "./ProcessSection.css";

/* ---- adjust this path to wherever your assets folder is ---- */
import shareImg from "../../assets/share.jpg";
import strategyImg from "../../assets/strategy.jpg";
import designImg from "../../assets/designn.jpg";

const steps = [
  {
    icon: <FaClipboardList />,
    title: "Share Your Requirements",
    desc: "Tell us about your business goals, website requirements, application needs, or digital challenges.",
  },
  {
    icon: <FaMapSigns />,
    title: "Strategy & Planning",
    desc: "We prepare the perfect roadmap including design, development, timeline and execution plan.",
  },
  {
    icon: <FaRocket />,
    title: "Design, Launch & Growth",
    desc: "Our experts build, test and launch your project while providing continuous support.",
  },
];

const AUTO_MS = 4000; // how long each step stays highlighted

export default function ProcessSection() {
  const [active, setActive] = useState(0);

  /* auto-highlight the steps one by one */
  useEffect(() => {
    const id = setTimeout(
      () => setActive((a) => (a + 1) % steps.length),
      AUTO_MS
    );
    return () => clearTimeout(id);
  }, [active]);

  return (
    <section className="pc-section">
      <div className="pc-wrap">
        {/* ================= LEFT : IMAGE COLLAGE ================= */}
        <div className="pc-collage">
          <div className="pc-img pc-img-main">
            <img src={shareImg} alt="Share your requirements" draggable="false" />
          </div>

          <div className="pc-img pc-img-top">
            <img src={strategyImg} alt="Strategy and planning" draggable="false" />
          </div>

          <div className="pc-img pc-img-bottom">
            <img src={designImg} alt="Design, launch and growth" draggable="false" />
          </div>

          {/* experience badge */}
          <div className="pc-badge">
            <span className="pc-badge-icon">
              <FaTrophy />
            </span>
            <div>
              <strong>5+</strong>
              <small>Years Of Experience</small>
            </div>
          </div>
        </div>

        {/* ================= RIGHT : CONTENT ================= */}
        <div className="pc-content">
          <h2 className="pc-title">
            How Can You Start
            <br />
            Your Project?
          </h2>

          <p className="pc-lead">
            Three simple steps take your idea from a first conversation to a
            live, growing product. Tell us what you need and we handle the
            rest.
          </p>

          <div className="pc-steps">
            {steps.map((s, i) => (
              <article
                key={s.title}
                className={`pc-step ${i === active ? "is-active" : ""}`}
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                <span className="pc-step-icon">{s.icon}</span>
                <div className="pc-step-body">
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="pc-foot">
            <div className="pc-person">
             
              
            </div>

            <a href="/services" className="pc-btn">
              Explore More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}