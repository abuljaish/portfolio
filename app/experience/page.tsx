
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Briefcase } from "lucide-react";
import Link from "next/link";
import SiteNavigation from "@/components/SiteNavigation";
import { experiences } from "@/data/portfolio";

function Breadcrumbs() {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Experience</span>
        </li>
      </ol>
    </nav>
  );
}

function CardHolder({
  title,
  items,
  open,
  onOpen,
}: {
  title: string;
  items: string[];
  open: boolean;
  onOpen: () => void;
}) {
  return (
    <motion.button
      type="button"
      className={`card-holder holder-red ${open ? "is-open" : ""}`}
      onClick={onOpen}
      whileHover={!open ? { y: -7, rotateZ: -0.5 } : undefined}
      whileTap={{ scale: 0.985 }}
      aria-expanded={open}
      aria-label={`${open ? "Close" : "Open"} ${title} card holder`}
    >
      <span className="card-holder-inner">
        <span className="holder-back" />

        {items.length > 0 && (
          <span
            className="holder-preview"
            style={{ "--card-count": items.length } as React.CSSProperties}
            aria-hidden="true"
          >
            {items.map((item, index) => (
              <span
                className="holder-preview-card"
                key={`${item}-${index}`}
                style={{ "--card-index": index } as React.CSSProperties}
              >
                <strong>{item}</strong>
              </span>
            ))}
          </span>
        )}

        <span className="holder-front">
          <span className="holder-border" />
          <span className="holder-label">{title}</span>
          <span className="holder-emblem" aria-hidden="true">
            <Briefcase size={19} strokeWidth={1.5} />
          </span>
        </span>
      </span>
    </motion.button>
  );
}

export default function ExperiencePage() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<
    (typeof experiences)[number] | null
  >(null);

  return (
    <main className="site section-active section-dark">
      <div className="paper-grain" />
      <SiteNavigation />

      <motion.main
        className="section-shell"
        initial={{ opacity: 0, scale: 0.97, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{
          duration: 0.48,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {!selected && (
          <header className="section-header">
            <Breadcrumbs />
            <h1>Experience</h1>
          </header>
        )}

        <AnimatePresence mode="wait">
          {selected ? (
            <motion.div
              key="experience-detail"
              className="detail-page"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
            >
              <Breadcrumbs />

              <article className="detail-screen experience-detail-screen">
                <header className="experience-detail-heading">
                  <div className="experience-monogram" aria-hidden="true">
                    SMPYI
                  </div>

                  <div className="experience-heading-copy">
                    <h2>{selected.role}</h2>
                    <p>{selected.organisation}</p>
                    <span>
                      {selected.period} / {selected.location}
                    </span>
                  </div>
                </header>

                <section className="experience-detail-section">
                  <h3>Overview</h3>
                  <p>{selected.description}</p>
                </section>

                <section className="experience-detail-section experience-contributions">
                  <h3>Key Contributions</h3>

                  <div className="experience-contribution-grid">
                    {selected.contributions.map((contribution) => (
                      <article
                        className="experience-contribution-card"
                        key={contribution.title}
                      >
                        <h4>{contribution.title}</h4>
                        <p>{contribution.description}</p>
                      </article>
                    ))}
                  </div>
                </section>

                <footer className="experience-detail-footer">
                  <div
                    className="technology-tags"
                    aria-label="Technologies used"
                  >
                    {selected.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                </footer>

                <button
                  type="button"
                  className="ticket-link"
                  onClick={() => setSelected(null)}
                >
                  <ArrowUpRight
                    size={14}
                    style={{ transform: "rotate(180deg)" }}
                  />
                  Back to experience
                </button>
              </article>
            </motion.div>
          ) : (
            <motion.div
              key="experience-collection"
              className={`collection-stage experience-stage ${
                open ? "stage-open" : ""
              }`}
            >
              <CardHolder
                title="EXPERIENCE"
                items={experiences.map((item) => item.role)}
                open={open}
                onOpen={() => setOpen((value) => !value)}
              />

              <div
                className={`ticket-grid experience-grid ${
                  open ? "is-visible" : ""
                }`}
              >
                {experiences.map((item, index) => (
                  <motion.button
                    type="button"
                    key={item.id}
                    className="experience-ticket"
                    initial={false}
                    animate={
                      open
                        ? { opacity: 1, y: 0, rotate: 0 }
                        : { opacity: 0, y: 70, rotate: 0 }
                    }
                    transition={{
                      delay: open ? 0.15 + index * 0.12 : 0,
                      duration: 0.55,
                    }}
                    onClick={() => setSelected(item)}
                  >
                    <span className="ticket-category">
                      {item.organisation}
                    </span>

                    <strong>{item.role}</strong>

                    <span className="experience-date">
                      {item.period} · {item.duration}
                    </span>

                    <span className="ticket-link">
                      View details <ArrowUpRight size={14} />
                    </span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.main>
    </main>
  );
}
