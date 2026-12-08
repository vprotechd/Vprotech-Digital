import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

import "./StatsSection.css";

/* ============================================================
   COUNTER HOOK
   Counts from 0 to `target` once the section scrolls into view
============================================================ */

function useCounter(target, inView, duration = 2000, decimals = 0) {
  const [value, setValue] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!inView || startedRef.current) return;
    startedRef.current = true;

    const start = performance.now();
    let frame;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out
      setValue(eased * target);

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target, duration]);

  return decimals
    ? value.toFixed(decimals)
    : Math.floor(value).toLocaleString("en-IN");
}

/* ============================================================
   SINGLE STAT
============================================================ */

function Stat({ stat, index, inView }) {
  const count = useCounter(stat.value, inView, 2000 + index * 150, stat.decimals);

  return (
    <motion.div
      className="vst-item"
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.12 }}
    >
      <div className="vst-value">
        <span>{count}</span>
        {stat.suffix && <em>{stat.suffix}</em>}
      </div>
      <p className="vst-label">{stat.label}</p>
    </motion.div>
  );
}

/* ============================================================
   STATS SECTION
============================================================ */

const stats = [
  { value: 40, suffix: "+", label: "projects delivered" },
  { value: 25, suffix: "+", label: "happy clients" },
  { value: 10000, suffix: "+", label: "students trained" },
  /* add more, e.g. { value: 4.9, decimals: 1, label: "average rating" } */
];

export default function StatsSection() {
  const ref = useRef(null);
  // fires once, when ~30% of the row is visible while scrolling
  const inView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section className="vst-section" ref={ref}>
      <div className="vst-row">
        {stats.map((stat, index) => (
          <Stat key={stat.label} stat={stat} index={index} inView={inView} />
        ))}
      </div>
    </section>
  );
}