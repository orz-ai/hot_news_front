"use client";

import { useEffect, useMemo, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { motion } from "framer-motion";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { fetchMultiPlatformData } from "../utils/api";
import { PlatformType, TrendingItem } from "../types";
import { usePlatformI18n } from "@/lib/platform-i18n";
import { formatLocalTime } from './LocalTime';
import PlatformIcon from './PlatformIcon';

import "swiper/css";
import "swiper/css/pagination";

interface FeaturedNews {
  id: string;
  title: string;
  platform: string;
  platformCode?: PlatformType;
  categoryId: keyof typeof CATEGORY_COLOR_MAP;
  categoryLabel: string;
  excerpt: string;
  link: string;
  hotScore: number;
}

const FEATURED_PLATFORMS: PlatformType[] = ['weibo', 'zhihu', 'baidu', 'bilibili', '36kr'];

const PLATFORM_CATEGORY_MAP: Record<string, keyof typeof CATEGORY_COLOR_MAP> = {
  weibo: 'social',
  zhihu: 'knowledge',
  baidu: 'hotspot',
  bilibili: 'entertainment',
  '36kr': 'technology',
  shaoshupai: 'technology',
  '52pojie': 'technology',
  douban: 'culture',
  hupu: 'sports',
  tieba: 'community',
};

const CATEGORY_COLOR_MAP = {
  technology: 'bg-blue-500',
  entertainment: 'bg-purple-500',
  finance: 'bg-orange-500',
  sports: 'bg-red-500',
  social: 'bg-green-500',
  hotspot: 'bg-pink-500',
  knowledge: 'bg-cyan-500',
  culture: 'bg-emerald-500',
  community: 'bg-slate-500',
  general: 'bg-gray-500',
} as const;

export default function HeroSwiper() {
  const t = useTranslations('heroSwiper');
  const { getPlatformShortName, getPlatformInfoByCode } = usePlatformI18n();
  const [featuredNews, setFeaturedNews] = useState<FeaturedNews[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const categoryLabels = useMemo(
    () => ({
      technology: t('categories.technology'),
      entertainment: t('categories.entertainment'),
      finance: t('categories.finance'),
      sports: t('categories.sports'),
      social: t('categories.social'),
      hotspot: t('categories.hotspot'),
      knowledge: t('categories.knowledge'),
      culture: t('categories.culture'),
      community: t('categories.community'),
      general: t('categories.general'),
    }),
    [t]
  );

  const generateExcerpt = (item: TrendingItem, platformName: string) => {
    if (item.desc && item.desc.trim()) {
      return item.desc.length > 100 ? `${item.desc.substring(0, 100)}...` : item.desc;
    }

    const time = item.publish_time || item.pubDate;
    return time
      ? `来源：${platformName} · 更新时间：${formatLocalTime(time)}`
      : `来源：${platformName}，点击查看原始内容。`;
  };

  const getFallbackNews = (): FeaturedNews[] => [
    {
      id: 'fallback-1',
      title: t('fallback.one.title'),
      platform: t('fallback.one.platform'),
      categoryId: 'general',
      categoryLabel: t('fallback.one.category'),
      excerpt: t('fallback.one.excerpt'),
      link: '#',
      hotScore: 85,
    },
    {
      id: 'fallback-2',
      title: t('fallback.two.title'),
      platform: t('fallback.two.platform'),
      categoryId: 'general',
      categoryLabel: t('fallback.two.category'),
      excerpt: t('fallback.two.excerpt'),
      link: '#',
      hotScore: 80,
    },
    {
      id: 'fallback-3',
      title: t('fallback.three.title'),
      platform: t('fallback.three.platform'),
      categoryId: 'technology',
      categoryLabel: t('fallback.three.category'),
      excerpt: t('fallback.three.excerpt'),
      link: '#',
      hotScore: 75,
    },
  ];

  useEffect(() => {
    const fetchFeaturedNews = async () => {
      setIsLoading(true);
      try {
        const platformData = await fetchMultiPlatformData(FEATURED_PLATFORMS);
        const allFeaturedNews: FeaturedNews[] = [];

        Object.entries(platformData).forEach(([platform, response]) => {
          if (response.status === 'success' || response.status === '200') {
            const validItems = response.data.filter((item) => item.title && item.title.trim().length > 0 && item.title.length < 200);
            const topItems = validItems.slice(0, 3);
            const categoryId = PLATFORM_CATEGORY_MAP[platform] || 'general';

            topItems.forEach((item, index) => {
              const rawScore = parseFloat(item.score || '0');
              const score = rawScore > 0 ? rawScore : 95 - index * 3 - Math.random() * 5;

              allFeaturedNews.push({
                id: `${platform}-${Date.now()}-${index}`,
                title: item.title.trim(),
                platform: getPlatformShortName(platform as PlatformType),
                platformCode: platform as PlatformType,
                categoryId,
                categoryLabel: categoryLabels[categoryId],
                excerpt: generateExcerpt(item, getPlatformShortName(platform as PlatformType)),
                link: item.url || '#',
                hotScore: Math.round(Math.min(score, 99.9) * 10) / 10,
              });
            });
          }
        });

        let sortedNews = allFeaturedNews.filter((news) => news.title && news.title !== 'undefined').sort((a, b) => b.hotScore - a.hotScore).slice(0, 5);

        if (sortedNews.length < 3) {
          sortedNews = [...sortedNews, ...getFallbackNews().slice(0, 5 - sortedNews.length)];
        }

        setFeaturedNews(sortedNews);
      } catch (error) {
        console.error('Error fetching featured news:', error);
        setFeaturedNews(getFallbackNews());
      } finally {
        setIsLoading(false);
      }
    };

    fetchFeaturedNews();
  }, [categoryLabels, t]);

  const getCategoryColor = (categoryId: keyof typeof CATEGORY_COLOR_MAP) => CATEGORY_COLOR_MAP[categoryId] || CATEGORY_COLOR_MAP.general;

  if (isLoading) {
    return (
      <div className="relative h-80 sm:h-96 rounded-3xl border border-primary-100 bg-gradient-to-br from-primary-50 via-white to-purple-50 shadow-card dark:border-primary-900/40 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent" />
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={30}
          centeredSlides
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true, dynamicBullets: false }}
          loop
          className="hero-swiper h-80 sm:h-96 rounded-3xl overflow-hidden border border-primary-100 shadow-card dark:border-primary-900/40"
        >
          {featuredNews.map((news) => {
            const platformInfo = news.platformCode ? getPlatformInfoByCode(news.platformCode) : undefined;

            return (
            <SwiperSlide key={news.id}>
              <div className="relative h-full bg-gradient-to-br from-primary-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
                <div className="relative flex h-full items-center justify-center px-6 pb-12 pt-5 sm:px-8 md:px-16">
                  <div className="max-w-4xl mx-auto text-center">
                    <div className="flex items-center justify-center gap-2 mb-3 flex-wrap">
                      <span className="flex items-center gap-1.5 px-2.5 py-1 bg-white/80 dark:bg-gray-700/80 backdrop-blur-sm rounded-full text-sm font-medium text-gray-700 dark:text-gray-300">
                        {platformInfo && (
                          <PlatformIcon
                            code={platformInfo.code}
                            icon={platformInfo.icon}
                            name={platformInfo.name}
                            color={platformInfo.color}
                            size={18}
                          />
                        )}
                        {news.platform}
                      </span>
                      <span className={`px-3 py-1 ${getCategoryColor(news.categoryId)} text-white rounded-full text-sm font-medium`}>
                        {news.categoryLabel}
                      </span>
                      <span className="flex items-center gap-1 px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 rounded-full text-sm font-medium">
                        {news.hotScore}
                      </span>
                    </div>

                    <h2 className="line-clamp-2 text-xl sm:text-2xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3 leading-tight">{news.title}</h2>

                    <p className="line-clamp-1 text-sm sm:text-base text-gray-600 dark:text-gray-300 mb-5 max-w-2xl mx-auto leading-relaxed">{news.excerpt}</p>

                    <div className="flex items-center justify-center gap-4">
                      <Link href={news.link} className="rounded-full bg-slate-800 px-8 py-3 font-medium text-white transition-colors duration-200 hover:bg-slate-700 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white">
                        {t('viewDetails')}
                      </Link>
                      <button className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-full font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-300">
                        {t('share')}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            );
          })}
        </Swiper>

        <style jsx global>{`
          .hero-swiper .swiper-pagination {
            bottom: 12px !important;
          }
          .hero-swiper .swiper-pagination-bullet {
            background: rgba(255, 255, 255, 0.9) !important;
            border: 1px solid rgba(100, 116, 139, 0.45);
            box-shadow: 0 1px 4px rgba(31, 41, 55, 0.2);
            opacity: 1 !important;
            backdrop-filter: blur(8px);
            width: 12px !important;
            height: 12px !important;
          }
          .hero-swiper .swiper-pagination-bullet-active {
            background: #334155 !important;
            border-color: #334155 !important;
            box-shadow: none;
          }
        `}</style>
      </motion.div>
    </div>
  );
}
