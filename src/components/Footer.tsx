import { useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { BotIdentity } from '../data/botData';

interface FooterProps {
  botIdentity: BotIdentity;
  onOpenCustomize: () => void;
}

export function Footer({ botIdentity, onOpenCustomize }: FooterProps) {
  const [copiedSupport, setCopiedSupport] = useState(false);
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);

  const handleCopySupport = async () => {
    try {
      await navigator.clipboard.writeText(botIdentity.supportInvite);
      setCopiedSupport(true);
      setTimeout(() => setCopiedSupport(false), 1800);
    } catch {
      setCopiedSupport(true);
      setTimeout(() => setCopiedSupport(false), 1800);
    }
  };

  return (
    <footer className="bg-[#050505] text-neutral-400">
      <div className="max-w-[1200px] mx-auto px-6 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <a
            href="#top"
            className="font-[family-name:var(--font-display)] text-lg font-bold text-white"
          >
            {botIdentity.name}
          </a>
          <p className="mt-2 text-xs text-neutral-500">
            Created by yasu · Monochrome Discord moderation & audit logging.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs">
          <a href="#commands" className="hover:text-white transition-colors whitespace-nowrap">
            Commands
          </a>
          <a href="#capabilities" className="hover:text-white transition-colors whitespace-nowrap">
            Capabilities
          </a>
          <a href="#creator-note" className="hover:text-white transition-colors whitespace-nowrap">
            From yasu
          </a>
          <a href="#pricing" className="hover:text-white transition-colors whitespace-nowrap">
            Pricing
          </a>
          <button
            type="button"
            onClick={onOpenCustomize}
            className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
          >
            Customize Bot
          </button>
          <button
            type="button"
            onClick={() => setLegalDoc('privacy')}
            className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
          >
            Privacy
          </button>
          <button
            type="button"
            onClick={() => setLegalDoc('terms')}
            className="hover:text-white transition-colors whitespace-nowrap cursor-pointer"
          >
            Terms
          </button>
          <button
            type="button"
            onClick={handleCopySupport}
            className="inline-flex items-center gap-1.5 text-white border border-white/20 px-3 py-1.5 hover:border-white transition-colors cursor-pointer whitespace-nowrap"
          >
            {copiedSupport ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>{botIdentity.supportInvite} copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Support Server</span>
              </>
            )}
          </button>
        </div>
      </div>

      {legalDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80"
          onClick={() => setLegalDoc(null)}
        >
          <div
            className="w-full max-w-lg bg-[#0A0A0C] border border-white/25 text-white p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/12">
              <h3 id="legal-modal-title" className="text-lg font-bold">
                {legalDoc === 'privacy' ? 'Privacy & Data Retention' : 'Terms of Service'}
              </h3>
              <button
                type="button"
                aria-label="Close legal notice"
                onClick={() => setLegalDoc(null)}
                className="w-9 h-9 inline-flex items-center justify-center border border-white/20 hover:bg-white hover:text-black transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="mt-4 text-sm text-neutral-300 leading-relaxed space-y-3">
              {legalDoc === 'privacy' ? (
                <>
                  <p>
                    {botIdentity.name} only checks messages transiently when{' '}
                    <code className="font-[family-name:var(--font-mono)] text-white">
                      /antispam
                    </code>{' '}
                    is enabled and dispatches moderation embeds directly to the channel you
                    configure with{' '}
                    <code className="font-[family-name:var(--font-mono)] text-white">
                      /set_logs
                    </code>
                    .
                  </p>
                  <p>
                    No message history is sold, shared, or stored outside your server’s
                    configured log channel.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    By inviting {botIdentity.name} to a Discord server, server administrators
                    confirm they hold authority to configure moderation rules and audit
                    logging.
                  </p>
                  <p>
                    {botIdentity.name} must be used in compliance with Discord’s Terms of
                    Service and Community Guidelines.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
