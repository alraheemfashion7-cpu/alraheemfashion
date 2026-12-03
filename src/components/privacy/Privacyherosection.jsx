import Link from "next/link";
import { Home, ChevronRight, ShieldCheck, CalendarDays, Clock, FileCheck2 } from "lucide-react";
import { PRIVACY_META } from "../ui/Privacydata";

export default function PrivacyHeroSection() {
  return (
    <section className="shopmate-hero-privpg">
      <span className="shopmate-blob-privpg blob-a-privpg" />
      <span className="shopmate-blob-privpg blob-b-privpg" />

      <div className="container position-relative">
        <div className="row">
          <div className="col-12">
            <div className="shopmate-center-privpg">
              <nav aria-label="Breadcrumb">
                <ol className="shopmate-crumbs-privpg">
                  <li>
                    <Link href="/">
                      <Home size={14} /> Home
                    </Link>
                  </li>
                  <li aria-hidden="true" className="sep-privpg">
                    <ChevronRight size={14} />
                  </li>
                  <li className="current-privpg" aria-current="page">
                    Privacy Policy
                  </li>
                </ol>
              </nav>

              <span className="shopmate-eyebrow-privpg">
                <ShieldCheck size={14} /> YOUR PRIVACY MATTERS
              </span>

              <h1 className="shopmate-title-privpg">
                Privacy Policy, written in <span>plain language</span>
              </h1>

              <p className="shopmate-subtitle-privpg">
                Here is exactly what information we collect, why we collect it and how you stay in
                control of it. No confusing legal jargon.
              </p>

              <ul className="shopmate-meta-privpg">
                <li>
                  <CalendarDays size={16} />
                  <span>Last updated {PRIVACY_META.updated}</span>
                </li>
                <li>
                  <FileCheck2 size={16} />
                  <span>Effective {PRIVACY_META.effective}</span>
                </li>
                <li>
                  <Clock size={16} />
                  <span>{PRIVACY_META.readTime}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}