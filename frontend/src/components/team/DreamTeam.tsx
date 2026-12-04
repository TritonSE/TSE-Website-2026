import Image from "next/image";
import styles from "./DreamTeam.module.css";

export default function DreamTeam() {
  return (
    <div className={styles.container}>
      <Image
        src="/images/teams/dreamteam.jpg"
        alt="Dream Team"
        width={2048}
        height={564}
        sizes="(max-width: 1552px) calc(100vw - 240px), 1312px"
        className={styles.image}
      />
      <h2 className={styles.headline}>Dream Team.</h2>
      <span className={styles.description}>
        <p>
          Triton Software Engineering brings together some of the most talented
          designers and developers at UC San Diego. Our members come from a
          range of majors and backgrounds, united by a shared drive to build
          thoughtful, well-crafted software for good.
        </p>
        <p>
          Working in cross-functional teams, we pair strong engineering with
          intentional design to create digital solutions that nonprofits can
          actually use and rely on. Every project is a collaboration, and every
          member brings a different perspective to the table. Get to know the
          people behind the work.{" "}
        </p>
      </span>
    </div>
  );
}
