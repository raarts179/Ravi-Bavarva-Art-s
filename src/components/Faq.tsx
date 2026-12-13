import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { OrnamentDivider } from './ui/BrandMarks';

const easeOutLuxury = [0.22, 1, 0.36, 1] as const;

export const Faq: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(SITE_CONFIG.faq.items[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-[#0B0B0C] py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="studio-spotlight pointer-events-none absolute inset-x-0 top-0 h-72"
      />

      <div className="relative mx-auto max-w-[860px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: easeOutLuxury }}
          className="text-center"
        >
          <h2 className="font-serif text-4xl font-normal tracking-wide text-white sm:text-[46px]">
            {SITE_CONFIG.faq.heading}
          </h2>
          <OrnamentDivider align="center" className="my-4" />
          <p className="mx-auto max-w-[52ch] text-[15px] leading-relaxed text-white/60 sm:text-[16px]">
            {SITE_CONFIG.faq.subtitle}
          </p>
        </motion.div>

        <div className="mt-12 divide-y divide-white/[0.12] border-y border-white/[0.12]">
          {SITE_CONFIG.faq.items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-trigger-${item.id}`;

            return (
              <div key={item.id} className="py-1">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="group flex min-h-[56px] w-full items-center justify-between gap-6 py-4 text-left transition-colors"
                  >
                    <span
                      className={`font-serif text-[21px] font-normal leading-snug tracking-wide transition-colors sm:text-[23px] ${
                        isOpen
                          ? 'text-[#CFC6B8]'
                          : 'text-white group-hover:text-white/85'
                      }`}
                    >
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                        isOpen
                          ? 'border-[#CFC6B8]/60 bg-white/[0.06] text-[#CFC6B8]'
                          : 'border-white/20 text-white/70 group-hover:border-white/45 group-hover:text-white'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" strokeWidth={1.5} />
                      ) : (
                        <Plus className="h-4 w-4" strokeWidth={1.5} />
                      )}
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: easeOutLuxury }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[66ch] pb-5 pr-12 text-[15px] leading-[1.75] text-white/70">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      {/* Hairline section divider */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-px bg-white/[0.14]"
      />
    </section>
  );
};
