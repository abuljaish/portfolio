
"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, X } from "lucide-react";
import { useEffect, useState } from "react";

import SiteNavigation from "@/components/SiteNavigation";
import { profile } from "@/data/portfolio";

import {
  siGithub,
  type SimpleIcon,
} from "simple-icons";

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

function LinkedinIcon({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.59 0 4.25 2.36 4.25 5.43v6.31h.02ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}


function CodeforcesIcon() {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 26 26"
      aria-hidden="true"
    >
      <rect
        x="2"
        y="8"
        width="7"
        height="14"
        rx="2"
        fill="#FFCC00"
      />

      <rect
        x="10"
        y="2"
        width="7"
        height="20"
        rx="2"
        fill="#2196F3"
      />

      <rect
        x="18"
        y="11"
        width="7"
        height="11"
        rx="2"
        fill="#F44336"
      />
    </svg>
  );
}

function Breadcrumbs() {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        <li>
          <Link href="/">Home</Link>
        </li>

        <li>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Let&apos;s connect</span>
        </li>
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

export default function ContactPage() {
  const [showEmail, setShowEmail] = useState(false);
  const [showUnstop, setShowUnstop] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let dismissTimeout: number | undefined;
    const showTimeout = window.setTimeout(() => {
      setShowUnstop(true);
      dismissTimeout = window.setTimeout(() => setShowUnstop(false), 5000);
    }, 2000);

    return () => {
      window.clearTimeout(showTimeout);
      window.clearTimeout(dismissTimeout);
    };
  }, []);

  // Contact applications
  const contactApps = [
    {
      label: "GitHub",
      href: profile.github,
      icon: <BrandIcon icon={siGithub} />,
      style: "app-github",
    },
    {
      label: "LinkedIn",
      href: profile.linkedin,
      icon: <LinkedinIcon size={21} />,
      style: "app-linkedin",
    },
    {
      label: "LeetCode",
      href: profile.leetcode,
      icon: (
        <Image
          src="/leetcode-logo.png"
          alt=""
          width={32}
          height={32}
        />
      ),
      style: "app-leetcode",
    },
    {
      label: "Codeforces",
      href: profile.codeforces,
      icon: <CodeforcesIcon />,
      style: "app-codeforces",
    },
    {
      label: "Email",
      onClick: () => setShowEmail(true),
      icon: (
        <Image
          src="/gmail-logo.png"
          alt=""
          width={34}
          height={34}
        />
      ),
      style: "app-email",
    },
  ];

  // Automatically dismiss email notification
  useEffect(() => {
    if (!showEmail) return;

    const timeout = window.setTimeout(() => {
      setShowEmail(false);
    }, 6000);

    return () => window.clearTimeout(timeout);
  }, [showEmail]);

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

      <SectionShell title="Let's connect.">
        <div className="contact-layout phone-layout">

          {/* Smartphone */}
          <div
            className="phone-device"
            aria-label="Contact apps on portfolio owner's phone"
          >
            <div className="phone-frame">
              <div className="phone-screen">

                {/* Phone Notch */}
                <div className="phone-notch">
                  <span className="phone-camera-dot" />
                </div>

                {/* Status Bar */}
                <div
                  className="phone-status-bar"
                  aria-hidden="true"
                >
                  <span>9:41</span>

                  <span className="phone-status-icons">
                    ● ● ●
                  </span>
                </div>

                {/* Phone Wallpaper */}
                <div className="phone-wallpaper">

                  <span className="phone-location">
                    NEW DELHI · INDIA
                  </span>

                  <div className="phone-orbit phone-orbit-one" />
                  <div className="phone-orbit phone-orbit-two" />

                  <div className="phone-wallpaper-copy">
                    <small>LET&apos;S BUILD WHAT&apos;S NEXT</small>

                    <strong>
                      {profile.name.split(" ").map((part, index) => (
                        <span key={`${part}-${index}`}>
                          {index > 0 && <br />}
                          {part}
                        </span>
                      ))}
                    </strong>

                    <span>AI Engineer</span>
                  </div>

                  {/* Contact App Tray */}
                  <div
                    className="phone-app-tray"
                    aria-label="Contact links"
                    style={{
                      backdropFilter: "blur(22px) saturate(170%)",
                    }}
                  >
                    {contactApps.map((app) => {
                      const contents = (
                        <>
                          <span
                            className={`phone-app-icon ${app.style}`}
                          >
                            {app.icon}
                          </span>

                          <span>{app.label}</span>
                        </>
                      );

                      return "href" in app ? (
                        <a
                          className="phone-app"
                          key={app.label}
                          href={app.href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Open ${app.label}`}
                        >
                          {contents}
                        </a>
                      ) : (
                        <button
                          className="phone-app"
                          key={app.label}
                          type="button"
                          onClick={app.onClick}
                          aria-label="Show email address"
                        >
                          {contents}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Phone Dock */}
                <div className="phone-dock" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                </div>

                <div className="phone-home-indicator" />

                <div role="status">
                  <AnimatePresence>
                    {showUnstop && (
                      <motion.div
                        className="phone-unstop-notice"
                        initial={{
                          opacity: 0,
                          y: reduceMotion ? 0 : -104,
                          scale: reduceMotion ? 1 : 0.93,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                          scale: 1,
                          transition: reduceMotion
                            ? { duration: 0.15 }
                            : {
                                type: "spring",
                                stiffness: 420,
                                damping: 25,
                                opacity: { duration: 0.14 },
                              },
                        }}
                        exit={{
                          opacity: 0,
                          y: reduceMotion ? 0 : -104,
                          scale: reduceMotion ? 1 : 0.97,
                          transition: {
                            duration: reduceMotion ? 0.15 : 0.28,
                            ease: [0.4, 0, 1, 1],
                          },
                        }}
                      >
                        <Image
                          src="/unstop-logo.svg"
                          alt=""
                          width={28}
                          height={28}
                        />
                        <div className="phone-unstop-copy">
                          <div className="phone-unstop-meta">
                            <span>Unstop</span>
                            <span aria-hidden="true">now</span>
                          </div>
                          <strong>JIA from Unstop got fired</strong>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Email Notification */}
                <AnimatePresence>
                  {showEmail && (
                    <motion.div
                      className="phone-email-notice"
                      role="status"
                      aria-live="polite"
                      initial={{
                        opacity: 0,
                        y: 12,
                        scale: 0.97,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                      }}
                      exit={{
                        opacity: 0,
                        y: 8,
                        scale: 0.98,
                      }}
                    >
                      <div className="phone-notice-icon">
                        <Mail size={18} />
                      </div>

                      <div className="phone-notice-copy">
                        <span>EMAIL</span>

                        <strong>{profile.email}</strong>

                        <a href={`mailto:${profile.email}`}>
                          Write a message
                          <ArrowUpRight size={13} />
                        </a>
                      </div>

                      <button
                        type="button"
                        onClick={() => setShowEmail(false)}
                        aria-label="Dismiss email notification"
                      >
                        <X size={15} />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            </div>
          </div>

        </div>
      </SectionShell>
    </main>
  );
}
