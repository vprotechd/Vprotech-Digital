import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function CareerCTA() {
  return (
    <section style={styles.section}>
      <motion.div
        style={styles.card}
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        {/* ---------- decorative outlined shapes (right side) ---------- */}
        <div style={styles.grid} />
        <div style={{ ...styles.shape, ...styles.circle }} />
        <div style={{ ...styles.shape, ...styles.roundRect }} />
        <div style={{ ...styles.shape, ...styles.tallRect }} />
        <div style={{ ...styles.shape, ...styles.smallRect }} />

        {/* ---------- content ---------- */}
        <div style={styles.content}>
          <motion.p
            style={styles.smallHeading}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
          >
            START YOUR JOURNEY
          </motion.p>

          <motion.h2
            style={styles.heading}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            viewport={{ once: true }}
          >
            Ready to build your future with VProTech Digital?
          </motion.h2>

          <motion.p
            style={styles.description}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            viewport={{ once: true }}
          >
            Join a passionate team of innovators, developers, designers, and
            technology enthusiasts. Whether you're an experienced professional
            or a student beginning your career, exciting opportunities await
            you.
          </motion.p>

          <motion.div
            style={styles.buttons}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            viewport={{ once: true }}
          >
            <Link to="/services" style={styles.primaryBtn}>
              View services
            </Link>
            <Link to="/contact" style={styles.secondaryBtn}>
              Contact us
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

const line = "rgba(255,255,255,.22)";

const styles = {
  section: {
    padding: "40px 5%",
    background: "linear-gradient(180deg, #f8faff 0%, #eef2ff 100%)",
  },

  card: {
    position: "relative",
    overflow: "hidden",
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "clamp(40px, 6vw, 72px) clamp(24px, 6vw, 72px)",
    borderRadius: "24px",
    background: "#2563eb",
    boxShadow: "0 30px 60px rgba(37, 99, 235, 0.25)",
  },

  grid: {
    position: "absolute",
    inset: 0,
    backgroundImage: `linear-gradient(${"rgba(255,255,255,.07)"} 1px, transparent 1px), linear-gradient(90deg, ${"rgba(255,255,255,.07)"} 1px, transparent 1px)`,
    backgroundSize: "44px 44px",
    pointerEvents: "none",
  },

  shape: {
    position: "absolute",
    border: `1.5px solid ${line}`,
    pointerEvents: "none",
  },
  circle: {
    width: "220px",
    height: "220px",
    borderRadius: "50%",
    right: "26%",
    bottom: "-60px",
  },
  roundRect: {
    width: "130px",
    height: "150px",
    borderRadius: "24px",
    right: "28%",
    top: "30px",
    transform: "rotate(-12deg)",
  },
  tallRect: {
    width: "130px",
    height: "300px",
    borderRadius: "28px",
    right: "12%",
    top: "20px",
    transform: "rotate(28deg)",
  },
  smallRect: {
    width: "70px",
    height: "70px",
    borderRadius: "18px",
    right: "6%",
    top: "60px",
    transform: "rotate(45deg)",
  },

  content: {
    position: "relative",
    zIndex: 2,
    maxWidth: "620px",
    textAlign: "left",
  },

  smallHeading: {
    margin: "0 0 14px",
    color: "#bfdbfe",
    fontSize: "13px",
    fontWeight: 700,
    letterSpacing: "3px",
  },

  heading: {
    margin: "0 0 18px",
    color: "#ffffff",
    fontFamily: '"Playfair Display", Georgia, "Times New Roman", serif',
    fontSize: "clamp(30px, 4.5vw, 52px)",
    fontWeight: 800,
    lineHeight: 1.15,
  },

  description: {
    margin: "0 0 30px",
    color: "rgba(255,255,255,.88)",
    fontSize: "clamp(15px, 1.6vw, 18px)",
    lineHeight: 1.75,
  },

  buttons: {
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "22px",
  },

  primaryBtn: {
    padding: "14px 30px",
    borderRadius: "10px",
    background: "#ffffff",
    color: "#2563eb",
    fontSize: "15px",
    fontWeight: 700,
    textDecoration: "none",
    boxShadow: "0 10px 24px rgba(15, 23, 42, 0.2)",
  },

  secondaryBtn: {
    color: "#ffffff",
    fontSize: "15px",
    fontWeight: 600,
    textDecoration: "none",
  },
};