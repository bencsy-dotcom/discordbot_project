import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BotIdentity } from '../data/botData';

interface InviteModalProps {
  isOpen: boolean;
  initialTier: 'core' | 'studio';
  botIdentity: BotIdentity;
  onClose: () => void;
}

type PermissionPreset = 'moderator' | 'logging' | 'minimal';

const PRESET_PERMISSIONS: Record<
  PermissionPreset,
  { label: string; scopeBitmask: string; description: string }
> = {
  moderator: {
    label: 'Recommended Moderator',
    scopeBitmask: '1099511627775',
    description: 'Moderate Members (/timeout), Kick Members (/kick), Manage Messages (/antispam), and Send Messages (/set_logs).',
  },
  logging: {
    label: 'Moderation & Logs Only',
    scopeBitmask: '274877917184',
    description: 'Moderate Members, Kick Members, and Embed Links in your configured /set_logs channel.',
  },
  minimal: {
    label: 'Slash Commands Only',
    scopeBitmask: '2147485696',
    description: 'Application Commands and Send Messages only for basic testing.',
  },
};

const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function InviteModal({ isOpen, initialTier, botIdentity, onClose }: InviteModalProps) {
  const [tier, setTier] = useState<'core' | 'studio'>(initialTier);
  const [preset, setPreset] = useState<PermissionPreset>('moderator');
  const [serverName, setServerName] = useState('');
  const [modules, setModules] = useState({
    moderation: true,
    antispam: true,
    logs: true,
  });
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setTier(initialTier);
    setSubmitted(false);
  }, [initialTier, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const inviteUrl = useMemo(() => {
    const bitmask = PRESET_PERMISSIONS[preset].scopeBitmask;
    const enabled = Object.entries(modules)
      .filter(([, v]) => v)
      .map(([k]) => k)
      .join(',');
    const guildParam = serverName.trim()
      ? `&guild_hint=${encodeURIComponent(serverName.trim())}`
      : '';
    const clientId = botIdentity.clientId.trim() || '12849031204912';
    return `https://discord.com/oauth2/authorize?client_id=${encodeURIComponent(clientId)}&permissions=${bitmask}&scope=bot%20applications.commands&tier=${tier}&modules=${enabled || 'core'}${guildParam}`;
  }, [preset, modules, tier, serverName, botIdentity.clientId]);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(inviteUrl);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 1800);
    } catch {
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 1800);
    }
  };

  const handleGenerateInvite = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="invite-modal-title"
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
            className="w-full max-w-xl bg-[#0A0A0C] border border-white/25 text-white p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/12">
              <div>
                <p className="text-xs text-neutral-400">Discord OAuth2 Setup</p>
                <h2 id="invite-modal-title" className="text-2xl font-bold text-white mt-1">
                  Add {botIdentity.name} to your server
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close invite dialog"
                onClick={onClose}
                className="w-10 h-10 inline-flex items-center justify-center border border-white/20 text-white hover:bg-white hover:text-black transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleGenerateInvite} className="mt-6 space-y-6">
              <div>
                <span className="block text-xs font-medium text-neutral-400 mb-2">
                  Selected plan
                </span>
                <div className="grid grid-cols-2 border border-white/18 bg-[#050505] p-1 gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      setTier('core');
                      setSubmitted(false);
                    }}
                    className={`py-2 px-3 text-xs font-semibold transition-colors cursor-pointer ${
                      tier === 'core' ? 'bg-white text-black' : 'text-neutral-300 hover:text-white'
                    }`}
                  >
                    Core (Free)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTier('studio');
                      setSubmitted(false);
                    }}
                    className={`py-2 px-3 text-xs font-semibold transition-colors cursor-pointer ${
                      tier === 'studio' ? 'bg-white text-black' : 'text-neutral-300 hover:text-white'
                    }`}
                  >
                    Supporter ($4–$5/mo)
                  </button>
                </div>
              </div>

              <label className="block">
                <span className="block text-xs font-medium text-neutral-400 mb-2">
                  Server name (optional)
                </span>
                <input
                  type="text"
                  value={serverName}
                  onChange={(e) => {
                    setServerName(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="e.g. My Community Server"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#050505] border border-white/18 text-white placeholder:text-neutral-600 focus:outline-none focus:border-white transition-colors"
                />
              </label>

              <div>
                <span className="block text-xs font-medium text-neutral-400 mb-2">
                  Permission scope preset
                </span>
                <div className="space-y-2">
                  {(Object.keys(PRESET_PERMISSIONS) as PermissionPreset[]).map((key) => {
                    const item = PRESET_PERMISSIONS[key];
                    const active = preset === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => {
                          setPreset(key);
                          setSubmitted(false);
                        }}
                        className={`w-full text-left p-3.5 border transition-colors cursor-pointer ${
                          active
                            ? 'border-white bg-white/10 text-white'
                            : 'border-white/12 bg-[#050505] text-neutral-300 hover:border-white/35'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold">{item.label}</span>
                          <span className="font-[family-name:var(--font-mono)] text-xs text-neutral-400">
                            bitmask {item.scopeBitmask}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-neutral-400">{item.description}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="block text-xs font-medium text-neutral-400 mb-2">
                  Commands to enable on join
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { key: 'moderation' as const, label: '/timeout & /kick' },
                    { key: 'antispam' as const, label: '/antispam' },
                    { key: 'logs' as const, label: '/set_logs' },
                  ].map((mod) => {
                    const enabled = modules[mod.key];
                    return (
                      <button
                        key={mod.key}
                        type="button"
                        onClick={() => {
                          setModules((prev) => ({ ...prev, [mod.key]: !prev[mod.key] }));
                          setSubmitted(false);
                        }}
                        className={`py-2.5 px-3 text-xs font-medium border transition-colors cursor-pointer flex items-center justify-center gap-1.5 ${
                          enabled
                            ? 'border-white bg-white text-black'
                            : 'border-white/15 bg-[#050505] text-neutral-300'
                        }`}
                      >
                        {enabled && <Check className="w-3.5 h-3.5" />}
                        <span>{mod.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="border border-white/15 bg-[#050505] p-4 space-y-2">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs text-neutral-400">Scoped OAuth2 authorize URL</span>
                  <button
                    type="button"
                    onClick={handleCopyUrl}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-white hover:underline cursor-pointer"
                  >
                    {copiedUrl ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied link</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy link</span>
                      </>
                    )}
                  </button>
                </div>
                <code className="block font-[family-name:var(--font-mono)] text-xs text-neutral-300 break-all">
                  {inviteUrl}
                </code>
              </div>

              {submitted ? (
                <div className="border border-white bg-white text-black p-4 text-sm flex items-center justify-between gap-4">
                  <div>
                    <div className="font-semibold">
                      Invite link prepared for {serverName.trim() || 'your server'}
                    </div>
                    <div className="text-xs text-neutral-700 mt-0.5">
                      Copy the scoped OAuth2 URL above to authorize {botIdentity.name} in Discord.
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 text-xs font-semibold bg-black text-white hover:bg-neutral-800 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-2.5 text-sm font-medium border border-white/25 text-white hover:border-white transition-colors cursor-pointer min-h-[44px]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold bg-white text-black hover:bg-neutral-200 transition-colors cursor-pointer min-h-[44px]"
                  >
                    <span>Generate Invite</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
