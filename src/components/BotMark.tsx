interface BotMarkProps {
  name: string;
  size?: 'sm' | 'md';
}

export function BotMark({ name, size = 'md' }: BotMarkProps) {
  const initial = (name.trim()[0] || 'B').toUpperCase();
  const dimensions = size === 'sm' ? 'w-8 h-8 text-sm' : 'w-10 h-10 text-base';

  return (
    <div
      aria-hidden="true"
      className={`${dimensions} bg-white text-black flex items-center justify-center font-[family-name:var(--font-display)] font-bold shrink-0 relative border border-white`}
    >
      <span>{initial}</span>
    </div>
  );
}
