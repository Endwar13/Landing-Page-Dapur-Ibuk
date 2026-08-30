import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { CraftSection } from "./components/CraftSection";
import { TickerStrip } from "./components/TickerStrip";
import { ProductGrid } from "./components/ProductGrid";
import { ProcessSection } from "./components/ProcessSection";
import { PhotoBanner } from "./components/PhotoBanner";
import { WholesaleSection } from "./components/WholesaleSection";
import { Testimonials } from "./components/Testimonials";
import { InstagramStrip } from "./components/InstagramStrip";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <CraftSection />
        <TickerStrip />
        <ProductGrid />
        <ProcessSection />
        <PhotoBanner />
        <WholesaleSection />
        <Testimonials />
        <InstagramStrip />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

export default App;
