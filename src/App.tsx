import { useState } from 'react';
import { BrandStudioSection } from './components/studio/BrandStudioSection';
import { OnePageWebsite, StudioTab } from './components/website/OnePageWebsite';

export default function App() {
  const [activeStudioTab, setActiveStudioTab] = useState<StudioTab>('logo');

  const handleJumpToStudio = (tab: StudioTab) => {
    setActiveStudioTab(tab);
    const el = document.getElementById('brand-studio');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="min-h-screen bg-[#090B0E] text-[#F1F5F9]">
      <OnePageWebsite onJumpToStudio={handleJumpToStudio} />
      <BrandStudioSection activeTab={activeStudioTab} onTabChange={setActiveStudioTab} />
    </main>
  );
}
