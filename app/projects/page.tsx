
"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Folder } from "lucide-react";
import { useState, type CSSProperties } from "react";

import SiteNavigation from "@/components/SiteNavigation";
import { projects, type Project } from "@/data/portfolio";

function Breadcrumbs({ project }: { project?: string }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        <li>
          <Link href="/">Home</Link>
        </li>

        {project ? (
          <>
            <li>
              <span aria-hidden="true">/</span>
              <Link href="/projects">Projects</Link>
            </li>
            <li>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{project}</span>
            </li>
          </>
        ) : (
          <li>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Projects</span>
          </li>
        )}
      </ol>
    </nav>
  );
}

function SectionShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <motion.main
      className="section-shell"
      initial={{ opacity: 0, scale: 0.97, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        duration: 0.48,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <header className="section-header">
        <Breadcrumbs />
        <h1>{title}</h1>
      </header>

      {children}
    </motion.main>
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
            style={{ "--card-count": items.length } as CSSProperties}
            aria-hidden="true"
          >
            {items.map((item, index) => (
              <span
                className="holder-preview-card"
                key={`${item}-${index}`}
                style={{ "--card-index": index } as CSSProperties}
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
            <Folder size={19} strokeWidth={1.5} />
          </span>
        </span>
      </span>
    </motion.button>
  );
}
function ProjectDetails({ project }: { project: Project }) {
  return (
    <motion.div
      className="detail-page"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.4 }}
    >
      <Breadcrumbs project={project.title} />

      <article className="detail-screen">
        <header className="project-detail-heading">
          <h2>{project.title}</h2>
          <p className="project-detail-subtitle">
            {project.subtitle}
          </p>
        </header>

        <section
          className="project-showcase"
          aria-label={`${project.title} project details`}
        >
          <figure className="project-preview">
            <Image
              src={project.screenshot.src}
              alt={project.screenshot.alt}
              width={project.screenshot.width}
              height={project.screenshot.height}
              sizes="(max-width: 640px) 100vw, (max-width: 1000px) 88vw, 48vw"
            />
          </figure>

          <div className="project-summary">
            <div
              className="technology-tags"
              aria-label="Technologies used"
            >
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

            <p className="project-description">
              {project.description}
            </p>

            {project.deployment && (
              <p className="project-deployment">
                <span>DEPLOYMENT</span>
                {project.deployment}
              </p>
            )}

            <div className="detail-actions">
              {project.live ? (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>Live Website</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  title="Live website URL not provided"
                >
                  Live Website
                </button>
              )}

              {project.source ? (
                <a
                  href={project.source}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>Source Code</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  title="Source code URL not provided"
                >
                  Source Code
                </button>
              )}
            </div>
          </div>
        </section>
      </article>
    </motion.div>
  );
}

export default function ProjectsPage() {
  const [open, setOpen] = useState(false);

  return (
    <main
      className="site section-active section-dark"
      style={{
        backgroundColor: "#262524",
        color: "#f3efe5",
      }}
    >
      <div className="paper-grain" />
      <SiteNavigation />

      <SectionShell title="Projects">
        <div
          className={`collection-stage ${open ? "stage-open" : ""}`}
        >
          {/* Projects Holder */}

          <CardHolder
            title="PROJECTS"
            items={projects.map((project) => project.title)}
            open={open}
            onOpen={() => setOpen((value) => !value)}
          />

          {/* Project Tickets */}

          <motion.div
            className={`ticket-grid project-grid ${
              open ? "is-visible" : ""
            }`}
          >
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                className="project-ticket"
                initial={false}
                animate={
                  open
                    ? {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        rotate: 0,
                      }
                    : {
                        opacity: 0,
                        y: 60,
                        scale: 0.88,
                        rotate: 0,
                      }
                }
                transition={{
                  delay: open ? 0.12 + index * 0.09 : 0,
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Link
                  href={`/projects/${project.id}`}
                  className="project-ticket-link"
                >
                  <span className="ticket-category">
                    {project.category}
                  </span>

                  <strong>{project.title}</strong>

                  <span className="ticket-description">
                    {project.description}
                  </span>

                  <span className="ticket-link">
                    Open file <ArrowUpRight size={14} />
                  </span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </SectionShell>
    </main>
  );
}
