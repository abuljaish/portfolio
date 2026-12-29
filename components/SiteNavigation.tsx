"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

export type Section = "projects" | "resume" | "experience" | "about" | "contact";

const menuSections: { id: Section; label: string }[] = [
  { id: "about", label: "ABOUT ME" },
  { id: "projects", label: "PROJECTS" },
  { id: "experience", label: "EXPERIENCE" },
  { id: "resume", label: "RESUME" },
  { id: "contact", label: "LET'S CONNECT" },
];

function GpuLogo() {
  const id = useId();

  return (
    <svg className="brand-ticket" viewBox="0 0 150 100" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-blade-shade`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d0dfe3" />
          <stop offset="1" stopColor="#87a6b0" />
        </linearGradient>
        <radialGradient id={`${id}-fan-hub`}>
          <stop offset="0" stopColor="#78939e" />
          <stop offset="1" stopColor="#294350" />
        </radialGradient>
        <path
          id={`${id}-fan-blade`}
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
                href={`#${id}-fan-blade`}
                transform={`rotate(${(blade * 360) / 7})`}
                fill={`url(#${id}-blade-shade)`}
                stroke="#243a45"
                strokeWidth=".65"
              />
            ))}
          </g>
          <circle
            r="4.8"
            fill={`url(#${id}-fan-hub)`}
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

export default function SiteNavigation({
  onHome,
  onOpenSection,
}: {
  onHome?: () => void;
  onOpenSection?: (section: Section) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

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

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    document.addEventListener("pointerdown", handleOutsidePointerDown);
    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
      document.removeEventListener(
        "pointerdown",
        handleOutsidePointerDown
      );
    };
  }, [menuOpen]);

  return (
    <nav className="top-nav" aria-label="Primary navigation">
      <Link
        href="/"
        className="brand-lockup"
        onNavigate={(event) => {
          setMenuOpen(false);
          if (onHome) {
            event.preventDefault();
            onHome();
          }
        }}
        aria-label="Return to portfolio home"
      >
        <GpuLogo />

        <span className="brand-copy">
          <strong>ABUL JAISH</strong>
          <small>AI ENGINEER</small>
        </span>
      </Link>

      <div className="menu-anchor" ref={menuRef}>
        <button
          type="button"
          className="menu-toggle"
          aria-label={
            menuOpen ? "Close section menu" : "Open section menu"
          }
          aria-expanded={menuOpen}
          aria-controls={menuOpen ? menuId : undefined}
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
              id={menuId}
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
                    <Link
                      href={`/${item.id}`}
                      className="section-menu-item"
                      onNavigate={(event) => {
                        setMenuOpen(false);
                        if (onOpenSection) {
                          event.preventDefault();
                          onOpenSection(item.id);
                        }
                      }}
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
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
