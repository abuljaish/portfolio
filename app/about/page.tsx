
"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { Briefcase, Code2, Compass, FileText, Folder, type LucideIcon } from "lucide-react";
import { useState, type CSSProperties } from "react";

import SiteNavigation from "@/components/SiteNavigation";
import { profile, skillGroups } from "@/data/portfolio";

import {
  siCplusplus,
  siCss,
  siFlask,
  siGit,
  siGithub,
  siHuggingface,
  siHtml5,
  siJavascript,
  siLangchain,
  siMysql,
  siNumpy,
  siPandas,
  siPlotly,
  siPostman,
  siPython,
  siReact,
  siScikitlearn,
  siSpacy,
  siSwagger,
  siTailwindcss,
  siVercel,
  type SimpleIcon,
} from "simple-icons";

const skillIcons: Record<string, SimpleIcon> = {
  "C++": siCplusplus,
  Python: siPython,
  JavaScript: siJavascript,
  SQL: siMysql,
  HTML: siHtml5,
  CSS: siCss,
  "React.js": siReact,
  "Tailwind CSS": siTailwindcss,
  Flask: siFlask,
  "REST APIs": siSwagger,
  "Machine Learning fundamentals": siScikitlearn,
  Pandas: siPandas,
  NumPy: siNumpy,
  EDA: siPlotly,
  "NLP fundamentals": siSpacy,
  "Generative AI": siHuggingface,
  "RAG fundamentals": siLangchain,
  "LangChain fundamentals": siLangchain,
  Git: siGit,
  GitHub: siGithub,
  Postman: siPostman,
  Vercel: siVercel,
};

// --------------------------------------
// Brand Icon
// --------------------------------------

function BrandIcon({
  icon,
  size = 22,
}: {
  icon: SimpleIcon;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={`#${icon.hex}`}
      aria-hidden="true"
    >
      <path d={icon.path} />
    </svg>
  );
}

// --------------------------------------
// Skill Logo
// --------------------------------------

function SkillLogo({ name }: { name: string }) {
  if (name === "VS Code") {
    return (
      <svg width="25" height="25" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="#007acc"
          d="M17.4 1.1 8 9.1 4.6 6.4 2 7.7v8.6l2.6 1.3L8 14.9l9.4 8 4.6-2V3.1l-4.6-2Zm-.2 4v13.8L8.7 12l8.5-6.9ZM6.1 12l-2.4 2v-4l2.4 2Z"
        />
      </svg>
    );
  }

  const icon = skillIcons[name];

  return icon ? (
    <BrandIcon icon={icon} size={25} />
  ) : (
    <Code2 size={25} aria-hidden="true" />
  );
}

// --------------------------------------
// Card Holder
// --------------------------------------

type HolderIcon = "projects" | "resume" | "experience" | "skills" | "beyond";

const holderIcons: Record<HolderIcon, LucideIcon> = {
  projects: Folder,
  resume: FileText,
  experience: Briefcase,
  skills: Code2,
  beyond: Compass,
};

function CardHolder({
  title,
  icon,
  items = [title],
  open,
  onOpen,
  compact = false,
  tone = "red",
}: {
  title: string;
  icon: HolderIcon;
  items?: string[];
  open: boolean;
  onOpen: () => void;
  compact?: boolean;
  tone?: "red" | "blue";
}) {
  const HolderIconComponent = holderIcons[icon];

  return (
    <motion.button
      type="button"
      className={`card-holder holder-${tone} ${open ? "is-open" : ""} ${
        compact ? "holder-compact" : ""
      }`}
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
            <HolderIconComponent size={19} strokeWidth={1.5} />
          </span>
        </span>
      </span>
    </motion.button>
  );
}

// --------------------------------------
// Breadcrumbs
// --------------------------------------

function Breadcrumbs() {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        <li>
          <Link href="/">Home</Link>
        </li>

        <li>
          <span aria-hidden="true">/</span>
          <span aria-current="page">About me</span>
        </li>
      </ol>
    </nav>
  );
}

// --------------------------------------
// Section Shell
// --------------------------------------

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
      exit={{ opacity: 0, scale: 0.98, y: 12 }}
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

// --------------------------------------
// About Terminal
// --------------------------------------

