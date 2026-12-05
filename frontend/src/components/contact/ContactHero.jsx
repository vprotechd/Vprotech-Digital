import React from "react";
import { motion } from "framer-motion";
import contactImage from "../../assets/conn.jpg";

export default function ContactHero() {
  return (
    <section
      className="ct-hero"
      style={{ "--ct-hero-img": `url(${contactImage})` }}
    >
      <motion.div
        className="ct-hero-inner"
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <h1>Contact us</h1>
        <p>
          VProTech Digital is ready to provide the right solution according to
          your needs
        </p>
      </motion.div>

      <style>{`
        .ct-hero {
          position: relative;
          padding: 170px 24px 210px;
          text-align: center;
          color: #fff;
          background-image:
            linear-gradient(180deg, rgba(9, 36, 104, 0.88) 0%, rgba(23, 105, 224, 0.78) 100%),
            var(--ct-hero-img);
          background-size: cover;
          background-position: center;
          clip-path: polygon(0 0, 100% 0, 100% 86%, 0 100%);
        }

        .ct-hero-inner {
          max-width: 640px;
          margin: 0 auto;
        }

        .ct-hero h1 {
          font-family: inherit;
          margin: 0 0 14px;
          font-size: clamp(32px, 4.5vw, 46px);
          font-weight: 700;
          line-height: 1.15;
          color: #fff;
        }

        .ct-hero p {
          margin: 0 auto;
          max-width: 460px;
          font-size: clamp(15px, 1.6vw, 17px);
          line-height: 1.7;
          color: rgba(255, 255, 255, 0.9);
        }

        @media (max-width: 768px) {
          .ct-hero {
            padding: 130px 20px 170px;
            clip-path: polygon(0 0, 100% 0, 100% 92%, 0 100%);
          }
        }
      `}</style>
    </section>
  );
}