import HeroSection from "@/components/HeroSection";
import Footer from "@/components/layout/Footer";
import AllMembers from "@/components/team/AllMembers";
import DreamTeam from "@/components/team/DreamTeam";
import { getMemberImages } from "@/lib/memberImages";

import styles from "./page.module.css";

export default function TeamPage() {
  return (
    <main className={styles.page}>
      <HeroSection
        eyebrow="96 Members"
        headline="Team."
        outlineCta={{ label: "Our Culture", href: "#culture" }}
        solidCta={{ label: "Join Us", href: "/members" }}
      />
      <DreamTeam />
      <AllMembers images={getMemberImages()} />
      <Footer />
    </main>
  );
}
