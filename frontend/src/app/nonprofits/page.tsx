import type { Metadata } from "next";
import Image from "next/image";

import FAQ, { type FAQSection } from "@/components/FAQ/FAQ";
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/layout/Footer";

import ApproachTimeline from "./ApproachTimeline";
import styles from "./NonprofitsPage.module.css";

export const metadata: Metadata = {
  title: "Nonprofits | Triton Software Engineering",
  description:
    "Partner with Triton Software Engineering to design and develop pro-bono software solutions for your nonprofit organization.",
};

const nonprofitFaqSections: FAQSection[] = [
  {
    title: "",
    items: [
      {
        question: "How are TSE projects structured?",
        answer: (
          <p>
            TSE&apos;s structure consists of our board and 6 project-based
            teams. Each project team is made up of an engineering manager, a
            product manager, a design lead, 8-9 developers, and 2-3 designers.
            Teams work independently of one another to create software for the
            nonprofit organization that they have been assigned to.
          </p>
        ),
      },
      {
        question: "What resources does TSE have to ensure success?",
        answer: (
          <p>
            Our organization recruits some of the most hard-working, passionate,
            and brightest students at UC San Diego. Through effective
            leadership, frequent check-ins, and organized project timelines set
            with our clients and board, we ensure that our combination of
            talent, dedication, and care will result in the best projects we are
            capable of.
          </p>
        ),
      },
    ],
  },
];

