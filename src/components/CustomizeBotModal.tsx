import { useEffect, useState } from 'react';
import { RotateCcw, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BotIdentity, DEFAULT_BOT_IDENTITY } from '../data/botData';

interface CustomizeBotModalProps {
  isOpen: boolean;
  botIdentity: BotIdentity;
  onSave: (next: BotIdentity) => void;
  onClose: () => void;
}

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function CustomizeBotModal({
  isOpen,
  botIdentity,
  onSave,
  onClose,
}: CustomizeBotModalProps) {
  const [form, setForm] = useState<BotIdentity>(botIdentity);

  useEffect(() => {
    setForm(botIdentity);
  }, [botIdentity, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      name: form.name.trim() || DEFAULT_BOT_IDENTITY.name,
      clientId: form.clientId.trim() || DEFAULT_BOT_IDENTITY.clientId,
      supportInvite: form.supportInvite.trim() || DEFAULT_BOT_IDENTITY.supportInvite,
      tagline: form.tagline.trim() || DEFAULT_BOT_IDENTITY.tagline,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="customize-bot-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.2, ease: EASE_EXPO }}
            className="w-full max-w-lg bg-[#0A0A0C] border border-white/25 text-white p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/12">
              <div>
                <p className="text-xs text-neutral-400">Live Site Personalization</p>
                <h2 id="customize-bot-title" className="text-2xl font-bold text-white mt-1">
                  Brand this site for your bot
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close personalization dialog"
                onClick={onClose}
                className="w-10 h-10 inline-flex items-center justify-center border border-white/20 text-white hover:bg-white hover:text-black transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <label className="block">
                <span className="block text-xs font-medium text-neutral-400 mb-2">
                  Bot name
                </span>
                <input
                  type="text"
                  maxLength={32}
                  value={form.name}
                  onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                  placeholder="e.g. Onyx, Sentinel, Relay"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#050505] border border-white/18 text-white placeholder:text-neutral-600 focus:outline-none focus:border-white transition-colors"
                />
              </label>

              <label className="block">
                <span className="block text-xs font-medium text-neutral-400 mb-2">
                  Discord Application Client ID
                </span>
                <input
                  type="text"
                  value={form.clientId}
                  onChange={(e) => setForm((p) => ({ ...p, clientId: e.target.value }))}
                  placeholder="12849031204912"
                  className="w-full px-3.5 py-2.5 text-sm font-[family-name:var(--font-mono)] bg-[#050505] border border-white/18 text-white placeholder:text-neutral-600 focus:outline-none focus:border-white transition-colors"
                />
              </label>

              <label className="block">
                <span className="block text-xs font-medium text-neutral-400 mb-2">
                  Support server invite
                </span>
                <input
                  type="text"
                  value={form.supportInvite}
                  onChange={(e) => setForm((p) => ({ ...p, supportInvite: e.target.value }))}
                  placeholder="discord.gg/your-bot"
                  className="w-full px-3.5 py-2.5 text-sm font-[family-name:var(--font-mono)] bg-[#050505] border border-white/18 text-white placeholder:text-neutral-600 focus:outline-none focus:border-white transition-colors"
                />
              </label>

              <label className="block">
                <span className="block text-xs font-medium text-neutral-400 mb-2">
                  Hero summary
                </span>
                <textarea
                  rows={3}
                  maxLength={220}
                  value={form.tagline}
                  onChange={(e) => setForm((p) => ({ ...p, tagline: e.target.value }))}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#050505] border border-white/18 text-white placeholder:text-neutral-600 focus:outline-none focus:border-white transition-colors resize-none"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setForm(DEFAULT_BOT_IDENTITY)}
                  className="inline-flex items-center gap-1.5 text-xs text-neutral-400 hover:text-white transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset defaults</span>
                </button>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2.5 text-sm font-medium border border-white/25 text-white hover:border-white transition-colors cursor-pointer min-h-[42px]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 text-sm font-semibold bg-white text-black hover:bg-neutral-200 transition-colors cursor-pointer min-h-[42px]"
                  >
                    Apply Branding
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
