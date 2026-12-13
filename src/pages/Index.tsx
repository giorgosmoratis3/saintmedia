import { useState, useEffect, useCallback } from "react";
import Hero from "@/components/Hero";
import LoadingScreen from "@/components/LoadingScreen";
import Footer from "@/components/Footer";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Link } from "react-router-dom";
import saintmediaLogo from "@/assets/saintmedia-logo-white.png";
import { Button } from "@/components/ui/button";
import { Phone, ArrowRight } from "lucide-react";
import CollaborationRequestModal from "@/components/CollaborationRequestModal";

import ToolsLogos from "@/components/ToolsLogos";
import CtaCarousel from "@/components/CtaCarousel";
import LanguageToggle from "@/components/LanguageToggle";
import { useLanguage } from "@/contexts/language-context";
import FlowingWavesShader from "@/components/ui/flowing-waves-shader";
import AnimatedSection from "@/components/AnimatedSection";
import PackagesCarousel from "@/components/PackagesCarousel";
import FaqSection from "@/components/FaqSection";

const projectSites = [
  { domain: "bekeridistravel.gr", name: "Bekeridis Travel", mark: "BT" },
  { domain: "fr-xaleplis.gr", name: "FR Xaleplis", mark: "FR" },
  { domain: "topatriko-aigio.gr", name: "To Patriko", mark: "TP" },
  { domain: "csstavrianou.com", name: "CS Stavrianou", mark: "CS" },
];

