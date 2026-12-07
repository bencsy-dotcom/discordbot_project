export type CommandCategory = 'Moderation' | 'Audit';

export interface BotIdentity {
  name: string;
  clientId: string;
  supportInvite: string;
  tagline: string;
}

export const DEFAULT_BOT_IDENTITY: BotIdentity = {
  name: 'white eyes',
  clientId: '12849031204912',
  supportInvite: 'discord.gg/white-eyes',
  tagline:
    'A fresh, focused Discord moderation and logging bot built from scratch—giving your server clean /timeout, /kick, /antispam, and /set_logs control with zero clutter.',
};

export interface CommandParam {
  key: string;
  label: string;
  defaultValue: string;
  placeholder: string;
}

export interface BotCommand {
  id: string;
  name: string;
  category: CommandCategory;
  summary: string;
  permission: string;
  cooldown: string;
  params: CommandParam[];
  hasSilentOption?: boolean;
  buildResponse: (
    values: Record<string, string>,
    silent: boolean
  ) => {
    embedTitle: string;
    embedBody: string;
    fields: Array<{ name: string; value: string }>;
    footerNote: string;
  };
}

export const HERO_STATS: Array<{
  value: number;
  suffix: string;
  decimals?: number;
  label: string;
}> = [
  { value: 0, suffix: '', label: 'Active servers (Fresh launch)' },
  { value: 0, suffix: '', label: 'Moderation actions logged' },
  { value: 0, suffix: '', label: 'Spam incidents missed' },
  { value: 0, suffix: '', label: 'Paywalled commands' },
];

export const BOT_COMMANDS: BotCommand[] = [
  {
    id: 'timeout',
    name: '/timeout',
    category: 'Moderation',
    summary: 'Temporarily mute a member from chat and voice channels while recording the action in your log channel.',
    permission: 'Moderate Members',
    cooldown: '2s per moderator',
    params: [
      { key: 'member', label: 'Target member', defaultValue: '@member', placeholder: '@username' },
      { key: 'duration', label: 'Duration', defaultValue: '30m', placeholder: '10m, 30m, 2h, 7d' },
      { key: 'reason', label: 'Reason', defaultValue: 'Cooling off period in #general', placeholder: 'Moderation reason' },
    ],
    hasSilentOption: true,
    buildResponse: (values, silent) => ({
      embedTitle: `Member Timed Out — ${values.member || '@member'}`,
      embedBody: `Communication restricted for ${values.duration || '30m'}. Direct notice ${
        silent ? 'suppressed per silent flag' : 'sent to the member'
      }.`,
      fields: [
        { name: 'Duration', value: values.duration || '30m' },
        { name: 'Action', value: 'Timeout' },
        { name: 'Reason', value: values.reason || 'Policy violation' },
      ],
      footerNote: silent ? 'Ephemeral reply · Sent to /set_logs channel' : 'Confirmed · Sent to /set_logs channel',
    }),
  },
  {
    id: 'kick',
    name: '/kick',
    category: 'Moderation',
    summary: 'Remove a member from the server immediately with an optional reason forwarded to your audit log.',
    permission: 'Kick Members',
    cooldown: '2s per moderator',
    params: [
      { key: 'member', label: 'Target member', defaultValue: '@member', placeholder: '@username' },
      { key: 'reason', label: 'Reason', defaultValue: 'Repeated rule violation', placeholder: 'Kick reason' },
    ],
    hasSilentOption: true,
    buildResponse: (values, silent) => ({
      embedTitle: `Member Kicked — ${values.member || '@member'}`,
      embedBody: `Removed from server. ${
        silent ? 'Response kept private to moderator.' : 'Moderation notice posted cleanly.'
      }`,
      fields: [
        { name: 'Target', value: values.member || '@member' },
        { name: 'Action', value: 'Server Kick' },
        { name: 'Reason', value: values.reason || 'Rule violation' },
      ],
      footerNote: silent ? 'Ephemeral reply · Recorded via /set_logs' : 'Logged · Recorded via /set_logs',
    }),
  },
  {
    id: 'antispam',
    name: '/antispam',
    category: 'Moderation',
    summary: 'Arm automated burst-message, duplicate-link, and mention-flood protection across all text channels.',
    permission: 'Manage Guild',
    cooldown: '5s per server',
    params: [
      { key: 'threshold', label: 'Message limit', defaultValue: '5 msgs / 6s', placeholder: 'e.g. 5 msgs / 6s' },
      { key: 'penalty', label: 'Auto action', defaultValue: 'delete + 10m timeout', placeholder: 'delete, timeout, kick' },
      { key: 'exempt', label: 'Exempt role', defaultValue: '@Moderator', placeholder: '@Role or None' },
    ],
    hasSilentOption: true,
    buildResponse: (values, silent) => ({
      embedTitle: 'Anti-Spam Protection Updated',
      embedBody: `Filter armed at "${values.threshold || '5 msgs / 6s'}". Offending bursts trigger "${
        values.penalty || 'delete + 10m timeout'
      }" automatically.`,
      fields: [
        { name: 'Threshold', value: values.threshold || '5 msgs / 6s' },
        { name: 'Penalty', value: values.penalty || 'delete + 10m timeout' },
        { name: 'Exempt', value: values.exempt || '@Moderator' },
      ],
      footerNote: silent ? 'Silent update · Active immediately' : 'Live across all channels · Logged via /set_logs',
    }),
  },
  {
    id: 'set_logs',
    name: '/set_logs',
    category: 'Audit',
    summary: 'Bind a dedicated channel to receive clean monochrome embeds for timeouts, kicks, and antispam triggers.',
    permission: 'Administrator',
    cooldown: '5s per server',
    params: [
      { key: 'channel', label: 'Log channel', defaultValue: '#mod-logs', placeholder: '#channel' },
      { key: 'events', label: 'Tracked events', defaultValue: 'timeout, kick, antispam', placeholder: 'all or specific events' },
    ],
    hasSilentOption: true,
    buildResponse: (values, silent) => ({
      embedTitle: `Audit Logs Bound — ${values.channel || '#mod-logs'}`,
      embedBody: `All ${values.events || 'moderation'} events will now dispatch clean monochrome audit embeds directly into ${
        values.channel || '#mod-logs'
      }.`,
      fields: [
        { name: 'Channel', value: values.channel || '#mod-logs' },
        { name: 'Scope', value: values.events || 'timeout, kick, antispam' },
        { name: 'Status', value: 'Ready for first event' },
      ],
      footerNote: silent ? 'Ephemeral confirmation · Logging enabled' : 'Channel verified · Logging enabled',
    }),
  },
];

