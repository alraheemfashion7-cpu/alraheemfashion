import Link from "next/link";
import { MessageCircle, Mail, Phone, ArrowRight, Headphones } from "lucide-react";

const CHANNELS = [
  {
    id: "whatsapp",
    icon: MessageCircle,
    title: "WhatsApp chat",
    text: "Fastest way to get help with an order.",
    action: "Chat on WhatsApp",
    href: "https://wa.me/923493127724",
    external: true,
  },
  {
    id: "email",
    icon: Mail,
    title: "Email us",
    text: "Share details and screenshots with our team.",
    action: "alraheemfashion7@gmail.com",
    href: "mailto:alraheemfashion7@gmail.com",
  },
  {
    id: "phone",
    icon: Phone,
    title: "Call us",
    text: "Talk to a real person about your order.",
    action: "+92 300 3911486",
    href: "tel:+923001234567",
  },
];

export default function FaqHelpSection() {
  return (
    <section className="shopmate-section-helpfaqpg">
      <span className="shopmate-blob-helpfaqpg blob-left-helpfaqpg" />
      <span className="shopmate-blob-helpfaqpg blob-right-helpfaqpg" />

      <div className="container position-relative">
        <div className="row justify-content-center">
          <div className="col-lg-9 col-12">
            <div className="shopmate-panel-helpfaqpg">
              <span className="shopmate-badge-helpfaqpg">
                <Headphones size={14} /> STILL NEED HELP?
              </span>
              <h2 className="shopmate-title-helpfaqpg">
                Cannot find your answer? <span>We are here for you</span>
              </h2>
              <p className="shopmate-text-helpfaqpg">
                Our support team replies around the clock. Pick the channel that works best for you.
              </p>

              <div className="row shopmate-row-helpfaqpg">
                {CHANNELS.map((c) => {
                  const Icon = c.icon;
                  const props = c.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {};
                  return (
                    <div key={c.id} className="col-md-4 col-12">
                      <a href={c.href} className="shopmate-channel-helpfaqpg" {...props}>
                        <span className="shopmate-chicon-helpfaqpg">
                          <Icon size={20} />
                        </span>
                        <strong>{c.title}</strong>
                        <small>{c.text}</small>
                        <em>{c.action}</em>
                      </a>
                    </div>
                  );
                })}
              </div>

              <Link href="/contact" className="shopmate-link-helpfaqpg">
                Or send us a message from the contact page <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}