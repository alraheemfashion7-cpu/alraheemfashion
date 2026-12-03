import Link from "next/link";
import { Sparkles, Home, ChevronRight, MessageCircleQuestion, Clock, RotateCcw } from "lucide-react";
import { FAQS } from "@/components/ui/Faqdata";

export default function FaqHeroSection() {
  return (
    <section className="shopmate-hero-faqpg">
      <span className="shopmate-blob-faqpg blob-a-faqpg" />
      <span className="shopmate-blob-faqpg blob-b-faqpg" />

      <div className="container position-relative">
        <div className="row">
          <div className="col-12">
            <div className="shopmate-center-faqpg">
              {/* Breadcrumb */}
              <nav aria-label="Breadcrumb">
                <ol className="shopmate-crumbs-faqpg">
                  <li>
                    <Link href="/">
                      <Home size={14} /> Home
                    </Link>
                  </li>
                  <li aria-hidden="true" className="sep-faqpg">
                    <ChevronRight size={14} />
                  </li>
                  <li className="current-faqpg" aria-current="page">
                    FAQs
                  </li>
                </ol>
              </nav>

              <span className="shopmate-eyebrow-faqpg">
                <Sparkles size={14} /> HELP CENTER
              </span>

              <h1 className="shopmate-title-faqpg">
                Answers to everything you <span>need to know</span>
              </h1>

              <p className="shopmate-subtitle-faqpg">
                Delivery, payments, returns and your account. Search below or pick a topic to find
                the answer in seconds.
              </p>

              <ul className="shopmate-badges-faqpg">
                <li>
                  <MessageCircleQuestion size={16} />
                  <span>{FAQS.length} answered questions</span>
                </li>
                <li>
                  <Clock size={16} />
                  <span>Support replies 24/7</span>
                </li>
                <li>
                  <RotateCcw size={16} />
                  <span>7-day easy returns</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}