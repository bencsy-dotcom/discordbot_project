import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { BotIdentity, DEFAULT_BOT_IDENTITY } from './data/botData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CommandSimulator } from './components/CommandSimulator';
import { CapabilitiesBento } from './components/CapabilitiesBento';
import { CommunitiesProof } from './components/CommunitiesProof';
import { PricingAndFaq } from './components/PricingAndFaq';
import { InviteModal } from './components/InviteModal';
import { CustomizeBotModal } from './components/CustomizeBotModal';
import { Footer } from './components/Footer';

const STORAGE_KEY = 'white_eyes_bot_identity_v2';

export default function App() {
  const [inviteOpen, setInviteOpen] = useState(false);
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState<'core' | 'studio'>('core');

  const [botIdentity, setBotIdentity] = useState<BotIdentity>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<BotIdentity>;
        return {
          name: parsed.name?.trim() || DEFAULT_BOT_IDENTITY.name,
          clientId: parsed.clientId?.trim() || DEFAULT_BOT_IDENTITY.clientId,
          supportInvite: parsed.supportInvite?.trim() || DEFAULT_BOT_IDENTITY.supportInvite,
          tagline: parsed.tagline?.trim() || DEFAULT_BOT_IDENTITY.tagline,
        };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_BOT_IDENTITY;
  });

  useEffect(() => {
    document.title = `${botIdentity.name} — Discord Bot`;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(botIdentity));
    } catch {
      // ignore storage errors
    }
  }, [botIdentity]);

  const handleOpenInvite = (tier: 'core' | 'studio' = 'core') => {
    setSelectedTier(tier);
    setInviteOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050505] text-[#F5F5F5]">
        <Navbar botName={botIdentity.name} onOpenInvite={() => handleOpenInvite('core')} />

        <main>
          <Hero
            botIdentity={botIdentity}
            onOpenInvite={() => handleOpenInvite('core')}
            onOpenCustomize={() => setCustomizeOpen(true)}
          />
          <CommandSimulator botName={botIdentity.name} />
          <CapabilitiesBento />
          <CommunitiesProof botName={botIdentity.name} />
          <PricingAndFaq onSelectTier={(tier) => handleOpenInvite(tier)} />
        </main>

        <Footer
          botIdentity={botIdentity}
          onOpenCustomize={() => setCustomizeOpen(true)}
        />

        <InviteModal
          isOpen={inviteOpen}
          initialTier={selectedTier}
          botIdentity={botIdentity}
          onClose={() => setInviteOpen(false)}
        />

        <CustomizeBotModal
          isOpen={customizeOpen}
          botIdentity={botIdentity}
          onSave={setBotIdentity}
          onClose={() => setCustomizeOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
