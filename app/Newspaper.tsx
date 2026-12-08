"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { PLATFORMS } from "../constants/platforms";
import { fetchAnalysisData, fetchCrossPlatformData, fetchHotSummary, fetchMultiPlatformData } from "../utils/api";
import { useSettings } from "../hooks/useSettings";
import { parseSummary, renderInlineMarkdown } from "../components/HotSummary";
import { CommonTopic, HotKeyword, HotSummaryResponse, PlatformType, TrendingItem } from "../types";
import styles from "./newspaper.module.css";
import { usePlatformI18n } from "../lib/platform-i18n";

type Props = {
  initialTrendingData: Partial<Record<PlatformType, TrendingItem[]>>;
  initialSummary: HotSummaryResponse | null;
  onSettingsClick: () => void;
};

const sections = [
  { name: "首页", codes: [] },
  { name: "全球", codes: ["hackernews", "github"] },
  { name: "科技", codes: ["ithome", "36kr", "juejin"] },
  { name: "商业", codes: ["huxiu", "jiemian"] },
  { name: "财经", codes: ["sina_finance", "eastmoney", "xueqiu"] },
  { name: "AI", codes: ["huggingface", "producthunt"] },
  { name: "社会", codes: ["weibo", "baidu", "thepaper"] },
  { name: "文化", codes: ["douban", "zhihu"] },
  { name: "生活", codes: ["smzdm", "bilibili"] },
];

type ImageCategory = "world" | "technology" | "business" | "finance" | "ai" | "society" | "culture" | "life";

const categoryImages: Record<ImageCategory, string[]> = {
  world: ["/news-images/editorial-world-1.webp", "/news-images/editorial-world-2.webp", "/news-images/editorial-world-3.webp"],
  technology: ["/news-images/editorial-technology-1.webp", "/news-images/editorial-technology-2.webp"],
  business: ["/news-images/editorial-business-1.webp", "/news-images/editorial-business-2.webp"],
  finance: ["/news-images/editorial-finance-1.webp", "/news-images/editorial-finance-2.webp"],
  ai: ["/news-images/editorial-ai-1.webp", "/news-images/editorial-ai-2.webp"],
  society: ["/news-images/editorial-society-1.webp", "/news-images/editorial-society-2.webp", "/news-images/editorial-society-3.webp"],
  culture: ["/news-images/editorial-culture-1.webp", "/news-images/editorial-culture-2.webp"],
  life: ["/news-images/editorial-life-1.webp", "/news-images/editorial-life-2.webp"],
};

const sectionCategories: ImageCategory[] = [
  "society", "world", "technology", "business", "finance", "ai", "society", "culture", "life",
];

function getCategoryImage(title: string, platformCode: PlatformType, activeSection: number): string {
  const matchingSection = sections.findIndex((item, index) => index > 0 && item.codes.includes(platformCode));
  let imageCategory = sectionCategories[activeSection || matchingSection] || "society";

  if (activeSection === 0 && matchingSection < 0) {
    const tags = PLATFORMS.find((platform) => platform.code === platformCode)?.contentTypeKeys || [];
    if (tags.some((tag) => /finance|stock|investment|market/i.test(tag))) imageCategory = "finance";
    else if (tags.some((tag) => /tech|software|programming|digital|security/i.test(tag))) imageCategory = "technology";
    else if (tags.some((tag) => /business|startup/i.test(tag))) imageCategory = "business";
    else if (tags.some((tag) => /culture|booksMoviesMusic/i.test(tag))) imageCategory = "culture";
    else if (tags.some((tag) => /life|gaming|video|sports|automotive/i.test(tag))) imageCategory = "life";
  }

  const images = categoryImages[imageCategory];
  let hash = 0;
  for (const character of title) hash = (Math.imul(hash, 31) + character.codePointAt(0)!) | 0;
  return images[(hash >>> 0) % images.length];
}

