"use client";

import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "923493127724";
const DEFAULT_MESSAGE = "Assalam-o-Alaikum Al Raheem Fashion! Mujhe apne order / products ke hawale se baat karni hai.";

export default function WhatsAppFloat() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
      className="shopmate-wa-float-shdad"
    >
      <MessageCircle size={24} />
      {/* <span className="shopmate-wa-label-shdad">WhatsApp</span> */}
    </a>
  );
}