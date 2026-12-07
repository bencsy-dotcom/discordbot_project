import { motion } from 'motion/react';

interface CommunitiesProofProps {
  botName: string;
}

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function CommunitiesProof({ botName }: CommunitiesProofProps) {
  return (
    <section id="creator-note" className="bg-white text-[#050505] border-b border-black/15">
      <div className="max-w-[1200px] mx-auto px-6 py-20 lg:py-28">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: EASE_EXPO }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start"
        >
          {/* Left column: Editorial Attribution */}
          <div className="lg:col-span-4 space-y-4">
            <p className="text-xs font-medium text-neutral-600">
              A Note From the Creator
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-black [text-wrap:balance]">
              Thank you for trusting {botName} from day zero.
            </h2>
            <div className="pt-4 border-t border-black/15 text-xs text-neutral-600 flex flex-wrap items-center gap-2">
              <span className="font-semibold text-black">yasu</span>
              <span aria-hidden="true">·</span>
              <span>Creator of {botName}</span>
            </div>
          </div>

          {/* Right column: Direct personal letter */}
          <div className="lg:col-span-8 border border-black/15 bg-[#FAFAFA] p-8 sm:p-12 space-y-6">
            <p className="text-base sm:text-lg text-neutral-900 leading-relaxed">
              Hey — I’m <strong className="font-semibold text-black">yasu</strong>, the person
              behind <strong className="font-semibold text-black">{botName}</strong>. Because
              this bot is brand new, you won’t see inflated server numbers or fake badges on
              this page. Every metric starts honestly at zero.
            </p>

            <p className="text-base text-neutral-800 leading-relaxed">
              Inviting a fresh bot into your Discord community takes real trust. You’re handing
              over moderation permissions to something still earning its reputation, and I don’t
              take that lightly for a second.
            </p>

            <p className="text-base text-neutral-800 leading-relaxed">
              That’s why I kept {botName} focused on the fundamentals first — clean{' '}
              <code className="font-[family-name:var(--font-mono)] text-sm text-black">/timeout</code>,{' '}
              <code className="font-[family-name:var(--font-mono)] text-sm text-black">/kick</code>,{' '}
              <code className="font-[family-name:var(--font-mono)] text-sm text-black">/antispam</code>, and{' '}
              <code className="font-[family-name:var(--font-mono)] text-sm text-black">/set_logs</code>{' '}
              that work reliably every time you run them. If you ever run into an issue or want
              a feature shaped around your server, I read every message directly.
            </p>

            <div className="pt-6 border-t border-black/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="font-[family-name:var(--font-display)] text-lg font-bold text-black">
                  — yasu
                </div>
                <div className="text-xs text-neutral-600 mt-0.5">
                  Thank you for being one of the first servers here.
                </div>
              </div>
              <span className="text-xs font-[family-name:var(--font-mono)] text-neutral-600">
                Built with care · Day 0
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
