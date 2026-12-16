"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import BlinkingLocation from "./BlinkingLocation";
import styles from "./Navbar.module.css";

const WORK_WITH_US_ROUTES = ["/members", "/nonprofits", "/sponsors"];

const MOBILE_LINKS = [
  { href: "/about", label: "About", index: "01" },
  { href: "/team", label: "Team", index: "02" },
  { href: "/projects", label: "Projects", index: "03" },
  { href: "/members", label: "Members", index: "04" },
  { href: "/nonprofits", label: "Nonprofits", index: "05" },
  { href: "/sponsors", label: "Sponsors", index: "06" },
] as const;

const MENU_EASE = [0.22, 1, 0.36, 1] as const;

const overlayVariants = {
  open: {
    opacity: 1,
    transition: { duration: 0.22, ease: "easeOut" },
  },
  closed: {
    opacity: 0,
    transition: { duration: 0.18, ease: "easeIn", delay: 0.36 },
  },
};

const listVariants = {
  open: {
    transition: { staggerChildren: 0.06, delayChildren: 0.05 },
  },
  closed: {
    transition: { staggerChildren: 0.04, staggerDirection: -1 },
  },
};

const itemVariants = {
  open: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: MENU_EASE },
  },
  closed: {
    opacity: 0,
    y: 18,
    transition: { duration: 0.22, ease: [0.4, 0, 1, 1] },
  },
};

const reducedItemVariants = {
  open: { opacity: 1, y: 0, transition: { duration: 0 } },
  closed: { opacity: 0, y: 0, transition: { duration: 0 } },
};

const locationVariants = {
  open: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: 0.05 + 6 * 0.06, ease: MENU_EASE },
  },
  closed: {
    opacity: 0,
    y: 12,
    transition: { duration: 0.2, ease: [0.4, 0, 1, 1] },
  },
};

function FlipText({ children }: { children: string }) {
  return (
    <motion.span
      className={styles.flipText}
      initial="rest"
      animate="rest"
      whileHover="hover"
    >
      <motion.span
        className={styles.flipTextTop}
        variants={{
          rest: { y: "0%" },
          hover: { y: "-100%" },
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        {children}
      </motion.span>

      <motion.span
        className={styles.flipTextBottom}
        variants={{
          rest: { y: "100%" },
          hover: { y: "0%" },
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}

export default function Navbar() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isMenuPresent, setIsMenuPresent] = useState(false);
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState(pathname);
  const reduceMotion = useReducedMotion();

  if (pathname !== openPath) {
    setOpenPath(pathname);
    setIsMobileOpen(false);
  }

  const isWorkWithUsActive = WORK_WITH_US_ROUTES.includes(pathname);
  const rowVariants = reduceMotion ? reducedItemVariants : itemVariants;

  useEffect(() => {
    if (!isMenuPresent) return;

    const media = window.matchMedia("(max-width: 600px)");
    if (!media.matches) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMobileOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isMenuPresent]);

  return (
    <nav
      className={`${styles.navbar} ${isMenuPresent ? styles.navbarOpen : ""}`}
    >
      <Link href="/" className={styles.logo}>
        <Image
          src="/icons/tse-logo.svg"
          alt="Triton Software Engineering"
          width={21}
          height={29}
        />
      </Link>

      <div className={styles.links}>
        <Link
          href="/about"
          className={`${styles.navLink} ${
            pathname === "/about" ? styles.navLinkActive : ""
          }`}
        >
          <FlipText>About</FlipText>
        </Link>

        <Link
          href="/team"
          className={`${styles.navLink} ${
            pathname === "/team" ? styles.navLinkActive : ""
          }`}
        >
          <FlipText>Team</FlipText>
        </Link>

        <Link
          href="/projects"
          className={`${styles.navLink} ${
            pathname === "/projects" ? styles.navLinkActive : ""
          }`}
        >
          <FlipText>Projects</FlipText>
        </Link>

        <div className={styles.dropdown}>
          <button
            type="button"
            className={`${styles.dropdownButton} ${
              isWorkWithUsActive ? styles.navLinkActive : ""
            }`}
            onClick={() => setIsDropdownOpen((open) => !open)}
            aria-expanded={isDropdownOpen}
          >
            <FlipText>Work With Us</FlipText>

            <svg
              className={`${styles.chevron} ${
                isDropdownOpen ? styles.chevronOpen : ""
              }`}
              width="10"
              height="6"
              viewBox="0 0 10 6"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1 1L5 5L9 1"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {isDropdownOpen && (
            <div className={styles.dropdownMenu}>
              <Link href="/members" className={styles.dropdownItem}>
                Members
              </Link>

              <Link href="/nonprofits" className={styles.dropdownItem}>
                Nonprofits
              </Link>

              <Link href="/sponsors" className={styles.dropdownItem}>
                Sponsors
              </Link>
            </div>
          )}
        </div>
      </div>

      <button
        type="button"
        className={`${styles.hamburger} ${
          isMobileOpen ? styles.hamburgerOpen : ""
        }`}
        onClick={() => {
          if (isMobileOpen) {
            setIsMobileOpen(false);
            return;
          }

          setIsMenuPresent(true);
          setIsMobileOpen(true);
        }}
        aria-label="Toggle navigation"
        aria-expanded={isMobileOpen}
        aria-controls="mobile-navigation"
      >
        <span />
        <span />
        <span />
      </button>

      <AnimatePresence onExitComplete={() => setIsMenuPresent(false)}>
        {isMobileOpen && (
          <motion.div
            id="mobile-navigation"
            className={styles.mobileMenu}
            initial="closed"
            animate="open"
            exit="closed"
            variants={reduceMotion ? reducedItemVariants : overlayVariants}
          >
            <motion.ul
              className={styles.mobilePages}
              variants={
                reduceMotion
                  ? {
                      open: { transition: { duration: 0 } },
                      closed: { transition: { duration: 0 } },
                    }
                  : listVariants
              }
            >
              {MOBILE_LINKS.map((link) => {
                const isActive = pathname === link.href;

                return (
                  <motion.li key={link.href} variants={rowVariants}>
                    <Link
                      href={link.href}
                      className={`${styles.mobileItem} ${
                        isActive ? styles.mobileItemActive : ""
                      }`}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setIsMobileOpen(false)}
                    >
                      <span className={styles.mobileIndex}>{link.index}</span>
                      <span className={styles.mobileLabel}>{link.label}</span>
                    </Link>
                  </motion.li>
                );
              })}
            </motion.ul>

            <motion.div
              className={styles.mobileLocation}
              variants={reduceMotion ? reducedItemVariants : locationVariants}
            >
              <BlinkingLocation compact />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
