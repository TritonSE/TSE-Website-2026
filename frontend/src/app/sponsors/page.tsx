import Image from "next/image";
import Button from "@/components/Button";
import HeroSection from "@/components/HeroSection";
import styles from "./page.module.css";
import { JSX } from "react/jsx-runtime";
import Footer from "@/components/layout/Footer";
import { LINKS } from "@/lib/links";

type BlurbCardData = {
  img: string;
  header: string;
  body: string;
};

type BlurbCardProps = BlurbCardData;

const CARD_DATA: BlurbCardData[] = [
  {
    img: "/images/sponsors/card-1.jpg",
    header: "Access Top Engineering & Design Talent",
    body: "Our exclusive resume book and direct networking opportunities can easily connect you with highly vetted, experienced problem-solvers to recruit for your open internship and new graduate roles.",
  },
  {
    img: "/images/sponsors/card-2.jpg",
    header: "Elevate Your Brand Visibility",
    body: "Sponsors get their logos posted on our website, along with dedicated social media shoutouts across our platforms. We actively share your career opportunities with our extensive student network.",
  },
  {
    img: "/images/sponsors/card-3.jpg",
    header: "Engage Directly With Our Campus",
    body: "From technical workshops to career meets, your team can engage face-to-face with up to 100 passionate students at a time. We also offer dedicated user research opportunities, allowing you to partner with our students for user testing.",
  },
  {
    img: "/images/sponsors/card-4.jpg",
    header: "Drive Meaningful Community Impact",
    body: "Your funding directly covers essential operational costs, allowing us to keep our custom solutions 100% free for nonprofits. You’ll empower our members to create an even larger impact in the community every year.",
  },
];

function BlurbCard({ img, header, body }: BlurbCardProps): JSX.Element {
  return (
    <div className={styles.card}>
      <div className={styles.cardImageWrapper}>
        <Image src={img} alt={header} fill className={styles.cardImage} />
        <div className={styles.header}>{header}</div>
      </div>
      <div className={styles.body}>{body}</div>
    </div>
  );
}

export default function SponsorsPage() {
  return (
    <main>
      <HeroSection
        eyebrow="Support our pro-bono services"
        headline="Sponsors."
        outlineCta={{
          label: "Benefits",
          href: LINKS.sponsorship,
          target: "_blank",
        }}
        solidCta={{ label: "Contact Us", href: LINKS.email }}
      />

      <section className={styles.blurb}>
        <div className={styles.header}>Help Us Give Back.</div>
        <div className={styles.body}>
          Your support helps Triton Software Engineering continue crafting
          digital solutions for nonprofit organizations in our community. We
          always appreciate any donations, no matter how big or small, since
          they help us continue working on impactful projects.
        </div>
        <Button href={LINKS.email}> Contact Us</Button>
      </section>

      <section className={styles.cardSection}>
        <div className={styles.cardsBlurb}>
          <div className={styles.header}>Why Partner With Us?</div>
          <div className={styles.body}>
            When your corporation sponsors us, you are investing in the next
            generation of tech leaders. Our corporate packages are uniquely
            designed to deliver mutual value, providing your company with
            exclusive recruitment pipelines, elevated campus visibility, and
            direct engagement with UC San Diego&apos;s brightest engineers and
            designers.
            <br />
            <br />
            <span>
              Check out our <a href={LINKS.sponsorship}>sponsorship deck</a> for
              a closer look at the benefits we can provide you
            </span>
          </div>
        </div>
        <div className={styles.cardContainer}>
          {CARD_DATA.map((val) => (
            <BlurbCard key={val.header} {...val} />
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
