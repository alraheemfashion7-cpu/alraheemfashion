import Link from "next/link";
import { Mail, Phone, MapPin, ShieldCheck, ArrowRight } from "lucide-react";
import { PRIVACY_META } from "../ui/Privacydata";

export default function PrivacyContactSection() {
  return (
    <section className="shopmate-section-ctaprivpg">
      <span className="shopmate-blob-ctaprivpg blob-left-ctaprivpg" />
      <span className="shopmate-blob-ctaprivpg blob-right-ctaprivpg" />

      <div className="container position-relative">
        <div className="row justify-content-center">
          <div className="col-lg-10 col-12">
            <div className="shopmate-panel-ctaprivpg">
              <div className="row shopmate-row-ctaprivpg">
                <div className="col-lg-6 col-12">
                  <span className="shopmate-badge-ctaprivpg">
                    <ShieldCheck size={14} /> PRIVACY QUESTIONS
                  </span>
                  <h2 className="shopmate-title-ctaprivpg">
                    Want to see, fix or delete <span>your data?</span>
                  </h2>
                  <p className="shopmate-text-ctaprivpg">
                    Email us from your registered address and we will reply within 7 working days.
                    You can also browse common questions in our help center.
                  </p>
                  <div className="shopmate-actions-ctaprivpg">
                    <a href={`mailto:${PRIVACY_META.email}`} className="shopmate-btn-gold-ctaprivpg">
                      <Mail size={17} /> Email our team
                    </a>
                    <Link href="/faqs" className="shopmate-btn-line-ctaprivpg">
                      Read FAQs <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>

                <div className="col-lg-6 col-12">
                  <ul className="shopmate-info-ctaprivpg">
                    <li>
                      <span>
                        <Mail size={18} />
                      </span>
                      <div>
                        <small>Email</small>
                        <a href={`mailto:${PRIVACY_META.email}`}>{PRIVACY_META.email}</a>
                      </div>
                    </li>
                    <li>
                      <span>
                        <Phone size={18} />
                      </span>
                      <div>
                        <small>Phone</small>
                        <a href="tel:+923001234567">{PRIVACY_META.phone}</a>
                      </div>
                    </li>
                    <li>
                      <span>
                        <MapPin size={18} />
                      </span>
                      <div>
                        <small>Location</small>
                        <b>{PRIVACY_META.address}</b>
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