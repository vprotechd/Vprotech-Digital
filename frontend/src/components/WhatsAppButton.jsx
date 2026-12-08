import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import "./WhatsAppButton.css";

const WhatsAppButton = () => {
  const phoneNumber = "918894110026";

  const message = encodeURIComponent(
    "Hello VProTech Digital! I would like to know more about your services."
  );

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      className="whatsapp-float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with VProTech Digital on WhatsApp"
    >
      <span className="whatsapp-icon-wrap">
        <FaWhatsapp />
      </span>
     
    </a>
  );
};

export default WhatsAppButton;