import React from "react";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

const contactInfo = [
  {
    icon: <FaMapMarkerAlt />,
    title: "Head Office",
    lines: [
      "SCF-116 A, Second Floor, Phase 5, Industrial Area, Sector 58, Sahibzada Ajit Singh Nagar, Punjab 160055",
    ],
  },
  {
    icon: <FaEnvelope />,
    title: "Email Us",
    lines: ["vprotechdigitalmohali@gmail.com"],
    href: (v) => `mailto:${v}`,
  },
  {
    icon: <FaPhoneAlt />,
    title: "Call Us",
    lines: ["+91 8894110026", "+91 1724639508"],
    href: (v) => `tel:${v.replace(/\s/g, "")}`,
  },
];

// TODO: replace "#" with your real social profile links
const socials = [
  { icon: <FaFacebookF />, label: "Facebook", url: "https://www.facebook.com/vprotechdigital/?_rdr" },
  { icon: <FaInstagram />, label: "Instagram", url: "https://www.instagram.com/vprotech_digitalx/" },
  { icon: <FaLinkedinIn />, label: "LinkedIn", url: "https://in.linkedin.com/company/vprotechdigital" },
  { icon: <FaYoutube />, label: "YouTube", url: "https://www.youtube.com/@vprotechdigital5980" },
];

export default function ContactInfo({ embedded = false }) {
  // The card in ContactForm renders this panel. If the page also renders
  // <ContactInfo /> on its own, it stays hidden so nothing shows twice.
  if (!embedded) return null;

  return (
    <div className="ct-info">
      <h2>Get in touch</h2>
      <p className="ct-info-intro">
        Tell us about your project, internship query or business idea and our
        team will get back to you.
      </p>

      <ul className="ct-info-list">
        {contactInfo.map((item) => (
          <li key={item.title}>
            <span className="ct-info-icon">{item.icon}</span>
            <div>
              <h3>{item.title}</h3>
              {item.lines.map((line) =>
                item.href ? (
                  <a key={line} href={item.href(line)}>
                    {line}
                  </a>
                ) : (
                  <p key={line}>{line}</p>
                )
              )}
            </div>
          </li>
        ))}
      </ul>

      <h3 className="ct-follow">Follow our social media</h3>
      <div className="ct-socials">
        {socials.map((s) => (
          <a key={s.label} href={s.url} aria-label={s.label}>
            {s.icon}
          </a>
        ))}
      </div>

      <style>{`
        .ct-info {
          padding: 56px 44px;
          background: #f4f7fc;
        }

        .ct-info h2,
        .ct-info h3 {
          font-family: inherit;
        }

        .ct-info h2 {
          margin: 0 0 12px;
          font-size: 28px;
          font-weight: 700;
          color: #172033;
        }

        .ct-info-intro {
          margin: 0 0 28px;
          max-width: 300px;
          font-size: 15px;
          line-height: 1.7;
          color: #64748b;
        }

        .ct-info-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 22px;
        }

        .ct-info-list li {
          display: flex;
          align-items: flex-start;
          gap: 14px;
        }

        .ct-info-icon {
          display: grid;
          place-items: center;
          flex-shrink: 0;
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: #1769e0;
          color: #fff;
          font-size: 15px;
        }

        .ct-info-list h3 {
          margin: 0 0 4px;
          font-size: 16px;
          font-weight: 700;
          color: #172033;
        }

        .ct-info-list p,
        .ct-info-list a {
          display: block;
          margin: 0 0 2px;
          font-size: 14.5px;
          line-height: 1.6;
          color: #475569;
          text-decoration: none;
          word-break: break-word;
        }

        .ct-info-list a:hover {
          color: #1769e0;
        }

        .ct-follow {
          margin: 32px 0 12px;
          font-size: 14px;
          font-weight: 700;
          color: #172033;
        }

        .ct-socials {
          display: flex;
          gap: 8px;
        }

        .ct-socials a {
          display: grid;
          place-items: center;
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: #1769e0;
          color: #fff;
          font-size: 13px;
          transition: background 0.2s ease;
        }

        .ct-socials a:hover {
          background: #0f4fb0;
        }

        .ct-socials a:focus-visible {
          outline: 3px solid rgba(23, 105, 224, 0.4);
          outline-offset: 2px;
        }

        @media (max-width: 560px) {
          .ct-info {
            padding: 34px 24px;
          }
        }
      `}</style>
    </div>
  );
}