import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, QrCode, BellRing, CalendarCheck, Mail, Bot, Code2 } from "lucide-react";
import CollaborationRequestModal from "./CollaborationRequestModal";
import CardDetailModal, { CardDetail } from "./CardDetailModal";
import { useLanguage } from "@/contexts/language-context";
import shopifyLogo from "@/assets/shopify-logo.png";
import n8nLogo from "@/assets/n8n-logo.png";

type SlideType = "website" | "eshop" | "email" | "qrmenu" | "waiter" | "booking" | "automation" | "chatbot";

// Devving-style typewriter with rotating localized messages.
const SaintHeroTitle = ({ language }: { language: string }) => {
  const messages = language === "el"
    ? [
        ["Smart Web Development.", "Ιστοσελίδες που ξεχωρίζουν."],
        ["AI Automation.", "Λιγότερη δουλειά. Περισσότερος χρόνος."],
        ["E-Commerce Solutions.", "Το επόμενο βήμα για την επιχείρησή σου."],
        ["Intelligent AI Chatbots.", "Έξυπνη επικοινωνία με τους πελάτες σου."],
      ]
    : [
        ["Smart Web Development.", "Websites built to stand out."],
        ["AI Automation.", "Work smarter. Scale faster."],
        ["E-Commerce Solutions.", "Build your next online store."],
        ["Intelligent AI Chatbots.", "Connect with your customers."],
      ];
  const [frame, setFrame] = useState({ index: 0, first: messages[0][0].length, second: messages[0][1].length });

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stopped = false;
    let timer: ReturnType<typeof setTimeout>;
    let index = 0, first = 0, second = 0;
    const schedule = (fn: () => void, delay: number) => {
      timer = setTimeout(() => { if (!stopped) fn(); }, delay);
    };
    const show = () => setFrame({ index, first, second });
    const length = (line: number) => Array.from(messages[index][line]).length;
    const eraseFirst = () => {
      if (first > 0) { first--; show(); schedule(eraseFirst, 52); }
      else {
        index = (index + 1) % messages.length;
        show();
        schedule(typeFirst, 300);
      }
    };
    const eraseSecond = () => {
      if (second > 0) { second--; show(); schedule(eraseSecond, 52); }
      else schedule(eraseFirst, 180);
    };
    const typeSecond = () => {
      if (second < length(1)) { second++; show(); schedule(typeSecond, 58); }
      else schedule(eraseSecond, 2300);
    };
    const typeFirst = () => {
      if (first < length(0)) { first++; show(); schedule(typeFirst, 58); }
      else schedule(typeSecond, 230);
    };
    const restart = () => {
      clearTimeout(timer);
      index = 0;
      if (media.matches) { first = length(0); second = length(1); show(); }
      else { first = 0; second = 0; show(); schedule(typeFirst, 180); }
    };
    restart();
    media.addEventListener("change", restart);
    return () => { stopped = true; clearTimeout(timer); media.removeEventListener("change", restart); };
  }, [language]);

  const colors = ["hero-shimmer-blue", "hero-shimmer-red", "hero-shimmer-blue", "hero-shimmer-red"];
  const lines = messages[frame.index] || messages[0];

  return (
    <h1 className="text-[clamp(1.75rem,3.3vw,3rem)] font-bold leading-[1.13] tracking-tight text-white"
        aria-label={messages[0].join(" ")}>
      <span aria-hidden="true" className="grid">
        {messages.map((message, index) => (
          <span key={index} className="invisible col-start-1 row-start-1 block">
            <span className="block">{message[0]}</span>
            <span className="block">{message[1]}</span>
          </span>
        ))}
        <span className="col-start-1 row-start-1 block self-start">
          <span className="block min-h-[1.13em]"><span className={colors[frame.index] + " !inline motion-reduce:animate-none"}>{Array.from(lines[0]).slice(0, frame.first).join("")}</span></span>
          <span className="block text-white">{Array.from(lines[1]).slice(0, frame.second).join("")}</span>
        </span>
      </span>
    </h1>
  );
};

