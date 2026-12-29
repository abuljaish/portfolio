"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";

type Section = "projects" | "resume" | "experience" | "about" | "contact";

const boxItems: {
  id: Section;
  label: string;
  color: string;
  backText: string;
  backMark: "care-and-bugs" | "fire" | "fragile" | "umbrella" | "gpu";
}[] = [
  {
    id: "projects",
    label: "PROJECTS",
    color: "#262524",
    backText: "HANDLE WITH CARE! MAY CONTAIN BUGS",
    backMark: "care-and-bugs",
  },
  {
    id: "resume",
    label: "RESUME",
    color: "#a84d3e",
    backText: "STATE OF THE ART ~SUN TZU",
    backMark: "fire",
  },
  {
    id: "experience",
    label: "EXPERIENCE",
    color: "#704b70",
    backText: "RUNS ON CAFFEINE AND CURIOSITY",
    backMark: "fragile",
  },
  {
    id: "about",
    label: "ABOUT ME",
    color: "#c17442",
    backText: "SURVIVING SINCE 2023",
    backMark: "umbrella",
  },
  {
    id: "contact",
    label: "LET'S CONNECT",
    color: "#315477",
    backText: "WANT SOME GPUs? LET'S TALK",
    backMark: "gpu",
  },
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
const boxAnimationDuration = 0.4;
const boxStaggerDelay = 0.08;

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
        <path
          id="gpu-fan-blade"
          d="M-2.8-4.2C-7.1-7.3-8.1-12-4.7-14.7 1.4-15.2 6.1-11.8 6.6-7.6 6.9-5.1 3.9-3.7-2.8-4.2Z"
        />
      </defs>

      <path d="M30 23 51 20 43 35 43 67 56 82 30 80Z" fill="#16814d" />
      <path d="m37 27 9-2-6 12 1 32 9 10-7-2-8-10V38Z" fill="#50b675" />
      <rect x="14" y="25" width="18" height="10" fill="#f28a24" />
      <rect x="15" y="39" width="15" height="11" fill="#f28a24" />
      <rect x="12" y="54" width="19" height="11" fill="#f28a24" />

      <path
        d="M50 18H124L142 35V65L124 82H56L42 69V34Z"
        fill="#283f4c"
        stroke="#1d333e"
        strokeWidth="1.2"
      />
      <path
        d="M51 22H123L138 37V63L123 78H58L46 67V35Z"
        fill="none"
        stroke="#819ca6"
        strokeWidth=".8"
      />
      <path
        d="M53 26H73 M103 25H123 M58 76H78 M104 76H123"
        fill="none"
        stroke="#a8c0c8"
        strokeWidth="1.3"
      />
      <path
        d="M81 73v4m4-4v4m4-4v4m4-4v4m4-4v4m4-4v4"
        stroke="#89a6b0"
        strokeWidth="1.3"
      />
      <circle cx="55" cy="29" r="1.2" fill="#b4cbd2" />
      <circle cx="126" cy="30" r="1.2" fill="#b4cbd2" />
      <circle cx="59" cy="73" r="1.2" fill="#b4cbd2" />
      <circle cx="122" cy="73" r="1.2" fill="#b4cbd2" />

      {[71, 112].map((x, index) => (
        <g key={x} transform={`translate(${x} 50)`}>
          <circle r="18.5" fill="#243b47" stroke="#9db6bf" strokeWidth="1" />
          <circle r="16.5" fill="#b8cbd1" stroke="#405b67" strokeWidth=".7" />
          <circle r="15.7" fill="#c1d0d5" />
          <g
            className={
              index === 0
                ? "gpu-fan-rotor"
                : "gpu-fan-rotor gpu-fan-rotor-reverse"
            }
          >
            {Array.from({ length: 7 }, (_, blade) => (
              <use
                key={blade}
                href="#gpu-fan-blade"
                transform={`rotate(${(blade * 360) / 7})`}
                fill="url(#gpu-blade-shade)"
                stroke="#243a45"
                strokeWidth=".65"
              />
            ))}
          </g>
          <circle
            r="4.8"
            fill="url(#gpu-fan-hub)"
            stroke="#b6ccd3"
            strokeWidth=".6"
          />
          <circle
            r="3.5"
            fill="none"
            stroke="#91aab3"
            strokeWidth=".5"
          />
        </g>
      ))}
    </svg>
  );
}

