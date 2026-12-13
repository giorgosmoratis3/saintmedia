import { useEffect, useState } from "react";
import { FolderOpen, Play, Image as ImageIcon } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useLanguage } from "@/contexts/language-context";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "./ui/dialog";

interface HomepageProject {
  id: string;
  title: string;
  description: string;
  video_url: string | null;
  thumbnail_url: string | null;
  frame_type: string;
}

const HomepageProjects = () => {
  const { language } = useLanguage();
  const el = language === "el";
  const [projects, setProjects] = useState<HomepageProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [selected, setSelected] = useState<HomepageProject | null>(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const { data, error } = await supabase.from("homepage_projects")
          .select("id, title, description, video_url, thumbnail_url, frame_type")
          .eq("is_visible", true).order("sort_order");
        if (!active) return;
        if (error) setFailed(true);
        else { setProjects(data || []); setFailed(false); }
      } catch {
        if (active) setFailed(true);
      } finally {
        if (active) setLoading(false);
      }
    };
    void load();
    return () => { active = false; };
  }, []);

  return (
    <>
      <section id="projects" aria-labelledby="saint-projects-title" className="relative mx-auto max-w-7xl overflow-hidden rounded-[12px] border border-white/15 bg-[#202020] shadow-[0_20px_65px_rgba(0,0,0,.24)] scroll-mt-24">
        <div className="relative flex min-h-[45px] items-center justify-between gap-3 border-b border-white/10 bg-[#2b2b2b] px-4 md:px-5">
          <div className="flex items-center gap-[7px] shrink-0" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57] border border-black/10"/>
            <span className="h-3 w-3 rounded-full bg-[#febc2e] border border-black/10"/>
            <span className="h-3 w-3 rounded-full bg-[#28c840] border border-black/10"/>
          </div>
          <span className="absolute left-1/2 -translate-x-1/2 text-[12px] font-medium text-white/65 whitespace-nowrap">SaintMedia — Projects</span>
          <span className="ml-auto hidden sm:block text-[10px] text-white/40">Portfolio</span>
        </div>
        <div className="p-4 sm:p-5 md:p-7 bg-gradient-to-b from-white/[.025] to-transparent">
          <div className="mb-5 md:mb-6">
            <p className="text-[10px] uppercase tracking-[.16em] font-medium text-white/40">SaintMedia Studio</p>
            <h2 id="saint-projects-title" className="mt-1.5 text-xl md:text-2xl tracking-tight font-semibold text-white">{el ? "Τα projects μας" : "Our projects"}</h2>
            <p className="mt-1 text-sm text-white/55">{el ? "Επιλεγμένα έργα και ψηφιακές εφαρμογές." : "Selected work and digital experiences."}</p>
          </div>
          {loading || failed || projects.length === 0 ? (
            <div className="min-h-[170px] rounded-[10px] border border-dashed border-white/10 flex flex-col items-center justify-center gap-3 text-center p-6" role="status">
              <FolderOpen className="w-7 h-7 text-white/35" strokeWidth={1.4}/>
              <p className="text-sm text-white/55">{loading ? (el ? "Φόρτωση projects..." : "Loading projects...") : failed ? (el ? "Τα projects δεν είναι διαθέσιμα αυτή τη στιγμή." : "Projects are temporarily unavailable.") : (el ? "Νέα projects σύντομα." : "New projects coming soon.")}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
              {projects.map((p) => (
                <button key={p.id} type="button" onClick={() => setSelected(p)} className="group min-w-0 overflow-hidden rounded-[10px] border border-white/10 bg-white/[.035] text-left hover:bg-white/[.075] hover:border-white/25 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60">
                  <div className="relative aspect-video overflow-hidden bg-[#181818] flex items-center justify-center">
                    {p.thumbnail_url ? <img src={p.thumbnail_url} alt="" loading="lazy" className="w-full h-full object-contain"/> : p.video_url ? <video src={p.video_url} muted playsInline preload="metadata" className="w-full h-full object-contain"/> : <ImageIcon className="w-8 h-8 text-white/20" strokeWidth={1.3}/>}
                    {p.video_url && <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/65 border border-white/20"><Play size={15} fill="white" className="text-white"/></span>}
                  </div>
                  <div className="p-4">
                    <span className="block text-base font-semibold text-white break-words">{p.title}</span>
                    {p.description && <span className="mt-1.5 block text-xs md:text-sm leading-relaxed text-white/55 line-clamp-2">{p.description}</span>}
                    <span className="mt-4 inline-flex items-center gap-2 text-[11px] text-white/60 group-hover:text-white">{el ? "Προβολή project" : "View project"} <span aria-hidden="true">↗</span></span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-white/[.02] px-4 md:px-7 py-2.5 text-[10px] text-white/35">
          <span>SaintMedia.gr</span><span>{projects.length} {el ? "έργα" : "projects"}</span>
        </div>
      </section>
      <Dialog open={!!selected} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        <DialogContent className="max-w-[min(94vw,900px)] max-h-[90vh] overflow-y-auto border-white/15 bg-[#202020] text-white">
          <DialogTitle className="pr-6 break-words">{selected?.title}</DialogTitle>
          <DialogDescription className="text-white/60 break-words">{selected?.description || (el ? "Προβολή έργου" : "Project preview")}</DialogDescription>
          {selected?.video_url ? <video key={selected.id} src={selected.video_url} controls autoPlay playsInline className="w-full max-h-[65vh] object-contain rounded-md bg-black"/> : selected?.thumbnail_url ? <img src={selected.thumbnail_url} alt={selected.title} className="w-full max-h-[65vh] object-contain rounded-md"/> : null}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default HomepageProjects;
