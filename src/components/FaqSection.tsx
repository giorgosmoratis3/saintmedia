import { useLanguage } from "@/contexts/language-context";

const FaqSection = () => {
  const { t, language } = useLanguage();

  return (
    <section className="py-10 min-[701px]:py-[54px] text-white" key={language} aria-labelledby="faq-heading">
      <div className="mx-auto w-[calc(100%_-_32px)] min-[701px]:w-[calc(100%_-_48px)] max-w-[760px]">
        <h2 id="faq-heading" className="mb-7 min-[701px]:mb-[42px] text-center text-[34px] min-[701px]:text-[40px] font-bold leading-[1.15] tracking-normal">
          {t.faq.title}
        </h2>
        {t.faq.items.map((item, idx) => (
          <details key={idx} className="group border-b border-white/20">
            <summary className="flex min-h-[50px] cursor-pointer list-none items-center justify-between gap-4 min-[701px]:gap-6 px-2 min-[701px]:px-2.5 py-[17px] text-[15px] min-[701px]:text-base font-bold leading-[1.35] hover:bg-white/5 hover:underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white [&::-webkit-details-marker]:hidden">
              <span>{item.q}</span>
              <span aria-hidden="true" className="w-3 shrink-0 text-center font-light text-[21px] leading-none">
                <span className="group-open:hidden">+</span>
                <span className="hidden group-open:inline">−</span>
              </span>
            </summary>
            <div className="px-2 min-[701px]:px-2.5 pb-[18px] text-sm font-normal leading-[1.65] text-white/70 whitespace-pre-line">
              {item.a}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
};

export default FaqSection;
