"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import {
  ArrowUpRight,
  Briefcase,
  Compass,
  Code2,
  Download,
  FileText,
  Folder,
  Mail,
  Menu,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { experiences, profile, projects, skillGroups, type Project } from "@/data/portfolio";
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

type Section = "projects" | "resume" | "experience" | "about" | "contact";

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

function BrandIcon({ icon, size = 22 }: { icon: SimpleIcon; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={`#${icon.hex}`} aria-hidden="true">
      <path d={icon.path} />
    </svg>
  );
}

function SkillLogo({ name }: { name: string }) {
  if (name === "VS Code") {
    return (
      <svg width="25" height="25" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#007acc" d="M17.4 1.1 8 9.1 4.6 6.4 2 7.7v8.6l2.6 1.3L8 14.9l9.4 8 4.6-2V3.1l-4.6-2Zm-.2 4v13.8L8.7 12l8.5-6.9ZM6.1 12l-2.4 2v-4l2.4 2Z" />
      </svg>
    );
  }
  const icon = skillIcons[name];
  return icon ? <BrandIcon icon={icon} size={25} /> : <Code2 size={25} aria-hidden="true" />;
}

function LinkedinIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.59 0 4.25 2.36 4.25 5.43v6.31h.02ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

function CodeforcesIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
      <rect x="2" y="8" width="7" height="14" rx="2" fill="#FFCC00" />
      <rect x="10" y="2" width="7" height="20" rx="2" fill="#2196F3" />
      <rect x="18" y="11" width="7" height="11" rx="2" fill="#F44336" />
    </svg>
  );
}

function GpuLogo() {
  return (
    <svg className="brand-ticket" viewBox="0 0 150 100" aria-hidden="true">
      <defs>
        <linearGradient id="gpu-blade-shade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d0dfe3" />
          <stop offset="1" stopColor="#87a6b0" />
        </linearGradient>
        <radialGradient id="gpu-fan-hub">
          <stop offset="0" stopColor="#78939e" />
          <stop offset="1" stopColor="#294350" />
        </radialGradient>
        <path id="gpu-fan-blade" d="M-2.8-4.2C-7.1-7.3-8.1-12-4.7-14.7 1.4-15.2 6.1-11.8 6.6-7.6 6.9-5.1 3.9-3.7-2.8-4.2Z" />
      </defs>

      <path d="M30 23 51 20 43 35 43 67 56 82 30 80Z" fill="#16814d" />
      <path d="m37 27 9-2-6 12 1 32 9 10-7-2-8-10V38Z" fill="#50b675" />
      <rect x="14" y="25" width="18" height="10" fill="#f28a24" />
      <rect x="15" y="39" width="15" height="11" fill="#f28a24" />
      <rect x="12" y="54" width="19" height="11" fill="#f28a24" />

      <path d="M50 18H124L142 35V65L124 82H56L42 69V34Z" fill="#283f4c" stroke="#1d333e" strokeWidth="1.2" />
      <path d="M51 22H123L138 37V63L123 78H58L46 67V35Z" fill="none" stroke="#819ca6" strokeWidth=".8" />
      <path d="M53 26H73 M103 25H123 M58 76H78 M104 76H123" fill="none" stroke="#a8c0c8" strokeWidth="1.3" />
      <path d="M81 73v4m4-4v4m4-4v4m4-4v4m4-4v4m4-4v4" stroke="#89a6b0" strokeWidth="1.3" />
      <circle cx="55" cy="29" r="1.2" fill="#b4cbd2" />
      <circle cx="126" cy="30" r="1.2" fill="#b4cbd2" />
      <circle cx="59" cy="73" r="1.2" fill="#b4cbd2" />
      <circle cx="122" cy="73" r="1.2" fill="#b4cbd2" />

      {[71, 112].map((x, index) => (
        <g key={x} transform={`translate(${x} 50)`}>
          <circle r="18.5" fill="#243b47" stroke="#9db6bf" strokeWidth="1" />
          <circle r="16.5" fill="#b8cbd1" stroke="#405b67" strokeWidth=".7" />
          <circle r="15.7" fill="#c1d0d5" />
          <g className={index === 0 ? "gpu-fan-rotor" : "gpu-fan-rotor gpu-fan-rotor-reverse"}>
            {Array.from({ length: 7 }, (_, blade) => (
              <use key={blade} href="#gpu-fan-blade" transform={`rotate(${(blade * 360) / 7})`} fill="url(#gpu-blade-shade)" stroke="#243a45" strokeWidth=".65" />
            ))}
          </g>
          <circle r="4.8" fill="url(#gpu-fan-hub)" stroke="#b6ccd3" strokeWidth=".6" />
          <circle r="3.5" fill="none" stroke="#91aab3" strokeWidth=".5" />
        </g>
      ))}
    </svg>
  );
}

