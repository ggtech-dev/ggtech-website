import React from 'react';
import Icon from './Icon';
import siteConfig from '../data/siteConfig';
import './FloatingContact.css';

// One-tap green WhatsApp button: opens a chat with our number
// (WhatsApp app on phones, WhatsApp Web/Desktop on computers).
function FloatingContact() {
  return (
    <a
      href={siteConfig.whatsappChatHref}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-whatsapp"
      aria-label="Chat with us on WhatsApp"
    >
      <span className="fw-label">Chat with us</span>
      <span className="fw-btn">
        <Icon name="whatsapp" size={30} />
      </span>
    </a>
  );
}

export default FloatingContact;
