import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DivisionsSection } from './components/DivisionsSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ProductsSection } from './components/ProductsSection';
import { QualityLabSection } from './components/QualityLabSection';
import { LeadershipLegacySection } from './components/LeadershipLegacySection';
import { ContactPlantsSection } from './components/ContactPlantsSection';
import { RfqModal } from './components/RfqModal';
import { FloatingActions } from './components/FloatingActions';

export function App() {
  const [rfqOpen, setRfqOpen] = useState(false);
  const [rfqDivision, setRfqDivision] = useState<string | undefined>(undefined);
  const [rfqProduct, setRfqProduct] = useState<string | undefined>(undefined);

  const handleOpenRfq = (presetDivision?: string, presetProduct?: string) => {
    setRfqDivision(presetDivision);
    setRfqProduct(presetProduct);
    setRfqOpen(true);
  };

  useEffect(() => {
    const sections = document.querySelectorAll('main > section:not(#overview)');
    sections.forEach((el) => el.classList.add('reveal-section'));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.08 }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#111827]">
      <Navbar onOpenRfq={handleOpenRfq} />
      <main>
        <HeroSection onOpenRfq={handleOpenRfq} />
        <DivisionsSection onOpenRfq={handleOpenRfq} />
        <CapabilitiesSection />
        <ProductsSection onOpenRfq={handleOpenRfq} />
        <QualityLabSection />
        <LeadershipLegacySection />
        <ContactPlantsSection onOpenRfq={handleOpenRfq} />
      </main>
      <RfqModal
        isOpen={rfqOpen}
        onClose={() => setRfqOpen(false)}
        presetDivision={rfqDivision}
        presetProduct={rfqProduct}
      />
      <FloatingActions />
    </div>
  );
}

export default App;