type BoxBackSymbolType = "care" | "bugs" | "fire" | "fragile" | "umbrella" | "gpu";
type BoxBackMarkType = "care-and-bugs" | "fire" | "fragile" | "umbrella" | "gpu";

const boxItems: { id: Section; label: string; color: string; backText: string; backMark: BoxBackMarkType }[] = [
  { id: "projects", label: "PROJECTS", color: "#262524", backText: "HANDLE WITH CARE! MAY CONTAIN BUGS", backMark: "care-and-bugs" },
  { id: "resume", label: "RESUME", color: "#a84d3e", backText: "STATE OF THE ART ~SUN TZU", backMark: "fire" },
  { id: "experience", label: "EXPERIENCE", color: "#704b70", backText: "RUNS ON CAFFEINE AND CURIOSITY", backMark: "fragile" },
  { id: "about", label: "ABOUT ME", color: "#c17442", backText: "SURVIVING SINCE 2023", backMark: "umbrella" },
  { id: "contact", label: "LET'S CONNECT", color: "#315477", backText: "WANT SOME GPUs? LET'S TALK", backMark: "gpu" },
];

const menuSections: { id: Section; label: string }[] = [
  { id: "about", label: "ABOUT ME" },
  { id: "projects", label: "PROJECTS" },
  { id: "experience", label: "EXPERIENCE" },
  { id: "resume", label: "RESUME" },
  { id: "contact", label: "LET'S CONNECT" },
];

const initialBoxYaws = [-4, 3, 18, 7, -2];
const initialBoxOffsets = [-10, 9, -7, 8, -5];

function BoxBackMark({ type }: { type: BoxBackMarkType }) {
  const symbols: BoxBackSymbolType[] = type === "care-and-bugs" ? ["care", "bugs"] : [type];

  return (
    <span className={`box-back-mark${type === "care-and-bugs" ? " box-back-mark-pair" : ""}`} aria-hidden="true">
      {symbols.map((symbol) => <span className={`box-back-symbol box-back-symbol-${symbol}`} key={symbol} />)}
    </span>
  );
}

