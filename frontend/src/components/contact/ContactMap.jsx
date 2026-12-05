import React from "react";
import { motion } from "framer-motion";

const MAP_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6859.885337398972!2d76.70531749999999!3d30.720012099999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fef498d23648f%3A0xb55c9dcea6ec26b!2sVproTech%20Digital!5e0!3m2!1sen!2sin!4v1783322735652!5m2!1sen!2sin";

const DIRECTIONS_URL =
  "https://www.google.com/maps/search/?api=1&query=VproTech+Digital+Mohali";

export default function ContactMap() {
  return (
    <section className="ct-map">
    

      <iframe
        title="VProTech Digital Location"
        src={MAP_SRC}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />

      <style>{`
        .ct-map {
          position: relative;
          width: 100%;
          background: #e8eef7;
        }

        .ct-map iframe {
          display: block;
          width: 100%;
          height: 480px;
          border: 0;
        }

        .ct-map-card {
          position: absolute;
          top: 20px;
          left: max(24px, calc((100% - 1020px) / 2));
          z-index: 2;
          max-width: 290px;
          padding: 16px 18px;
          background: #fff;
          border-radius: 10px;
          box-shadow: 0 10px 30px rgba(15, 23, 42, 0.18);
        }

        .ct-map-card h3 {
          margin: 0 0 6px;
          font-size: 15px;
          font-weight: 700;
          color: #172033;
        }

        .ct-map-card p {
          margin: 0 0 10px;
          font-size: 12.5px;
          line-height: 1.6;
          color: #64748b;
        }

        .ct-map-card a {
          font-size: 13px;
          font-weight: 600;
          color: #1769e0;
          text-decoration: none;
        }

        .ct-map-card a:hover {
          text-decoration: underline;
        }

        @media (max-width: 768px) {
          .ct-map iframe {
            height: 380px;
          }

          .ct-map-card {
            top: 12px;
            left: 12px;
            right: 12px;
            max-width: none;
          }
        }
      `}</style>
    </section>
  );
}