const Hero = () => {
  const { t, language } = useLanguage();
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalServiceType, setModalServiceType] = useState("");
  const [detail, setDetail] = useState<CardDetail | null>(null);
  const el = language === "el";
  const openCollaborationModal = (serviceType: string) => {
    setModalServiceType(serviceType);
    setModalOpen(true);
  };

  const allSlides: Array<{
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
      badge: "01 / WEB",
      headline: "Web Development",
      description: el ? "Σύγχρονες, responsive ιστοσελίδες για την online παρουσία της επιχείρησής σου." : "Modern, responsive websites for your business and its online presence.",
      cta: t.hero.websiteCta,
      icon: <Code2 aria-hidden="true" className="w-7 h-7 md:w-10 md:h-10 text-[#3B82F6]" strokeWidth={1.7} />,
      serviceType: language === "el" ? "Κατασκευή Ιστοσελίδας" : "Website Development",
    },
    {
      type: "eshop",
      badge: "03 / COMMERCE",
      headline: "Shopify E-Commerce",
      description: el ? "Δημιουργία και παραμετροποίηση ηλεκτρονικού καταστήματος με Shopify." : "Shopify store design, setup and customization for your online business.",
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
      badge: "04 / AI ASSISTANTS",
      headline: "AI Chatbots",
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
      badge: "02 / AUTOMATION",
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

  const coreOrder: SlideType[] = ["website", "automation", "eshop", "chatbot"];
  const slides = coreOrder.map(type => allSlides.find(slide => slide.type === type)!);
  const solutionOrder: SlideType[] = ["qrmenu", "waiter", "booking", "email"];
  const solutions = solutionOrder.map(type => allSlides.find(slide => slide.type === type)!);
  const serviceFeatures: Partial<Record<SlideType, string[]>> = {
    website: el ? ["Responsive σχεδιασμός", "Σύγχρονο UI και animations", "Φόρμες επικοινωνίας"] : ["Responsive design", "Modern UI and animations", "Contact forms"],
    automation: el ? ["Σύνδεση εργαλείων και εφαρμογών", "Αυτοματοποιημένες ειδοποιήσεις και workflows", "Email flows και follow-ups"] : ["Connect tools and applications", "Automated notifications and workflows", "Email flows and follow-ups"],
    eshop: el ? ["Shopify store setup", "Προσαρμογή σχεδιασμού", "Οργάνωση προϊόντων και καταστήματος"] : ["Shopify store setup", "Store design customization", "Product and store organization"],
    chatbot: el ? ["Απαντήσεις σε συχνές ερωτήσεις", "Συλλογή στοιχείων ενδιαφερομένων", "Καθοδήγηση για κρατήσεις και αιτήματα"] : ["Answers to common questions", "Lead collection", "Booking and inquiry assistance"],
  };

  const openDetail = (d: CardDetail) => setDetail(d);

  const minSwipeDistance = 50;

  const next = useCallback(() => {
    setCurrent((p) => (p + 1) % slides.length);
  }, [slides.length]);

  const prev = useCallback(() => {
    setCurrent((p) => (p - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (paused || modalOpen || detail || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const interval = setInterval(next, 5500);
    return () => clearInterval(interval);
  }, [next, paused, modalOpen, detail]);

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (touchStart === null || touchEnd === null) return;
    const distance = touchStart - touchEnd;
    if (distance > minSwipeDistance) next();
    else if (distance < -minSwipeDistance) prev();
  };

  const getPosition = (index: number) => {
    const diff = (index - current + slides.length) % slides.length;
    if (diff === 0) return "center";
    if (diff === 1) return "right";
    if (diff === slides.length - 1) return "left";
    return "hidden";
  };

  const positionStyles: Record<string, React.CSSProperties> = {
    center: {
      transform: "translateX(0) scale(1)",
      zIndex: 10,
      opacity: 1,
      filter: "none",
    },
    left: {
      transform: "translateX(-62%) scale(0.78)",
      zIndex: 5,
      opacity: 0.45,
      filter: "blur(2px)",
    },
    right: {
      transform: "translateX(62%) scale(0.78)",
      zIndex: 5,
      opacity: 0.45,
      filter: "blur(2px)",
    },
    hidden: {
      transform: "translateX(0) scale(0.6)",
      zIndex: 0,
      opacity: 0,
      filter: "blur(4px)",
    },
  };

  const renderHeadline = (headline: string, type: SlideType) => {
    const keywords =
      type === "qrmenu"
        ? ["QR-MENU"]
        : type === "website"
          ? ["Website", "Ιστοσελίδα", "βιτρίνα", "storefront"]
          : type === "eshop"
            ? ["E-Shop"]
            : [];
    if (keywords.length === 0) return headline;
    const pattern = new RegExp(
      `(${keywords.map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`,
      "g",
    );
    const parts = headline.split(pattern);

    return parts.map((part, index) =>
      keywords.includes(part) ? (
        <span key={`${part}-${index}`} className="text-gradient">
          {part}
        </span>
      ) : (
        part
      ),
    );
  };

  return (
    <section className="relative isolate w-full min-w-0 max-w-full overflow-x-clip text-white px-6 md:px-12 lg:px-20 pt-10 md:pt-14 lg:pt-16 pb-4 md:pb-6">
      <div className="relative mx-auto w-full min-w-0 max-w-7xl grid grid-cols-1 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.25fr)] items-center gap-10 md:gap-6 lg:gap-12 min-h-[calc(100svh-8rem)] md:min-h-[calc(100svh-9.5rem)] lg:min-h-[calc(100svh-10rem)] pb-12 md:pb-20">
        <div className="min-w-0 text-left">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/[.12] bg-white/[.08] px-3 py-1 text-[10px] md:text-xs tracking-wider font-medium uppercase text-white/70 backdrop-blur-xl"><span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-primary motion-safe:animate-pulse" />SAINTMEDIA · Web &amp; AI Studio</div>
          <SaintHeroTitle key={language} language={language} />
          <p className="mt-6 max-w-[440px] text-sm md:text-[15px] leading-[1.7] text-white/60">
            {el ? "Ιστοσελίδες που λειτουργούν ως ψηφιακή βιτρίνα και αυτοματισμοί AI που σου λύνουν τα χέρια." : "From high-converting websites to custom AI workflows. We design, build, and automate your digital operations so you can focus on scaling."}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <button type="button" onClick={() => openCollaborationModal(el ? "Γενικό Αίτημα - Αρχική Σελίδα" : "General project inquiry")} className="inline-flex items-center justify-center gap-2.5 min-h-[38px] w-fit rounded-[4px] border border-[#fafafa] bg-[#fafafa] px-[14px] py-2.5 text-[13px] font-normal leading-[1.3] text-[#0a0a0a] hover:bg-[#dedee8] hover:border-[#dedee8] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9da7e3]">
              {el ? "Ξεκίνα το project σου" : "Start your project"} <span aria-hidden="true">→</span>
            </button>
            <a href="#saint-solutions" className="inline-flex items-center gap-2 text-[13px] text-white/70 hover:text-white">{el ? "Δες τις υπηρεσίες" : "View services"} <span aria-hidden="true">›</span></a>
          </div>
        </div>
        {/* 3D Carousel */}
        <div id="saint-hero-services" className="relative min-w-0 w-full max-w-[760px] justify-self-end scroll-mt-24" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }} onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd}>
          <div className="relative w-full min-w-0 h-[330px] md:h-[360px] flex items-center justify-center">
            {slides.map((slide, i) => {
              const pos = getPosition(i);
              return (
                <div
                  key={i}
                  onClick={() => {
                    if (pos === "center") {
                      let accent = "hsl(0 0% 60%)";
                      let glow = "hsl(0 0% 60% / 0.35)";
                      if (slide.type === "website") {
                        accent = "hsl(210 100% 55%)";
                        glow = "hsl(210 100% 55% / 0.35)";
                      } else if (slide.type === "eshop") {
                        accent = "hsl(270 100% 65%)";
                        glow = "hsl(270 100% 65% / 0.40)";
                      } else if (slide.type === "automation") {
                        accent = "hsl(0 100% 60%)";
                        glow = "hsl(0 100% 60% / 0.40)";
                      }
                      openDetail({
                        badge: slide.badge,
                        title: slide.headline,
                        description: slide.description,
                        features: serviceFeatures[slide.type],
                        icon: slide.icon,
                        accent,
                        glow,
                        serviceType: slide.serviceType,
                      });
                    } else {
                      setCurrent(i);
                    }
                  }}
                  role="button"
                  tabIndex={pos === "hidden" ? -1 : 0}
                  aria-hidden={pos === "hidden"}
                  onKeyDown={(event) => { if (event.target !== event.currentTarget) return; if (event.key === "Enter" || event.key === " ") { event.preventDefault(); event.currentTarget.click(); } }}
                  className="absolute left-1/2 -ml-[38%] sm:-ml-[34%] md:-ml-[36%] lg:-ml-[32.5%] w-[76%] sm:w-[68%] md:w-[72%] lg:w-[65%] group/card"
                  style={{
                    ...positionStyles[pos],
                    transition: "all 0.55s cubic-bezier(0.4, 0, 0.2, 1)",
                    cursor: "pointer", pointerEvents: pos === "hidden" ? "none" : "auto",
                  }}
                >
                  <div
                    className="rounded-2xl md:rounded-3xl p-5 md:p-7 flex flex-col items-center text-center gap-3 md:gap-4"
                    style={{
                      background: "linear-gradient(135deg, hsl(0 0% 100% / 0.1) 0%, hsl(0 0% 100% / 0.03) 100%)",
                      backdropFilter: "blur(20px) saturate(180%)",
                      WebkitBackdropFilter: "blur(20px) saturate(180%)",
                      border: "1px solid hsl(0 0% 100% / 0.12)",
                      boxShadow:
                        pos === "center"
                          ? "0 12px 40px hsl(0 0% 0% / 0.25), inset 0 1px 0 hsl(0 0% 100% / 0.08)"
                          : "0 4px 16px hsl(0 0% 0% / 0.1)",
                    }}
                  >
                    <span
                      className="inline-flex items-center px-3 py-1 rounded-full text-[10px] md:text-xs font-medium text-white/70"
                      style={{
                        background: "hsl(0 0% 100% / 0.08)",
                        border: "1px solid hsl(0 0% 100% / 0.1)",
                      }}
                    >
                      {slide.badge}
                    </span>

                    <div
                      className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl flex items-center justify-center"
                      style={{
                        background: "linear-gradient(135deg, hsl(0 0% 100% / 0.1) 0%, hsl(0 0% 100% / 0.04) 100%)",
                        border: "1px solid hsl(0 0% 100% / 0.1)",
                      }}
                    >
                      {slide.icon}
                    </div>

                    <h3 className="text-base md:text-xl font-bold text-white leading-tight whitespace-pre-line px-1">
                      {renderHeadline(slide.headline, slide.type)}
                    </h3>

                    <p className="text-white/60 text-xs md:text-sm max-w-xs leading-relaxed line-clamp-2">{slide.description}</p>

                    {/* Learn more hint */}
                    {pos === "center" && (
                      <div className="mt-1 md:mt-2 inline-flex items-center gap-1.5 text-xs md:text-sm text-white/70 group-hover/card:text-white transition-colors">
                        <span>{t.hero.learnMore}</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/card:translate-x-1" />
                      </div>
                    )}

                    {slide.type === "eshop" && pos === "center" && (
                      <Link
                        to="/eshop-setup"
                        className="text-[11px] md:text-xs text-white/45 hover:text-white/80 transition-colors underline underline-offset-4 decoration-white/30 hover:decoration-white/60"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {t.hero.eshopLink}
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2 relative z-20" aria-label={el ? "Βασικές υπηρεσίες" : "Core services"}>
            {slides.map((slide, i) => (
              <button key={slide.type} type="button" onClick={() => setCurrent(i)} aria-pressed={i === current}
                className={`min-h-11 rounded-[4px] px-2 py-2 text-[10px] sm:text-xs font-medium border transition-colors ${i === current ? "bg-[#fafafa] text-[#0a0a0a] border-white" : "bg-white/[.04] text-white/65 border-white/10 hover:bg-white/10 hover:text-white"}`}>
                {slide.headline}
              </button>
            ))}
          </div>
        </div>
      </div>
      <section id="saint-solutions" aria-labelledby="saint-solutions-title" className="mx-auto max-w-7xl w-full pt-12 pb-8 md:pt-20 md:pb-12 scroll-mt-24">
        <p className="text-[11px] uppercase tracking-[.2em] text-white/45">Business Solutions</p>
        <h2 id="saint-solutions-title" className="mt-2 text-2xl md:text-4xl font-bold tracking-tight">{el ? "Εξειδικευμένες λύσεις για την επιχείρησή σου." : "Specialized solutions for your business."}</h2>
        <p className="mt-3 max-w-2xl text-sm md:text-base text-white/60">{el ? "Πρακτικά συστήματα που μπορούν να συνδυαστούν με τις βασικές υπηρεσίες μας ή να υλοποιηθούν ξεχωριστά." : "Practical systems that can complement our core services or be built separately."}</p>
        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {solutions.map(slide => {
            const names: Partial<Record<SlideType, string>> = {qrmenu: "Digital QR Menu", waiter: el ? "Κλήση σερβιτόρου" : "Waiter Call", booking: "Booking System", email: "Email Automation"};
            const descriptions: Partial<Record<SlideType, string>> = {qrmenu: el ? "Ψηφιακό μενού με πρόσβαση μέσω QR." : "Digital menus accessible through QR codes.", waiter: el ? "Ειδοποίηση προσωπικού από το τραπέζι." : "Notify staff directly from the table.", booking: el ? "Οργάνωση online κρατήσεων και ραντεβού." : "Manage online reservations and appointments.", email: el ? "Επιβεβαιώσεις, ειδοποιήσεις και follow-ups." : "Confirmations, notifications and follow-ups."};
            return <button key={slide.type} type="button" onClick={() => openDetail({badge:"Business Solutions",title:names[slide.type] || slide.headline,description:slide.description,icon:slide.icon,serviceType:slide.serviceType})} className="group flex flex-col items-start text-left rounded-2xl border border-white/10 bg-white/[.045] p-5 hover:bg-white/[.075] hover:border-white/25 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white/60">
              <span className="flex items-center justify-center w-12 h-12 rounded-xl bg-white/[.06] border border-white/10">{slide.icon}</span>
              <span className="mt-4 font-semibold text-base">{names[slide.type]}</span>
              <span className="mt-2 mb-4 text-sm leading-relaxed text-white/60">{descriptions[slide.type]}</span>
              <span className="mt-auto text-xs text-white/65 group-hover:text-white">{t.hero.learnMore}</span>
            </button>;
          })}
        </div>
      </section>
      <CollaborationRequestModal isOpen={modalOpen} onClose={() => setModalOpen(false)} serviceType={modalServiceType} />
      <CardDetailModal isOpen={!!detail} onClose={() => setDetail(null)} detail={detail} onRequest={openCollaborationModal} />
    </section>
  );
};

export default Hero;