function InteractiveBox({
  backText,
  backMark,
  label,
  color,
  index,
  onOpen,
  opening,
  transitioning,
}: (typeof boxItems)[number] & { index: number; onOpen: () => void; opening: boolean; transitioning: boolean }) {
  const rowZIndex = boxItems.length - index;
  const [yaw, setYaw] = useState(initialBoxYaws[index]);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    yaw: number;
    moved: boolean;
  } | null>(null);
  const draggedRef = useRef(false);

  return (
    <motion.div
      className={`box-row box-row-${index + 1}`}
      initial={false}
      animate={opening
        ? { opacity: 1, y: -42, z: 150, scale: 1.18, zIndex: 20 }
        : transitioning
          ? { opacity: 0.12, y: 18, scale: 0.94, zIndex: rowZIndex }
          : {
              opacity: 1,
              x: isHovered ? 6 : 0,
              z: isHovered ? 8 : 0,
              zIndex: rowZIndex,
            }}
      transition={{
        delay: 0.08 * index,
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1],
        zIndex: { duration: 0 },
      }}
    >
      <motion.button
        type="button"
        className={`interactive-box${isDragging ? " is-dragging" : ""}`}
        style={{ "--box-color": color } as CSSProperties}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setIsHovered(true);
        }}
        onPointerLeave={() => setIsHovered(false)}
        onPointerDownCapture={(event) => {
          if (
            !event.isPrimary ||
            event.button !== 0 ||
            (event.target instanceof Element && event.target.closest("a"))
          ) return;

          draggedRef.current = false;
          dragRef.current = {
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            yaw,
            moved: false,
          };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          const drag = dragRef.current;
          if (!drag || drag.pointerId !== event.pointerId) return;

          const deltaX = event.clientX - drag.startX;
          const deltaY = event.clientY - drag.startY;
          const isTouch = event.pointerType === "touch";
          if (!drag.moved) {
            if (isTouch && (Math.abs(deltaX) < 7 || Math.abs(deltaX) <= Math.abs(deltaY))) return;
            if (!isTouch && Math.hypot(deltaX, deltaY) < 4) return;
          }

          drag.moved = true;
          setIsDragging(true);
          setYaw(drag.yaw + deltaX * (isTouch ? 0.9 : 0.6));
        }}
        onPointerUp={(event) => {
          const drag = dragRef.current;
          if (!drag || drag.pointerId !== event.pointerId) return;

          dragRef.current = null;
          draggedRef.current = drag.moved;
          setIsDragging(false);
        }}
        onPointerCancel={(event) => {
          if (dragRef.current?.pointerId !== event.pointerId) return;
          dragRef.current = null;
          draggedRef.current = false;
          setIsDragging(false);
        }}
        onClick={(event) => {
          if (draggedRef.current && event.detail > 0) {
            draggedRef.current = false;
            event.preventDefault();
            return;
          }
          onOpen();
        }}
        aria-label={`Open ${label} section`}
      >
        <span
          className="box-cube"
          style={{
            "--box-start-x": `${initialBoxOffsets[index]}px`,
            "--box-rotate-y": `${yaw}deg`,
          } as CSSProperties}
        >
          <span className="box-face box-front">
            <span className="box-front-frame" aria-hidden="true" />
            <span className="box-serial" aria-hidden="true">FILE {String(index + 1).padStart(2, "0")}</span>
            <span className="box-label">{label}</span>
            <span className="box-tape" />
            <svg className="box-front-mark" viewBox="0 0 32 32" aria-hidden="true">
              <circle cx="16" cy="16" r="11.5" fill="none" stroke="currentColor" strokeWidth="1" />
              <path d="M16 7v18M7 16h18M10 10l12 12M22 10 10 22" fill="none" stroke="currentColor" strokeWidth="1" />
              <circle cx="16" cy="16" r="2.5" fill="currentColor" />
            </svg>
          </span>
          <span className="box-face box-back">
            <span className="box-back-content">
              <span className="box-back-copy">{backText}</span>
              <BoxBackMark type={backMark} />
            </span>
          </span>
          <span className="box-face box-left"><span className="box-spine">{label}</span></span>
          <span className="box-face box-right" />
          <span className="box-face box-top">
            <svg className="box-top-design" viewBox="0 0 520 430" preserveAspectRatio="none" aria-hidden="true">
              <path className="top-rule" d="M18 18H502V412H18Z" />
              <path className="top-corners" d="M34 54V34H74M446 34H486V74M486 356V396H446M74 396H34V356" />
              <circle className="top-seal-ring" cx="260" cy="215" r="24" />
              <path className="top-seal-mark" d="M260 185 270 205 290 215 270 225 260 245 250 225 230 215 250 205Z" />
              <circle className="top-seal-center" cx="260" cy="215" r="4" />
            </svg>
          </span>
          <span className="box-face box-bottom" />
        </span>
      </motion.button>
    </motion.div>
  );
}

