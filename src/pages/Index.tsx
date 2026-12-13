import { useState, useEffect, useLayoutEffect, useCallback, useRef } from "react";
import Hero from "@/components/Hero";
import LoadingScreen from "@/components/LoadingScreen";
import Footer from "@/components/Footer";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Link } from "react-router-dom";
import saintmediaLogo from "@/assets/saintmedia-logo-white.png";
import devvingThumbnailAsset from "@/assets/devving-space-thumbnail.webp.asset.json";
import { Button } from "@/components/ui/button";
import { Phone, ArrowRight, Pin, Check } from "lucide-react";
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
  { domain: "saint.software", name: "Saint Theme" },
  { domain: "bekeridistravel.gr", name: "Bekeridis Travel" },
  { domain: "fr-xaleplis.gr", name: "Fr Xaleplis" },
  { domain: "topatriko-aigio.gr", name: "To Patriko" },
  { domain: "csstavrianou.com", name: "CS Stavrianou" },
  { domain: "devving.space", name: "devving space" },
];

const ProjectThumbnail = ({ domain, name }: { domain: string; name: string }) => {
  const [failed, setFailed] = useState(false);
  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-[#222]">
      {failed ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center">
          <span className="text-sm font-medium text-white/75">{name}</span>
          <span className="text-xs text-white/40">{domain}</span>
        </div>
      ) : (
        <img src={domain === "saint.software" ? "https://screenshot2.lovable.dev/lovp_50e14d3jj785wvpgyjb474fgfc/5d45b789db6e50375fab98af2800939e_1797120629302.png" : domain === "devving.space" ? devvingThumbnailAsset.url : `https://image.thum.io/get/width/1200/crop/800/noanimate/https://${domain}/`} alt={`${name} website preview`} loading="lazy" decoding="async" onError={() => setFailed(true)} className={`h-full w-full ${domain === "devving.space" ? "object-contain object-center" : "object-cover object-top transition-transform duration-500 group-hover:scale-[1.035] motion-reduce:transform-none"}`}/>
      )}
    </div>
  );
};