function AboutTerminal({
  text,
  name,
}: {
  text: string;
  name: string;
}) {
  const paragraphs = text.split("\n\n");

  return (
    <div className="about-terminal">
      <div className="about-terminal-bar" aria-hidden="true">
        <span className="terminal-window-controls">
          <i />
          <i />
          <i />
        </span>

        <span>abul@portfolio:~</span>
      </div>

      <div className="about-terminal-content" aria-label={`About ${name}`}>
        {paragraphs.map((paragraph, paragraphIndex) => (
          <p key={paragraphIndex}>
            {paragraph.split(name).map((part, nameIndex) => (
              <span key={`${paragraphIndex}-${nameIndex}`}>
                {nameIndex > 0 && <strong>{name}</strong>}
                {part}
              </span>
            ))}

            {paragraphIndex === paragraphs.length - 1 && (
              <span className="terminal-cursor" aria-hidden="true" />
            )}
          </p>
        ))}
      </div>
    </div>
  );
}

// --------------------------------------
// About Page
// --------------------------------------

export default function AboutPage() {
  const [skillsOpen, setSkillsOpen] = useState(false);
  const [beyondOpen, setBeyondOpen] = useState(false);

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

      <SectionShell title="About me">
        <div className="about-layout">

          {/* Introduction Terminal */}
          <AboutTerminal
            text={profile.introduction}
            name={profile.name}
          />

          {/* Card Holders */}
          <div className="dual-card-holders">
            <CardHolder
              title="MY SKILLS"
              icon="skills"
              items={skillGroups.map((group) => group.title)}
              open={skillsOpen}
              onOpen={() => setSkillsOpen((value) => !value)}
              compact
              tone="red"
            />

            <CardHolder
              title="BEYOND THE CODE"
              icon="beyond"
              items={["INTERESTS", "GOALS"]}
              open={beyondOpen}
              onOpen={() => setBeyondOpen((value) => !value)}
              compact
              tone="blue"
            />
          </div>

          {/* Skills Grid */}
          <AnimatePresence>
            {skillsOpen && (
              <motion.div
                className="skills-grid"
                key="skills-grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {skillGroups.map((group, index) => (
                  <motion.div
                    className="skill-ticket"
                    key={group.title}
                    initial={{ opacity: 0, y: 60 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{
                      delay: index * 0.08,
                      duration: 0.5,
                    }}
                  >
                    <p>{group.title}</p>

                    <div className="skill-items">
                      {group.items.map((item) => (
                        <span
                          className="skill-chip"
                          key={item}
                          title={item}
                        >
                          <span className="skill-mark">
                            <SkillLogo name={item} />
                          </span>

                          <span>{item}</span>
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {/* Beyond the Code Grid */}
            {beyondOpen && (
              <motion.div
                className="beyond-grid"
                key="beyond-grid"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
              >
                <article className="note-card note-large">
                  <h3>Academic Background</h3>

                  <p className="note-copy">
                    My academic background is in Instrumentation and Control
                    Engineering at Netaji Subhas University of Technology
                    (NSUT). Alongside my engineering studies, I have developed
                    a strong interest in computer science, software
                    development, and artificial intelligence. I&apos;ve been
                    exploring programming, web development, machine learning,
                    and deep learning to broaden my technical knowledge and
                    build a foundation for a career in AI.
                  </p>
                </article>

                <article className="note-card">
                  <h3>My Direction</h3>

                  <p className="note-copy">
                    My goal is to become an AI Engineer capable of building
                    intelligent, practical, and reliable applications.
                    I&apos;m strengthening my problem-solving skills through
                    Data Structures and Algorithms (DSA), developing my
                    understanding of machine learning and deep learning, and
                    gradually moving towards Generative AI, LLMs, and AI
                    systems development.
                  </p>
                </article>

                <article className="note-card stamp-card">
                  <h3>How I Learn</h3>

                  <p className="note-copy">
                    I believe the best way to learn is through a combination
                    of theoretical understanding and hands-on experimentation.
                    I enjoy building projects, breaking complex concepts into
                    simpler parts, exploring documentation, and learning from
                    the challenges I encounter. I focus on understanding how
                    technologies work and how they can be applied to practical
                    problems.
                  </p>
                </article>

                <article className="note-card">
                  <h3>Current Curiosity</h3>

                  <p className="note-copy">
                    I&apos;m particularly curious about the rapidly evolving
                    world of Artificial Intelligence, including Generative AI,
                    intelligent agents, LLMs, and emerging AI development
                    tools. I&apos;m interested in how these technologies can
                    be integrated into everyday software applications to
                    create meaningful and innovative solutions.
                  </p>
                </article>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </SectionShell>
    </main>
  );
}