export default function NonprofitsPage() {
  return (
    <main className={styles.page}>
      <HeroSection
        eyebrow="40 Nonprofits Helped"
        headline="Nonprofits."
        headlineFontSize="clamp(64px, 18vw, 272px)"
        outlineCta={{ label: "Our Approach", href: "#approach" }}
        solidCta={{
          label: "Contact Us",
          href: "mailto:triton.software.engineering@gmail.com",
        }}
      />

      <section className={styles.banner}>
        <Image
          src="/images/nonprofits/banner.png"
          alt="Desert rock formations beneath a starry night sky"
          fill
          priority
          sizes="100vw"
          className={styles.bannerImage}
        />
        <div className={styles.bannerShade} aria-hidden="true" />
        <p className={styles.bannerText}>
          Partner with us to develop the technology that will turn your vision
          into a reality, free of cost.
        </p>
      </section>

      <section className={styles.approachSection} id="approach">
        <div className={styles.approachHeader}>
          <h2 className={styles.sectionHeading}>Our Approach</h2>
          <p className={styles.sectionBody}>
            At Triton Software Engineering, we understand that nonprofit
            organizations are a valuable asset to our community. With our
            software development and product design skills, we aim to help
            nonprofits overcome financial barriers and achieve their goals. Our
            collaborations with nonprofits are generally one year long.
          </p>
          <p className={styles.sectionBody}>
            Learn more about our process with client projects, from initial
            contact with an organization all the way to product hand-off.
          </p>
        </div>

        <ApproachTimeline />
      </section>

      <section className={styles.reasonsSection}>
        <div className={styles.reasonsInner}>
          <div className={styles.reasonsHeader}>
            <h2 className={styles.sectionHeading}>Why Work With Us?</h2>
            <p className={styles.sectionBody}>
              At Triton Software Engineering, we understand that nonprofit
              organizations are a valuable asset to our community. With our
              software development and product design skills, we aim to help
              nonprofits overcome financial barriers and achieve their goals.
              Our collaborations with nonprofits are generally one year long.
            </p>
            <p className={styles.sectionBody}>
              Learn more about our process with client projects, from initial
              contact with an organization all the way to product hand-off.
            </p>
          </div>

          <div className={styles.reasonsGrid}>
            <div className={styles.reasonCard}>
              <div className={styles.iconTile}>
                <img
                  src="/images/nonprofits/icon-bg.png"
                  alt=""
                  aria-hidden="true"
                  className={`${styles.iconTileBg} ${styles.iconTileBgTopLeft}`}
                />
                <div className={styles.iconTileOverlay} aria-hidden="true" />
                <img
                  src="/images/nonprofits/icon-verified.svg"
                  alt=""
                  aria-hidden="true"
                  className={styles.iconGraphic}
                />
              </div>
              <div className={styles.reasonText}>
                <h3 className={styles.reasonTitle}>Pro-Bono Innovation</h3>
                <p className={styles.reasonDescription}>
                  Gain access to professional-grade web and software development
                  at completely zero cost, allowing you to maximize your budget.
                </p>
              </div>
            </div>

            <div className={styles.reasonCard}>
              <div className={styles.iconTile}>
                <img
                  src="/images/nonprofits/icon-bg.png"
                  alt=""
                  aria-hidden="true"
                  className={`${styles.iconTileBg} ${styles.iconTileBgTopRight}`}
                />
                <div className={styles.iconTileOverlay} aria-hidden="true" />
                <img
                  src="/images/nonprofits/icon-history.svg"
                  alt=""
                  aria-hidden="true"
                  className={styles.iconGraphic}
                />
              </div>
              <div className={styles.reasonText}>
                <h3 className={styles.reasonTitle}>
                  Agile, Time-Tested Solutions
                </h3>
                <p className={styles.reasonDescription}>
                  Our student teams bring fresh perspectives and cutting-edge
                  skills to deliver robust solutions that stand the test of
                  time, backed by a history of successful past projects.
                </p>
              </div>
            </div>

            <div className={styles.reasonCard}>
              <div className={styles.iconTile}>
                <img
                  src="/images/nonprofits/icon-bg.png"
                  alt=""
                  aria-hidden="true"
                  className={`${styles.iconTileBg} ${styles.iconTileBgBottomLeft}`}
                />
                <div className={styles.iconTileOverlay} aria-hidden="true" />
                <div className={styles.peopleIcon} aria-hidden="true">
                  <img
                    src="/images/nonprofits/icon-people-bg.svg"
                    alt=""
                    className={`${styles.peopleIconLayer} ${styles.peopleIconBase}`}
                  />
                  <img
                    src="/images/nonprofits/icon-people-1.svg"
                    alt=""
                    className={`${styles.peopleIconLayer} ${styles.peopleIconPart1}`}
                  />
                  <img
                    src="/images/nonprofits/icon-people-2.svg"
                    alt=""
                    className={`${styles.peopleIconLayer} ${styles.peopleIconPart2}`}
                  />
                  <img
                    src="/images/nonprofits/icon-people-3.svg"
                    alt=""
                    className={`${styles.peopleIconLayer} ${styles.peopleIconPart3}`}
                  />
                  <img
                    src="/images/nonprofits/icon-people-4.svg"
                    alt=""
                    className={`${styles.peopleIconLayer} ${styles.peopleIconPart4}`}
                  />
                </div>
              </div>
              <div className={styles.reasonText}>
                <h3 className={styles.reasonTitle}>
                  Personalized Collaboration
                </h3>
                <p className={styles.reasonDescription}>
                  Experience a flexible, iterative workflow designed around your
                  needs, with continuous feedback to ensure the perfect
                  solution.
                </p>
              </div>
            </div>

            <div className={styles.reasonCard}>
              <div className={styles.iconTile}>
                <img
                  src="/images/nonprofits/icon-bg.png"
                  alt=""
                  aria-hidden="true"
                  className={`${styles.iconTileBg} ${styles.iconTileBgBottomRight}`}
                />
                <div className={styles.iconTileOverlay} aria-hidden="true" />
                <img
                  src="/images/nonprofits/icon-build.svg"
                  alt=""
                  aria-hidden="true"
                  className={styles.iconGraphic}
                />
              </div>
              <div className={styles.reasonText}>
                <h3 className={styles.reasonTitle}>Post-Launch Support</h3>
                <p className={styles.reasonDescription}>
                  We offer 1 year of complimentary technical support
                  post-launch, ensuring your new platform runs smoothly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className={styles.faqWrapper}>
        <FAQ sections={nonprofitFaqSections} />
      </div>

      <Footer />
    </main>
  );
}
