"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Printer, ArrowUp, Info, ListTree, ShieldCheck } from "lucide-react";
import { SECTIONS, TERMS_META } from "../../components/ui/termsData";

export default function TermsContentSection() {
  const [active, setActive] = useState(SECTIONS[0].id);
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const articleRef = useRef(null);
  const chipsRef = useRef(null);

  /* Reading progress + back-to-top visibility */
  useEffect(() => {
    let ticking = false;

    const update = () => {
      const el = articleRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const total = rect.height - window.innerHeight;
        const done = Math.min(Math.max(-rect.top / (total > 0 ? total : 1), 0), 1);
        setProgress(done * 100);
      }
      setShowTop(window.scrollY > 700);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  /* Scrollspy */
  useEffect(() => {
    const nodes = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) {
          visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: 0 }
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  /* Keep the active chip visible in the mobile scroller */
  useEffect(() => {
    const wrap = chipsRef.current;
    if (!wrap) return;
    const chip = wrap.querySelector(".active-trmpg");
    if (chip && wrap.scrollWidth > wrap.clientWidth) {
      wrap.scrollTo({
        left: chip.offsetLeft - wrap.clientWidth / 2 + chip.clientWidth / 2,
        behavior: "smooth",
      });
    }
  }, [active]);

  const goTo = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${id}`);
    setActive(id);
  };

  return (
    <section className="shopmate-section-trmpg">
      {/* Reading progress */}
      <div className="shopmate-progress-trmpg" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress / 100})` }} />
      </div>

      <div className="container position-relative">
        <div className="row shopmate-layout-trmpg">
          {/* Table of contents */}
          <div className="col-lg-3 col-12">
            <aside className="shopmate-toc-trmpg" aria-label="Table of contents">
              <div className="shopmate-tochead-trmpg">
                <ListTree size={16} />
                <span>On this page</span>
              </div>

              <nav ref={chipsRef} className="shopmate-toclist-trmpg">
                {SECTIONS.map((s, i) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    onClick={(e) => goTo(e, s.id)}
                    className={active === s.id ? "active-trmpg" : ""}
                    aria-current={active === s.id ? "true" : undefined}
                  >
                    <em>{String(i + 1).padStart(2, "0")}</em>
                    <span>{s.title}</span>
                  </a>
                ))}
              </nav>

              <div className="shopmate-tocfoot-trmpg">
                <button type="button" onClick={() => window.print()}>
                  <Printer size={15} /> Print or save as PDF
                </button>
                <Link href="/privacy-policy">
                  <ShieldCheck size={15} /> Read Privacy Policy
                </Link>
              </div>
            </aside>
          </div>

          {/* Policy text */}
          <div className="col-lg-9 col-12">
            <article ref={articleRef} className="shopmate-article-trmpg">
              <p className="shopmate-lead-trmpg">
                Last updated <strong>{TERMS_META.updated}</strong>. If anything below is unclear,
                write to us at{" "}
                <a href={`mailto:${TERMS_META.email}`}>{TERMS_META.email}</a> and we will
                explain it.
              </p>

              {SECTIONS.map((section, index) => {
                const Icon = section.icon;
                return (
                  <section
                    key={section.id}
                    id={section.id}
                    aria-labelledby={`${section.id}-title`}
                    className="shopmate-block-trmpg"
                  >
                    <header className="shopmate-blockhead-trmpg">
                      <span className="shopmate-blockicon-trmpg">
                        <Icon size={20} />
                      </span>
                      <div>
                        <small>Section {String(index + 1).padStart(2, "0")}</small>
                        <h2 id={`${section.id}-title`}>{section.title}</h2>
                      </div>
                    </header>

                    <div className="shopmate-blockbody-trmpg">
                      {section.blocks.map((block, i) => {
                        if (block.type === "p") return <p key={i}>{block.text}</p>;

                        if (block.type === "list")
                          return (
                            <ul key={i} className="shopmate-list-trmpg">
                              {block.items.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          );

                        if (block.type === "table")
                          return (
                            <div key={i} className="shopmate-tablewrap-trmpg" tabIndex={0}>
                              <table className="shopmate-table-trmpg">
                                <thead>
                                  <tr>
                                    {block.head.map((h) => (
                                      <th key={h} scope="col">
                                        {h}
                                      </th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody>
                                  {block.rows.map((row) => (
                                    <tr key={row[0]}>
                                      {row.map((cell, c) => (
                                        <td key={c}>{c === 0 ? <strong>{cell}</strong> : cell}</td>
                                      ))}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          );

                        if (block.type === "note")
                          return (
                            <div key={i} className="shopmate-note-trmpg">
                              <Info size={18} />
                              <p>{block.text}</p>
                            </div>
                          );

                        return null;
                      })}
                    </div>
                  </section>
                );
              })}
            </article>
          </div>
        </div>
      </div>

      <button
        type="button"
        className={`shopmate-top-trmpg ${showTop ? "show-trmpg" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
      >
        <ArrowUp size={18} />
      </button>
    </section>
  );
}