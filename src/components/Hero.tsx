import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, QrCode, BellRing, CalendarCheck, Mail, Bot } from "lucide-react";
import CollaborationRequestModal from "./CollaborationRequestModal";
import CardDetailModal, { CardDetail } from "./CardDetailModal";
import { useLanguage } from "@/contexts/language-context";
import shopifyLogo from "@/assets/shopify-logo.png";
import wordpressLogo from "@/assets/wordpress-logo.png";
import n8nLogo from "@/assets/n8n-logo.png";

type SlideType = "website" | "eshop" | "email" | "qrmenu" | "waiter" | "booking" | "automation" | "chatbot";

// Devving-style two-line typewriter, retaining the original localized copy.
const SaintHeroTitle = ({ language }: { language: string }) => {
  const lines = language === "el"
    ? ["Web Development & AI Automation", "που επιταχύνουν την επιχείρησή σου."]
    : ["Smart Web Development & AI Automation", "for fast-growing companies."];
  const [visible, setVisible] = useState<[number, number]>([lines[0].length, lines[1].length]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const first = Array.from(lines[0]);
    const second = Array.from(lines[1]);
    let stopped = false;
    let timer: ReturnType<typeof setTimeout>;
    let a = 0, b = 0;
    const schedule = (fn: () => void, delay: number) => {
      timer = setTimeout(() => { if (!stopped) fn(); }, delay);
    };
    const show = () => setVisible([a, b]);
    const eraseFirst = () => {
      if (a > 0) { a--; show(); schedule(eraseFirst, 52); }
      else schedule(typeFirst, 300);
    };
    const eraseSecond = () => {
      if (b > 0) { b--; show(); schedule(eraseSecond, 52); }
      else schedule(eraseFirst, 180);
    };
    const typeSecond = () => {
      if (b < second.length) { b++; show(); schedule(typeSecond, 58); }
      else schedule(eraseSecond, 230 + 1900);
    };
    const typeFirst = () => {
      if (a < first.length) { a++; show(); schedule(typeFirst, 58); }
      else schedule(typeSecond, 230);
    };
    const restart = () => {
      clearTimeout(timer);
      if (media.matches) { a = first.length; b = second.length; show(); }
      else { a = 0; b = 0; show(); schedule(typeFirst, 180); }
    };
    restart();
    media.addEventListener("change", restart);
    return () => { stopped = true; clearTimeout(timer); media.removeEventListener("change", restart); };
  }, [language]);

  const renderLine = (line: string, count: number) => {
    const keywords = [
      { text: "Web Development", className: "hero-shimmer-blue" },
      { text: "AI Automation", className: "hero-shimmer-red" },
    ];
    const parts = line.split(/(Web Development|AI Automation)/g);
    let remaining = count;
    return parts.map((part, index) => {
      const chars = Array.from(part);
      const shown = chars.slice(0, Math.max(0, remaining)).join("");
      remaining -= chars.length;
      const keyword = keywords.find((item) => item.text === part);
      return <span key={index} className={keyword ? keyword.className + " motion-reduce:animate-none" : undefined}>{shown}</span>;
    });
  };

  return (
    <h1 className="text-[clamp(2.15rem,4.35vw,4.25rem)] font-medium leading-[1.03] tracking-[-0.055em] text-[#f5f5f5]"
        aria-label={lines.join(" ")}>
      {lines.map((line, index) => (
        <span key={index} aria-hidden="true"
          className={`relative block ${index === 1 ? "text-[#e7e9f2]" : ""}`}>
          <span className="invisible block">{renderLine(line, Array.from(line).length)}</span>
          <span className="absolute inset-0">
            {renderLine(line, visible[index])}
          </span>
        </span>
      ))}
    </h1>
  );
};

