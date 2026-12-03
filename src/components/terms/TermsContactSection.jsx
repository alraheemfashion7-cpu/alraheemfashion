import Link from "next/link";
import { Mail, Phone, MapPin, Scale, ArrowRight } from "lucide-react";
import { TERMS_META } from "../../components/ui/termsData";

export default function TermsContactSection() {
  return (
    <section className="shopmate-section-ctatrmpg">
      <span className="shopmate-blob-ctatrmpg blob-left-ctatrmpg" />
      <span className="shopmate-blob-ctatrmpg blob-right-ctatrmpg" />

      <div className="container position-relative">
        <div className="row justify-content-center">
          <div className="col-lg-10 col-12">
            <div className="shopmate-panel-ctatrmpg">
              <div className="row shopmate-row-ctatrmpg">
                <div className="col-lg-6 col-12">
                  <span className="shopmate-badge-ctatrmpg">
                    <Scale size={14} /> QUESTIONS ABOUT THESE TERMS?
                  </span>
                  <h2 className="shopmate-title-ctatrmpg">
                    Not sure about something? <span>Just ask us.</span>
                  </h2>
                  <p className="shopmate-text-ctatrmpg">
                    Our team is happy to explain any part of these terms, or help with an order or
                    return. You can also read how we protect your information.
                  </p>
                  <div className="shopmate-actions-ctatrmpg">
                    <a href={`mailto:${TERMS_META.email}`} className="shopmate-btn-gold-ctatrmpg">
                      <Mail size={17} /> Email our team
                    </a>
                    <Link href="/privacy-policy" className="shopmate-btn-line-ctatrmpg">
                      Privacy Policy <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>

                <div className="col-lg-6 col-12">
                  <ul className="shopmate-info-ctatrmpg">
                    <li>
                      <span>
                        <Mail size={18} />
                      </span>
                      <div>
                        <small>Email</small>
                        <a href={`mailto:${TERMS_META.email}`}>{TERMS_META.email}</a>
                      </div>
                    </li>
                    <li>
                      <span>
                        <Phone size={18} />
                      </span>
                      <div>
                        <small>Phone</small>
                        <a href="tel:+923001234567">{TERMS_META.phone}</a>
                      </div>
                    </li>
                    <li>
                      <span>
                        <MapPin size={18} />
                      </span>
                      <div>
                        <small>Location</small>
                        <b>{TERMS_META.address}</b>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}