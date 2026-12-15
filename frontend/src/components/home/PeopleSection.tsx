import { connection } from "next/server";

import Button from "@/components/Button";
import { getHomeGridMembers } from "@/lib/homePeople";

import PeopleGrid from "./PeopleGrid";
import styles from "./PeopleSection.module.css";

export default async function PeopleSection() {
  // Re-run per request so the mosaic picks a new random set and order.
  await connection();
  const members = getHomeGridMembers();

  return (
    <section className={styles.section}>
      <PeopleGrid members={members} />

      <div className={styles.content}>
        <h2 className={styles.title}>
          It&apos;s the <span>people</span> who
          <br />
          make it happen.
        </h2>

        <div className={styles.copy}>
          <p>
            As a powerhouse of 96 members, including our board, 49 developers,
            19 product designers, and 12 TEST members, we make up the tight-knit
            and collaborative community here at Triton Software Engineering.
          </p>

          <p>
            We&apos;re always growing, and would love to meet you if you&apos;re
            interested in joining.
          </p>
        </div>

        <div className={styles.buttonRow}>
          <Button
            href="/members"
            variant="dark"
            className={styles.peopleButton}
          >
            JOIN OUR TEAM
          </Button>

          <Button href="/team" variant="light" className={styles.peopleButton}>
            VIEW FULL TEAM
          </Button>
        </div>
      </div>
    </section>
  );
}
