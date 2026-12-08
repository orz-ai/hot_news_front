"use client";

import { useState, useEffect, useMemo } from "react";
import { UserSettings } from "../components/SettingsModal";
import { PlatformType } from "../types";
import { PLATFORMS } from "../constants/platforms";

const STORAGE_KEY = "hot_news_user_settings";
const SETTINGS_EVENT = "hot-news-settings-change";

const DEFAULT_SETTINGS: UserSettings = {
  newsDisplayCount: 10,
  featuredPlatforms: PLATFORMS.slice(0, 6).map(platform => platform.code), // 取前6个作为默认特色平台
  platformOrder: PLATFORMS.map(platform => platform.code), // 从PLATFORMS配置中获取所有平台
  autoRefresh: true,
  showHotSummary: true,
  darkMode: false,
  homeStyle: "newspaper",
};

export function useSettings() {
  const [settings, setSettings] = useState<UserSettings>(DEFAULT_SETTINGS);
  const [isLoading, setIsLoading] = useState(true);

  // 从本地存储加载设置
  useEffect(() => {
    try {
      const savedSettings = localStorage.getItem(STORAGE_KEY);
      if (savedSettings) {
        const parsedSettings = JSON.parse(savedSettings);
        // 合并默认设置和保存的设置，确保新增的设置项有默认值
        const mergedSettings = {
          ...DEFAULT_SETTINGS,
          ...parsedSettings,
          homeStyle: parsedSettings.homeStyle === "classic" ? "classic" : "newspaper",
          // 确保平台列表是最新的，并且featuredPlatforms中的平台都在platformOrder中
          platformOrder: DEFAULT_SETTINGS.platformOrder,
          featuredPlatforms: (parsedSettings.featuredPlatforms || []).filter((platform: string) =>
            DEFAULT_SETTINGS.platformOrder.includes(platform as PlatformType)
          ),
        };
        setSettings(mergedSettings);
      }
    } catch (error) {
      console.error("Failed to load settings from localStorage:", error);
      setSettings(DEFAULT_SETTINGS);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const syncSettings = (event: Event) => {
      const next = (event as CustomEvent<UserSettings>).detail;
      if (next) setSettings(next);
    };
    const syncStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      try {
        const stored = event.newValue ? JSON.parse(event.newValue) : {};
        setSettings({
          ...DEFAULT_SETTINGS,
          ...stored,
          homeStyle: stored.homeStyle === "classic" ? "classic" : "newspaper",
        });
      } catch (error) {
        console.error("Failed to sync settings:", error);
      }
    };
    window.addEventListener(SETTINGS_EVENT, syncSettings);
    window.addEventListener("storage", syncStorage);
    return () => {
      window.removeEventListener(SETTINGS_EVENT, syncSettings);
      window.removeEventListener("storage", syncStorage);
    };
  }, []);

  // 保存设置到本地存储
  const saveSettings = (newSettings: UserSettings) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newSettings));
      setSettings(newSettings);
      window.dispatchEvent(new CustomEvent(SETTINGS_EVENT, { detail: newSettings }));

      // 如果深色模式设置发生变化，立即应用
      if (newSettings.darkMode !== settings.darkMode) {
        applyDarkMode(newSettings.darkMode);
      }
    } catch (error) {
      console.error("Failed to save settings to localStorage:", error);
    }
  };

  // 应用深色模式
  const applyDarkMode = (isDark: boolean) => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  // 重置设置
  const resetSettings = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      setSettings(DEFAULT_SETTINGS);
      window.dispatchEvent(new CustomEvent(SETTINGS_EVENT, { detail: DEFAULT_SETTINGS }));
      applyDarkMode(DEFAULT_SETTINGS.darkMode);
    } catch (error) {
      console.error("Failed to reset settings:", error);
    }
  };

  // 更新特定设置项
  const updateSetting = <K extends keyof UserSettings>(
    key: K,
    value: UserSettings[K]
  ) => {
    const newSettings = { ...settings, [key]: value };
    saveSettings(newSettings);
  };

  // 获取过滤后的平台列表（按用户设置的顺序和选择）
  const getFeaturedPlatforms = useMemo(() => {
    return settings.platformOrder.filter(platformCode =>
      settings.featuredPlatforms.includes(platformCode)
    );
  }, [settings.platformOrder, settings.featuredPlatforms]);

  // 检查平台是否在首页显示
  const isPlatformFeatured = (platformCode: PlatformType) => {
    return settings.featuredPlatforms.includes(platformCode);
  };

  // 初始化深色模式
  useEffect(() => {
    if (!isLoading) {
      applyDarkMode(settings.darkMode);
    }
  }, [settings.darkMode, isLoading]);

  return {
    settings,
    saveSettings,
    resetSettings,
    updateSetting,
    getFeaturedPlatforms,
    isPlatformFeatured,
    isLoading,
  };
}