const TechnologyMarquee = ({ business = false }: { business?: boolean }) => {
  const { language } = useLanguage();
  const labels = business ? (language === "el" ? ["ΣΧΕΔΙΑΣΜΕΝΟ ΓΥΡΩ ΑΠΟ ΤΗΝ ΕΠΙΧΕΙΡΗΣΗ ΣΟΥ", "ΑΠΟ ΤΗΝ ΙΔΕΑ ΣΤΗΝ ΥΛΟΠΟΙΗΣΗ", "ΨΗΦΙΑΚΕΣ ΛΥΣΕΙΣ ΠΟΥ ΕΞΕΛΙΣΣΟΝΤΑΙ ΜΑΖΙ ΣΟΥ"] : ["BUILT AROUND YOUR BUSINESS", "FROM THE FIRST IDEA TO LAUNCH", "DIGITAL SOLUTIONS THAT GROW WITH YOUR BUSINESS"]) : (language === "el" ? ["Η ΕΠΙΧΕΙΡΗΣΗ ΣΟΥ. Ο ΤΡΟΠΟΣ ΣΟΥ.", "BUILT WITH SAINT", "ΕΥΕΛΙΞΙΑ ΣΤΟΝ ΣΧΕΔΙΑΣΜΟ"] : ["YOUR BRAND. YOUR WAY.", "BUILT WITH SAINT", "FLEXIBLE BY DESIGN"]);
  return (
    <section className={`sm-tech-marquee ${business ? "sm-business-marquee" : ""}`} aria-label={labels.join(" — ")}>
      <style>{`
        .sm-home-packages > section { padding-top:80px; padding-bottom:40px; }
        .sm-home-packages > section > .section-padding { padding-top:0; padding-bottom:0; }
        .sm-home-tools > section { padding-top:40px; }
        @media(max-width:767px) { .sm-home-packages > section { padding-top:56px; padding-bottom:32px; } .sm-home-tools > section { padding-top:32px; } }
        .sm-tech-marquee { position:relative; isolation:isolate; overflow:hidden; padding:24px 0; color:#fafafa; }
        .sm-tech-marquee-window { position:relative; overflow:hidden; background:#292929; padding:15px 0; }
        .sm-tech-marquee-track { display:flex; width:max-content; animation:sm-tech-marquee-scroll 32s linear infinite; }
        .sm-business-marquee .sm-tech-marquee-track { animation-duration:65s; animation-direction:reverse; }
        .sm-tech-marquee-group { display:flex; flex:none; gap:64px; padding-right:64px; white-space:nowrap; font-size:15px; line-height:1.2; font-weight:700; }
        .sm-tech-marquee-edge { position:absolute; left:0; right:0; top:0; height:26px; overflow:hidden; pointer-events:none; color:#292929; }
        .sm-tech-marquee-edge.bottom { top:auto; bottom:0; transform:rotate(180deg); }
        .sm-tech-marquee-edge svg { display:block; width:150%; height:100%; fill:currentColor; }
        .sm-tech-marquee-edge .front { animation:sm-tech-edge 9s linear infinite; }
        .sm-tech-marquee-edge .back { opacity:.35; animation:sm-tech-edge 14s linear reverse infinite; }
        @keyframes sm-tech-marquee-scroll { to { transform:translateX(-50%); } }
        @keyframes sm-tech-edge { to { transform:translateX(-720px); } }
        @media(max-width:767px) { .sm-tech-marquee { padding:17px 0; } .sm-tech-marquee-edge { height:19px; } .sm-tech-marquee-window { padding:12px 0; } .sm-tech-marquee-group { font-size:13px; gap:40px; padding-right:40px; } }
        @media(prefers-reduced-motion:reduce) { .sm-tech-marquee-track,.sm-tech-marquee-edge .front,.sm-tech-marquee-edge .back { animation:none; } .sm-tech-marquee-window { overflow-x:auto; } .sm-tech-marquee-group:nth-child(2) { display:none; } }
      `}</style>
      {[false,true].map(bottom => <div key={String(bottom)} aria-hidden="true" className={`sm-tech-marquee-edge ${bottom ? "bottom" : ""}`}><svg viewBox="0 0 1440 80" preserveAspectRatio="none"><g className="back"><path d="M0 35Q180 5 360 35T720 35T1080 35T1440 35T1800 35T2160 35V80H0Z"/></g><g className="front"><path d="M0 48Q180 78 360 48T720 48T1080 48T1440 48T1800 48T2160 48V80H0Z"/></g></svg></div>)}
      <div className="sm-tech-marquee-window"><div aria-hidden="true" className="sm-tech-marquee-track">{[0,1].map(group => <div key={group} className="sm-tech-marquee-group">{[...labels,...labels,...labels,...labels].map((label,i)=><span key={i}>{label}</span>)}</div>)}</div></div>
    </section>
  );
};

