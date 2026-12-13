import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, QrCode, BellRing, CalendarCheck, Mail, Bot } from "lucide-react";
import CollaborationRequestModal from "./CollaborationRequestModal";
import CardDetailModal, { CardDetail } from "./CardDetailModal";
import { useLanguage } from "@/contexts/language-context";
import shopifyLogo from "@/assets/shopify-logo.png";
import wordpressLogo from "@/assets/wordpress-logo.png";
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
      {[0, 1].map((lineIndex) => (
        <span key={lineIndex} aria-hidden="true" className="relative grid">
          {messages.map((message, index) => (
            <span key={index} className="invisible col-start-1 row-start-1 block">{message[lineIndex]}</span>
          ))}
          <span className="col-start-1 row-start-1 block">
            <span className={lineIndex === 0 ? colors[frame.index] + " !inline motion-reduce:animate-none" : "text-white"}>
              {Array.from(lines[lineIndex]).slice(0, lineIndex === 0 ? frame.first : frame.second).join("")}
            </span>
          </span>
        </span>
      ))}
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
    <section className="relative isolate overflow-hidden text-white px-6 md:px-12 lg:px-20 pt-10 md:pt-14 lg:pt-16 pb-4 md:pb-6">
      <div className="relative mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.25fr)] items-center gap-10 md:gap-6 lg:gap-12 min-h-[420px] pb-8 md:pb-10">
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
            <a href="#saint-hero-services" className="inline-flex items-center gap-2 text-[13px] text-white/70 hover:text-white">{el ? "Δες τις υπηρεσίες" : "View services"} <span aria-hidden="true">›</span></a>
          </div>
        </div>
        {/* 3D Carousel */}
        <div id="saint-hero-services" className="relative min-w-0 w-full max-w-[760px] justify-self-end scroll-mt-24" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }} onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd}>
          <div className="relative h-[330px] md:h-[360px] flex items-center justify-center">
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
                  className="absolute w-[76%] sm:w-[68%] md:w-[72%] lg:w-[65%] group/card"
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

          {/* Dots */}
          <div className="flex items-center justify-center gap-2.5 mt-5">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`transition-all duration-300 rounded-full ${
                  i === current ? "w-8 h-2 bg-white" : "w-2 h-2 bg-white/30 hover:bg-white/50"
                }`}
                aria-label={slides[i].badge}
                aria-pressed={i === current}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[12px] border border-white/15 bg-[#202020] shadow-[0_20px_65px_rgba(0,0,0,.24)]">
        {/* macOS-style decorative window chrome */}
        <div className="relative flex min-h-[45px] items-center justify-between gap-3 border-b border-white/10 bg-[#2b2b2b] px-4 md:px-5">
          <div className="flex items-center gap-[7px] shrink-0" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57] border border-black/10"/>
            <span className="h-3 w-3 rounded-full bg-[#febc2e] border border-black/10"/>
            <span className="h-3 w-3 rounded-full bg-[#28c840] border border-black/10"/>
          </div>
          <span className="hidden sm:block absolute left-1/2 -translate-x-1/2 text-[12px] font-medium text-white/65 whitespace-nowrap">SaintMedia — {el ? "Ψηφιακές λύσεις" : "Digital Solutions"}</span>
          <span className="sm:hidden text-[11px] font-medium text-white/65 truncate">SaintMedia</span>
          <Link to="/services" className="ml-auto shrink-0 text-[11px] text-white/55 hover:text-white transition-colors">{el ? "Υπηρεσίες" : "All services"} ↗</Link>
        </div>
        <div className="p-4 sm:p-5 md:p-7 bg-gradient-to-b from-white/[.025] to-transparent">
          <div className="mb-5 md:mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="text-[10px] uppercase tracking-[.16em] font-medium text-white/40">SaintMedia Studio</p>
              <h2 className="mt-1.5 text-xl md:text-2xl tracking-tight font-semibold text-white">{el ? "Τι μπορούμε να δημιουργήσουμε μαζί" : "What we can build together"}</h2>
            </div>
            <span className="hidden md:block text-[11px] text-white/40">{el ? "Επίλεξε μια υπηρεσία" : "Select a service"}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              {title:"Web Development", description:el ? "Ιστοσελίδες για την επιχείρησή σου." : "Websites for your business.", label:"WordPress", icon:<img src={wordpressLogo} alt="" className="w-8 h-8 object-contain"/>, to:"/website-setup"},
              {title:"E-Commerce", description:el ? "Δημιουργία e-shop με Shopify." : "Build your Shopify store.", label:"Shopify", icon:<img src={shopifyLogo} alt="" className="w-8 h-8 object-contain"/>, to:"/eshop-setup"},
              {title:"AI Automation", description:el ? "AI workflows και έξυπνοι βοηθοί." : "AI workflows and smart assistants.", label:"n8n · AI", icon:<img src={n8nLogo} alt="" className="w-8 h-8 object-contain"/>, to:"/services"},
            ].map((item, index) => (
              <Link key={item.title} to={item.to} className="group relative flex flex-col min-w-0 rounded-[10px] border border-white/10 bg-white/[.035] p-4 md:p-5 hover:bg-white/[.075] hover:border-white/25 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[10px] border border-white/10 bg-white/[.06] shadow-sm">{item.icon}</span>
                  <span className="text-[10px] font-mono text-white/30">0{index+1}</span>
                </div>
                <span className="block text-base font-semibold text-white">{item.title}</span>
                <span className="block mt-1.5 text-xs md:text-sm leading-relaxed text-white/55">{item.description}</span>
                <div className="mt-auto pt-5 flex items-center justify-between gap-2">
                  <span className="rounded-md border border-white/10 px-2 py-1 text-[10px] text-white/50">{item.label}</span>
                  <ArrowRight size={15} className="shrink-0 text-white/40 group-hover:text-white group-hover:translate-x-1 transition-all"/>
                </div>
              </Link>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-white/[.02] px-4 md:px-7 py-2.5 text-[10px] text-white/35">
          <span>SaintMedia.gr</span><span>{el ? "3 κατηγορίες υπηρεσιών" : "3 service categories"}</span>
        </div>
      </div>
      <CollaborationRequestModal isOpen={modalOpen} onClose={() => setModalOpen(false)} serviceType={modalServiceType} />
      <CardDetailModal isOpen={!!detail} onClose={() => setDetail(null)} detail={detail} onRequest={openCollaborationModal} />
    </section>
  );
};

export default Hero;
