import { ArrowUpRight, SlidersHorizontal } from 'lucide-react';
import { motion } from 'motion/react';
import { BotIdentity, HERO_STATS } from '../data/botData';
import { AnimatedNumber } from './AnimatedNumber';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  botIdentity: BotIdentity;
  onOpenInvite: () => void;
  onOpenCustomize: () => void;
}

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Hero({ botIdentity, onOpenInvite, onOpenCustomize }: HeroProps) {
  return (
    <section id="top" className="border-b border-white/12 bg-[#050505] overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 pt-12 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Value proposition and primary CTA */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: EASE_EXPO }}
                className="flex flex-wrap items-center gap-2 text-xs font-medium text-neutral-400 mb-6"
              >
                <span className="text-white">{botIdentity.name}</span>
                <span aria-hidden="true">·</span>
                <span>Slash Native</span>
                <span aria-hidden="true">·</span>
                <span>Zero Paywalled Security</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.05, ease: EASE_EXPO }}
                className="font-bold tracking-tight text-white leading-[1.05] max-w-xl [text-wrap:balance]"
                style={{ fontSize: 'clamp(2.35rem, 4.4vw, 3.85rem)' }}
              >
                Command your Discord server in pure precision.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.12, ease: EASE_EXPO }}
                className="mt-6 text-base sm:text-lg text-neutral-300 leading-relaxed max-w-[56ch]"
              >
                {botIdentity.tagline}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.18, ease: EASE_EXPO }}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  onClick={onOpenInvite}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-white text-black hover:bg-neutral-200 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white min-h-[44px]"
                >
                  <span>Add {botIdentity.name} to Discord</span>
                  <ArrowUpRight className="w-4 h-4" />
                </motion.button>

                <motion.a
                  href="#commands"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  className="inline-flex items-center px-5 py-3 text-sm font-medium text-white border border-white/25 hover:border-white hover:bg-white/5 transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Try Live Commands
                </motion.a>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.25 }}
              className="mt-10 pt-6 border-t border-white/12 flex flex-wrap items-center justify-between gap-4 text-xs text-neutral-400"
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span>Least-privilege OAuth2</span>
                <span aria-hidden="true">·</span>
                <span>Created by yasu</span>
                <span aria-hidden="true">·</span>
                <span>Fresh launch</span>
              </div>

              <button
                type="button"
                onClick={onOpenCustomize}
                className="inline-flex items-center gap-1.5 text-neutral-200 hover:text-white underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Customize bot branding</span>
              </button>
            </motion.div>
          </div>

          {/* Right column: Monochrome architectural focal artwork with corner crosshair framing */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE_EXPO }}
            className="lg:col-span-6 relative group"
          >
            <div className="h-full min-h-[280px] lg:min-h-[460px] border border-white/20 group-hover:border-white/50 transition-colors duration-300 bg-[#0C0C0E] overflow-hidden relative">
              <ResilientImage
                src="/src/assets/images/hero_monolith_abstract_1796685087326.jpg"
                alt="Minimalist black and white geometric obsidian monolith with crisp white rim lighting"
                fallbackTitle={`${botIdentity.name} Core Architecture`}
                className="w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />
              {/* Crisp architectural corner brackets */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 left-3 w-3 h-3 border-t border-l border-white/60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 right-3 w-3 h-3 border-t border-r border-white/60 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:translate-y-0.5"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 left-3 w-3 h-3 border-b border-l border-white/60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 right-3 w-3 h-3 border-b border-r border-white/60 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </div>
          </motion.div>
        </div>

        {/* Full-width 4-column proof strip directly below the split */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: EASE_EXPO }}
          className="mt-12 grid grid-cols-2 lg:grid-cols-4 border border-white/15 divide-y lg:divide-y-0 lg:divide-x divide-white/15 bg-[#0A0A0C]"
        >
          {HERO_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`p-6 transition-colors duration-200 hover:bg-white/[0.03] ${
                idx % 2 === 1 ? 'border-l border-white/15 lg:border-l-0' : ''
              }`}
            >
              <div className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold text-white tracking-tight">
                <AnimatedNumber
                  value={stat.value}
                  suffix={stat.suffix}
                  decimals={stat.decimals ?? 0}
                />
              </div>
              <div className="mt-1.5 text-xs sm:text-sm text-neutral-400">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
