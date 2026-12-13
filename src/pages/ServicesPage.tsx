import PageLayout from "@/components/PageLayout";
import { useLanguage } from "@/contexts/language-context";
import { Link } from "react-router-dom";
import { ArrowRight, Handshake, Settings, CheckCircle2, Rocket } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import AnimatedSection from "@/components/AnimatedSection";

const HowItWorksPage = () => {
  const { language } = useLanguage();
  const el = language === "el";
  const steps = el ? [
    ["01","Μιλάμε για το project σου","Μας εξηγείς τι χρειάζεσαι, ποιο είναι το κοινό σου και τι θέλεις να πετύχεις."],
    ["02","Σχεδιάζουμε τη λύση","Καθορίζουμε το scope, τις λειτουργίες και την προσέγγιση πριν ξεκινήσει η ανάπτυξη."],
    ["03","Αναπτύσσουμε και δοκιμάζουμε","Υλοποιούμε το έργο και ελέγχουμε την εμπειρία χρήσης και τις βασικές λειτουργίες."],
    ["04","Παράδοση και επόμενα βήματα","Παραδίδουμε το έργο και συζητάμε τις ανάγκες υποστήριξης και εξέλιξης."],
  ] : [
    ["01","Tell us about your project","Share your needs, audience and goals with us."],
    ["02","Define the solution","We agree on the scope, features and approach before development begins."],
    ["03","Build and test","We develop the project and check the user experience and core functionality."],
    ["04","Deliver and plan ahead","We deliver the project and discuss ongoing support and future improvements."],
  ];
  const icons = [Handshake, Settings, CheckCircle2, Rocket];
  return (
    <PageLayout>
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="container-max max-w-5xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-12 md:mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-3 bg-white/10 border border-white/20">
                <span className="text-sm font-medium text-white/80">SaintMedia Studio</span>
              </div>
              <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">{el ? "Πώς συνεργαζόμαστε." : "How we work."}</h1>
              <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto">{el ? "Μια ξεκάθαρη διαδικασία από την πρώτη συζήτηση μέχρι την παράδοση." : "A clear process from the first conversation to project delivery."}</p>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <div className="mb-12 md:mb-16">
              <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-10">{el ? "Η διαδικασία μας" : "Our process"}</h2>
              <div className="relative">
                <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-white/20 -translate-x-1/2" />
                <div className="space-y-6 md:space-y-0">
                  {steps.map(([n, title, copy], index) => {
                    const Icon = icons[index];
                    const left = index % 2 === 0;
                    return (
                      <div key={n} className={`relative md:flex md:items-center md:gap-8 ${left ? "md:flex-row" : "md:flex-row-reverse"}`}>
                        <div className={`md:w-[calc(50%_-_2rem)] ${left ? "md:text-right" : "md:text-left"}`}>
                          <Card style={{ background: "linear-gradient(135deg, hsl(0 0% 100% / 0.1) 0%, hsl(0 0% 100% / 0.03) 100%)", border: "1px solid hsl(0 0% 100% / 0.12)" }} className="border-white/[.12] bg-transparent backdrop-blur-md transition-transform duration-300 hover:scale-[1.02]">
                            <CardContent className="p-5 md:p-6">
                              <div className={`flex items-start gap-4 ${left ? "md:flex-row-reverse" : ""}`}>
                                <div className="p-3 rounded-xl shrink-0 bg-white/5 border border-white/10"><Icon className="w-5 h-5 text-white/40" /></div>
                                <div className="flex-1"><h3 className="text-lg font-semibold text-white mb-2">{title}</h3><p className="text-sm text-white/70 leading-relaxed">{copy}</p></div>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full items-center justify-center text-sm font-bold text-white/60 bg-[#191919] border border-white/15">{index + 1}</div>
                        <div className="md:hidden absolute -left-2 top-5 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white/60 bg-[#191919] border border-white/15">{index + 1}</div>
                        <div className="hidden md:block md:w-[calc(50%_-_2rem)]" />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <div className="text-center">
              <Card style={{ background: "linear-gradient(135deg, hsl(0 0% 100% / 0.1) 0%, hsl(0 0% 100% / 0.03) 100%)", border: "1px solid hsl(0 0% 100% / 0.12)" }} className="inline-block border-white/[.12] bg-transparent backdrop-blur-md">
                <CardContent className="p-6 md:p-8">
                  <h3 className="text-xl font-semibold text-white mb-3">{el ? "Έτοιμος να ξεκινήσεις;" : "Ready to get started?"}</h3>
                  <p className="text-white/70 mb-6">{el ? "Πες μας τι χρειάζεσαι." : "Tell us what you need."}</p>
                  <Link to="/contact" className="inline-flex items-center justify-center gap-2.5 min-h-[38px] rounded-[4px] border border-white bg-[#fafafa] px-[14px] py-2.5 text-[13px] text-[#0a0a0a] hover:bg-[#e5e5e5] transition-colors">{el ? "Ξεκίνα το project σου" : "Start your project"} <ArrowRight size={15}/></Link>
                </CardContent>
              </Card>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </PageLayout>
  );
};
export default HowItWorksPage;
