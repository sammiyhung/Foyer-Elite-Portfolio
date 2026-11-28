import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Copy, Download, RotateCcw, X } from 'lucide-react';
import type { PortfolioConfig } from '../types/portfolio';
import {
  DEFAULT_PORTFOLIO_CONFIG,
  PORTFOLIO_COLOR_PRESETS,
  PORTFOLIO_PERSONA_PRESETS,
} from '../config/portfolioConfig';

interface TemplateCustomizerDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  config: PortfolioConfig;
  onChangeConfig: (next: PortfolioConfig) => void;
  onResetConfig: () => void;
}

export const TemplateCustomizerDrawer: React.FC<TemplateCustomizerDrawerProps> = ({
  isOpen,
  onClose,
  config,
  onChangeConfig,
  onResetConfig,
}) => {
  const [activeTab, setActiveTab] = useState<'content' | 'theme' | 'json'>('content');
  const [copiedJson, setCopiedJson] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  const updateIdentity = (field: keyof PortfolioConfig['identity'], value: string) => {
    onChangeConfig({
      ...config,
      identity: {
        ...config.identity,
        [field]: value,
      },
    });
  };

  const updateHero = (field: keyof PortfolioConfig['hero'], value: string) => {
    onChangeConfig({
      ...config,
      hero: {
        ...config.hero,
        [field]: value,
      },
    });
  };

  const updateTheme = (patch: Partial<PortfolioConfig['theme']>) => {
    onChangeConfig({
      ...config,
      theme: {
        ...config.theme,
        ...patch,
      },
    });
  };

  const applyPersonaPreset = (presetId: string) => {
    const found = PORTFOLIO_PERSONA_PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    onChangeConfig({
      ...DEFAULT_PORTFOLIO_CONFIG,
      ...found.patch,
      theme: config.theme,
    });
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(config, null, 2));
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 2000);
    } catch {
      setCopiedJson(false);
    }
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'pocket-foyer-portfolio-config.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Pocket Foyer Live Template Customizer"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col border-l bg-white text-zinc-900 shadow-2xl"
            style={{ borderColor: 'rgba(20, 21, 23, 0.1)' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4">
              <div>
                <h2 className="font-serif-display text-lg font-semibold text-zinc-900">
                  Pocket Foyer Live Customizer
                </h2>
                <p className="text-xs text-zinc-500">
                  Test dynamic text, color, date, and JSON replacement
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close customizer"
                className="flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Segmented Mode Tabs */}
            <div className="border-b border-zinc-200 px-5 py-3">
              <div className="grid grid-cols-3 gap-1 rounded-xl bg-zinc-100 p-1">
                {(['content', 'theme', 'json'] as const).map((tab) => {
                  const active = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`min-h-[36px] cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition-colors ${
                        active
                          ? 'bg-white text-zinc-900 shadow-xs'
                          : 'text-zinc-600 hover:text-zinc-900'
                      }`}
                    >
                      {tab === 'json' ? 'JSON Config' : tab}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5">
              {activeTab === 'content' && (
                <div className="space-y-5">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-800">
                      Quick Persona Preset
                    </label>
                    <div className="mt-2 flex flex-col gap-2">
                      {PORTFOLIO_PERSONA_PRESETS.map((preset) => (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => applyPersonaPreset(preset.id)}
                          className="min-h-[40px] cursor-pointer rounded-xl border border-zinc-200 px-3.5 py-2 text-left text-xs font-medium text-zinc-800 transition-colors hover:bg-zinc-50"
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3.5 border-t border-zinc-200 pt-4">
                    <div>
                      <label className="block text-xs font-semibold text-zinc-700">
                        Brand Wordmark
                      </label>
                      <input
                        type="text"
                        value={config.identity.brandWordmark}
                        onChange={(e) => {
                          onChangeConfig({
                            ...config,
                            identity: {
                              ...config.identity,
                              brandWordmark: e.target.value,
                              fullName: e.target.value,
                            },
                          });
                        }}
                        className="mt-1 min-h-[40px] w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-zinc-900 focus:outline-2 focus:outline-blue-700"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-zinc-700">
                        Executive Role Title
                      </label>
                      <input
                        type="text"
                        value={config.identity.role}
                        onChange={(e) => updateIdentity('role', e.target.value)}
                        className="mt-1 min-h-[40px] w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-zinc-900 focus:outline-2 focus:outline-blue-700"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-zinc-700">
                        Availability Window Label
                      </label>
                      <input
                        type="text"
                        value={config.identity.nextWindowLabel}
                        onChange={(e) => updateIdentity('nextWindowLabel', e.target.value)}
                        className="mt-1 min-h-[40px] w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-zinc-900 focus:outline-2 focus:outline-blue-700"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-zinc-700">
                        Hero Headline
                      </label>
                      <textarea
                        rows={3}
                        value={config.hero.headline}
                        onChange={(e) => updateHero('headline', e.target.value)}
                        className="mt-1 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-zinc-900 focus:outline-2 focus:outline-blue-700"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-zinc-700">
                        Direct Email
                      </label>
                      <input
                        type="email"
                        value={config.identity.directEmail}
                        onChange={(e) => updateIdentity('directEmail', e.target.value)}
                        className="mt-1 min-h-[40px] w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm text-zinc-900 focus:outline-2 focus:outline-blue-700"
                      />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'theme' && (
                <div className="space-y-6">
                  <div>
                    <div className="text-xs font-semibold text-zinc-800">
                      Curated Multi-Tone Palette Presets
                    </div>
                    <div className="mt-2.5 grid grid-cols-1 gap-2.5">
                      {PORTFOLIO_COLOR_PRESETS.map((preset) => {
                        const isSelected =
                          config.theme.accent.toLowerCase() === preset.accent.toLowerCase();
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() =>
                              updateTheme({
                                accent: preset.accent,
                                accentHover: preset.accentHover,
                                accentSecondary: preset.accentSecondary,
                                accentWarm: preset.accentWarm,
                                canvasBg: preset.canvasBg,
                                surfaceBg: preset.surfaceBg,
                              })
                            }
                            className={`flex min-h-[46px] cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2 text-left text-xs font-medium transition-colors ${
                              isSelected
                                ? 'border-zinc-900 bg-zinc-50'
                                : 'border-zinc-200 hover:bg-zinc-50'
                            }`}
                          >
                            <span className="flex items-center gap-3">
                              <span className="flex items-center -space-x-1">
                                <span
                                  className="h-4 w-4 rounded-full border border-white"
                                  style={{ backgroundColor: preset.accent }}
                                />
                                <span
                                  className="h-4 w-4 rounded-full border border-white"
                                  style={{ backgroundColor: preset.accentSecondary }}
                                />
                                <span
                                  className="h-4 w-4 rounded-full border border-white"
                                  style={{ backgroundColor: preset.accentWarm }}
                                />
                              </span>
                              <span>{preset.name}</span>
                            </span>
                            <span className="font-mono-tabular text-[11px] text-zinc-500">
                              {preset.accent}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 border-t border-zinc-200 pt-4">
                    <div>
                      <label className="block text-xs font-semibold text-zinc-700">
                        Primary Accent
                      </label>
                      <div className="mt-1.5 flex items-center gap-2">
                        <input
                          type="color"
                          value={config.theme.accent}
                          onChange={(e) =>
                            updateTheme({
                              accent: e.target.value,
                              accentHover: e.target.value,
                            })
                          }
                          className="h-9 w-10 cursor-pointer rounded border border-zinc-300 bg-transparent p-0.5"
                        />
                        <span className="font-mono-tabular text-xs text-zinc-600">
                          {config.theme.accent}
                        </span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-zinc-700">
                        Secondary Accent
                      </label>
                      <div className="mt-1.5 flex items-center gap-2">
                        <input
                          type="color"
                          value={config.theme.accentSecondary}
                          onChange={(e) => updateTheme({ accentSecondary: e.target.value })}
                          className="h-9 w-10 cursor-pointer rounded border border-zinc-300 bg-transparent p-0.5"
                        />
                        <span className="font-mono-tabular text-xs text-zinc-600">
                          {config.theme.accentSecondary}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'json' && (
                <div className="space-y-4">
                  <p className="text-xs leading-relaxed text-zinc-600">
                    All sections, dates, images, metrics, and theme tokens are driven by this single JSON configuration object for direct Pocket Foyer integration.
                  </p>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleCopyJson}
                      className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-300 px-3 py-1.5 text-xs font-semibold text-zinc-800 hover:bg-zinc-50"
                    >
                      {copiedJson ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-700" />
                          <span>Copied JSON</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Config JSON</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleDownloadJson}
                      className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-300 px-3 py-1.5 text-xs font-semibold text-zinc-800 hover:bg-zinc-50"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Export .json</span>
                    </button>
                  </div>

                  <pre className="font-mono-tabular max-h-[440px] overflow-auto rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 text-[11px] leading-relaxed text-zinc-800">
                    {JSON.stringify(config, null, 2)}
                  </pre>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-zinc-200 px-5 py-3.5">
              <button
                type="button"
                onClick={onResetConfig}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Defaults</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="min-h-[40px] cursor-pointer rounded-lg bg-zinc-900 px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800"
              >
                Done Previewing
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
