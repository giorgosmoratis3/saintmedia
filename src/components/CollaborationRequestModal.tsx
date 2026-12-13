import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogClose } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { X } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";

interface CollaborationRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  serviceType?: string;
}

const CollaborationRequestModal = ({ isOpen, onClose, serviceType }: CollaborationRequestModalProps) => {
  const { t, language } = useLanguage();
  const el = language === "el";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const serviceOptions = [
    { value: "Κατασκευή Ιστοσελίδας", label: t.modal.serviceWebsite },
    { value: "Eshop με Shopify", label: "Shopify E-commerce" },
    { value: "AI Automation", label: "AI Automation" },
    { value: "AI Chatbots", label: "AI Chatbots" },
    { value: "Πρόγραμμα Συνεργατών", label: t.modal.serviceAffiliate },
    { value: "Κάτι άλλο", label: t.modal.serviceOther },
  ];

  useEffect(() => {
    if (isOpen) setSelectedService(serviceOptions.some(option => option.value === serviceType) ? serviceType! : "");
  }, [serviceType, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || name.length < 2) { toast.error(t.modal.errorName); return; }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) { toast.error(t.modal.errorEmail); return; }
    if (!selectedService) { toast.error(t.modal.errorService); return; }

    setIsSubmitting(true);
    try {
      const { error } = await supabase.from("collaboration_requests").insert({
        service_type: selectedService,
        name: name.trim(),
        email: email.trim() || null,
        phone: phone.trim() || null,
        message: message.trim() || null,
      });
      if (error) throw error;
      
      // Trigger push notification to admins (fire and forget)
      supabase.functions.invoke("send-push", {
        body: { name: name.trim(), service_type: selectedService },
      }).catch(console.error);
      
      toast.success(t.modal.successMsg);
      setName(""); setEmail(""); setPhone(""); setMessage(""); setSelectedService(""); onClose();
    } catch (error) {
      console.error("Error submitting request:", error);
      toast.error(t.modal.errorGeneral);
    } finally { setIsSubmitting(false); }
  };

  const fieldClass = "h-10 rounded-[4px] border-white/15 bg-[#101010] px-3 text-white placeholder:text-[#8a8a8a] focus-visible:ring-1 focus-visible:ring-[#e5e5e5] focus-visible:ring-offset-0 focus:border-[#737373]";

  return (
    <Dialog open={isOpen} onOpenChange={open => { if (!open) onClose(); }}>
      <DialogContent hideCloseButton className="w-[calc(100%-24px)] max-w-[500px] max-h-[90dvh] overflow-y-auto rounded-[8px] sm:rounded-[8px] border border-white/15 bg-[#0a0a0a] text-[#f5f5f5] p-4 sm:p-6 gap-4 shadow-2xl outline-none focus:outline-none">
        <DialogClose className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-md border border-white/10 text-[#a3a3a3] hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#e5e5e5]" aria-label={el ? "Κλείσιμο" : "Close"}><X size={16} /></DialogClose>
        <DialogHeader className="text-left pr-10">

          <DialogTitle className="text-xl font-medium tracking-tight text-[#f5f5f5]">{t.modal.title}</DialogTitle>
          <DialogDescription className="text-xs leading-relaxed text-[#a3a3a3]">{t.modal.subtitle}</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-3">
          <div className="grid gap-2">
            <Label htmlFor="service" className="text-xs font-medium text-[#e5e5e5] flex items-center gap-2">{t.modal.serviceLabel}</Label>
            <Select value={selectedService} onValueChange={setSelectedService}>
              <SelectTrigger id="service" className={fieldClass + " focus:ring-1 focus:ring-[#e5e5e5] focus:ring-offset-0 data-[placeholder]:text-[#a3a3a3]"}><SelectValue placeholder={t.modal.servicePlaceholder}/></SelectTrigger>
              <SelectContent className="z-[60] rounded-[4px] bg-[#151515] border-white/15 text-[#f5f5f5]">
                {serviceOptions.map(option => <SelectItem key={option.value} value={option.value} className="cursor-pointer rounded-[5px] py-2.5 text-xs text-[#f5f5f5] focus:bg-white/10 focus:text-white">{option.label}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="name" className="text-xs font-medium text-[#e5e5e5] flex items-center gap-2">{t.modal.nameLabel}</Label>
            <Input id="name" autoComplete="name" type="text" placeholder={t.modal.namePlaceholder} value={name} onChange={e => setName(e.target.value)} className={fieldClass} required/>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="grid gap-2 min-w-0">
              <Label htmlFor="email" className="text-xs font-medium text-[#e5e5e5] flex items-center gap-2">{t.modal.emailLabel}</Label>
              <Input id="email" autoComplete="email" type="email" placeholder={t.modal.emailPlaceholder} value={email} onChange={e => setEmail(e.target.value)} className={fieldClass} required/>
            </div>
            <div className="grid gap-2 min-w-0">
              <Label htmlFor="phone" className="text-xs font-medium text-[#e5e5e5] flex items-center gap-2">{t.modal.phoneLabel}</Label>
              <Input id="phone" autoComplete="tel" type="tel" placeholder={t.modal.phonePlaceholder} value={phone} onChange={e => setPhone(e.target.value)} className={fieldClass}/>
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="message" className="text-xs font-medium text-[#e5e5e5] flex items-center gap-2">{t.modal.messageLabel}</Label>
            <Textarea id="message" placeholder={t.modal.messagePlaceholder} value={message} onChange={e => setMessage(e.target.value)} className={fieldClass + " h-auto min-h-[76px] resize-y py-2.5"}/>
          </div>
          <Button type="submit" disabled={isSubmitting} className="mt-1 h-10 w-full rounded-[4px] border border-white bg-[#fafafa] text-[#0a0a0a] hover:bg-[#e5e5e5] focus-visible:ring-white focus-visible:ring-offset-0 text-sm font-medium">
            {isSubmitting ? t.modal.submitting : t.modal.submit}
          </Button>
          <p className="text-[11px] text-[#a3a3a3] text-center leading-relaxed">{t.modal.callbackNote}</p>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CollaborationRequestModal;
