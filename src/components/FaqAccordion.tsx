import { useState } from 'react';
import type { FaqItem } from '@/data/types';

interface Props {
  faq: FaqItem[];
}

export default function FaqAccordion({ faq }: Props) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section aria-labelledby="faq-heading" className="mt-9">
      <h2 id="faq-heading" className="tit-l mb-3 !text-[29px]">
        Domande frequenti
      </h2>
      <div className="border-b border-neutral-300">
        {faq.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={i} className="border-t border-neutral-300">
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  id={`faq-button-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex min-h-12 w-full items-center justify-between gap-4 py-3 text-left text-[18px] font-bold leading-snug text-ink hover:underline"
                >
                  <span>{item.q}</span>
                  <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" className="shrink-0">
                    <path d={isOpen ? 'M2 9h14' : 'M9 2v14M2 9h14'} stroke="currentColor" strokeWidth="2" />
                  </svg>
                </button>
              </h3>
              {/* Le risposte chiuse restano nel codice della pagina, solo nascoste. */}
              <div
                id={`faq-panel-${i}`}
                role="region"
                aria-labelledby={`faq-button-${i}`}
                hidden={!isOpen}
                className="pb-4 pr-8 text-[17px] leading-relaxed text-neutral-800"
              >
                <p>{item.a}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
