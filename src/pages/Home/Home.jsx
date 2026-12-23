import HeroSection from "./HeroSection";
import PrMultimediaSection from "./PrMultimediaSection";
import ServicesSection from "./ServicesSection";
import HighlightNewsSection from "./HighlightNewsSection";
import NewsTabsSection from "./NewsTabsSection";
import VisitorStatsSection from "./VisitorStatsSection";

function Home() {
  return (
    <main className="min-h-screen bg-white">
      <HeroSection />
      <PrMultimediaSection />
      <ServicesSection />
      <HighlightNewsSection />
      <NewsTabsSection />
      <VisitorStatsSection />
    </main>
  );
}

export default Home;