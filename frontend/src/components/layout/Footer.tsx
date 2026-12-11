"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";

import UpArrowRight from "../icons/UpArrowRight";
import styles from "./Footer.module.css";

const SAN_DIEGO_TIME_ZONE = "America/Los_Angeles";

function getSanDiegoTime(): { hour: string; minute: string } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: SAN_DIEGO_TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());

  return {
    hour: parts.find((part) => part.type === "hour")?.value ?? "00",
    minute: parts.find((part) => part.type === "minute")?.value ?? "00",
  };
}

function useSanDiegoTime() {
  const [time, setTime] = useState<ReturnType<typeof getSanDiegoTime> | null>(
    null,
  );

  useEffect(() => {
    const updateTime = () => {
      setTime((prev) => {
        const next = getSanDiegoTime();

        return next.hour === prev?.hour && next.minute === prev?.minute
          ? prev
          : next;
      });
    };

    const timeoutId = setTimeout(updateTime, 0);
    const intervalId = setInterval(updateTime, 1000);

    return () => {
      clearTimeout(timeoutId);
      clearInterval(intervalId);
    };
  }, []);

  return time;
}

function FlipDigit({ value }: { value: string }) {
  return (
    <span className={styles.digitSlot}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          className={styles.digit}
          initial={{ rotateX: -90, opacity: 0 }}
          animate={{ rotateX: 0, opacity: 1 }}
          exit={{ rotateX: 90, opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

interface SocialProps {
  href: string;
  children: ReactNode;
}

function Social({ href, children }: SocialProps) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.social}
    >
      <span className={styles.socialText}>{children}</span>
      <UpArrowRight className={styles.arrow} stroke="currentColor" />
    </Link>
  );
}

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

export default function Footer() {
  const pathname = usePathname();
  const time = useSanDiegoTime();
  const hour = time?.hour ?? "--";
  const minute = time?.minute ?? "--";

  const linkClass = (href: string) =>
    `${styles.link} ${pathname === href ? styles.active : ""}`;

  return (
    <footer className={styles.section}>
      <div className={styles.desktop}>
        <div className={styles.row}>
          <div className={styles.description}>
            <p className={styles.p}>
              At Triton Software Engineering, our mission is to craft digital
              solutions for nonprofit organizations in our community.
            </p>
            <p className={styles.p}>
              Thanks for learning more about us. Let’s work together soon!
            </p>
          </div>
          <div className={styles.clockWrapper}>
            <div className={styles.clock}>
              <FlipDigit value={hour[0]} />
              <FlipDigit value={hour[1]} />
              <span className={styles.clockColon}>:</span>
              <FlipDigit value={minute[0]} />
              <FlipDigit value={minute[1]} />
            </div>
            <p className={styles.clockCaption}>
              <span className={styles.dot} />
              Psst! We&apos;re based in San Diego, CA
            </p>
          </div>
        </div>
        <div className={styles.row}>
          <div className={styles.links}>
            <Link href="/" className={linkClass("/")}>
              <FlipText>Home</FlipText>
            </Link>
            <Link href="/members" className={linkClass("/members")}>
              <FlipText>Members</FlipText>
            </Link>
            <Link href="/about" className={linkClass("/about")}>
              <FlipText>About</FlipText>
            </Link>
            <Link href="/nonprofits" className={linkClass("/nonprofits")}>
              <FlipText>Nonprofits</FlipText>
            </Link>
            <Link href="/projects" className={linkClass("/projects")}>
              <FlipText>Projects</FlipText>
            </Link>
            <Link href="/sponsors" className={linkClass("/sponsors")}>
              <FlipText>Sponsors</FlipText>
            </Link>
          </div>
          <div className={styles.socials}>
            <Social href="mailto:triton.software.engineering@gmail.com">
              Email
            </Social>
            <Social href="https://www.instagram.com/tse.atucsd">Insta</Social>
            <Social href="https://linkedin.com/company/tritonsoftwareengineering">
              LinkedIn
            </Social>
            <Social href="https://github.com/TritonSE">GitHub</Social>
          </div>
        </div>
      </div>

      <div className={styles.mobile}>
        <div className={styles.mobileLinkRow}>
          <div className={styles.mobileLinks}>
            <Link href="/" className={linkClass("/")}>
              <FlipText>Home</FlipText>
            </Link>
            <Link href="/about" className={linkClass("/about")}>
              <FlipText>About</FlipText>
            </Link>
            <Link href="/projects" className={linkClass("/projects")}>
              <FlipText>Projects</FlipText>
            </Link>
            <Link href="/members" className={linkClass("/members")}>
              <FlipText>Members</FlipText>
            </Link>
            <Link href="/nonprofits" className={linkClass("/nonprofits")}>
              <FlipText>Nonprofits</FlipText>
            </Link>
            <Link href="/sponsors" className={linkClass("/sponsors")}>
              <FlipText>Sponsors</FlipText>
            </Link>
          </div>
          <div className={styles.mobileSocials}>
            <Social href="mailto:triton.software.engineering@gmail.com">
              Email
            </Social>
            <Social href="https://www.instagram.com/tse.atucsd">Insta</Social>
            <Social href="https://linkedin.com/company/tritonsoftwareengineering">
              LinkedIn
            </Social>
            <Social href="https://github.com/TritonSE">GitHub</Social>
          </div>
        </div>

        <div className={styles.mobileClockWrapper}>
          <div className={styles.mobileClock}>
            <FlipDigit value={hour[0]} />
            <FlipDigit value={hour[1]} />
            <span className={styles.clockColon}>:</span>
            <FlipDigit value={minute[0]} />
            <FlipDigit value={minute[1]} />
          </div>
          <p className={styles.mobileClockCaption}>
            <span className={styles.dot} />
            Psst! We&apos;re based in San Diego, CA
          </p>
        </div>
      </div>
    </footer>
  );
}
