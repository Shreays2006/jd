import { useEffect, useState, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DivisionsSection } from './components/DivisionsSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ProductsSection } from './components/ProductsSection';
import { QualityLabSection } from './components/QualityLabSection';
import { LeadershipLegacySection } from './components/LeadershipLegacySection';
import { ContactPlantsSection } from './components/ContactPlantsSection';
import { Footer } from './components/Footer';
import { RfqModal } from './components/RfqModal';
import { FloatingActions } from './components/FloatingActions';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { CareersPage } from './pages/CareersPage';
import { AdminPage } from './pages/AdminPage';
import {
  AboutUsPage,
  ValuesOrganizationPage,
  TechnicalSpecificationsPage,
} from './pages/OverviewPages';
import {
  JdFerrocastPage,
  LotusEngineeringPage,
  HitechEngineeringPage,
} from './pages/CompaniesPages';
import {
  ProductionPage,
  MachineShopPage,
  DevelopmentProcessPage,
} from './pages/ManufacturingPages';
import {
  QualityPolicyPage,
  CertificationsPage,
  TestingPage,
} from './pages/QualityPages';
import { LeadershipPage } from './pages/LeadershipPage';
import { ContactPage } from './pages/ContactPage';

const normalizePath = (p: string) => {
  if (!p || p === '/index.html') return '/';
  return p.length > 1 && p.endsWith('/') ? p.slice(0, -1) : p;
};

export function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname || '/')
  );
  const [heroResetToken, setHeroResetToken] = useState<number>(0);
  const [rfqOpen, setRfqOpen] = useState(false);
  const [rfqDivision, setRfqDivision] = useState<string | undefined>(undefined);
  const [rfqProduct, setRfqProduct] = useState<string | undefined>(undefined);

  const handleOpenRfq = (presetDivision?: string, presetProduct?: string) => {
    setRfqDivision(presetDivision);
    setRfqProduct(presetProduct);
    setRfqOpen(true);
  };

  const navigate = useCallback((rawPath: string, hash?: string) => {
    const path = normalizePath(rawPath);
    const targetUrl = hash ? `${path}${hash}` : path;
    if (normalizePath(window.location.pathname) !== path) {
      window.history.pushState({}, '', targetUrl);
      setCurrentPath(path);
    } else if (hash) {
      window.history.replaceState({}, '', targetUrl);
    }

    // Reset hero carousel to Slide 1 (index 0) whenever returning to Home / Overview
    if (path === '/' && (!hash || hash === '#overview')) {
      setHeroResetToken((t) => t + 1);
    }

    if (hash) {
      window.setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      const nextPath = normalizePath(window.location.pathname || '/');
      setCurrentPath(nextPath);
      if (nextPath === '/') {
        setHeroResetToken((t) => t + 1);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Refined GPU Scroll-Reveal Engine with once:true + quick-scroll safety net
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const revealImmediatelyIfInView = (el: Element) => {
      if (prefersReduced) {
        el.classList.add('is-revealed');
        return true;
      }
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add('is-revealed');
        return true;
      }
      return false;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -30px 0px' }
    );

    const registerElements = () => {
      const elements = document.querySelectorAll('[data-reveal]:not(.is-revealed)');
      elements.forEach((el) => {
        if (!revealImmediatelyIfInView(el)) {
          observer.observe(el);
        }
      });
    };

    registerElements();

    const mutationObserver = new MutationObserver(() => {
      registerElements();
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    const onScrollSafety = () => {
      const pending = document.querySelectorAll('[data-reveal]:not(.is-revealed)');
      pending.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.96) {
          el.classList.add('is-revealed');
          observer.unobserve(el);
        }
      });
    };
    window.addEventListener('scroll', onScrollSafety, { passive: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener('scroll', onScrollSafety);
    };
  }, [currentPath]);

  const renderPage = () => {
    switch (currentPath) {
      case '/overview/about-us':
        return <AboutUsPage onNavigate={navigate} onOpenRfq={handleOpenRfq} />;
      case '/overview/values-organization':
        return <ValuesOrganizationPage onNavigate={navigate} onOpenRfq={handleOpenRfq} />;
      case '/overview/technical-specifications':
        return <TechnicalSpecificationsPage onNavigate={navigate} onOpenRfq={handleOpenRfq} />;
      case '/companies/jd-ferrocast':
        return <JdFerrocastPage onNavigate={navigate} onOpenRfq={handleOpenRfq} />;
      case '/companies/lotus-engineering':
        return <LotusEngineeringPage onNavigate={navigate} onOpenRfq={handleOpenRfq} />;
      case '/companies/hitech-engineering':
        return <HitechEngineeringPage onNavigate={navigate} onOpenRfq={handleOpenRfq} />;
      case '/manufacturing/production':
        return <ProductionPage onNavigate={navigate} onOpenRfq={handleOpenRfq} />;
      case '/manufacturing/machine-shop':
        return <MachineShopPage onNavigate={navigate} onOpenRfq={handleOpenRfq} />;
      case '/manufacturing/development-process':
        return <DevelopmentProcessPage onNavigate={navigate} onOpenRfq={handleOpenRfq} />;
      case '/quality/quality-policy':
        return <QualityPolicyPage onNavigate={navigate} onOpenRfq={handleOpenRfq} />;
      case '/quality/certifications':
        return <CertificationsPage onNavigate={navigate} onOpenRfq={handleOpenRfq} />;
      case '/quality/testing':
        return <TestingPage onNavigate={navigate} onOpenRfq={handleOpenRfq} />;
      case '/leadership':
        return <LeadershipPage onNavigate={navigate} onOpenRfq={handleOpenRfq} />;
      case '/contact':
        return <ContactPage onNavigate={navigate} onOpenRfq={handleOpenRfq} />;
      case '/careers':
        return <CareersPage />;
      case '/admin':
        return <AdminPage />;
      default:
        return (
          <>
            <HeroSection onOpenRfq={handleOpenRfq} resetToken={heroResetToken} />
            <DivisionsSection onOpenRfq={handleOpenRfq} />
            <CapabilitiesSection />
            <ProductsSection onOpenRfq={handleOpenRfq} />
            <QualityLabSection />
            <LeadershipLegacySection />
            <ContactPlantsSection onOpenRfq={handleOpenRfq} />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#111827] flex flex-col justify-between overflow-x-clip">
      <Navbar onOpenRfq={handleOpenRfq} currentPath={currentPath} onNavigate={navigate} />
      <ScrollProgressBar />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={navigate} onOpenRfq={handleOpenRfq} />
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
