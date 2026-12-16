"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";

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

const instantHidden = {
  opacity: 0,
  visibility: "hidden" as const,
  transition: { duration: 0 },
};

const overlayVariants: Variants = {
  open: {
    opacity: 1,
    visibility: "visible",
    transition: { duration: 0.22, ease: "easeOut" },
  },
  closed: {
    opacity: 0,
    transition: { duration: 0.18, ease: "easeIn", delay: 0.36 },
    transitionEnd: { visibility: "hidden" },
  },
  hidden: instantHidden,
};

const listVariants: Variants = {
  open: {
    transition: { staggerChildren: 0.06, delayChildren: 0.05 },
  },
  closed: {
    transition: { staggerChildren: 0.04, staggerDirection: -1 },
  },
  hidden: {
    transition: { duration: 0, staggerChildren: 0 },
  },
};

const itemVariants: Variants = {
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
  hidden: {
    opacity: 0,
    y: 18,
    transition: { duration: 0 },
  },
};

const reducedItemVariants: Variants = {
  open: {
    opacity: 1,
    y: 0,
    visibility: "visible",
    transition: { duration: 0 },
  },
  closed: {
    opacity: 0,
    y: 0,
    transition: { duration: 0 },
    transitionEnd: { visibility: "hidden" },
  },
  hidden: instantHidden,
};

const locationVariants: Variants = {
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
  hidden: {
    opacity: 0,
    y: 12,
    transition: { duration: 0 },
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
  const [animateClose, setAnimateClose] = useState(true);
  const [isClosing, setIsClosing] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const [openPath, setOpenPath] = useState(pathname);
  const reduceMotion = useReducedMotion();
  const pendingHref = useRef<string | null>(null);

  if (pathname !== openPath) {
    setOpenPath(pathname);
    setAnimateClose(false);
    setIsClosing(false);
    setIsMobileOpen(false);
  }

  const isWorkWithUsActive = WORK_WITH_US_ROUTES.includes(pathname);
  const rowVariants = reduceMotion ? reducedItemVariants : itemVariants;
  const menuState = isMobileOpen
    ? "open"
    : animateClose && !reduceMotion
      ? "closed"
      : "hidden";

  const openMenu = () => {
    pendingHref.current = null;
    setAnimateClose(true);
    setIsClosing(false);
    setIsMobileOpen(true);
  };

  const closeMenu = (animated: boolean) => {
    setAnimateClose(animated);
    setIsClosing(animated);
    setIsMobileOpen(false);
  };

  const closeThenGo = (href: string) => {
    if (reduceMotion) {
      pendingHref.current = null;
      setIsMobileOpen(false);
      setAnimateClose(false);
      setIsClosing(false);
      router.push(href);
      return;
    }

    pendingHref.current = href;
    closeMenu(true);
  };

  const onMenuClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
    isCurrent: boolean,
  ) => {
    if (!isMobileOpen) return;

    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      closeMenu(true);
      return;
    }

    event.preventDefault();

    if (isCurrent) {
      pendingHref.current = null;
      closeMenu(true);
      return;
    }

    closeThenGo(href);
  };

  useEffect(() => {
    pendingHref.current = null;
  }, [pathname]);

  useEffect(() => {
    if (!isMobileOpen && !isClosing) return;

    const media = window.matchMedia("(max-width: 600px)");
    if (!media.matches) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        pendingHref.current = null;
        closeMenu(true);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isMobileOpen, isClosing]);

  return (
    <nav
      className={`${styles.navbar} ${
        isMobileOpen || isClosing ? styles.navbarOpen : ""
      }`}
    >
      <Link
        href="/"
        className={styles.logo}
        onClick={(event) => onMenuClick(event, "/", pathname === "/")}
      >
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
          if (isMobileOpen) closeMenu(true);
          else openMenu();
        }}
        aria-label="Toggle navigation"
        aria-expanded={isMobileOpen}
        aria-controls="mobile-navigation"
      >
        <span />
        <span />
        <span />
      </button>

      <motion.div
        id="mobile-navigation"
        className={styles.mobileMenu}
        initial={false}
        animate={menuState}
        variants={reduceMotion ? reducedItemVariants : overlayVariants}
        style={{ pointerEvents: isMobileOpen ? "auto" : "none" }}
        aria-hidden={!isMobileOpen}
        inert={!isMobileOpen}
        onAnimationComplete={(definition) => {
          if (definition !== "closed" && definition !== "hidden") return;

          setIsClosing(false);

          const href = pendingHref.current;
          pendingHref.current = null;
          if (href) router.push(href);
        }}
      >
        <motion.ul
          className={styles.mobilePages}
          initial={false}
          animate={menuState}
          variants={reduceMotion ? reducedItemVariants : listVariants}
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
                  onClick={(event) => onMenuClick(event, link.href, isActive)}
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
          initial={false}
          animate={menuState}
          variants={reduceMotion ? reducedItemVariants : locationVariants}
        >
          <BlinkingLocation compact />
        </motion.div>
      </motion.div>
    </nav>
  );
}