function BoxBackMark({
  type,
}: {
  type: (typeof boxItems)[number]["backMark"];
}) {
  const symbols =
    type === "care-and-bugs" ? ["care", "bugs"] : [type];

  return (
    <span
      className={`box-back-mark${type === "care-and-bugs" ? " box-back-mark-pair" : ""}`}
      aria-hidden="true"
    >
      {symbols.map((symbol) => (
        <span
          className={`box-back-symbol box-back-symbol-${symbol}`}
          key={symbol}
        />
      ))}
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
}: (typeof boxItems)[number] & {
  index: number;
  onOpen: () => void;
  opening: boolean;
  transitioning: boolean;
}) {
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
      animate={
        opening
          ? { opacity: 1, y: -42, z: 150, scale: 1.18, zIndex: 20 }
          : transitioning
            ? { opacity: 0.12, y: 18, scale: 0.94, zIndex: rowZIndex }
            : {
                opacity: 1,
                x: isHovered ? 6 : 0,
                z: isHovered ? 8 : 0,
                zIndex: rowZIndex,
              }
      }
      transition={{
        delay: opening ? boxStaggerDelay : boxStaggerDelay * index,
        duration: boxAnimationDuration,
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
          ) {
            return;
          }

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
            if (
              isTouch &&
              (Math.abs(deltaX) < 7 || Math.abs(deltaX) <= Math.abs(deltaY))
            ) {
              return;
            }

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
          style={
            {
              "--box-start-x": `${initialBoxOffsets[index]}px`,
              "--box-rotate-y": `${yaw}deg`,
            } as CSSProperties
          }
        >
          <span className="box-face box-front">
            <span className="box-front-frame" aria-hidden="true" />
            <span className="box-serial" aria-hidden="true">
              FILE {String(index + 1).padStart(2, "0")}
            </span>
            <span className="box-label">{label}</span>
            <span className="box-tape" />

            <svg
              className="box-front-mark"
              viewBox="0 0 32 32"
              aria-hidden="true"
            >
              <circle
                cx="16"
                cy="16"
                r="11.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
              <path
                d="M16 7v18M7 16h18M10 10l12 12M22 10 10 22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
              <circle cx="16" cy="16" r="2.5" fill="currentColor" />
            </svg>
          </span>

          <span className="box-face box-back">
            <span className="box-back-content">
              <span className="box-back-copy">{backText}</span>
              <BoxBackMark type={backMark} />
            </span>
          </span>

          <span className="box-face box-left">
            <span className="box-spine">{label}</span>
          </span>

          <span className="box-face box-right" />

          <span className="box-face box-top">
            <svg
              className="box-top-design"
              viewBox="0 0 520 430"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path className="top-rule" d="M18 18H502V412H18Z" />
              <path
                className="top-corners"
                d="M34 54V34H74M446 34H486V74M486 356V396H446M74 396H34V356"
              />
              <circle className="top-seal-ring" cx="260" cy="215" r="24" />
              <path
                className="top-seal-mark"
                d="M260 185 270 205 290 215 270 225 260 245 250 225 230 215 250 205Z"
              />
              <circle className="top-seal-center" cx="260" cy="215" r="4" />
            </svg>
          </span>

          <span className="box-face box-bottom" />
        </span>
      </motion.button>
    </motion.div>
  );
}

function BoxStack({
  onOpen,
  opening,
}: {
  onOpen: (section: Section) => void;
  opening: Section | null;
}) {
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

export default function Portfolio() {
  const router = useRouter();
  const [opening, setOpening] = useState<Section | null>(null);
  const [gridColorIndex, setGridColorIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showBoxIntro, setShowBoxIntro] = useState(true);

  const navigationTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return () => {
      if (navigationTimer.current) {
        clearTimeout(navigationTimer.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    function handleOutsidePointerDown(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !menuRef.current?.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("pointerdown", handleOutsidePointerDown);

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsidePointerDown
      );
    };
  }, [menuOpen]);

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    window.addEventListener("keydown", handleEscape);
    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  function resetNavigation() {
    if (navigationTimer.current) {
      clearTimeout(navigationTimer.current);
      navigationTimer.current = null;
    }

    setMenuOpen(false);
    setOpening(null);
  }

  function openSection(next: Section) {
    resetNavigation();
    setShowBoxIntro(false);

    setOpening(next);
    navigationTimer.current = setTimeout(() => {
      navigationTimer.current = null;
      setOpening(null);
      router.push(`/${next}`);
    }, (boxAnimationDuration + boxStaggerDelay) * 1000);
  }

  return (
    <main className="site home-page">
      <div className="paper-grain" />

      <nav className="top-nav" aria-label="Primary navigation">
        <button
          type="button"
          className="brand-lockup"
          onClick={resetNavigation}
          aria-label="Return to portfolio home"
        >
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
            aria-label={
              menuOpen ? "Close section menu" : "Open section menu"
            }
            aria-expanded={menuOpen}
            aria-controls="portfolio-section-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <X size={19} strokeWidth={1.7} />
            ) : (
              <Menu size={19} strokeWidth={1.7} />
            )}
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
                        <span className="section-menu-index">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span>{item.label}</span>

                        <ArrowUpRight
                          size={15}
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>

      <motion.div
        className={showBoxIntro ? "home has-box-intro" : "home"}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onAnimationEnd={(event) => {
          if (event.animationName === "projects-box-intro") {
            setShowBoxIntro(false);
          }
        }}
      >
        <div
          className={`perspective-grid grid-tint-${gridColorIndex}`}
          aria-hidden="true"
        />

        <section className="home-intro" aria-label="Quick overview">
          <div className="home-intro-kicker">
            <span>WHO AM I?</span>
            <span>NSUT&apos;2027</span>
          </div>

          <p>
            Hey, I&apos;m <strong>Abul Jaish</strong> — a final-year
            engineering student at NSUT and an aspiring AI Engineer.
            I&apos;m passionate about building intelligent applications
            that bring together AI, data, and software development
            to solve real-world problems.
          </p>

          <p>
            My interests span Machine Learning, Deep Learning,
            Generative AI, and web development. I enjoy exploring
            new technologies, understanding how things work behind
            the scenes, and turning ideas into functional products.
          </p>
        </section>

        <BoxStack onOpen={openSection} opening={opening} />

        <footer className="home-footer">
          <h1>
            <button
              type="button"
              className="name-easter-egg"
              onClick={() =>
                setGridColorIndex((index) => (index + 1) % 4)
              }
              aria-label="Abul Jaish — change grid color"
            >
              <span
                className="name-visible"
                data-glitch="ABUL JAISH"
              >
                ABUL JAISH
              </span>
            </button>
          </h1>

          <button
            type="button"
            onClick={() => openSection("contact")}
          >
            GET IN TOUCH
          </button>
        </footer>
      </motion.div>
    </main>
  );
}
