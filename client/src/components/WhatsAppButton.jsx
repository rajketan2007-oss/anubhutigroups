import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/company';

const WhatsAppButton = () => {
  const href = buildWhatsAppUrl(
    'Hello Anubhuti Group, I would like to inquire about your Construction, Realtor, or Interior services.'
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="btn-whatsapp"
      aria-label="Chat with Anubhuti Group on WhatsApp"
    >
      <MessageCircle size={26} />
      <span className="btn-whatsapp-tooltip">Chat with us on WhatsApp</span>
    </a>
  );
};

export default WhatsAppButton;