export default function Newspaper({ initialTrendingData, initialSummary, onSettingsClick }: Props) {
  const { getPlatformInfoByCode } = usePlatformI18n();
  const common = useTranslations("common");
  const { settings } = useSettings();
  const [keywords, setKeywords] = useState<HotKeyword[]>([]);
  const [commonTopics, setCommonTopics] = useState<CommonTopic[]>([]);
  const [data, setData] = useState(initialTrendingData);
  const [summaryData, setSummaryData] = useState(initialSummary);
  const [section, setSection] = useState(0);
  const [query, setQuery] = useState("");
  const [date, setDate] = useState("");
  const [weekday, setWeekday] = useState("");
  const [issue, setIssue] = useState<number | null>(null);
  useEffect(() => {
    const now = new Date();
    const calendarDate = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Shanghai", year: "numeric", month: "2-digit", day: "2-digit",
    }).formatToParts(now);
    const year = Number(calendarDate.find((part) => part.type === "year")?.value);
    const month = Number(calendarDate.find((part) => part.type === "month")?.value);
    const day = Number(calendarDate.find((part) => part.type === "day")?.value);
    const dayOffset = Math.floor((Date.UTC(year, month - 1, day) - Date.UTC(2025, 0, 26)) / 86400000);
    setIssue(10236 + dayOffset);
    setDate(new Intl.DateTimeFormat("zh-CN", {
      timeZone: "Asia/Shanghai", year: "numeric", month: "long", day: "numeric",
    }).format(now));
    setWeekday(new Intl.DateTimeFormat("zh-CN", {
      timeZone: "Asia/Shanghai", weekday: "long",
    }).format(now));
    if (!initialSummary) {
      fetchHotSummary().then((result) => {
        if (result.status === "success" && result.summary) setSummaryData(result);
      });
    }
    fetchAnalysisData("main").then((result) => {
      if (result.status === "success") {
        const seen = new Set<string>();
        setKeywords((result.hot_keywords || []).flatMap((keyword) => {
          const text = keyword.text?.replace(/(?:\.{2,}|…+|。{2,})+$/u, "").trim();
          if (!text || !/[a-zA-Z0-9\u00c0-\u02ff\u0370-\u052f\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/.test(text) || seen.has(text)) return [];
          seen.add(text);
          return [{ ...keyword, text }];
        }));
      }
    });
    fetchCrossPlatformData().then((result) => {
      if (result.status === "success") setCommonTopics(result.common_topics || []);
    });
    const codes = PLATFORMS.map((platform) => platform.code);
    fetchMultiPlatformData(codes).then((result) => {
      setData((previous) => {
        const next = { ...previous };
        Object.entries(result).forEach(([code, response]) => {
          if (response.status === "200") next[code as PlatformType] = response.data;
        });
        return next;
      });
    }).catch(console.error);
  }, [initialSummary]);

  const stories = useMemo(() => {
    const codes = sections[section].codes;
    const seen = new Set<string>();
    const platforms = PLATFORMS.filter((platform) => !codes.length || codes.includes(platform.code));
    const rows = platforms.map((platform) =>
      (data[platform.code] || []).map((item) => ({
        ...item,
        platform: getPlatformInfoByCode(platform.code)?.name || platform.code,
        platformCode: platform.code,
      }))
    );
    const results: (TrendingItem & { platform: string; platformCode: PlatformType })[] = [];
    const maxItems = Math.max(0, ...rows.map((items) => items.length));
    for (let index = 0; index < maxItems; index++) {
      for (const items of rows) {
        const item = items[index];
        if (!item || !item.title.toLowerCase().includes(query.toLowerCase()) || seen.has(item.title)) continue;
        seen.add(item.title);
        results.push(item);
      }
    }
    return results;
  }, [data, section, query, getPlatformInfoByCode]);
  const featuredPlatforms = useMemo(() => {
    const selected = settings.featuredPlatforms || [];
    const codes = sections[section].codes;
    return PLATFORMS.filter((platform) =>
      codes.length ? codes.includes(platform.code) : selected.includes(platform.code)
    ).sort((a, b) => settings.platformOrder.indexOf(a.code) - settings.platformOrder.indexOf(b.code));
  }, [settings.featuredPlatforms, settings.platformOrder, section]);

  const lead = stories[0];
  const leadImage = lead ? getCategoryImage(lead.title, lead.platformCode, section) : undefined;
  const moreFromLead = lead
    ? stories.filter((item) => item.platform === lead.platform && item.title !== lead.title).slice(0, 3)
    : [];
  const summary = useMemo(() => parseSummary(summaryData?.summary || ""), [summaryData?.summary]);

  return (
    <div className={styles.paper}>
      <header>
        <div className={styles.masthead}>
          <Link href="/" className={styles.logo}>热点速览</Link>
          <span className={styles.tagline}>时事 · 财经 · 科技 · 文化 · 生活</span>
          <div className={styles.edition} aria-label="刊期与日期">
            {issue !== null && <span>第 {issue} 期</span>}
            <span>今日 {sections.length - 1} 版</span>
            <time className={styles.date}><span>{date}</span><span>{weekday}</span></time>
          </div>
        </div>
        <nav className={styles.nav} aria-label="新闻分类">
          <div className={styles.navItems}>{sections.map((item, index) => <button key={item.name} className={section === index ? styles.active : ""} aria-current={section === index ? "page" : undefined} onClick={() => setSection(index)}>{item.name}</button>)}</div>
          <label className={styles.search}><span aria-hidden="true">⌕</span><input aria-label="搜索新闻" placeholder="搜索新闻" value={query} onChange={(event) => setQuery(event.target.value)} />{query && <button type="button" className={styles.clearSearch} aria-label="清除搜索" onClick={() => setQuery("")}>×</button>}</label>
          <Link href="/all" className={styles.all}>全部平台</Link>
          <button type="button" className={styles.settingsButton} onClick={onSettingsClick}>{common("settings")}</button>
        </nav>
      </header>

      <div className={styles.columns}>
        <main className={styles.main}>
          <section className={styles.lead}>
            <div className={styles.leadCopy}>
              <div className={styles.leadHeading}><span className={styles.ribbon}>今日头条</span><span className={styles.leadRule} /></div>
              {lead ? <a href={lead.url} target="_blank" rel="noopener noreferrer"><h1 className={lead.title.length > 35 ? styles.longHeadline : undefined}>{lead.title}</h1><p className={styles.leadSource}>{lead.platform} · 热点速览</p>{lead.desc && <p className={styles.leadDescription}>{lead.desc}</p>}<span className={styles.readMore}>阅读原文</span></a> : <p className={styles.empty}>暂无相关新闻</p>}
              {moreFromLead.length > 0 && <div className={styles.leadMore}>
                <h2>同站热点</h2>
                <ul>{moreFromLead.map((item, index) => <li key={`${item.url}-${index}`}>
                  <a href={item.url} target="_blank" rel="noopener noreferrer">{item.title}</a>
                </li>)}</ul>
              </div>}
            </div>
            <div className={styles.leadImage}>
              {leadImage && <img src={leadImage} alt="" />}
            </div>
          </section>
          <section className={styles.selected}>
            <h2 className={styles.sectionHeading}>今日精选</h2>
            <div className={styles.cards}>{stories.slice(1, 4).map((item, index) => {
              const image = getCategoryImage(item.title, item.platformCode, section);
              return <article className={styles.card} key={item.url + index}>
                <a href={item.url} target="_blank" rel="noopener noreferrer"><div className={styles.cardImage}>{image && <img src={image} alt="" loading="lazy" />}</div><h3>{item.title}</h3>{item.desc && <p>{item.desc}</p>}</a>
                <div className={styles.meta}><span>{item.platform}</span>{item.pubDate || item.publish_time ? <time>{item.pubDate || item.publish_time}</time> : null}</div>
              </article>;
            })}</div>
          </section>
        </main>
        <aside className={styles.sidebar}>
          <section className={styles.box}><h2>24小时热榜</h2><ol className={styles.ranking}>{stories.slice(0, 10).map((item, index) => <li key={item.url + index}><span className={styles.rank}>{index + 1}</span><a href={item.url} target="_blank" rel="noopener noreferrer">{item.title}</a>{item.score && <span className={styles.score}>{item.score}</span>}</li>)}</ol></section>
        </aside>
      </div>
      {settings.showHotSummary && <section className={styles.dailyBrief}><h2>每日简报 <small>今日要闻 · 一分钟速览</small></h2>{summary.length ? <div className={styles.brief}>
            {summary.map((block, index) => {
              if (block.type === "heading1" || block.type === "heading2") {
                return <h3 key={index}>{renderInlineMarkdown(block.text)}</h3>;
              }
              if (block.type === "paragraph") {
                return <p key={index}>{renderInlineMarkdown(block.text)}</p>;
              }
              if ("items" in block) {
                const List = block.type === "orderedList" ? "ol" : "ul";
                return <List key={index}>{block.items.map((item, itemIndex) =>
                  <li key={itemIndex}>{renderInlineMarkdown(item)}</li>
                )}</List>;
              }
              return null;
            })}
          </div>
          : <p className={styles.empty}>暂无简报</p>}</section>}
      <section className={styles.platformSection} aria-labelledby="platform-heading">
        <div className={styles.sectionBar}>
          <h2 id="platform-heading" className={styles.sectionHeading}>各站热榜</h2>
          <Link href="/all">查看全部平台</Link>
        </div>
        <div className={styles.platformGrid}>
          {featuredPlatforms.map((platform) => {
            const info = getPlatformInfoByCode(platform.code);
            const items = (data[platform.code] || []).filter((item) =>
              item.title.toLowerCase().includes(query.toLowerCase())
            ).slice(0, settings.newsDisplayCount);
            return <section className={styles.platformColumn} key={platform.code}>
              <div className={styles.platformHeading}>
                <h3>{info?.name || platform.code}</h3>
                <Link href={`/platform/${platform.code}`}>查看完整榜单</Link>
              </div>
              {items.length ? <ol className={styles.platformList}>
                {items.map((item, index) => <li key={`${item.url}-${index}`}>
                  <span>{index + 1}</span>
                  <a href={item.url} target="_blank" rel="noopener noreferrer">{item.title}</a>
                </li>)}
              </ol> : <p className={styles.empty}>暂无相关新闻</p>}
            </section>;
          })}
        </div>
        {featuredPlatforms.length === 0 && <p className={styles.empty}>当前没有可展示的平台，可浏览全部平台。</p>}
      </section>

      {(keywords.length > 0 || commonTopics.length > 0) && <section className={styles.analysisSection}>
        <h2 className={styles.sectionHeading}>热点观察</h2>
        <div className={styles.analysisGrid}>
          {keywords.length > 0 && <section className={styles.analysisColumn}>
            <h3>热门关键词</h3>
            <ul className={styles.keywordList}>{keywords.map((item, index) =>
              <li key={`${item.text}-${index}`}><button type="button" onClick={() => {
                setQuery(item.text);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }} aria-label={`搜索 ${item.text}`}>{item.text}</button></li>
            )}</ul>
          </section>}
          {commonTopics.length > 0 && <section className={styles.analysisColumn}>
            <h3>跨平台热点</h3>
            <ol className={styles.topicList}>{commonTopics.map((topic, index) =>
              <li key={`${topic.title}-${index}`}>
                <strong>{topic.title}</strong>
                <span>{topic.platforms.map((code) => getPlatformInfoByCode(code)?.name || code).join(" · ")}</span>

              </li>
            )}</ol>
          </section>}
        </div>
      </section>}
      <div className={styles.more}><Link href="/all">浏览全部平台</Link><Link href="/history">历史热榜</Link><Link href="/api-docs">API 文档</Link></div>
    </div>
  );
}
