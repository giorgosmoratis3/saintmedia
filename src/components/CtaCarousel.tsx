import { useState, useCallback, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { ArrowRight, Loader2, Handshake } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import { useSwipe } from "@/hooks/useSwipe";
import gmailLogo from "@/assets/gmail-logo.png";
import googleMeetLogo from "@/assets/google-meet-logo.png";

const CtaCarousel = ({ onOpenModal }: { onOpenModal: () => void }) => {
  const { t, language } = useLanguage();
  const [current, setCurrent] = useState(0);
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      toast.error(t.newsletter?.errorEmail || "Please enter a valid email");
      return;
    }
    setIsSubmitting(true);
    try {
      const { error } = await supabase
        .from("newsletter_subscribers" as any)
        .insert({ email: email.trim().toLowerCase() } as any);
      if (error) {
        if (error.code === "23505") {
          toast.info(t.newsletter?.alreadySubscribed || "You're already subscribed!");
        } else {
          throw error;
        }
      } else {
        toast.success(t.newsletter?.success || "Successfully subscribed!");
        setEmail("");
        supabase.functions.invoke("send-push", {
          body: { name: email.trim(), service_type: "Newsletter Signup" },
        }).catch(console.error);
      }
    } catch (error) {
      console.error("Newsletter signup error:", error);
      toast.error(t.newsletter?.errorGeneral || "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const slides = [
    { id: "newsletter" },
    { id: "cta" },
    { id: "estimate" },
  ];

  const next = useCallback(() => {
    setCurrent((p) => (p + 1) % slides.length);
  }, [slides.length]);

  const prev = useCallback(() => {
    setCurrent((p) => (p - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const swipeHandlers = useSwipe(next, prev);

  useEffect(() => {
    const interval = setInterval(next, 6000);
    return () => clearInterval(interval);
  }, [next]);

  const getPosition = (index: number) => {
    const diff = (index - current + slides.length) % slides.length;
    if (diff === 0) return "center";
    if (diff === 1) return "right";
    return "left";
  };

  const positionStyles: Record<string, React.CSSProperties> = {
    center: {
      transform: "translateX(0) scale(1)",
      zIndex: 10,
      opacity: 1,
      filter: "none",
    },
    left: {
      transform: "translateX(-65%) scale(0.78)",
      zIndex: 5,
      opacity: 0.4,
      filter: "blur(2px)",
    },
    right: {
      transform: "translateX(65%) scale(0.78)",
      zIndex: 5,
      opacity: 0.4,
      filter: "blur(2px)",
    },
  };

  return (
    <section className="py-4 md:py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="relative h-[260px] md:h-[280px] flex items-center justify-center" {...swipeHandlers}>
          {slides.map((slide, i) => {
            const pos = getPosition(i);
            return (
              <div
                key={slide.id}
                onClick={() => setCurrent(i)}
                className="absolute w-[85%] sm:w-[75%] md:w-[65%] cursor-pointer"
                style={{
                  ...positionStyles[pos],
                  transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                }}
              >
                <div
                  className="rounded-2xl md:rounded-3xl p-5 md:p-8 min-h-[232px] md:min-h-[248px] flex flex-col justify-center items-center text-center gap-3"
                  style={{
                    background:
                      "linear-gradient(135deg, hsl(0 0% 100% / 0.1) 0%, hsl(0 0% 100% / 0.03) 100%)",
                    backdropFilter: "blur(20px)",
                    border: "1px solid hsl(0 0% 100% / 0.12)",
                    boxShadow:
                      pos === "center"
                        ? "0 8px 32px hsl(0 0% 0% / 0.2), inset 0 1px 0 hsl(0 0% 100% / 0.08)"
                        : "0 4px 16px hsl(0 0% 0% / 0.1)",
                  }}
                >
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
                    {slide.id === "newsletter" ? <img src={gmailLogo} alt="" className="h-4 w-4 object-contain"/> : slide.id === "cta" ? <Handshake size={16} strokeWidth={1.6} className="text-white/70"/> : <img src={googleMeetLogo} alt="" className="h-4 w-4 object-contain"/>}
                    <span className="text-[11px] font-medium tracking-wide text-white/70">{slide.id === "newsletter" ? "Newsletter" : slide.id === "cta" ? (language === "el" ? "Συνεργασία" : "Collaboration") : "Google Meet"}</span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-white leading-tight">
                    {slide.id === "newsletter" ? (language === "el" ? "Μείνε ενημερωμένος." : "Stay in the loop.") : slide.id === "cta" ? (language === "el" ? "Ας χτίσουμε κάτι μαζί." : "Let's build something together.") : (language === "el" ? "Ας μιλήσουμε για το project σου." : "Let's talk about your project.")}
                  </h3>
                  <p className="text-white/65 text-xs md:text-sm leading-relaxed max-w-sm">
                    {slide.id === "newsletter" ? (language === "el" ? "Νέα, ιδέες και ενημερώσεις για την ψηφιακή ανάπτυξη της επιχείρησής σου." : "Get insights, news and updates to help your business grow online.") : slide.id === "cta" ? (language === "el" ? "Πες μας τι χρειάζεσαι και θα βρούμε τη σωστή λύση για την επιχείρησή σου." : "Tell us what you need and we'll find the right solution for your business.") : (language === "el" ? "Συζητάμε τις ανάγκες, τους στόχους και τα επόμενα βήματα της επιχείρησής σου." : "Tell us about your business, your goals and what you want to build.")}
                  </p>
                  <div className="mt-1 flex min-h-10 w-full items-center justify-center">
                    {pos === "center" && (slide.id === "newsletter" ? (
                      <form onSubmit={handleNewsletterSubmit} onClick={e => e.stopPropagation()} className="flex w-full max-w-sm items-center gap-2">
                        <Input type="email" aria-label="Email" placeholder={t.newsletter?.placeholder || "your@email.com"} value={email} onChange={e => setEmail(e.target.value)} required className="h-10 min-w-0 flex-1 rounded-[4px] bg-white/5 border-white/10 text-white placeholder:text-white/40 focus:border-primary text-sm"/>
                        <Button type="submit" disabled={isSubmitting} variant="hero" size="sm" className="group h-10 shrink-0 rounded-[4px] px-3 bg-white text-neutral-900 hover:bg-neutral-200">
                          {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin"/> : <><span>{language === "el" ? "Εγγραφή" : "Subscribe"}</span><ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1"/></>}
                        </Button>
                      </form>
                    ) : (
                      <Button type="button" variant="hero" size="sm" onClick={e => { e.stopPropagation(); onOpenModal(); }} className="group min-h-10 rounded-[4px] px-5 bg-white text-neutral-900 hover:bg-neutral-200">
                        {slide.id === "cta" ? (language === "el" ? "Ξεκίνα το project σου" : "Start your project") : (language === "el" ? "Κλείσε μια συνάντηση" : "Book a meeting")}
                        <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1"/>
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dots */}
        <div className="flex items-center justify-center gap-1 mt-6 md:mt-8">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="flex h-7 min-w-5 items-center justify-center px-1"
              aria-current={i === current ? "true" : undefined}
              aria-label={`Slide ${i + 1}`}
            >
              <span className={`h-1 rounded-full transition-all duration-300 ${i === current ? "w-4 bg-primary" : "w-1 bg-white/30 hover:bg-white/50"}`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CtaCarousel;
