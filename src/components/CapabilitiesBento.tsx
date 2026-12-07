import { useState } from 'react';
import { motion } from 'motion/react';
import { ResilientImage } from './ResilientImage';

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function CapabilitiesBento() {
  const [sensitivity, setSensitivity] = useState<'balanced' | 'strict'>('balanced');

  return (
    <section id="capabilities" className="border-b border-white/12 bg-[#050505]">
      <div className="max-w-[1200px] mx-auto px-6 py-20 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: EASE_EXPO }}
          className="max-w-2xl mb-12"
        >
          <p className="text-xs font-medium text-neutral-400 mb-3">
            Focused Architecture
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
            Built around what servers actually use every day.
          </h2>
        </motion.div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 01: Col-span-2 Clean Moderation Enforcement */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: EASE_EXPO }}
            className="group lg:col-span-2 border border-white/15 hover:border-white/45 transition-colors duration-200 bg-[#0A0A0C] grid grid-cols-1 md:grid-cols-12 overflow-hidden"
          >
            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-white">
                  01. Direct Moderation (/timeout & /kick)
                </h3>
                <p className="mt-3 text-sm sm:text-base text-neutral-300 leading-relaxed">
                  Handle disruptions cleanly without digging through nested menus. Issue timed
                  mutes or immediate kicks with clear reasons that automatically forward to your
                  audit channel.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/12 grid grid-cols-3 gap-4">
                <div>
                  <div className="text-lg font-bold text-white tabular-nums">0</div>
                  <div className="text-xs text-neutral-400 mt-0.5">Setup fees</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-white tabular-nums">0</div>
                  <div className="text-xs text-neutral-400 mt-0.5">Paywalled shields</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-white tabular-nums">100%</div>
                  <div className="text-xs text-neutral-400 mt-0.5">Slash native</div>
                </div>
              </div>
            </div>

            <div className="md:col-span-5 min-h-[220px] border-t md:border-t-0 md:border-l border-white/12 overflow-hidden">
              <ResilientImage
                src="/src/assets/images/capability_signal_grid_1796685087606.jpg"
                alt="Anodized black precision metal fins representing deterministic moderation filters"
                fallbackTitle="Moderation Enforcement"
                className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
            </div>
          </motion.article>

          {/* 02: Col-span-1 Anti-Spam Diagram */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06, ease: EASE_EXPO }}
            className="lg:col-span-1 border border-white/15 hover:border-white/45 transition-colors duration-200 bg-[#0A0A0C] p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-xl font-bold text-white">
                02. Anti-Spam Protection (/antispam)
              </h3>
              <p className="mt-3 text-sm text-neutral-300 leading-relaxed">
                Catch burst message floods and duplicate link spam automatically before they
                drown out active server conversations.
              </p>
            </div>

            <div className="mt-6 border border-white/12 bg-[#050505] p-4">
              <svg
                viewBox="0 0 280 120"
                className="w-full h-auto"
                role="img"
                aria-label="Anti-spam flow from incoming message burst through /antispam filter to delete and timeout plus /set_logs entry"
              >
                <rect x="8" y="42" width="70" height="36" fill="#0A0A0C" stroke="#FFFFFF" strokeWidth="1" />
                <text x="43" y="64" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  Burst
                </text>

                <line x1="78" y1="60" x2="104" y2="60" stroke="#737373" strokeWidth="1" />
                <line x1="104" y1="26" x2="104" y2="94" stroke="#737373" strokeWidth="1" />
                <line x1="104" y1="26" x2="132" y2="26" stroke="#737373" strokeWidth="1" />
                <line x1="104" y1="94" x2="132" y2="94" stroke="#737373" strokeWidth="1" />

                <rect x="132" y="10" width="138" height="32" fill="#FFFFFF" />
                <text x="201" y="30" textAnchor="middle" fill="#050505" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                  Delete + Timeout
                </text>

                <rect x="132" y="78" width="138" height="32" fill="#0A0A0C" stroke="#525252" strokeWidth="1" />
                <text x="201" y="98" textAnchor="middle" fill="#E5E5E5" fontSize="10" fontFamily="JetBrains Mono, monospace">
                  Log via /set_logs
                </text>
              </svg>
            </div>
          </motion.article>

          {/* 03: Col-span-1 Interactive Anti-Spam Preset Preview */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: EASE_EXPO }}
            className="lg:col-span-1 border border-white/15 hover:border-white/45 transition-colors duration-200 bg-[#0A0A0C] p-6 sm:p-8 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-xl font-bold text-white">
                03. Tunable Thresholds
              </h3>
              <p className="mt-3 text-sm text-neutral-300 leading-relaxed">
                Adjust how strict <code className="font-[family-name:var(--font-mono)] text-white">/antispam</code>{' '}
                behaves so fast-moving chats stay lively without letting floods slip through.
              </p>
            </div>

            <div className="mt-6 border border-white/12 bg-[#050505] p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-neutral-400">Filter mode</span>
                <div className="inline-flex border border-white/18 p-0.5 bg-[#0A0A0C]">
                  {(['balanced', 'strict'] as const).map((level) => {
                    const active = sensitivity === level;
                    return (
                      <button
                        key={level}
                        type="button"
                        onClick={() => setSensitivity(level)}
                        className={`relative px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 capitalize ${
                          active ? 'text-black' : 'text-neutral-300'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="gatePresetTab"
                            transition={{ duration: 0.18, ease: EASE_EXPO }}
                            className="absolute inset-0 bg-white"
                          />
                        )}
                        <span className="relative z-10">{level}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2 border-t border-white/10 space-y-2 text-xs font-[family-name:var(--font-mono)]">
                <div className="flex justify-between text-neutral-300">
                  <span>Burst trigger</span>
                  <span className="text-white tabular-nums">
                    {sensitivity === 'strict' ? '4 msgs / 5s' : '6 msgs / 6s'}
                  </span>
                </div>
                <div className="flex justify-between text-neutral-300">
                  <span>Auto timeout</span>
                  <span className="text-white tabular-nums">
                    {sensitivity === 'strict' ? '30m' : '10m'}
                  </span>
                </div>
              </div>
            </div>
          </motion.article>

          {/* 04: Col-span-2 Audit Logging (/set_logs) */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.12, ease: EASE_EXPO }}
            className="group lg:col-span-2 border border-white/15 hover:border-white/45 transition-colors duration-200 bg-[#0A0A0C] grid grid-cols-1 md:grid-cols-12 overflow-hidden"
          >
            <div className="md:col-span-5 min-h-[220px] border-b md:border-b-0 md:border-r border-white/12 overflow-hidden">
              <ResilientImage
                src="/src/assets/images/capability_vault_arch_1796685088952.jpg"
                alt="Monochrome brutalist architectural corridor with crisp diagonal light"
                fallbackTitle="Audit Channel Logging"
                className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
            </div>

            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-white">
                  04. Dedicated Audit Channel (/set_logs)
                </h3>
                <p className="mt-3 text-sm sm:text-base text-neutral-300 leading-relaxed">
                  Point <code className="font-[family-name:var(--font-mono)] text-white">/set_logs</code>{' '}
                  to any staff channel and get an instant, readable record of every timeout,
                  kick, and antispam event in one place.
                </p>
              </div>

              <div className="mt-6 border border-white/12 bg-[#050505] p-4 font-[family-name:var(--font-mono)] text-xs text-neutral-300 space-y-1.5">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-white">/set_logs channel:#mod-logs</span>
                  <span className="text-neutral-400 tabular-nums">0 events so far</span>
                </div>
                <div className="text-neutral-400 truncate">
                  status: armed · waiting for first moderation action
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
