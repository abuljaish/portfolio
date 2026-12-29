"use client";

import { Download, FileText } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import SiteNavigation from "@/components/SiteNavigation";
import { profile } from "@/data/portfolio";

export default function ResumePage() {
  const [open, setOpen] = useState(false);

  return (
    <main className="site section-active section-dark">
      <div className="paper-grain" />
      <SiteNavigation />

      <motion.div
        className="section-shell"
        initial={{ opacity: 0, scale: 0.97, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
      >
        <header className="section-header">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Resume</span>
              </li>
            </ol>
          </nav>
          <h1>Resume</h1>
        </header>

        <div className="resume-stage">
          <motion.button
            type="button"
            className={`card-holder holder-red ${open ? "is-open" : ""}`}
            onClick={() => setOpen((value) => !value)}
            whileHover={!open ? { y: -7, rotateZ: -0.5 } : undefined}
            whileTap={{ scale: 0.985 }}
            aria-expanded={open}
            aria-controls="resume-preview"
            aria-label={`${open ? "Close" : "Open"} resume card holder`}
          >
            <span className="card-holder-inner">
              <span className="holder-back" />
              <span
                className="holder-preview"
                style={{ "--card-count": 1 } as CSSProperties}
                aria-hidden="true"
              >
                <span
                  className="holder-preview-card"
                  style={{ "--card-index": 0 } as CSSProperties}
                >
                  <strong>RESUME / CV</strong>
                </span>
              </span>

              <span className="holder-front">
                <span className="holder-border" />
                <span className="holder-label">RESUME</span>
                <span className="holder-emblem" aria-hidden="true">
                  <FileText size={19} strokeWidth={1.5} />
                </span>
              </span>
            </span>
          </motion.button>

          <div
            id="resume-preview"
            className={`resume-paper-window ${open ? "is-open" : ""}`}
            aria-hidden={!open}
          >
            <a
              className="resume-paper"
              href={open ? profile.resume : undefined}
              target="_blank"
              rel="noreferrer"
              aria-label="Open Abul Jaish's resume in a new tab"
            >
              <Image
                src="/resume-preview.jpg"
                alt="Preview of Abul Jaish's resume"
                fill
                sizes="(max-width: 640px) 220px, 250px"
              />
            </a>
          </div>

          {profile.resume ? (
            <a
              className="download-action"
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
            >
              <Download size={16} />
              Download Resume
            </a>
          ) : (
            <p className="placeholder-note">Resume PDF link not configured yet.</p>
          )}
        </div>
      </motion.div>
    </main>
  );
}
