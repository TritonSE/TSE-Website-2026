"use client";

import Image from "next/image";
import { useState } from "react";

import buttonStyles from "@/components/Button.module.css";
import { allPeople, type Member, type Role } from "@/lib/people";
import { memberImageKey } from "@/lib/memberImageKey";

import styles from "./AllMembers.module.css";

const CURRENT_YEAR = 2027;

const LATEST_YEAR = CURRENT_YEAR - 1;
const EARLIEST_YEAR = 2017;

const years = Array.from(
  { length: LATEST_YEAR - EARLIEST_YEAR + 1 },
  (_, i) => LATEST_YEAR - i,
);

/**
 * People we can place on the timeline:
 * - graduation set: alum (or graduating) whose last role is their graduation year
 * - no graduation, not hidden: current member whose last role is CURRENT_YEAR
 * - no graduation, hidden: alum with no dates, left out
 */
const timelinePeople = allPeople.filter(
  (person) => person.graduation !== undefined || !person.hidden,
);

/**
 * The role someone held in a given year, or undefined if they were not yet in the org or had already graduated.
 */
function roleInYear(person: Member, year: number): Role | undefined {
  const finalYear = person.graduation ?? CURRENT_YEAR;
  const index = person.roles.length - 1 - (finalYear - year);
  return index >= 0 && year <= finalYear ? person.roles[index] : undefined;
}

/* ---------- Role categories ---------- */

type Category = {
  id: string;
  label: string;
  headline: string;
  matches: (role: Role) => boolean;
  showTitles?: boolean;
};

const isPvp = (role: Role) => role === "President" || role.startsWith("VP ");
const isExec = (role: Role) =>
  role.includes("Lead") || role.includes("Manager");

const categories: Category[] = [
  {
    id: "pvp",
    label: "PVP",
    headline: "President and Vice Presidents",
    matches: isPvp,
    showTitles: true,
  },
  {
    id: "exec",
    label: "EXEC BOARD",
    headline: "Executive Board",
    matches: isExec,
    showTitles: true,
  },
  {
    id: "designers",
    label: "DESIGNERS",
    headline: "Product Designers",
    matches: (role) => role === "Designer",
  },
  {
    id: "developers",
    label: "DEVELOPERS",
    headline: "Software Developers",
    matches: (role) => role === "Developer",
  },
  {
    id: "test",
    label: "TEST",
    headline: "TEST Designers and Developers",
    // Check each part of combined roles like "Design Lead, TEST Design Lead"
    matches: (role) =>
      role.split(", ").some((part) => part.startsWith("TEST ")),
  },
];

type Entry = { person: Member; role: Role };

/**
 * Display tier for a role (lower comes first):
 * 0 President, 1 VPs, 2 engineering managers / product managers / design leads /
 * TEST leads (equal footing), 3 everyone else.
 * Combined roles like "Design Lead, Socials Lead" count if any part qualifies.
 */
function roleTier(role: Role): number {
  if (role === "President") return 0;
  if (role.startsWith("VP ")) return 1;
  if (
    role.includes("Engineering Manager") ||
    role.includes("Product Manager") ||
    role.includes("Design Lead") || // also covers "TEST Design Lead"
    role.includes("TEST Developer Lead")
  ) {
    return 2;
  }
  return 3;
}

/** By tier, then alphabetically by name within each tier. */
function sortEntries(entries: Entry[]): Entry[] {
  return entries.sort(
    (a, b) =>
      roleTier(a.role) - roleTier(b.role) ||
      a.person.name.localeCompare(b.person.name),
  );
}

/** Current members (no graduation) whose current role is in the category. */
function entriesForCategory(category: Category): Entry[] {
  return sortEntries(
    timelinePeople
      .filter((person) => person.graduation === undefined)
      .map((person) => ({ person, role: roleInYear(person, CURRENT_YEAR)! }))
      .filter(({ role }) => category.matches(role)),
  );
}

/**
 * The graduating class of a year, in display order. Each entry's role is
 * their final role, which decides where they sort.
 */
function entriesForYear(year: number): Entry[] {
  return sortEntries(
    timelinePeople
      .filter((person) => person.graduation === year)
      .map((person) => ({ person, role: roleInYear(person, year)! })),
  );
}

function photoFor(
  person: Member,
  images: Record<string, string>,
): string | undefined {
  return images[memberImageKey(person.id)];
}

