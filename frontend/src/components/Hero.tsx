import Image from "next/image";

import BlinkingLocation from "./BlinkingLocation";
import Button from "./Button";
import Magnet from "./reactbits/Magnet/Magnet";
import styles from "./Hero.module.css";

const BULB_FRAMES = [1, 2, 3, 4, 5, 6, 7, 8].map(
  (n) => `/images/hero/bulb-${n}.svg`,
);

export default function Hero() {
  return (
    <section className={styles.hero}>
      {/* Pixel-art lightbulb: 8 frames shown 0.8s each, looped in CSS. */}
      <div className={styles.bulb} aria-hidden="true">
        {BULB_FRAMES.map((frame, index) => (
          <Image
            key={frame}
            src={frame}
            alt=""
            width={500}
            height={500}
            priority={index === 0}
            className={styles.bulbFrame}
            style={{ "--frame": index } as React.CSSProperties}
          />
        ))}
      </div>

      <div className={styles.content}>
        <div className={styles.intro}>
          <span className={styles.eyebrow}>Triton Software Engineering</span>

          <h1 className={styles.heading}>
            Crafting digital solutions for nonprofit organizations in our
            community.
          </h1>
        </div>

        <BlinkingLocation className={styles.mobileLocation} />

        <div className={styles.ctas}>
          <Magnet padding={40} magnetStrength={14}>
            <Button
              href="/members"
              variant="dark"
              className={styles.heroButton}
            >
              Join Our Team
            </Button>
          </Magnet>

          <Magnet padding={40} magnetStrength={14}>
            <Button
              href="/contact"
              variant="light"
              arrow
              className={styles.heroButton}
            >
              Contact Us
            </Button>
          </Magnet>
        </div>
      </div>

      <BlinkingLocation className={styles.desktopLocation} />
    </section>
  );
}