export interface PricingTier {
  id: 'core' | 'studio';
  name: string;
  tagline: string;
  monthlyPrice: string;
  annualPrice: string;
  unit: string;
  ctaLabel: string;
  features: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'core',
    name: 'Core',
    tagline: 'Every moderation and logging command completely free for every server.',
    monthlyPrice: '$0',
    annualPrice: '$0',
    unit: 'Free forever · Unlimited members',
    ctaLabel: 'Add white eyes to Discord',
    features: [
      'Full access to /timeout, /kick, and /antispam',
      'Channel audit logging with /set_logs',
      'Zero member caps or locked safety tools',
      'Clean monochrome embeds with zero promo footers',
      'Direct support from yasu while the bot grows',
    ],
  },
  {
    id: 'studio',
    name: 'Supporter',
    tagline: 'Optional way to back hosting and development as white eyes grows.',
    monthlyPrice: '$5',
    annualPrice: '$4',
    unit: 'per server monthly (optional)',
    ctaLabel: 'Support white eyes',
    features: [
      'Everything in Core—nothing essential is paywalled',
      'Priority feature requests directly with yasu',
      'Extended audit log export history',
      'Custom monochrome bot status per server',
      'Early access to upcoming slash commands',
    ],
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Why are all the server stats at 0 right now?',
    answer:
      'white eyes is brand new. Instead of inventing fake server counts or inflated numbers, we show honest zeroes as we start building with our very first servers.',
  },
  {
    question: 'Which commands are included right now?',
    answer:
      'Right out of the gate, white eyes focuses on four reliable slash commands: /timeout, /kick, /antispam under Moderation, and /set_logs under Audit.',
  },
  {
    question: 'What permissions does white eyes need?',
    answer:
      'Only the permissions required for the commands you run—Moderate Members, Kick Members, Manage Messages for /antispam, and Send Messages in your /set_logs channel.',
  },
  {
    question: 'Will essential moderation commands ever be locked behind a paywall?',
    answer:
      'Never. Core moderation (/timeout, /kick, /antispam) and audit logging (/set_logs) will always remain free for every server.',
  },
];
