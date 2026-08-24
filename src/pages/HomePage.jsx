import { useEffect } from "react";
import Nav from "../components/shared/Nav";
import Footer from "../components/shared/Footer";
import Hero from "../components/home/Hero";
import HowItWorks from "../components/home/HowItWorks";
import WhoCanJoin from "../components/home/WhoCanJoin";
import TrustSection from "../components/home/TrustSection";
import PrivacyNote from "../components/home/PrivacyNote";
import CTABand from "../components/home/CTABand";

export default function HomePage({
  onNavigateToForm,
  onHowItWorksClick,
  pendingScrollToHowItWorks,
  onScrollHandled,
}) {
  useEffect(() => {
    if (pendingScrollToHowItWorks) {
      document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" });
      onScrollHandled?.();
    }
  }, [pendingScrollToHowItWorks, onScrollHandled]);

  return (
    <div className="min-h-screen bg-linen">
      <Nav onApplyClick={onNavigateToForm} onHowItWorksClick={onHowItWorksClick} />
      <main>
        <Hero onApplyClick={onNavigateToForm} />
        <HowItWorks />
        <WhoCanJoin />
        <TrustSection />
        <PrivacyNote />
        <CTABand onApplyClick={onNavigateToForm} />
      </main>
      <Footer />
    </div>
  );
}