const SelectedProjects = () => {
  const { language } = useLanguage();
  const el = language === "el";
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const goTo = (index: number) => {
    const track = trackRef.current;
    const card = track?.children[index] as HTMLElement | undefined;
    if (!track || !card) return;
    const left = card.offsetLeft - (track.firstElementChild as HTMLElement).offsetLeft;
    track.scrollTo({ left, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  useLayoutEffect(() => {
    const node = trackRef.current;
    if (!node || !("IntersectionObserver" in window)) return;
    node.dataset.revealReady = "true";
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        node.dataset.revealed = "true";
        observer.disconnect();
      }
    }, { threshold: 0, rootMargin: "0px 0px 80px 0px" });
    observer.observe(node);
    return () => { observer.disconnect(); delete node.dataset.revealReady; };
  }, []);
  return (
    <section id="projects" aria-labelledby="selected-work-title" className="relative overflow-hidden pt-12 md:pt-20 pb-14 md:pb-20 text-white">
      <style>{`
        @keyframes saint-project-reveal { from { opacity:0; transform:translateX(64px) scale(.97); } to { opacity:1; transform:translateX(0) scale(1); } }
        .saint-project-card { opacity:1; }
        .saint-project-grid { scrollbar-width:none; } .saint-project-grid::-webkit-scrollbar { display:none; }
        @media (min-width: 768px) and (prefers-reduced-motion: no-preference) {
          .saint-project-grid[data-reveal-ready="true"]:not([data-revealed="true"]) .saint-project-card { opacity:0; transform:translateX(64px) scale(.97); }
          .saint-project-grid[data-revealed="true"] .saint-project-card { animation:saint-project-reveal .8s cubic-bezier(.16,1,.3,1) both; }
        }
        @media (max-width: 767px) { .saint-project-card { animation:none !important; opacity:1; transform:none; } }
        @media (prefers-reduced-motion: reduce) { .saint-project-grid[data-revealed="true"] .saint-project-card { animation:none; } }
      `}</style>
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-12">
        <div className="mb-8 md:mb-10">
          <p className="text-[11px] uppercase tracking-[.2em] text-white/45">SaintMedia Portfolio</p>
          <h2 id="selected-work-title" className="mt-2 text-3xl md:text-5xl font-bold tracking-tight">{el ? "Επιλεγμένα έργα." : "Selected projects."}</h2>
        </div>
        <div ref={trackRef} className="saint-project-grid relative mx-auto flex w-full min-w-0 max-w-full gap-4 overflow-x-auto snap-x snap-mandatory overscroll-x-contain pb-3 md:gap-6 lg:gap-8" onScroll={event => {
          const track = event.currentTarget;
          const first = track.firstElementChild as HTMLElement | null;
          if (!first) return;
          const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
          const closest = Array.from(track.children).reduce((best, card, index) => {
            const target = Math.min(maxScroll, (card as HTMLElement).offsetLeft - first.offsetLeft);
            const distance = Math.abs(target - track.scrollLeft);
            return distance < best.distance || (distance === best.distance && maxScroll > 0 && track.scrollLeft >= maxScroll - 2) ? {index,distance} : best;
          }, {index:0,distance:Infinity});
          setActive(closest.index);
        }}>
          {projectSites.map((site,index) => <a key={site.domain} href={`https://${site.domain}`} target="_blank" rel="noopener noreferrer" className="saint-project-card group block w-full min-w-0 shrink-0 basis-full snap-start md:w-[320px] md:basis-[320px] lg:w-[360px] lg:basis-[360px] overflow-hidden rounded-2xl border border-white/15 bg-white/[.045] shadow-[0_12px_40px_rgba(0,0,0,.18)] hover:border-white/30 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white/60" style={{animationDelay:`${index*150}ms`}}>
            <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[.045] px-5 py-3.5"><span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]"/><span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]"/><span className="h-2.5 w-2.5 rounded-full bg-[#28c840]"/><span className="ml-2 text-xs text-white/60 truncate">{site.domain}</span>{site.domain === "saint.software" && <span className="ml-auto flex shrink-0 items-center text-white/75" title={el ? "Καρφιτσωμένο έργο" : "Pinned project"} aria-label={el ? "Καρφιτσωμένο έργο" : "Pinned project"}><Pin className="h-4 w-4 rotate-45" aria-hidden="true" /></span>}</div>
            <ProjectThumbnail domain={site.domain} name={site.name}/>
            <div className="flex items-center justify-between gap-3 p-4 border-t border-white/10"><div className="min-w-0"><span className="block text-lg font-semibold tracking-tight text-white/90 truncate">{site.name}</span><span className="block mt-1 text-sm text-white/50 truncate">{site.domain}</span></div><span className="inline-flex shrink-0 items-center gap-2 rounded-[4px] bg-[#fafafa] text-[#0a0a0a] px-3 py-2 text-xs group-hover:bg-[#dedee8] transition-colors">{el ? "Προβολή" : "View website"}</span></div>
          </a>)}
        </div>
        <div className="mt-4 flex items-center justify-center gap-2" aria-label={el ? "Επιλογή έργου" : "Select project"}>
          {projectSites.map((site,index) => <button key={site.domain} type="button" onClick={() => goTo(index)} aria-label={site.name} aria-current={active === index ? "true" : undefined} className="flex h-7 min-w-7 items-center justify-center"><span className={`h-1.5 rounded-full transition-all ${active === index ? "w-6 bg-white" : "w-1.5 bg-white/30"}`}/></button>)}
        </div>
      </div>
    </section>
  );
};