/** Full arrow for the pager; flipped for previous. */
function PagerArrow({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      className={`${styles.pagerArrow} ${direction === "left" ? styles.pagerArrowLeft : ""}`}
      width="16"
      height="12"
      viewBox="0 0 16 12"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1 6H15M10 1L15 6L10 11"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type AllMembersProps = {
  images: Record<string, string>;
};

export default function AllMembers({ images }: AllMembersProps) {
  const [activeId, setActiveId] = useState(categories[0].id);
  const active = categories.find((c) => c.id === activeId) ?? categories[0];
  const categoryEntries = entriesForCategory(active);

  const [activeYear, setActiveYear] = useState(LATEST_YEAR);
  const yearEntries = entriesForYear(activeYear);

  const categoryIndex = categories.indexOf(active);
  const prevCategory = categories[categoryIndex - 1];
  const nextCategory = categories[categoryIndex + 1];

  const yearIndex = years.indexOf(activeYear);
  const prevYear = years[yearIndex - 1];
  const nextYear = years[yearIndex + 1];

  /** Pager selection: switch, then bring the section's heading back into view. */
  function goTo(select: () => void, headlineId: string) {
    select();
    // Scroll to the headline's row, not the headline: a stuck sticky element
    // already counts as "in view", so scrolling to it wouldn't move the page.
    document
      .getElementById(headlineId)
      ?.parentElement?.scrollIntoView({ block: "start" });
  }

  type PagerItem = { label: string; onSelect: () => void };

  function renderPager(
    prev: PagerItem | undefined,
    next: PagerItem | undefined,
    controls: string,
    label: string,
  ) {
    return (
      <nav className={styles.pager} aria-label={label}>
        {prev && (
          <button
            type="button"
            className={`${buttonStyles.button} ${buttonStyles.dark} ${styles.pagerPrev}`}
            aria-controls={controls}
            aria-label={`Previous: ${prev.label}`}
            onClick={prev.onSelect}
          >
            <span
              className={`${buttonStyles.icon} ${styles.pagerIconPrev}`}
              aria-hidden="true"
            >
              <PagerArrow direction="left" />
            </span>
            <span className={buttonStyles.label}>{prev.label}</span>
          </button>
        )}
        {next && (
          <button
            type="button"
            className={`${buttonStyles.button} ${buttonStyles.dark} ${styles.pagerNext}`}
            aria-controls={controls}
            aria-label={`Next: ${next.label}`}
            onClick={next.onSelect}
          >
            <span className={buttonStyles.label}>{next.label}</span>
            <span className={buttonStyles.icon} aria-hidden="true">
              <PagerArrow direction="right" />
            </span>
          </button>
        )}
      </nav>
    );
  }

  /** `titles` are listed top to bottom under the name; omit to show none. */
  function renderMember({ person }: Entry, titles?: readonly Role[]) {
    const photo = photoFor(person, images);

    return (
      <li key={person.id} className={styles.member}>
        <div className={styles.photo}>
          {photo ? (
            <Image
              src={photo}
              alt={person.name}
              fill
              sizes="(max-width: 900px) 33vw, 300px"
              className={styles.photoImage}
            />
          ) : (
            <Image
              src="/icons/tse-logo.svg"
              alt=""
              fill
              className={styles.logoImage}
            />
          )}
        </div>
        <p className={styles.name}>{person.name}</p>
        {titles && titles.length > 0 && (
          <ul className={styles.titleList}>
            {titles.map((title, i) => (
              <li key={`${title}-${i}`} className={styles.title}>
                {title}
              </li>
            ))}
          </ul>
        )}
      </li>
    );
  }

  return (
    <div className={styles.container}>
      {/* Grid: [nav | headline] / [nav | member grid] / [nav | pager] */}
      <div className={styles.containerRow}>
        <h2 className={styles.headline} id="members-headline">
          {active.headline}
        </h2>

        {/* Spans only the member-grid row, so the sticky list stays beside the grid */}
        <div className={styles.navCell}>
          <ul className={styles.roleList} aria-label="Filter members by role">
            {categories.map((category) => {
              const isActive = category.id === activeId;
              return (
                <li key={category.id}>
                  <button
                    type="button"
                    className={`${styles.roleButton} ${isActive ? styles.active : ""}`}
                    aria-pressed={isActive}
                    aria-controls="members-list"
                    onClick={() => setActiveId(category.id)}
                  >
                    {category.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <ul
          id="members-list"
          className={styles.memberGrid}
          aria-labelledby="members-headline"
        >
          {categoryEntries.map((entry) =>
            renderMember(entry, active.showTitles ? [entry.role] : undefined),
          )}
        </ul>
        {renderPager(
          prevCategory && {
            label: prevCategory.label,
            onSelect: () =>
              goTo(() => setActiveId(prevCategory.id), "members-headline"),
          },
          nextCategory && {
            label: nextCategory.label,
            onSelect: () =>
              goTo(() => setActiveId(nextCategory.id), "members-headline"),
          },
          "members-list",
          "Browse role categories",
        )}
      </div>

      <div className={styles.containerRow}>
        <h2 className={styles.headline} id="year-headline">
          Alumni{" "}
          <span className={styles.alumniYear}>
            {activeYear - 1}-{activeYear}
          </span>
        </h2>

        <div className={styles.navCell}>
          <ul className={styles.roleList} aria-label="Filter members by year">
            {years.map((year) => {
              const isActive = year === activeYear;
              return (
                <li key={year}>
                  <button
                    type="button"
                    className={`${styles.roleButton} ${isActive ? styles.active : ""}`}
                    aria-pressed={isActive}
                    aria-controls="year-members-list"
                    onClick={() => setActiveYear(year)}
                  >
                    {year}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <ul
          id="year-members-list"
          className={styles.memberGrid}
          aria-labelledby="year-headline"
        >
          {/* Full role history, most recent first */}
          {yearEntries.map((entry) =>
            renderMember(entry, [...entry.person.roles].reverse()),
          )}
        </ul>
        {renderPager(
          prevYear !== undefined
            ? {
                label: String(prevYear),
                onSelect: () =>
                  goTo(() => setActiveYear(prevYear), "year-headline"),
              }
            : undefined,
          nextYear !== undefined
            ? {
                label: String(nextYear),
                onSelect: () =>
                  goTo(() => setActiveYear(nextYear), "year-headline"),
              }
            : undefined,
          "year-members-list",
          "Browse alumni years",
        )}
      </div>
    </div>
  );
}
