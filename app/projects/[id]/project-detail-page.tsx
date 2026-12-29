
"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import SiteNavigation from "@/components/SiteNavigation";
import type { Project } from "@/data/portfolio";

export default function ProjectDetailPage({
  project,
}: {
  project: Project;
}) {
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

      <motion.main
        className="section-shell"
        initial={{ opacity: 0, scale: 0.97, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.48 }}
      >
        <header className="section-header">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <span aria-hidden="true">/</span>
                <Link href="/projects">Projects</Link>
              </li>
              <li>
                <span aria-hidden="true">/</span>
                <span aria-current="page">{project.title}</span>
              </li>
            </ol>
          </nav>

          <h1>Projects</h1>
        </header>

        <motion.div
          className="detail-page"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <article className="detail-screen">
            <header className="project-detail-heading">
              <h2>{project.title}</h2>
              <p className="project-detail-subtitle">
                {project.subtitle}
              </p>
            </header>

            <section className="project-showcase">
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
                <div className="technology-tags">
                  {project.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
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
                      <ArrowUpRight size={15} />
                    </a>
                  ) : (
                    <button type="button" disabled>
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
                      <ArrowUpRight size={15} />
                    </a>
                  ) : (
                    <button type="button" disabled>
                      Source Code
                    </button>
                  )}
                </div>
              </div>
            </section>
          </article>
        </motion.div>
      </motion.main>
    </main>
  );
}