const ServiceComparison = () => {
  const { language } = useLanguage();
  const el = language === "el";
  const phrases = el ? ["ΧΡΗΜΑΤΑ", "ΧΡΟΝΟ", "ΠΟΡΟΥΣ"] : ["MONEY.", "TIME.", "RESOURCES."];
  const [typed, setTyped] = useState(phrases[0]);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setTimeout>;
    let index = 0, count = phrases[0].length, deleting = true;
    setTyped(phrases[0]);
    if (motion.matches) return;
    const tick = () => {
      if (deleting) {
        count--;
        setTyped(phrases[index].slice(0, Math.max(0, count)));
        if (count <= 0) { index = (index + 1) % phrases.length; count = 0; deleting = false; timer = setTimeout(tick, 250); }
        else timer = setTimeout(tick, 65);
      } else {
        count++;
        setTyped(phrases[index].slice(0, count));
        if (count >= phrases[index].length) { deleting = true; timer = setTimeout(tick, 2600); }
        else timer = setTimeout(tick, 100);
      }
    };
    timer = setTimeout(tick, 2800);
    return () => clearTimeout(timer);
  }, [el]);
  const rows: [string, number][] = el ? [
    ["Managed Hosting", 47],
    ["Συντήρηση ιστοσελίδας", 39],
    ["SEO & παρακολούθηση", 69],
    ["E-Commerce Integrations", 49],
    ["AI Chatbots", 59],
    ["AI Automations", 79],
  ] : [
    ["Managed Hosting", 47],
    ["Website Maintenance", 39],
    ["SEO & Monitoring", 69],
    ["E-Commerce Integrations", 49],
    ["AI Chatbots", 59],
    ["AI Automations", 79],
  ];
  return (
    <section aria-label={el ? "Σύγκριση δυνατοτήτων" : "Service comparison"} className="relative px-5 py-12 md:px-8 md:py-20">
      <style>{`
        .sm-compare-layout { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1.08fr); align-items:center; gap:clamp(32px,5vw,76px); max-width:1200px; margin:auto; }
        .sm-compare-copy { text-align:center; min-width:0; }
        .sm-compare-copy h2 { font-size:clamp(36px,4.3vw,72px); font-weight:800; letter-spacing:-.045em; line-height:1.04; color:#fafafa; margin:0; }
        .sm-compare-copy h2 .sm-typed { display:block; color:#a3a3a3; min-height:1.04em; }
        .sm-typed::after { content:""; display:inline-block; width:3px; height:.85em; margin-left:5px; background:currentColor; vertical-align:-.03em; animation:sm-caret 1s step-end infinite; }
        @keyframes sm-caret { 50% { opacity:0; } }
        @media(prefers-reduced-motion:reduce) { .sm-typed::after { display:none; } }
        .sm-compare-copy p { margin:22px auto 0; max-width:440px; font-size:15px; line-height:1.65; color:#b5b5b5; }
        .sm-compare { --feature:48%; --highlight:19%; position:relative; isolation:isolate; width:100%; min-width:0; max-width:620px; margin:auto; padding:0 0 32px; }
        .sm-compare::before { content:""; position:absolute; z-index:-1; left:var(--feature); width:var(--highlight); top:0; bottom:0; background:#414141; border-radius:28px; box-shadow:0 10px 24px #0002; }
        .sm-compare-table { width:100%; table-layout:fixed; border-spacing:0; text-align:center; }
        .sm-compare-table thead th { height:88px; font-size:clamp(14px,1.5vw,20px); font-weight:700; color:#f5f5f5; }
        .sm-compare-table thead th { vertical-align:middle; padding:6px; }
        .sm-compare-table thead th:last-child { padding:8px 4px; }
        .sm-compare-table tbody tr > * { height:49px; padding:8px 8px; font-size:clamp(12px,1.15vw,17px); font-weight:400; border-bottom:1px solid #ffffff18; }
        .sm-compare-table tbody th,.sm-compare-table tbody td:last-child { background:#222222; }
        .sm-compare-table tbody td:last-child { color:#bdbdbd; }
        .sm-compare-table tbody tr:first-child th { border-top-left-radius:24px; }
        .sm-compare-table tbody tr:first-child td:last-child { border-top-right-radius:24px; }
        .sm-compare-table tbody tr:last-child th { border-bottom-left-radius:24px; }
        .sm-compare-table tbody tr:last-child td:last-child { border-bottom-right-radius:24px; }
        .sm-compare-table tbody tr:last-child > * { border-bottom:0; }
        .sm-compare-table tbody td:nth-child(2) { color:white; }
        .sm-compare-table tbody { filter:drop-shadow(0 8px 8px #0002); }
        @media(max-width:767px) { .sm-compare-layout { grid-template-columns:minmax(0,1fr); gap:28px; } .sm-compare-copy h2 { font-size:clamp(32px,8vw,48px); } .sm-compare-copy p { margin-top:14px; font-size:14px; } .sm-compare { --feature:44%; --highlight:19%; padding-bottom:28px; } .sm-compare::before { border-radius:20px; } .sm-compare-table thead th { height:78px; } .sm-compare-table tbody tr > * { height:57px; padding:8px 5px; } }
      `}</style>
      <div className="sm-compare-layout">
        <div className="sm-compare-copy">
          <h2>{el ? "ΕΞΟΙΚΟΝΟΜΗΣΕ" : "SAVE"}<span className="sm-typed" aria-hidden="true">{typed}</span><span className="sr-only">{phrases[0]}</span></h2>
          <p>{el ? "Οι ξεχωριστές υπηρεσίες μπορεί να κοστίζουν ενδεικτικά €342 τον μήνα. Συνδύασε την ιστοσελίδα, τις διασυνδέσεις και τους αυτοματισμούς σου σε μία λύση." : "Separate services can cost an estimated €342 per month. Bring your website, integrations and automations together in one solution."}</p>
        </div>
        <div className="min-w-0"><div className="sm-compare">
        <table className="sm-compare-table">
          <colgroup><col style={{width:"var(--feature)"}}/><col style={{width:"var(--highlight)"}}/><col/></colgroup>
          <thead><tr><th scope="col"><span className="sr-only">{el ? "Δυνατότητες" : "Capabilities"}</span></th><th scope="col"><img src={saintmediaLogo} alt="SaintMedia" className="mx-auto h-14 w-auto max-w-[90%] object-contain md:h-[68px]"/></th><th scope="col"><span className="block leading-tight text-[clamp(11px,1.2vw,17px)] font-bold">{el ? "Άλλα agencies" : "Other agencies"}</span><span className="mt-1 block leading-tight text-[clamp(10px,0.85vw,12px)] font-medium text-white/50">{el ? "Κόστος / μήνα" : "Costs / per month"}</span></th></tr></thead>
          <tbody>{rows.map(([feature, price]) => <tr key={feature}><th scope="row" className="text-white">{feature}</th><td><Check className="mx-auto h-6 w-6 md:h-7 md:w-7" strokeWidth={3} aria-hidden="true"/><span className="sr-only">{el ? "Ανάλογα με το πακέτο" : "Subject to package"}</span></td><td><span className="font-medium tabular-nums">€{price}/{el ? "μήνα" : "m"}</span></td></tr>)}</tbody>
        </table>
      </div>
      <p className="mx-auto mt-2 max-w-3xl text-center text-xs text-white/40">{el ? "Ενδεικτικά κόστη. Οι παροχές εξαρτώνται από το πακέτο." : "Estimated costs. Services vary by package."}</p></div></div>
    </section>
  );
};

let homeIntroPlayed = false;

const Index = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(() => !homeIntroPlayed);
  const handleLoadingFinished = useCallback(() => { homeIntroPlayed = true; setLoading(false); }, []);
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
      <div className="min-h-screen flex w-full min-w-0 max-w-full relative overflow-x-clip" style={{ background: "var(--gradient-hero)" }}>
        <AppSidebar />
        <div className="flex-1 min-w-0 max-w-full flex flex-col">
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

          <main className="flex-1 min-w-0 w-full max-w-full pt-20 md:pt-24">
            <Hero />
            <SelectedProjects />
            <ServiceComparison />
            <TechnologyMarquee business />

            {/* Packages */}
            <AnimatedSection>
              <div className="sm-home-packages">
              <PackagesCarousel onSelect={() => setModalOpen(true)} />
              </div>
            </AnimatedSection>

            <TechnologyMarquee />

            {/* Tools Logos */}
            <AnimatedSection>
              <div className="sm-home-tools"><ToolsLogos /></div>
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
