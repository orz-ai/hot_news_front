import type { Metadata } from 'next';
import HistoryClient from './HistoryClient';

export const metadata: Metadata = {
  title: '历史热榜',
  description: '按日期、平台和关键词查看各平台历史热榜。',
  alternates: { canonical: '/history' },
};

export default function HistoryPage() {
  return <HistoryClient />;
}
