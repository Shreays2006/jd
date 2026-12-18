import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DivisionsSection } from './components/DivisionsSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ProductsSection } from './components/ProductsSection';
import { QualityLabSection } from './components/QualityLabSection';
import { LeadershipLegacySection } from './components/LeadershipLegacySection';
import { ContactPlantsSection } from './components/ContactPlantsSection';
import { RfqModal } from './components/RfqModal';

export function App() {
  const [rfqOpen, setRfqOpen] = useState(false);
  const [rfqDivision, setRfqDivision] = useState<string | undefined>(undefined);
  const [rfqProduct, setRfqProduct] = useState<string | undefined>(undefined);

  const handleOpenRfq = (presetDivision?: string, presetProduct?: string) => {
    setRfqDivision(presetDivision);
    setRfqProduct(presetProduct);
    setRfqOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#08090B] text-slate-100">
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
    </div>
  );
}

export default App;