const ProjectMarquee = () => {
  const { language } = useLanguage();
  const el = language === "el";
  const [paused, setPaused] = useState(false);
  return (
    <section id="projects" aria-labelledby="selected-work-title" className="relative overflow-hidden py-12 md:py-20 text-white">
      <style>{`
        @keyframes saint-project-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes saint-project-enter { from { opacity:0; transform:translateX(32px); } to { opacity:1; transform:translateX(0); } }
        .saint-project-track { display:flex; width:max-content; animation: saint-project-scroll 28s linear infinite; }
        .saint-project-viewport:hover .saint-project-track, .saint-project-viewport:focus-within .saint-project-track, .saint-project-viewport[data-paused="true"] .saint-project-track { animation-play-state:paused; }
        @supports (animation-timeline: view()) { .saint-project-heading { animation:saint-project-enter linear both; animation-timeline:view(); animation-range:entry 0% entry 90%; } }
        @media (prefers-reduced-motion: reduce) { .saint-project-track { animation:none; width:100%; } .saint-project-copy { display:none !important; } .saint-project-group { width:100%; flex-wrap:wrap; justify-content:center; } .saint-project-heading { animation:none; } .saint-project-viewport { mask-image:none !important; } }
      `}</style>
      <div className="saint-project-heading mx-auto max-w-7xl px-6 md:px-12 lg:px-20 mb-8 flex flex-wrap items-end justify-between gap-4">
        <div><p className="text-[11px] uppercase tracking-[.2em] text-white/45">SaintMedia Portfolio</p><h2 id="selected-work-title" className="mt-2 text-3xl md:text-5xl font-bold tracking-tight">{el ? "Επιλεγμένα έργα." : "Selected projects."}</h2></div>
        <button type="button" onClick={() => setPaused(v=>!v)} aria-pressed={paused} className="rounded-[4px] border border-white/15 px-3 py-2 text-xs text-white/65 hover:text-white">{paused ? (el ? "Συνέχεια" : "Resume") : (el ? "Παύση" : "Pause")} <span aria-hidden="true">{paused ? "▶" : "Ⅱ"}</span></button>
      </div>
      <div className="saint-project-viewport overflow-hidden" data-paused={paused} style={{maskImage:"linear-gradient(90deg,transparent 0%,black 7%,black 93%,transparent 100%)"}}>
        <div className="saint-project-track">
          {[0,1].map(copy => <div key={copy} aria-hidden={copy===1 ? true : undefined} className={`saint-project-group flex shrink-0 gap-4 pr-4 ${copy===1?"saint-project-copy":""}`}>
            {projectSites.map(site => <a key={site.domain} href={`https://${site.domain}`} target="_blank" rel="noopener noreferrer" tabIndex={copy===1?-1:0} className="group relative flex flex-col w-[280px] sm:w-[340px] md:w-[390px] shrink-0 overflow-hidden rounded-xl border border-white/10 bg-white/[.04] hover:border-white/30 transition-colors">
              <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[.045] px-4 py-3"><span className="h-2 w-2 rounded-full bg-[#ff5f57]"/><span className="h-2 w-2 rounded-full bg-[#febc2e]"/><span className="h-2 w-2 rounded-full bg-[#28c840]"/><span className="ml-3 text-[11px] text-white/55 truncate">{site.domain}</span></div>
              <div className="relative h-40 md:h-48 flex items-center justify-center overflow-hidden bg-gradient-to-br from-white/[.07] to-transparent">
                <span aria-hidden="true" className="absolute text-[120px] font-bold tracking-tighter text-white/[.035] select-none">{site.mark}</span>
                <span className="relative flex flex-col items-center gap-2"><img src={`https://www.google.com/s2/favicons?domain=${site.domain}&sz=64`} alt="" loading="lazy" className="w-10 h-10 object-contain rounded-md" onError={e=>{e.currentTarget.style.display="none"}}/><span className="text-xl font-semibold text-white/90">{site.name}</span></span>
              </div>
              <div className="flex items-center justify-between gap-3 p-4 border-t border-white/10"><span className="text-sm text-white/65">{site.domain}</span><span className="text-sm text-white/70 group-hover:translate-x-1 transition-transform">↗</span></div>
            </a>)}
          </div>)}
        </div>
      </div>
    </section>
  );
};

const Index = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const handleLoadingFinished = useCallback(() => setLoading(false), []);
  const { t, language } = useLanguage();

  const navItems = [
    { title: t.nav.home, url: "/" },
    { title: language === "el" ? "Πώς λειτουργεί" : "How it works", url: "/how-it-works" },
    
    
    { title: t.nav.eshopSetup, url: "/eshop-setup" },
    { title: t.nav.websiteSetup, url: "/website-setup" },
    { title: t.nav.affiliate, url: "/affiliate" },
    { title: t.nav.contact, url: "/contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {loading && <LoadingScreen onFinished={handleLoadingFinished} />}
      <SidebarProvider defaultOpen={false}>
      <div className="min-h-screen flex w-full relative overflow-x-hidden" style={{ background: "var(--gradient-hero)" }}>
        <AppSidebar />
        <div className="flex-1 flex flex-col">
          <header
            className={`fixed left-1/2 -translate-x-1/2 z-50 mx-auto rounded-2xl transition-all duration-500 ease-out ${
              isScrolled
                ? "py-2 top-2 w-[calc(100%-2rem)] md:w-[calc(100%-4rem)] max-w-5xl shadow-2xl"
                : "py-3 top-4 w-[calc(100%-2rem)] md:w-[calc(100%-2rem)] max-w-[calc(100%-2rem)]"
            }`}
            style={{
              background: isScrolled
                ? "linear-gradient(135deg, hsl(0 0% 100% / 0.12) 0%, hsl(0 0% 100% / 0.06) 100%)"
                : "linear-gradient(135deg, hsl(0 0% 100% / 0.08) 0%, hsl(0 0% 100% / 0.03) 100%)",
              backdropFilter: "blur(12px) saturate(150%)",
              WebkitBackdropFilter: "blur(12px) saturate(150%)",
              border: "1px solid hsl(0 0% 100% / 0.15)",
              boxShadow: isScrolled
                ? "0 8px 32px hsl(0 0% 0% / 0.2), inset 0 1px 0 hsl(0 0% 100% / 0.1)"
                : "0 4px 16px hsl(0 0% 0% / 0.1), inset 0 1px 0 hsl(0 0% 100% / 0.1)",
            }}
          >
            <div className="flex items-center justify-between px-4 md:px-6">
              <Link to="/" className="flex items-center gap-2 md:gap-3">
                <img
                  src={saintmediaLogo}
                  alt="SaintMedia"
                  className={`w-auto transition-all duration-300 ${isScrolled ? "h-12 md:h-14" : "h-14 md:h-16"}`}
                />
                <span
                  className={`font-bold text-background transition-all duration-300 ${
                    isScrolled ? "text-sm sm:text-base md:text-lg" : "text-base sm:text-lg md:text-xl"
                  }`}
                >
                  SaintMedia
                </span>
              </Link>

              <div className="flex items-center gap-4">
                <nav className="hidden lg:flex items-center gap-0.5">
                  {navItems.map((item) => (
                    <Link
                      key={item.url}
                      to={item.url}
                      className={`px-3 lg:px-4 text-background/70 hover:text-background transition-all duration-300 font-medium rounded-lg hover:bg-background/10 ${
                        isScrolled ? "py-1.5 text-sm" : "py-2 text-sm"
                      }`}
                    >
                      {item.title}
                    </Link>
                  ))}
                </nav>

                <LanguageToggle isScrolled={isScrolled} />

                <SidebarTrigger
                  className="lg:hidden text-background hover:text-background/70 transition-colors w-12 h-12 flex items-center justify-center rounded-xl"
                  style={{
                    background: "linear-gradient(135deg, hsl(0 0% 100% / 0.15) 0%, hsl(0 0% 100% / 0.08) 100%)",
                    border: "1px solid hsl(0 0% 100% / 0.2)",
                  }}
                >
                  <div className="flex flex-col gap-1.5 w-6">
                    <span className="block h-[3px] w-full bg-background rounded-full" />
                    <span className="block h-[3px] w-full bg-background rounded-full" />
                    <span className="block h-[3px] w-full bg-background rounded-full" />
                  </div>
                </SidebarTrigger>
              </div>
            </div>
          </header>

          <main className="flex-1 pt-20 md:pt-24">
            <Hero />
            <ProjectMarquee />

            {/* Packages */}
            <AnimatedSection>
              <PackagesCarousel onSelect={() => setModalOpen(true)} />
            </AnimatedSection>

            {/* Tools Logos */}
            <AnimatedSection>
              <ToolsLogos />
            </AnimatedSection>


            {/* Newsletter + CTA Carousel */}
            <AnimatedSection>
              <CtaCarousel onOpenModal={() => setModalOpen(true)} />
            </AnimatedSection>

            {/* Discreet built-with line */}
            <div className="text-center py-6">
              <p className="text-[11px] md:text-xs text-white/35 tracking-wider uppercase">
                Built with Saint Systems
              </p>
            </div>
          </main>
          <AnimatedSection>
            <FaqSection />
          </AnimatedSection>
          <Footer />
        </div>
      </div>

      <CollaborationRequestModal
        key={`modal-${language}`}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        serviceType="Γενικό Αίτημα - Αρχική Σελίδα"
      />
    </SidebarProvider>
    </>
  );
};

export default Index;
