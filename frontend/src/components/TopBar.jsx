import React from "react";
import { FaEnvelope, FaWhatsapp } from "react-icons/fa";
import "./TopBar.css";

const TopBar = () => {
  return (
    <div className="vpro-topbar">
      <div className="vpro-topbar-left">
          <FaEnvelope />
        <a href="mailto:vprotechdigitalmohali@gmail.com">
        
          <span>vprotechdigitalmohali@gmail.com</span>
        </a>
      </div>

      <div className="vpro-topbar-right">
        <a href="tel:+918894110026">
          <span>+91 88941 10026</span>
        </a>

        <span className="topbar-divider"></span>

        <a href="tel:+911724639508">
          <span>+91 1724639508</span>
        </a>

        <span className="topbar-divider"></span>

        <a
          href="https://wa.me/918894110026"
          target="_blank"
          rel="noopener noreferrer"
          className="topbar-whatsapp"
        >
          <FaWhatsapp />
          <span>Chat on WhatsApp</span>
        </a>
      </div>
    </div>
  );
};

export default TopBar;