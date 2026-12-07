import { useMemo, useState } from 'react';
import { Check, Copy, Play, RotateCcw } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BOT_COMMANDS, CommandCategory } from '../data/botData';
import { BotMark } from './BotMark';

interface CommandSimulatorProps {
  botName: string;
}

const CATEGORIES: CommandCategory[] = ['Moderation', 'Audit'];
const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function CommandSimulator({ botName }: CommandSimulatorProps) {
  const [activeCategory, setActiveCategory] = useState<CommandCategory>('Moderation');
  const filteredCommands = useMemo(
    () => BOT_COMMANDS.filter((cmd) => cmd.category === activeCategory),
    [activeCategory]
  );

  const [selectedId, setSelectedId] = useState<string>(BOT_COMMANDS[0].id);
  const selectedCommand = useMemo(
    () => BOT_COMMANDS.find((cmd) => cmd.id === selectedId) ?? filteredCommands[0] ?? BOT_COMMANDS[0],
    [selectedId, filteredCommands]
  );

  const [paramValues, setParamValues] = useState<Record<string, Record<string, string>>>({});
  const [silentFlag, setSilentFlag] = useState<boolean>(false);
  const [runCount, setRunCount] = useState<number>(1);
  const [copied, setCopied] = useState<boolean>(false);

  const currentValues = useMemo(() => {
    const saved = paramValues[selectedCommand.id] ?? {};
    const merged: Record<string, string> = {};
    for (const p of selectedCommand.params) {
      merged[p.key] = saved[p.key] !== undefined ? saved[p.key] : p.defaultValue;
    }
    return merged;
  }, [paramValues, selectedCommand]);

  const handleCategoryChange = (category: CommandCategory) => {
    setActiveCategory(category);
    const firstInCat = BOT_COMMANDS.find((c) => c.category === category);
    if (firstInCat) {
      setSelectedId(firstInCat.id);
    }
  };

  const handleParamChange = (key: string, value: string) => {
    setParamValues((prev) => ({
      ...prev,
      [selectedCommand.id]: {
        ...(prev[selectedCommand.id] ?? {}),
        [key]: value,
      },
    }));
  };

  const handleReset = () => {
    setParamValues((prev) => {
      const next = { ...prev };
      delete next[selectedCommand.id];
      return next;
    });
    setSilentFlag(false);
    setRunCount((c) => c + 1);
  };

  const formattedCommandLine = useMemo(() => {
    const parts = selectedCommand.params.map(
      (p) => `${p.key}:${currentValues[p.key] || p.defaultValue}`
    );
    if (selectedCommand.hasSilentOption && silentFlag) {
      parts.push('silent:true');
    }
    return `${selectedCommand.name} ${parts.join(' ')}`;
  }, [selectedCommand, currentValues, silentFlag]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedCommandLine);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const preview = useMemo(
    () => selectedCommand.buildResponse(currentValues, silentFlag),
    [selectedCommand, currentValues, silentFlag]
  );

  return (
    <section id="commands" className="border-b border-white/12 bg-[#050505]">
      <div className="max-w-[1200px] mx-auto px-6 py-20 lg:py-24">
        {/* Section Header + Animated Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: EASE_EXPO }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/12"
        >
          <div>
            <p className="text-xs font-medium text-neutral-400 mb-3">
              Interactive Command Workbench
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white max-w-xl [text-wrap:balance]">
              Test slash commands before inviting {botName}.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Command categories"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#111113] border border-white/15 self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(category)}
                  className={`relative px-4 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] ${
                    active ? 'text-black' : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="commandCategoryTab"
                      transition={{ duration: 0.2, ease: EASE_EXPO }}
                      className="absolute inset-0 bg-white"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Workbench Split */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, delay: 0.05, ease: EASE_EXPO }}
          className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Left Column: Command Selector & Parameter Editor */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-white/15 bg-[#0A0A0C] divide-y divide-white/12">
              {filteredCommands.map((cmd) => {
                const isSelected = cmd.id === selectedCommand.id;
                return (
                  <button
                    key={cmd.id}
                    type="button"
                    onClick={() => setSelectedId(cmd.id)}
                    className={`w-full text-left p-5 transition-colors duration-150 cursor-pointer ${
                      isSelected
                        ? 'bg-white text-black'
                        : 'bg-transparent text-white hover:bg-white/[0.04]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-[family-name:var(--font-mono)] text-sm font-medium">
                        {cmd.name}
                      </span>
                      <span
                        className={`text-xs ${
                          isSelected ? 'text-neutral-700' : 'text-neutral-400'
                        }`}
                      >
                        {cmd.permission}
                      </span>
                    </div>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        isSelected ? 'text-neutral-800' : 'text-neutral-400'
                      }`}
                    >
                      {cmd.summary}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Parameter Inputs */}
            <div className="border border-white/15 bg-[#0A0A0C] p-6 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-sm font-semibold text-white">Parameters</h3>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-xs text-neutral-400 hover:text-white transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset defaults</span>
                </button>
              </div>

              <div className="space-y-3">
                {selectedCommand.params.map((param) => (
                  <label key={param.key} className="block">
                    <span className="block text-xs text-neutral-400 mb-1.5">
                      {param.label}
                    </span>
                    <input
                      type="text"
                      value={currentValues[param.key] ?? ''}
                      placeholder={param.placeholder}
                      onChange={(e) => handleParamChange(param.key, e.target.value)}
                      className="w-full px-3 py-2 text-sm font-[family-name:var(--font-mono)] bg-[#050505] border border-white/18 text-white placeholder:text-neutral-600 focus:outline-none focus:border-white transition-colors"
                    />
                  </label>
                ))}
              </div>

              {selectedCommand.hasSilentOption && (
                <label className="flex items-center justify-between pt-2 border-t border-white/10 cursor-pointer">
                  <span className="text-xs text-neutral-300">
                    Ephemeral silent reply
                  </span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={silentFlag}
                    onClick={() => setSilentFlag((v) => !v)}
                    className={`w-11 h-6 p-0.5 transition-colors duration-150 border cursor-pointer ${
                      silentFlag
                        ? 'bg-white border-white'
                        : 'bg-[#050505] border-white/30'
                    }`}
                  >
                    <span
                      className={`block w-4 h-4 transition-transform duration-150 ${
                        silentFlag
                          ? 'translate-x-5 bg-black'
                          : 'translate-x-0 bg-white'
                      }`}
                    />
                  </button>
                </label>
              )}

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setRunCount((c) => c + 1)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-white text-black hover:bg-neutral-200 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Simulate Command</span>
                </motion.button>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium border border-white/25 text-white hover:border-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Syntax</span>
                    </>
                  )}
                </motion.button>
              </div>
            </div>
          </div>

          {/* Right Column: Live Discord Channel Preview */}
          <div className="lg:col-span-7 border border-white/20 bg-[#0A0A0C]">
            <div className="px-6 py-4 border-b border-white/12 flex items-center justify-between gap-4 bg-[#101013]">
              <div className="flex items-center gap-2 text-xs text-neutral-300 font-[family-name:var(--font-mono)] truncate">
                <span>#mod-console</span>
                <span aria-hidden="true">·</span>
                <span className="text-neutral-400">Cooldown: {selectedCommand.cooldown}</span>
              </div>
              <span className="text-xs text-neutral-400 tabular-nums whitespace-nowrap shrink-0">
                Preview #{runCount}
              </span>
            </div>

            <div className="px-6 py-4 border-b border-white/10 bg-[#070709]">
              <div className="text-xs text-neutral-400 mb-1.5">Command input</div>
              <code className="block font-[family-name:var(--font-mono)] text-xs sm:text-sm text-white break-all">
                {formattedCommandLine}
              </code>
            </div>

            <div className="p-6 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${selectedCommand.id}-${runCount}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: EASE_EXPO }}
                  className="flex items-start gap-4"
                >
                  <BotMark name={botName} />

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="text-sm font-semibold text-white">{botName}</span>
                      <span className="text-neutral-400 font-[family-name:var(--font-mono)]">
                        APP
                      </span>
                      <span aria-hidden="true" className="text-neutral-600">
                        ·
                      </span>
                      <span className="text-neutral-400">Preview</span>
                    </div>

                    <div className="mt-3 border border-white/25 bg-[#111114] p-5 space-y-4">
                      <div>
                        <h4 className="text-base font-semibold text-white">
                          {preview.embedTitle}
                        </h4>
                        <p className="mt-1.5 text-sm text-neutral-300 leading-relaxed">
                          {preview.embedBody}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-white/10">
                        {preview.fields.map((field) => (
                          <div key={field.name}>
                            <div className="text-xs text-neutral-400">{field.name}</div>
                            <div className="mt-1 text-sm font-medium text-white font-[family-name:var(--font-mono)] break-words">
                              {field.value}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="pt-3 border-t border-white/10 text-xs text-neutral-400">
                        {preview.footerNote}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
