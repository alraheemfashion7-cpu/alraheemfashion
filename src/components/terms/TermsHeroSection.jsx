import Link from "next/link";
import { Home, ChevronRight, Scale, CalendarDays, Clock, FileCheck2 } from "lucide-react";
import { TERMS_META } from "../../components/ui/termsData";

export default function TermsHeroSection() {
  return (
    <section className="shopmate-hero-trmpg">
      <span className="shopmate-blob-trmpg blob-a-trmpg" />
      <span className="shopmate-blob-trmpg blob-b-trmpg" />

      <div className="container position-relative">
        <div className="row">
          <div className="col-12">
            <div className="shopmate-center-trmpg">
              <nav aria-label="Breadcrumb">
                <ol className="shopmate-crumbs-trmpg">
                  <li>
                    <Link href="/">
                      <Home size={14} /> Home
                    </Link>
                  </li>
                  <li aria-hidden="true" className="sep-trmpg">
                    <ChevronRight size={14} />
                  </li>
                  <li className="current-trmpg" aria-current="page">
                    Terms &amp; Conditions
                  </li>
                </ol>
              </nav>

              <span className="shopmate-eyebrow-trmpg">
                <Scale size={14} /> TERMS OF SERVICE
              </span>

              <h1 className="shopmate-title-trmpg">
                Terms &amp; Conditions, <span>simple and fair</span>
              </h1>

              <p className="shopmate-subtitle-trmpg">
                The rules for using our website and shopping with us, covering orders, payments,
                delivery and returns, explained in plain language.
              </p>

              <ul className="shopmate-meta-trmpg">
                <li>
                  <CalendarDays size={16} />
                  <span>Last updated {TERMS_META.updated}</span>
                </li>
                <li>
                  <FileCheck2 size={16} />
                  <span>Effective {TERMS_META.effective}</span>
                </li>
                <li>
                  <Clock size={16} />
                  <span>{TERMS_META.readTime}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}