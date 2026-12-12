
import React from "react";
import { FaPhoneAlt } from "react-icons/fa";
import "./CallButton.css";

const CallButton = () => {
  const phoneNumber = "+918894110026";

  return (
    <a
      href={`tel:${phoneNumber}`}
      className="call-float"
      aria-label="Call VProTech Digital"
    >
      <span className="call-icon-wrap">
        <FaPhoneAlt />
      </span>
    </a>
  );
};

export default CallButton;
