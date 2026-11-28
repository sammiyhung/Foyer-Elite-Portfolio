import { useState } from 'react';
import { DEFAULT_PORTFOLIO_CONFIG } from './config/portfolioConfig';
import type { PortfolioConfig } from './types/portfolio';
import { ServicePortfolioTemplate } from './components/ServicePortfolioTemplate';
import { TemplateCustomizerDrawer } from './components/TemplateCustomizerDrawer';

export default function App() {
  const [config, setConfig] = useState<PortfolioConfig>(DEFAULT_PORTFOLIO_CONFIG);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);

  return (
    <>
      <ServicePortfolioTemplate
        config={config}
        onOpenCustomizer={() => setIsCustomizerOpen(true)}
      />

      <TemplateCustomizerDrawer
        isOpen={isCustomizerOpen}
        onClose={() => setIsCustomizerOpen(false)}
        config={config}
        onChangeConfig={setConfig}
        onResetConfig={() => setConfig(DEFAULT_PORTFOLIO_CONFIG)}
      />
    </>
  );
}
