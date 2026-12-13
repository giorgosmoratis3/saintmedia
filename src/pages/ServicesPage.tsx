import PageLayout from "@/components/PageLayout";
import { useLanguage } from "@/contexts/language-context";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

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
  return <PageLayout><section className="container-max section-padding text-white">
    <div className="max-w-2xl mb-10"><p className="text-xs uppercase tracking-widest text-white/45">SaintMedia Studio</p><h1 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight">{el ? "Πώς συνεργαζόμαστε." : "How we work."}</h1><p className="mt-4 text-white/60">{el ? "Μια ξεκάθαρη διαδικασία από την πρώτη συζήτηση μέχρι την παράδοση." : "A clear process from the first conversation to project delivery."}</p></div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{steps.map(([n,title,copy]) => <article key={n} className="rounded-2xl border border-white/10 bg-white/[.05] p-6 md:p-8"><span className="font-mono text-sm text-white/40">{n}</span><h2 className="mt-4 text-xl font-semibold">{title}</h2><p className="mt-3 text-white/60 leading-relaxed">{copy}</p></article>)}</div>
    <Link to="/contact" className="mt-8 inline-flex items-center justify-center gap-2.5 min-h-[38px] rounded-[4px] border border-[#fafafa] bg-[#fafafa] px-[14px] py-2.5 text-[13px] text-[#0a0a0a] hover:bg-[#dedee8] transition-colors">{el ? "Ξεκίνα το project σου" : "Start your project"} <ArrowRight size={15}/></Link>
  </section></PageLayout>;
};
export default HowItWorksPage;
