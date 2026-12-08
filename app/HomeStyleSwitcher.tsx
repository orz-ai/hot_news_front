"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import Header from "../components/Header";
import Footer from "../components/Footer";
import SettingsModal from "../components/SettingsModal";
import VersionUpdateModal from "../components/VersionUpdateModal";
import { useVersionUpdate } from "../hooks/useVersionUpdate";
import { useSettings } from "../hooks/useSettings";
import type { HotSummaryResponse, PlatformType, TrendingItem } from "../types";
import HomeClient from "./HomeClient";
import Newspaper from "./Newspaper";

type Props = {
  initialTrendingData: Partial<Record<PlatformType, TrendingItem[]>>;
  initialSummary: HotSummaryResponse | null;
};

export default function HomeStyleSwitcher({ initialTrendingData, initialSummary }: Props) {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const { showVersionModal, currentVersion, handleCloseVersionModal } = useVersionUpdate();
  const { settings, saveSettings, isLoading } = useSettings();
  const common = useTranslations("common");

  if (isLoading) {
    return <div role="status" aria-label={common("loading")} className="min-h-screen" />;
  }

  return (
    <>
      {settings.homeStyle === "classic" ? (
        <>
          <Header onSettingsClick={() => setSettingsOpen(true)} />
          <main className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
            <HomeClient initialTrendingData={initialTrendingData} initialSummary={initialSummary} />
          </main>
          <Footer />
        </>
      ) : (
        <Newspaper initialTrendingData={initialTrendingData} initialSummary={initialSummary}
          onSettingsClick={() => setSettingsOpen(true)} />
      )}
      <SettingsModal isOpen={settingsOpen} onClose={() => setSettingsOpen(false)}
        settings={settings} onSettingsChange={saveSettings} theme={settings.homeStyle} />
      <VersionUpdateModal isOpen={showVersionModal} onClose={handleCloseVersionModal} version={currentVersion} />
    </>
  );
}
