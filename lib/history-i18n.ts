import type { Locale } from './i18n';

const en = {
  nav: 'History', title: 'Historical trends', subtitle: 'Explore the last successfully captured rankings for each UTC day.',
  date: 'Date (UTC)', previous: 'Previous day', next: 'Next day', platform: 'Platform', allPlatforms: 'All platforms',
  keyword: 'Search titles', keywordPlaceholder: 'Enter a keyword', loading: 'Loading historical trends…',
  noData: 'No saved rankings for this date.', noMatches: 'No matching headlines.', error: 'Could not load historical trends. Please try again.',
  retry: 'Retry', snapshot: 'Each date shows its last successful snapshot, not every item that appeared that day.',
  localTime: 'Last captured', results: 'headlines', share: 'Copy link', copied: 'Link copied', copyError: 'Unable to copy link',
};

const zh: typeof en = {
  nav: '历史热榜', title: '历史热榜', subtitle: '回看各平台每天最后一次成功抓取的热榜。',
  date: '日期（UTC）', previous: '前一天', next: '后一天', platform: '平台', allPlatforms: '全部平台',
  keyword: '搜索标题', keywordPlaceholder: '输入关键词', loading: '正在加载历史热榜…',
  noData: '该日期暂无已保存的榜单。', noMatches: '没有匹配的新闻。', error: '加载历史热榜失败，请稍后重试。',
  retry: '重试', snapshot: '每个日期展示当天最后一次成功抓取的榜单，并非当天所有曾上榜的新闻。',
  localTime: '最近抓取', results: '条新闻', share: '复制链接', copied: '链接已复制', copyError: '复制失败',
};

export function historyMessages(locale: string): typeof en {
  return locale === 'zh-CN' ? zh : en;
}

export function historyNavLabel(locale: Locale | string): string {
  const labels: Record<string, string> = { 'zh-CN': '历史热榜', en: 'History', ja: '過去の話題', ko: '지난 인기글', fr: 'Historique', de: 'Verlauf' };
  return labels[locale] || en.nav;
}