const Hero = () => {
  const { t, language } = useLanguage();
  const [current, setCurrent] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalServiceType, setModalServiceType] = useState("");
  const [detail, setDetail] = useState<CardDetail | null>(null);
  const el = language === "el";
  const openCollaborationModal = (serviceType: string) => {
    setModalServiceType(serviceType);
    setModalOpen(true);
  };

  const slides: Array<{
    type: SlideType;
    badge: string;
    headline: string;
    description: string;
    cta: string;
    icon: JSX.Element;
    serviceType: string;
  }> = [
    {
      type: "website",
      badge: language === "el" ? "Ιστοσελίδα" : "Website",
      headline: t.hero.websiteHeadline,
      description: t.hero.websiteSub,
      cta: t.hero.websiteCta,
      icon: <img src={wordpressLogo} alt="WordPress" className="w-7 h-7 md:w-10 md:h-10 object-contain" />,
      serviceType: language === "el" ? "Κατασκευή Ιστοσελίδας" : "Website Development",
    },
    {
      type: "eshop",
      badge: "E-Commerce",
      headline: t.comingSoon.shopifyTitle,
      description: t.comingSoon.shopifyDesc,
      cta: t.hero.eshopCta,
      icon: <img src={shopifyLogo} alt="Shopify" className="w-10 h-10 md:w-14 md:h-14 object-contain" />,
      serviceType: "E-shop",
    },
    {
      type: "email",
      badge: language === "el" ? "Email System" : "Email System",
      headline: language === "el" ? "Email System" : "Email System",
      description:
        language === "el"
          ? "Automated email flows που κρατάνε την επιχείρησή σου οργανωμένη. Από ειδοποιήσεις φόρμας επικοινωνίας έως επιβεβαιώσεις πελατών και follow-ups, συνδέουμε την ιστοσελίδα σου με ένα απλό σύστημα που εξοικονομεί χρόνο και σε βοηθάει να απαντάς γρηγορότερα."
          : "Automated email flows that keep your business organized. From contact form notifications to customer confirmations and follow-ups, we connect your website with a simple system that saves time and helps you respond faster.",
      cta: language === "el" ? "Μάθε περισσότερα" : "Learn more",
      icon: <Mail className="w-7 h-7 md:w-10 md:h-10 text-white/70" strokeWidth={1.5} />,
      serviceType: "Email System",
    },
    {
      type: "chatbot",
      badge: language === "el" ? "AI Chatbot" : "AI Chatbot",
      headline: language === "el" ? "AI Chatbot" : "AI Chatbot",
      description:
        language === "el"
          ? "Ένας έξυπνος βοηθός ιστοσελίδας που απαντάει συχνές ερωτήσεις, συλλέγει στοιχεία πελατών και καθοδηγεί τους επισκέπτες στο σωστό επόμενο βήμα. Ιδανικό για inquiries, bookings, ερωτήσεις υπηρεσιών και lead qualification."
          : "An intelligent website assistant that answers common questions, collects customer details, and guides visitors to the right next step. Perfect for inquiries, bookings, service questions, and lead qualification.",
      cta: language === "el" ? "Μάθε περισσότερα" : "Learn more",
      icon: <Bot className="w-7 h-7 md:w-10 md:h-10 text-white/70" strokeWidth={1.5} />,
      serviceType: "AI Chatbot",
    },
    {
      type: "qrmenu",
      badge: t.hero.qrBadge,
      headline: t.hero.qrHeadline,
      description: t.hero.qrSub,
      cta: t.hero.qrCta,
      icon: <QrCode className="w-7 h-7 md:w-10 md:h-10 text-white/70" strokeWidth={1.5} />,
      serviceType: "QR Menu",
    },
    {
      type: "waiter",
      badge: "QR Menu",
      headline: t.comingSoon.waiterTitle,
      description: t.comingSoon.waiterDesc,
      cta: t.hero.qrCta,
      icon: <BellRing className="w-7 h-7 md:w-10 md:h-10 text-white/70" strokeWidth={1.5} />,
      serviceType: "QR Menu - Κλήση Σερβιτόρου",
    },
    {
      type: "booking",
      badge: "Booking",
      headline: t.comingSoon.bookingTitle,
      description: t.comingSoon.bookingDesc,
      cta: t.hero.qrCta,
      icon: <CalendarCheck className="w-7 h-7 md:w-10 md:h-10 text-white/70" strokeWidth={1.5} />,
      serviceType: "Booking System",
    },
    {
      type: "automation",
      badge: "AI Automation",
      headline: "AI Automation",
      description:
        language === "el"
          ? "Συνδέουμε τα εργαλεία σου με AI για να τρέχουν οι διαδικασίες μόνες τους."
          : "We connect your tools with AI so your workflows run on autopilot.",
      cta: language === "el" ? "Μάθε περισσότερα" : "Learn more",
      icon: <img src={n8nLogo} alt="AI Automation" className="w-10 h-10 md:w-14 md:h-14 object-contain" />,
      serviceType: "AI Automation",
    },
  ];

  const slide = slides[current];
  const openDetail = () => setDetail({
    badge: slide.badge, title: slide.headline, description: slide.description,
    icon: slide.icon, accent: slide.type === "automation" || slide.type === "chatbot" ? "#FF6D5A" : "#3B82F6", glow: slide.type === "automation" || slide.type === "chatbot" ? "rgba(255,109,90,.25)" : "rgba(59,130,246,.25)", serviceType: slide.serviceType,
  });

  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#242631] text-[#f5f5f5] px-[6%] md:px-[4%] pt-16 md:pt-24 lg:pt-28"
      style={{ backgroundImage: "linear-gradient(#ffffff09 1px, transparent 1px),linear-gradient(90deg,#ffffff09 1px,transparent 1px),radial-gradient(ellipse at 10% 12%,rgba(59,130,246,.23),transparent 55%),radial-gradient(ellipse at 95% 85%,rgba(255,109,90,.20),transparent 54%),linear-gradient(135deg,#252d40 0%,#292a33 55%,#382b33 100%)", backgroundSize: "72px 72px,72px 72px,100% 100%,100% 100%,100% 100%" }}>
      <div aria-hidden="true" className="pointer-events-none absolute top-10 md:top-16 left-[2%] w-16 h-12 md:w-[126px] md:h-[86px] border-t border-l border-[#3b82f6]/70" />
      <div aria-hidden="true" className="pointer-events-none absolute top-10 md:top-16 right-[2%] w-16 h-12 md:w-[126px] md:h-[86px] border-t border-r border-[#ff6d5a]/70" />
      <div className="relative mx-auto max-w-[1400px] grid grid-cols-1 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.25fr)] items-center gap-10 md:gap-6 lg:gap-12 min-h-[480px] pb-10 md:pb-[52px]">
        <div className="min-w-0 text-left">
          <div className="mb-5 text-[10px] tracking-[0.16em] font-medium uppercase text-[#b9becb]">SAINTMEDIA · Web &amp; AI Studio</div>
          <SaintHeroTitle key={language} language={language} />
          <p className="mt-6 max-w-[440px] text-sm md:text-[15px] leading-[1.7] text-[#b9becb]">
            {el ? "Ιστοσελίδες που λειτουργούν ως ψηφιακή βιτρίνα και αυτοματισμοί AI που σου λύνουν τα χέρια." : "From high-converting websites to custom AI workflows. We design, build, and automate your digital operations so you can focus on scaling."}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <button type="button" onClick={() => openCollaborationModal(slide.serviceType)} className="inline-flex items-center gap-3 min-h-[38px] rounded-[4px] border border-[#3b82f6] bg-[#3b82f6] px-[14px] py-2.5 text-[13px] font-medium text-white hover:bg-[#2563eb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c4caed]">
              {el ? "Ξεκίνα το project σου" : "Start your project"} <ArrowRight size={15} />
            </button>
            <a href="#saint-hero-services" className="inline-flex items-center gap-2 text-[13px] text-[#d1d5df] hover:text-white">{el ? "Δες τις υπηρεσίες" : "View services"} <span aria-hidden="true">›</span></a>
          </div>
        </div>
        <div id="saint-hero-services" className="relative min-w-0 w-full max-w-[760px] justify-self-end scroll-mt-24">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse,rgba(59,130,246,.22),transparent 70%)" }} />
          <div className="relative overflow-hidden border border-white/15 rounded-[9px] bg-[#202431]/90 backdrop-blur-xl shadow-[0_12px_60px_#00000030]" style={{ transform: "none" }}>
            <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-white/5 px-4 py-3 text-[10px] tracking-wider text-[#b0b4c2]">
              <span className="text-[#e3e3e3] font-medium">SAINTMEDIA</span><span>{el ? "ΥΠΗΡΕΣΙΕΣ" : "SERVICES"}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
              <div className="min-w-0 border-b sm:border-b-0 sm:border-r border-white/10 p-3 grid grid-cols-2 sm:grid-cols-1 gap-1">
                {slides.map((item, index) => (
                  <button type="button" key={item.type} onClick={() => setCurrent(index)} aria-pressed={current === index}
                    className={`min-w-0 flex items-center justify-between gap-2 border rounded-[3px] px-2.5 py-2.5 text-left text-xs transition-colors focus-visible:outline focus-visible:outline-[#c4caed] ${current === index ? "border-[#3b82f6]/50 bg-[#3b82f6]/15 text-[#f5f5f5]" : "border-transparent text-[#b9becb] hover:border-white/10 hover:text-white"}`}>
                    <span className="min-w-0 break-words">{item.type === "waiter" || item.type === "booking" ? item.headline : item.badge}</span><span aria-hidden="true" className="shrink-0">›</span>
                  </button>
                ))}
              </div>
              <div className="min-w-0 p-5 md:p-6 flex flex-col items-start min-h-[290px]">
                <div className="flex items-center justify-between w-full gap-3 mb-5">
                  <span className="text-[10px] tracking-wider uppercase text-[#b9becb]">{slide.badge}</span>
                  <span className="text-[10px] text-[#b0b4c2] tabular-nums">{String(current + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</span>
                </div>
                <div key={slide.type} className="flex flex-col items-start flex-1 animate-fade-in">
                  <div className="w-14 h-14 border border-white/10 rounded-[4px] bg-white/5 flex items-center justify-center mb-5">{slide.icon}</div>
                  <h2 className="text-xl md:text-2xl font-medium tracking-tight text-[#f5f5f5] whitespace-pre-line">{slide.headline}</h2>
                  <p className="mt-3 mb-5 text-[13px] leading-relaxed text-[#b9becb]">{slide.description}</p>
                  <button type="button" onClick={openDetail} className="mt-auto inline-flex items-center gap-2 border border-white/15 rounded-[4px] bg-white/5 px-3 py-2 text-xs text-[#ddd] hover:border-[#777]">{t.hero.learnMore}<ArrowRight size={14} /></button>
                  {slide.type === "eshop" && <Link to="/eshop-setup" className="mt-3 text-xs text-[#d1d5df] underline underline-offset-4 hover:text-white">{t.hero.eshopLink}</Link>}
                </div>
              </div>
            </div>
          </div>
          <p className="mt-4 text-[10px] tracking-[0.12em] text-[#b0b4c2] uppercase">{el ? "WEB DEVELOPMENT · AI AUTOMATION · E-COMMERCE" : "WEB DEVELOPMENT · AI AUTOMATION · E-COMMERCE"}</p>
        </div>
      </div>
      <div className="relative mx-auto max-w-[1400px] grid grid-cols-1 sm:grid-cols-2 border-t border-white/10">
        <div className="py-5 sm:pr-8 border-b sm:border-b-0 sm:border-r border-white/10">
          <span className="text-[10px] uppercase tracking-wider text-[#93c5fd]">{t.hero.forLabel}</span>
          <h3 className="mt-1 text-lg font-medium text-[#f5f5f5]">Startups</h3>
          <p className="mt-2 text-[13px] leading-relaxed text-[#b9becb]">{el ? "Αυτοματισμοί AI και ιστοσελίδες που μετατρέπουν επισκέπτες σε πελάτες." : "Scale faster with AI workflows and conversion-focused websites."}</p>
        </div>
        <div className="py-5 sm:pl-8">
          <span className="text-[10px] uppercase tracking-wider text-[#ff9a8c]">{t.hero.forLabel}</span>
          <h3 className="mt-1 text-lg font-medium text-[#f5f5f5]">{el ? "Τοπικές Επιχειρήσεις" : "Local Businesses"}</h3>
          <p className="mt-2 text-[13px] leading-relaxed text-[#b9becb]">{el ? "Έξυπνες ιστοσελίδες που φέρνουν πραγματικούς πελάτες." : "Get found online with smart websites that bring real customers."}</p>
        </div>
      </div>
      <CollaborationRequestModal isOpen={modalOpen} onClose={() => setModalOpen(false)} serviceType={modalServiceType} />
      <CardDetailModal isOpen={!!detail} onClose={() => setDetail(null)} detail={detail} onRequest={openCollaborationModal} />
    </section>
  );
};

export default Hero;
