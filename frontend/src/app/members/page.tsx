import HeroSection from "@/components/HeroSection";
import Footer from "@/components/home/Footer";

export default function MembersPage() {
  return (
    <main>
      <HeroSection
        eyebrow="Calling all designers & developers"
        headline="Members."
        outlineCta={{ label: "See Open Roles", href: "#roles" }}
        solidCta={{ label: "Apply Now", href: "#apply" }}
      />
      <Footer />
    </main>
  );
}
