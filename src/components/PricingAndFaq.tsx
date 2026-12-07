import { useState } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FAQ_ITEMS, PRICING_TIERS } from '../data/botData';

interface PricingAndFaqProps {
  onSelectTier: (tier: 'core' | 'studio') => void;
}

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function PricingAndFaq({ onSelectTier }: PricingAndFaqProps) {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('annual');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <section id="pricing" className="bg-[#050505] border-b border-white/12">
      <div className="max-w-[1200px] mx-auto px-6 py-20 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: EASE_EXPO }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/12"
        >
          <div>
            <p className="text-xs font-medium text-neutral-400 mb-3">
              Simple Access
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white max-w-xl [text-wrap:balance]">
              Moderation stays free. Support development only if you want to.
            </h2>
          </div>

          <div
            role="group"
            aria-label="Billing interval"
            className="inline-flex items-center p-1 bg-[#111113] border border-white/15 self-start md:self-auto"
          >
            {(
              [
                { id: 'monthly', label: 'Monthly' },
                { id: 'annual', label: 'Annual (Save 20%)' },
              ] as const
            ).map((option) => {
              const active = billing === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setBilling(option.id)}
                  className={`relative px-4 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] ${
                    active ? 'text-black' : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="billingCycleTab"
                      transition={{ duration: 0.2, ease: EASE_EXPO }}
                      className="absolute inset-0 bg-white"
                    />
                  )}
                  <span className="relative z-10">{option.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {PRICING_TIERS.map((tier, idx) => {
            const isStudio = tier.id === 'studio';
            const price = billing === 'annual' ? tier.annualPrice : tier.monthlyPrice;

            return (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE_EXPO }}
                className={`p-8 flex flex-col justify-between border transition-colors duration-200 ${
                  isStudio
                    ? 'bg-white text-black border-white'
                    : 'bg-[#0A0A0C] text-white border-white/15 hover:border-white/40'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-2xl font-bold">{tier.name}</h3>
                    <span
                      className={`text-xs font-medium ${
                        isStudio ? 'text-neutral-700' : 'text-neutral-400'
                      }`}
                    >
                      {tier.unit}
                    </span>
                  </div>

                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isStudio ? 'text-neutral-700' : 'text-neutral-300'
                    }`}
                  >
                    {tier.tagline}
                  </p>

                  <div className="mt-8 pb-6 border-b border-current/15 flex items-baseline gap-2">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={`${tier.id}-${billing}`}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.16, ease: EASE_EXPO }}
                        className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-bold tabular-nums tracking-tight inline-block"
                      >
                        {price}
                      </motion.span>
                    </AnimatePresence>
                    {tier.id === 'studio' && (
                      <span
                        className={`text-xs ${
                          isStudio ? 'text-neutral-600' : 'text-neutral-400'
                        }`}
                      >
                        {billing === 'annual' ? 'billed annually ($48/yr)' : 'billed monthly'}
                      </span>
                    )}
                  </div>

                  <ul className="mt-6 space-y-3">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3 text-sm">
                        <Check
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            isStudio ? 'text-black' : 'text-white'
                          }`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  onClick={() => onSelectTier(tier.id)}
                  className={`mt-8 w-full py-3 px-5 text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px] ${
                    isStudio
                      ? 'bg-black text-white hover:bg-neutral-800'
                      : 'bg-white text-black hover:bg-neutral-200'
                  }`}
                >
                  {tier.ctaLabel}
                </motion.button>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: EASE_EXPO }}
          className="mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10"
        >
          <div className="lg:col-span-4">
            <p className="text-xs font-medium text-neutral-400 mb-3">
              Common Questions
            </p>
            <h3 className="text-2xl font-bold text-white [text-wrap:balance]">
              Launch status, commands, and permissions.
            </h3>
          </div>

          <div className="lg:col-span-8 border-t border-white/15 divide-y divide-white/15">
            {FAQ_ITEMS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <span className="text-base font-medium text-white group-hover:text-neutral-300 transition-colors">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-neutral-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-white' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.16, ease: EASE_EXPO }}
                      >
                        <p className="pb-5 text-sm text-neutral-300 leading-relaxed max-w-[65ch]">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
