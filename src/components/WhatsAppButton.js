import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import "./WhatsAppButton.css";

function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/917382463486"
      target="_blank"
      rel="noopener noreferrer"
      className="wa-btn"
    >
      <FaWhatsapp />
    </a>
  );
}

export default WhatsAppButton;