function BoxStack({ onOpen, opening }: { onOpen: (section: Section) => void; opening: Section | null }) {
  return (
    <motion.div
      className="box-stack"
      initial={false}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="box-stack-plane">
        {boxItems.map((box, index) => (
          <InteractiveBox
            key={box.id}
            {...box}
            index={index}
            onOpen={() => onOpen(box.id)}
            opening={opening === box.id}
            transitioning={opening !== null}
          />
        ))}
      </div>
    </motion.div>
  );
}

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
      className={`card-holder holder-${tone} ${open ? "is-open" : ""} ${compact ? "holder-compact" : ""}`}
      onClick={onOpen}
      whileHover={!open ? { y: -7, rotateZ: -0.5 } : undefined}
      whileTap={{ scale: 0.985 }}
      aria-expanded={open}
      aria-label={`${open ? "Close" : "Open"} ${title} card holder`}
    >
      <span className="card-holder-inner">
        <span className="holder-back" />
        {items.length > 0 && (
          <span className="holder-preview" style={{ "--card-count": items.length } as CSSProperties} aria-hidden="true">
            {items.map((item, index) => (
              <span className="holder-preview-card" key={`${item}-${index}`} style={{ "--card-index": index } as CSSProperties}>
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

type BreadcrumbItem = {
  label: string;
  onClick?: () => void;
};

function getHistoryDetailId(state: unknown, key: string): string | null {
  if (typeof state !== "object" || state === null || !(key in state)) return null;
  const value = (state as Record<string, unknown>)[key];
  return typeof value === "string" ? value : null;
}

function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`}>
            {index > 0 && <span aria-hidden="true">/</span>}
            {item.onClick ? (
              <button type="button" onClick={item.onClick}>{item.label}</button>
            ) : (
              <span aria-current={index === items.length - 1 ? "page" : undefined}>{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

function SectionShell({
  title,
  onBack,
  children,
  showHeader = true,
}: {
  title: string;
  onBack: () => void;
  children: React.ReactNode;
  showHeader?: boolean;
}) {
  return (
    <motion.main
      className="section-shell"
      initial={{ opacity: 0, scale: 0.97, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98, y: 12 }}
      transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
    >
      {showHeader && (
        <header className="section-header">
          <Breadcrumbs items={[{ label: "Home", onClick: onBack }, { label: title }]} />
          <h1>{title}</h1>
        </header>
      )}
      {children}
    </motion.main>
  );
}

function ProjectDetails({ project, onHome, onProjects }: { project: Project; onHome: () => void; onProjects: () => void }) {
  return (
    <motion.div className="detail-page" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}>
      <Breadcrumbs items={[
        { label: "Home", onClick: onHome },
        { label: "Projects", onClick: onProjects },
        { label: project.title },
      ]} />
      <article className="detail-screen">
        <header className="project-detail-heading">
          <h2>{project.title}</h2>
          <p className="project-detail-subtitle">{project.subtitle}</p>
        </header>
        <section className="project-showcase" aria-label={`${project.title} project details`}>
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
            <div className="technology-tags" aria-label="Technologies used">
              {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
            </div>
            <p className="project-description">{project.description}</p>
            {project.deployment && (
              <p className="project-deployment"><span>DEPLOYMENT</span>{project.deployment}</p>
            )}
            <div className="detail-actions">
              {project.live ? (
                <a href={project.live} target="_blank" rel="noreferrer">
                  <span>Live Website</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ) : (
                <button type="button" disabled title="Live website URL not provided">Live Website</button>
              )}
              {project.source ? (
                <a href={project.source} target="_blank" rel="noreferrer">
                  <span>Source Code</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ) : (
                <button type="button" disabled title="Source code URL not provided">Source Code</button>
              )}
            </div>
          </div>
        </section>
      </article>
    </motion.div>
  );
}

function ProjectsSection({ onBack }: { onBack: () => void }) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Project | null>(() => {
    const projectId = typeof window === "undefined" ? null : getHistoryDetailId(window.history.state, "projectId");
    return projectId ? projects.find((project) => project.id === projectId) ?? null : null;
  });

  function closeProject() {
    window.history.back();
  }

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && getHistoryDetailId(window.history.state, "projectId")) window.history.back();
    }
    function handlePopState(event: PopStateEvent) {
      const projectId = getHistoryDetailId(event.state, "projectId");
      setSelected(projectId ? projects.find((project) => project.id === projectId) ?? null : null);
    }
    window.addEventListener("keydown", handleEscape);
    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("keydown", handleEscape);
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  function openProject(project: Project) {
    window.history.pushState({ section: "projects", projectId: project.id }, "", "#projects");
    setSelected(project);
  }

  return (
    <SectionShell title="Projects" onBack={onBack} showHeader={!selected}>
      <AnimatePresence mode="wait">
        {selected ? (
          <ProjectDetails key="project-detail" project={selected} onHome={onBack} onProjects={closeProject} />
        ) : (
          <motion.div className={`collection-stage ${open ? "stage-open" : ""}`} key="projects-collection">
            <CardHolder title="PROJECTS" icon="projects" items={projects.map((project) => project.title)} open={open} onOpen={() => setOpen((value) => !value)} tone="red" />
            <motion.div className={`ticket-grid project-grid ${open ? "is-visible" : ""}`}>
              {projects.map((project, index) => (
                <motion.button
                  type="button"
                  key={project.id}
                  className="project-ticket"
                  initial={false}
                  animate={open ? { opacity: 1, y: 0, scale: 1, rotate: 0 } : { opacity: 0, y: 60, scale: 0.88, rotate: 0 }}
                  transition={{ delay: open ? 0.12 + index * 0.09 : 0, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => openProject(project)}
                >
                  <span className="ticket-category">{project.category}</span>
                  <strong>{project.title}</strong>
                  <span className="ticket-description">{project.description}</span>
                  <span className="ticket-link">Open file <ArrowUpRight size={14} /></span>
                </motion.button>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionShell>
  );
}

function ResumeSection({ onBack }: { onBack: () => void }) {
  const [open, setOpen] = useState(false);

  function toggleResumeHolder() {
    setOpen((value) => !value);
  }

  return (
    <SectionShell title="Resume" onBack={onBack}>
      <div className="resume-stage">
        <CardHolder title="RESUME" icon="resume" items={["RESUME / CV"]} open={open} onOpen={toggleResumeHolder} />
        <div className={`resume-paper-window ${open ? "is-open" : ""}`}>
          <a
            className="resume-paper"
            href={open ? profile.resume : undefined}
            target="_blank"
            rel="noreferrer"
            aria-hidden={!open}
            aria-label="Open or download Abul Jaish's resume in a new tab"
          >
            <Image src="/resume-preview.jpg" alt="Preview of Abul Jaish's resume" fill sizes="(max-width: 640px) 220px, 250px" />
          </a>
        </div>
        {!profile.resume && <p className="placeholder-note">Resume PDF link not configured yet.</p>}
        {profile.resume && (
          <a className="download-action" href={profile.resume} target="_blank" rel="noreferrer">
            <Download size={16} /> Download Resume
          </a>
        )}
      </div>
    </SectionShell>
  );
}

function ExperienceSection({ onBack }: { onBack: () => void }) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<(typeof experiences)[number] | null>(() => {
    const experienceId = typeof window === "undefined" ? null : getHistoryDetailId(window.history.state, "experienceId");
    return experienceId ? experiences.find((item) => item.id === experienceId) ?? null : null;
  });

  function closeExperience() {
    window.history.back();
  }

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && getHistoryDetailId(window.history.state, "experienceId")) window.history.back();
    }
    function handlePopState(event: PopStateEvent) {
      const experienceId = getHistoryDetailId(event.state, "experienceId");
      setSelected(experienceId ? experiences.find((item) => item.id === experienceId) ?? null : null);
    }
    window.addEventListener("keydown", handleEscape);
    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("keydown", handleEscape);
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  function openExperience(item: (typeof experiences)[number]) {
    window.history.pushState({ section: "experience", experienceId: item.id }, "", "#experience");
    setSelected(item);
  }

  return (
    <SectionShell title="Experience" onBack={onBack} showHeader={!selected}>
      {selected ? (
        <motion.div className="detail-page" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Breadcrumbs items={[
            { label: "Home", onClick: onBack },
            { label: "Experience", onClick: closeExperience },
            { label: selected.role },
          ]} />
          <article className="detail-screen experience-detail-screen">
            <header className="experience-detail-heading">
              <div className="experience-monogram" aria-hidden="true">SMPYI</div>
              <div className="experience-heading-copy">
                <h2>{selected.role}</h2>
                    <p>{selected.organisation}</p>
                    <span>{selected.period} / {selected.location}</span>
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
              <div className="technology-tags" aria-label="Technologies used">
                {selected.technologies.map((technology) => <span key={technology}>{technology}</span>)}
              </div>
            </footer>
          </article>
        </motion.div>
      ) : (
        <div className={`collection-stage experience-stage ${open ? "stage-open" : ""}`}>
          <CardHolder title="EXPERIENCE" icon="experience" items={experiences.map((item) => item.role)} open={open} onOpen={() => setOpen((value) => !value)} tone="red" />
          <div className={`ticket-grid experience-grid ${open ? "is-visible" : ""}`}>
            {experiences.map((item, index) => (
              <motion.button
                type="button"
                key={item.id}
                className="experience-ticket"
                initial={false}
                animate={open ? { opacity: 1, y: 0, rotate: 0 } : { opacity: 0, y: 70, rotate: 0 }}
                transition={{ delay: open ? 0.15 + index * 0.12 : 0, duration: 0.55 }}
                onClick={() => openExperience(item)}
              >
                <span className="ticket-category">{item.organisation}</span>
                <strong>{item.role}</strong>
                <span className="experience-date">{item.period} · {item.duration}</span>
                <span className="ticket-link">View details <ArrowUpRight size={14} /></span>
              </motion.button>
            ))}
          </div>
        </div>
      )}
    </SectionShell>
  );
}

function AboutTerminal({ text, name }: { text: string; name: string }) {
  const paragraphs = text.split("\n\n");

  return (
    <div className="about-terminal">
      <div className="about-terminal-bar" aria-hidden="true">
        <span className="terminal-window-controls"><i /><i /><i /></span>
        <span>abul@portfolio:~</span>
      </div>
      <div className="about-terminal-content" aria-label="About Abul Jaish">
        {paragraphs.map((paragraph, paragraphIndex) => (
          <p key={paragraphIndex}>
            {paragraph.split(name).map((part, nameIndex) => (
              <span key={`${paragraphIndex}-${nameIndex}`}>
                {nameIndex > 0 && <strong>{name}</strong>}
                {part}
              </span>
            ))}
            {paragraphIndex === paragraphs.length - 1 && <span className="terminal-cursor" aria-hidden="true" />}
          </p>
        ))}
      </div>
    </div>
  );
}

function AboutSection({ onBack }: { onBack: () => void }) {
  const [skillsOpen, setSkillsOpen] = useState(false);
  const [beyondOpen, setBeyondOpen] = useState(false);

  return (
    <SectionShell title="About me" onBack={onBack}>
      <div className="about-layout">
        <AboutTerminal text={profile.introduction} name={profile.name} />
        <div className="dual-card-holders">
          <CardHolder title="MY SKILLS" icon="skills" items={skillGroups.map((group) => group.title)} open={skillsOpen} onOpen={() => setSkillsOpen((value) => !value)} compact tone="red" />
          <CardHolder title="BEYOND THE CODE" icon="beyond" items={["INTERESTS", "GOALS"]} open={beyondOpen} onOpen={() => setBeyondOpen((value) => !value)} compact tone="blue" />
        </div>
        <AnimatePresence>
          {skillsOpen && (
            <motion.div className="skills-grid" key="skills-grid" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {skillGroups.map((group, index) => (
                <motion.div className="skill-ticket" key={group.title} initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.08, duration: 0.5 }}>
                  <p>{group.title}</p>
                  <div className="skill-items">
                    {group.items.map((item) => (
                      <span className="skill-chip" key={item} title={item}>
                        <span className="skill-mark"><SkillLogo name={item} /></span>
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
          {beyondOpen && (
            <motion.div className="beyond-grid" key="beyond-grid" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <article className="note-card note-large">
                <h3>Academic Background</h3>
                <p className="note-copy">My academic background is in Instrumentation and Control Engineering at Netaji Subhas University of Technology (NSUT). Alongside my engineering studies, I have developed a strong interest in computer science, software development, and artificial intelligence. I&apos;ve been exploring programming, web development, machine learning, and deep learning to broaden my technical knowledge and build a foundation for a career in AI.</p>
              </article>
              <article className="note-card">
                <h3>My Direction</h3>
                <p className="note-copy">My goal is to become an AI Engineer capable of building intelligent, practical, and reliable applications. I&apos;m strengthening my problem-solving skills through Data Structures and Algorithms (DSA), developing my understanding of machine learning and deep learning, and gradually moving towards Generative AI, LLMs, and AI systems development.</p>
              </article>
              <article className="note-card stamp-card">
                <h3>How I Learn</h3>
                <p className="note-copy">I believe the best way to learn is through a combination of theoretical understanding and hands-on experimentation. I enjoy building projects, breaking complex concepts into simpler parts, exploring documentation, and learning from the challenges I encounter. I focus on understanding how technologies work and how they can be applied to practical problems.</p>
              </article>
              <article className="note-card">
                <h3>Current Curiosity</h3>
                <p className="note-copy">I&apos;m particularly curious about the rapidly evolving world of Artificial Intelligence, including Generative AI, intelligent agents, LLMs, and emerging AI development tools. I&apos;m interested in how these technologies can be integrated into everyday software applications to create meaningful and innovative solutions.</p>
              </article>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SectionShell>
  );
}

function ContactSection({ onBack }: { onBack: () => void }) {
  const [showEmail, setShowEmail] = useState(false);
  const contactApps = [
    { label: "GitHub", href: profile.github, icon: <BrandIcon icon={siGithub} />, style: "app-github" },
    { label: "LinkedIn", href: profile.linkedin, icon: <LinkedinIcon size={21} />, style: "app-linkedin" },
    { label: "LeetCode", href: profile.leetcode, icon: <Image src="/leetcode-logo.png" alt="" width={32} height={32} />, style: "app-leetcode" },
    { label: "Codeforces", href: profile.codeforces, icon: <CodeforcesIcon />, style: "app-codeforces" },
    { label: "Email", onClick: () => setShowEmail(true), icon: <Image src="/gmail-logo.png" alt="" width={34} height={34} />, style: "app-email" },
  ];

  useEffect(() => {
    if (!showEmail) return;
    const timeout = window.setTimeout(() => setShowEmail(false), 6000);
    return () => window.clearTimeout(timeout);
  }, [showEmail]);

  return (
    <SectionShell title="Let's connect." onBack={onBack}>
      <div className="contact-layout phone-layout">
        <div className="phone-device" aria-label="Contact apps on Abul Jaish's phone">
          <div className="phone-frame">
            <div className="phone-screen">
              <div className="phone-notch"><span className="phone-camera-dot" /></div>
              <div className="phone-status-bar" aria-hidden="true">
                <span>9:41</span>
                <span className="phone-status-icons">● ● ●</span>
              </div>
              <div className="phone-wallpaper">
                <span className="phone-location">NEW DELHI · INDIA</span>
                <div className="phone-orbit phone-orbit-one" />
                <div className="phone-orbit phone-orbit-two" />
                <div className="phone-wallpaper-copy">
                  <small>LET&apos;S BUILD WHAT&apos;S NEXT</small>
                  <strong>Abul<br />Jaish</strong>
                  <span>AI Engineer</span>
                </div>
                <div
                  className="phone-app-tray"
                  aria-label="Contact links"
                  style={{ backdropFilter: "blur(22px) saturate(170%)" }}
                >
                  {contactApps.map((app) => {
                    const contents = (
                      <>
                        <span className={`phone-app-icon ${app.style}`}>{app.icon}</span>
                        <span>{app.label}</span>
                      </>
                    );
                    return "href" in app ? (
                      <a className="phone-app" key={app.label} href={app.href} target="_blank" rel="noreferrer" aria-label={`Open ${app.label}`}>
                        {contents}
                      </a>
                    ) : (
                      <button className="phone-app" key={app.label} type="button" onClick={app.onClick} aria-label="Show email address">
                        {contents}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="phone-dock" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </div>
              <div className="phone-home-indicator" />
              <AnimatePresence>
                {showEmail && (
                  <motion.div
                    className="phone-email-notice"
                    role="status"
                    aria-live="polite"
                    initial={{ opacity: 0, y: 12, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  >
                    <div className="phone-notice-icon"><Mail size={18} /></div>
                    <div className="phone-notice-copy">
                      <span>EMAIL</span>
                      <strong>{profile.email}</strong>
                      <a href={`mailto:${profile.email}`}>Write a message <ArrowUpRight size={13} /></a>
                    </div>
                    <button type="button" onClick={() => setShowEmail(false)} aria-label="Dismiss email notification"><X size={15} /></button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}

export default function Portfolio() {
  const [section, setSection] = useState<Section | null>(null);
  const [opening, setOpening] = useState<Section | null>(null);
  const [gridColorIndex, setGridColorIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showBoxIntro, setShowBoxIntro] = useState(true);
  const navigationTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const syncFromLocation = () => {
      const hash = window.location.hash.slice(1);
      setSection(["projects", "resume", "experience", "about", "contact"].includes(hash) ? hash as Section : null);
      setOpening(null);
    };
    syncFromLocation();
    window.addEventListener("popstate", syncFromLocation);
    window.addEventListener("hashchange", syncFromLocation);
    return () => {
      window.removeEventListener("popstate", syncFromLocation);
      window.removeEventListener("hashchange", syncFromLocation);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    function handleOutsidePointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !menuRef.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("pointerdown", handleOutsidePointerDown);
    return () => document.removeEventListener("pointerdown", handleOutsidePointerDown);
  }, [menuOpen]);

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (menuOpen) {
        setMenuOpen(false);
        return;
      }
      if (section) goBack();
    }
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  });

  function openSection(next: Section) {
    setMenuOpen(false);
    setShowBoxIntro(false);
    setOpening(next);
    if (navigationTimer.current) clearTimeout(navigationTimer.current);
    navigationTimer.current = setTimeout(() => {
      setSection(next);
      window.history.pushState({ section: next }, "", `#${next}`);
      setOpening(null);
    }, 480);
  }

  function goBack() {
    if (navigationTimer.current) clearTimeout(navigationTimer.current);
    setMenuOpen(false);
    setOpening(null);
    setSection(null);
    window.history.pushState({}, "", window.location.pathname);
  }

  return (
    <main
      className={`site ${section ? "section-active section-dark" : "home-page"}`}
      style={{
        backgroundColor: section ? "#262524" : undefined,
        color: section ? "#f3efe5" : undefined,
      }}
    >
      <div className="paper-grain" />
      <nav className="top-nav" aria-label="Primary navigation">
        <button type="button" className="brand-lockup" onClick={goBack} aria-label="Return to portfolio home">
          <GpuLogo />
          <span className="brand-copy">
            <strong>ABUL JAISH</strong>
            <small>AI ENGINEER</small>
          </span>
        </button>
        <div className="menu-anchor" ref={menuRef}>
          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? "Close section menu" : "Open section menu"}
            aria-expanded={menuOpen}
            aria-controls="portfolio-section-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={19} strokeWidth={1.7} /> : <Menu size={19} strokeWidth={1.7} />}
          </button>
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                id="portfolio-section-menu"
                className="section-menu"
                initial={{ opacity: 0, y: -7, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -5, scale: 0.985 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
              >
                <div className="section-menu-heading">
                  <span>EXPLORE</span>
                  <span>05 SECTIONS</span>
                </div>
                <ul className="section-menu-list">
                  {menuSections.map((item, index) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        className="section-menu-item"
                        onClick={() => openSection(item.id)}
                      >
                        <span className="section-menu-index">{String(index + 1).padStart(2, "0")}</span>
                        <span>{item.label}</span>
                        <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>

      <AnimatePresence mode="wait">
        {!section ? (
          <motion.div
            className={showBoxIntro ? "home has-box-intro" : "home"}
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onAnimationEnd={(event) => {
              if (event.animationName === "projects-box-intro") setShowBoxIntro(false);
            }}
          >
            <div className={`perspective-grid grid-tint-${gridColorIndex}`} aria-hidden="true" />
            <section className="home-intro" aria-label="Quick overview">
              <div className="home-intro-kicker">
                <span>WHO AM I?</span>
                <span>NSUT&apos;2027</span>
              </div>
              <p>
                Hey, I&apos;m <strong>Abul Jaish</strong> — a final-year engineering student at NSUT and an aspiring AI Engineer.
                I&apos;m passionate about building intelligent applications that bring together AI, data, and software development
                to solve real-world problems.
              </p>
              <p>
                My interests span Machine Learning, Deep Learning, Generative AI, and web development. I enjoy exploring new
                technologies, understanding how things work behind the scenes, and turning ideas into functional products.
              </p>
            </section>
            <BoxStack onOpen={openSection} opening={opening} />
            <footer className="home-footer">
              <h1>
                <button
                  type="button"
                  className="name-easter-egg"
                  onClick={() => setGridColorIndex((index) => (index + 1) % 4)}
                  aria-label="Abul Jaish — change grid color"
                >
                  <span className="name-visible" data-glitch="ABUL JAISH">ABUL JAISH</span>
                </button>
              </h1>
              <button type="button" onClick={() => openSection("contact")}>GET IN TOUCH</button>
            </footer>
          </motion.div>
        ) : (
          <div key={section}>
            {section === "projects" && <ProjectsSection onBack={goBack} />}
            {section === "resume" && <ResumeSection onBack={goBack} />}
            {section === "experience" && <ExperienceSection onBack={goBack} />}
            {section === "about" && <AboutSection onBack={goBack} />}
            {section === "contact" && <ContactSection onBack={goBack} />}
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
