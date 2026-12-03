"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  X,
  ChevronDown,
  HelpCircle,
  LayoutGrid,
  ThumbsUp,
  ThumbsDown,
  SearchX,
  ChevronsUpDown,
  ChevronsDownUp,
  ArrowRight,
} from "lucide-react";
import { FAQS, FAQ_CATEGORIES, POPULAR_SEARCHES } from "@/components/ui/Faqdata";

function highlight(text, query) {
  const q = query.trim();
  if (!q) return text;
  const safe = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${safe})`, "gi"));
  return parts.map((part, i) =>
    part.toLowerCase() === q.toLowerCase() ? (
      <mark key={i} className="shopmate-mark-faqpg">
        {part}
      </mark>
    ) : (
      part
    )
  );
}

export default function FaqExplorerSection() {
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState("all");
  const [openIds, setOpenIds] = useState(() => new Set([FAQS[0].id]));
  const [votes, setVotes] = useState({});

  const counts = useMemo(() => {
    const map = { all: FAQS.length };
    FAQ_CATEGORIES.forEach((c) => {
      map[c.id] = FAQS.filter((f) => f.category === c.id).length;
    });
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQS.filter((f) => {
      const catOk = activeCat === "all" || f.category === activeCat;
      const textOk =
        !q || f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q);
      return catOk && textOk;
    });
  }, [query, activeCat]);

  const groups = useMemo(
    () =>
      FAQ_CATEGORIES.map((c) => ({
        ...c,
        items: filtered.filter((f) => f.category === c.id),
      })).filter((g) => g.items.length > 0),
    [filtered]
  );

  const allOpen = filtered.length > 0 && filtered.every((f) => openIds.has(f.id));

  const toggle = (id) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (allOpen) filtered.forEach((f) => next.delete(f.id));
      else filtered.forEach((f) => next.add(f.id));
      return next;
    });
  };

  const vote = (id, value) => {
    setVotes((prev) => ({ ...prev, [id]: prev[id] === value ? null : value }));
  };

  const resetAll = () => {
    setQuery("");
    setActiveCat("all");
  };

  return (
    <section className="shopmate-section-faqpg">
      <div className="container position-relative">
        {/* Floating search card */}
        <div className="row justify-content-center">
          <div className="col-lg-9 col-12">
            <div className="shopmate-searchcard-faqpg">
              <label htmlFor="faq-search" className="shopmate-searchbox-faqpg">
                <Search size={20} className="shopmate-searchicon-faqpg" />
                <input
                  id="faq-search"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search for delivery, refund, promo code..."
                  autoComplete="off"
                />
                {query && (
                  <button
                    type="button"
                    className="shopmate-clear-faqpg"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                  >
                    <X size={15} />
                  </button>
                )}
              </label>

              <div className="shopmate-popular-faqpg">
                <span>Popular:</span>
                {POPULAR_SEARCHES.map((term) => (
                  <button key={term} type="button" onClick={() => setQuery(term)}>
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="row shopmate-layout-faqpg">
          {/* Sidebar / category chips */}
          <div className="col-lg-3 col-12">
            <aside className="shopmate-side-faqpg" aria-label="FAQ topics">
              <span className="shopmate-sidetitle-faqpg">Browse by topic</span>
              <div className="shopmate-cats-faqpg">
                <button
                  type="button"
                  className={`shopmate-cat-faqpg ${activeCat === "all" ? "active-faqpg" : ""}`}
                  onClick={() => setActiveCat("all")}
                  aria-pressed={activeCat === "all"}
                >
                  <span className="shopmate-caticon-faqpg">
                    <LayoutGrid size={16} />
                  </span>
                  <span className="shopmate-catlabel-faqpg">All topics</span>
                  <em>{counts.all}</em>
                </button>

                {FAQ_CATEGORIES.map((cat) => {
                  const Icon = cat.icon;
                  const active = activeCat === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      className={`shopmate-cat-faqpg ${active ? "active-faqpg" : ""}`}
                      onClick={() => setActiveCat(cat.id)}
                      aria-pressed={active}
                    >
                      <span className="shopmate-caticon-faqpg">
                        <Icon size={16} />
                      </span>
                      <span className="shopmate-catlabel-faqpg">{cat.label}</span>
                      <em>{counts[cat.id]}</em>
                    </button>
                  );
                })}
              </div>
            </aside>
          </div>

          {/* Questions */}
          <div className="col-lg-9 col-12">
            <div className="shopmate-toolbar-faqpg">
              <p aria-live="polite">
                Showing <strong>{filtered.length}</strong> of {FAQS.length} answers
                {query.trim() && (
                  <>
                    {" "}
                    for <b>&ldquo;{query.trim()}&rdquo;</b>
                  </>
                )}
              </p>
              {filtered.length > 0 && (
                <button type="button" className="shopmate-expand-faqpg" onClick={toggleAll}>
                  {allOpen ? <ChevronsDownUp size={16} /> : <ChevronsUpDown size={16} />}
                  {allOpen ? "Collapse all" : "Expand all"}
                </button>
              )}
            </div>

            {groups.length === 0 ? (
              <div className="shopmate-empty-faqpg">
                <span>
                  <SearchX size={28} />
                </span>
                <strong>No answers match your search</strong>
                <p>
                  Try a shorter keyword, check the spelling or browse all topics. You can also
                  message our team and we will reply quickly.
                </p>
                <div className="shopmate-emptyactions-faqpg">
                  <button type="button" className="shopmate-btn-gold-faqpg" onClick={resetAll}>
                    Show all questions
                  </button>
                  <Link href="/contact" className="shopmate-btn-line-faqpg">
                    Contact support <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            ) : (
              groups.map((group) => {
                const Icon = group.icon;
                return (
                  <div key={group.id} className="shopmate-group-faqpg">
                    {activeCat === "all" && (
                      <div className="shopmate-grouphead-faqpg">
                        <span className="shopmate-groupicon-faqpg">
                          <Icon size={18} />
                        </span>
                        <div>
                          <h2>{group.label}</h2>
                          <p>{group.blurb}</p>
                        </div>
                      </div>
                    )}

                    <div className="shopmate-list-faqpg">
                      {group.items.map((faq) => {
                        const isOpen = openIds.has(faq.id);
                        const myVote = votes[faq.id];
                        return (
                          <div
                            key={faq.id}
                            className={`shopmate-item-faqpg ${isOpen ? "active-faqpg" : ""}`}
                          >
                            <h3 className="shopmate-qwrap-faqpg">
                              <button
                                type="button"
                                id={`faq-btn-${faq.id}`}
                                className="shopmate-qbtn-faqpg"
                                onClick={() => toggle(faq.id)}
                                aria-expanded={isOpen}
                                aria-controls={`faq-panel-${faq.id}`}
                              >
                                <span className="shopmate-qtext-faqpg">
                                  <HelpCircle size={18} className="shopmate-qicon-faqpg" />
                                  <span>{highlight(faq.question, query)}</span>
                                </span>
                                <ChevronDown
                                  size={18}
                                  className={`shopmate-chev-faqpg ${isOpen ? "rotate-faqpg" : ""}`}
                                />
                              </button>
                            </h3>

                            <div
                              id={`faq-panel-${faq.id}`}
                              role="region"
                              aria-labelledby={`faq-btn-${faq.id}`}
                              className="shopmate-collapse-faqpg"
                            >
                              <div className="shopmate-answer-faqpg">
                                <p>{highlight(faq.answer, query)}</p>

                                <div className="shopmate-vote-faqpg">
                                  <span>
                                    {myVote ? "Thanks for your feedback." : "Was this helpful?"}
                                  </span>
                                  <button
                                    type="button"
                                    className={myVote === "up" ? "on-faqpg" : ""}
                                    onClick={() => vote(faq.id, "up")}
                                    aria-label="Yes, this was helpful"
                                    aria-pressed={myVote === "up"}
                                    tabIndex={isOpen ? 0 : -1}
                                  >
                                    <ThumbsUp size={15} />
                                  </button>
                                  <button
                                    type="button"
                                    className={myVote === "down" ? "on-faqpg down-faqpg" : ""}
                                    onClick={() => vote(faq.id, "down")}
                                    aria-label="No, this was not helpful"
                                    aria-pressed={myVote === "down"}
                                    tabIndex={isOpen ? 0 : -1}
                                  >
                                    <ThumbsDown size={15} />
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </section>
  );
}