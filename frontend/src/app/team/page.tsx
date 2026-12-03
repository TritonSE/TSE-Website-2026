import HeroSection from "@/components/HeroSection";
import Footer from "@/components/home/Footer";
import DreamTeam from "@/components/team/DreamTeam";

export default function TeamPage() {
  return (
    <main>
      <HeroSection
        eyebrow="96 Members"
        headline="Team."
        outlineCta={{ label: "Our Culture", href: "#culture" }}
        solidCta={{ label: "Join Us", href: "/members" }}
      />
      <DreamTeam />
      <Footer/>
    </main>
  );
}
