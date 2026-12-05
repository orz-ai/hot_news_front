import { PlatformType } from '../types';

export type PlatformCategoryKey =
  | 'socialHotspot'
  | 'entertainment'
  | 'event'
  | 'technology'
  | 'digital'
  | 'lifestyle'
  | 'socialMediaHotspot'
  | 'qa'
  | 'deepContent'
  | 'techStartup'
  | 'businessNews'
  | 'tech'
  | 'software'
  | 'security'
  | 'video'
  | 'animation'
  | 'gaming'
  | 'life'
  | 'booksMoviesMusic'
  | 'culture'
  | 'discussion'
  | 'sports'
  | 'interestCommunity'
  | 'topicDiscussion'
  | 'programming'
  | 'techArticle'
  | 'shortVideoHotspot'
  | 'creativity'
  | 'news'
  | 'hotEvent'
  | 'programmingQa'
  | 'techDiscussion'
  | 'openSourceProject'
  | 'programmingLanguage'
  | 'techNews'
  | 'startup'
  | 'financeNews'
  | 'stockNews'
  | 'investment'
  | 'financeInfo'
  | 'stockAnalysis'
  | 'stockInvestment'
  | 'financeCommunity'
  | 'investmentStrategy'
  | 'financeFlash'
  | 'marketUpdates'
  | 'realTimeInfo';

export type PlatformUpdateFrequencyKey = 'every30Minutes';

export interface PlatformDefinition {
  code: PlatformType;
  contentTypeKeys: PlatformCategoryKey[];
  updateFrequencyKey: PlatformUpdateFrequencyKey;
  color: string;
  icon?: string;
}

export const PLATFORMS: PlatformDefinition[] = [
  {
    code: 'baidu',
    contentTypeKeys: ['socialHotspot', 'entertainment', 'event'],
    updateFrequencyKey: 'every30Minutes',
    color: '#3388ff',
    icon: '/platform-icons/baidu.png'
  },
  {
    code: 'shaoshupai',
    contentTypeKeys: ['technology', 'digital', 'lifestyle'],
    updateFrequencyKey: 'every30Minutes',
    color: '#414141',
    icon: '/platform-icons/shaoshupai.png'
  },
  {
    code: 'weibo',
    contentTypeKeys: ['socialMediaHotspot', 'entertainment', 'event'],
    updateFrequencyKey: 'every30Minutes',
    color: '#ff8200',
    icon: '/platform-icons/weibo.png'
  },
  {
    code: 'zhihu',
    contentTypeKeys: ['qa', 'deepContent', 'socialHotspot'],
    updateFrequencyKey: 'every30Minutes',
    color: '#0066ff',
    icon: '/platform-icons/zhihu.png'
  },
  {
    code: '36kr',
    contentTypeKeys: ['techStartup', 'businessNews'],
    updateFrequencyKey: 'every30Minutes',
    color: '#4a7eff',
    icon: '/platform-icons/36kr.png'
  },
  {
    code: '52pojie',
    contentTypeKeys: ['tech', 'software', 'security'],
    updateFrequencyKey: 'every30Minutes',
    color: '#3c73a8',
    icon: '/platform-icons/52pojie.png'
  },
  {
    code: 'bilibili',
    contentTypeKeys: ['video', 'animation', 'gaming', 'life'],
    updateFrequencyKey: 'every30Minutes',
    color: '#fb7299',
    icon: '/platform-icons/bilibili.jpg'
  },
  {
    code: 'douban',
    contentTypeKeys: ['booksMoviesMusic', 'culture', 'discussion'],
    updateFrequencyKey: 'every30Minutes',
    color: '#00b51d',
    icon: '/platform-icons/douban.png'
  },
  {
    code: 'hupu',
    contentTypeKeys: ['sports', 'gaming', 'digital'],
    updateFrequencyKey: 'every30Minutes',
    color: '#c01d2f',
    icon: '/platform-icons/hupu.png'
  },
  {
    code: 'tieba',
    contentTypeKeys: ['interestCommunity', 'topicDiscussion'],
    updateFrequencyKey: 'every30Minutes',
    color: '#4879bd',
    icon: '/platform-icons/tieba.png'
  },
  {
    code: 'juejin',
    contentTypeKeys: ['programming', 'techArticle'],
    updateFrequencyKey: 'every30Minutes',
    color: '#1e80ff',
    icon: '/platform-icons/juejin.png'
  },
  {
    code: 'douyin',
    contentTypeKeys: ['shortVideoHotspot', 'entertainment'],
    updateFrequencyKey: 'every30Minutes',
    color: '#fe2c55',
    icon: '/platform-icons/douyin.png'
  },
  {
    code: 'v2ex',
    contentTypeKeys: ['tech', 'programming', 'creativity'],
    updateFrequencyKey: 'every30Minutes',
    color: '#171a1d',
    icon: '/platform-icons/v2ex.jpg'
  },
  {
    code: 'jinritoutiao',
    contentTypeKeys: ['news', 'hotEvent'],
    updateFrequencyKey: 'every30Minutes',
    color: '#d43d3d',
    icon: '/platform-icons/jinritoutiao.png'
  },
  {
    code: 'stackoverflow',
    contentTypeKeys: ['programmingQa', 'techDiscussion'],
    updateFrequencyKey: 'every30Minutes',
    color: '#f48024',
    icon: '/platform-icons/stackoverflow.png'
  },
  {
    code: 'github',
    contentTypeKeys: ['openSourceProject', 'programmingLanguage'],
    updateFrequencyKey: 'every30Minutes',
    color: '#24292e',
    icon: '/platform-icons/github.png'
  },
  {
    code: 'hackernews',
    contentTypeKeys: ['techNews', 'startup', 'programming'],
    updateFrequencyKey: 'every30Minutes',
    color: '#ff6600',
    icon: '/platform-icons/hackernews.png'
  },
  {
    code: 'tenxunwang',
    contentTypeKeys: ['news', 'socialHotspot', 'entertainment', 'technology'],
    updateFrequencyKey: 'every30Minutes',
    color: '#00a4ff',
    icon: '/platform-icons/tenxunwang.png'
  },
  {
    code: 'sina_finance',
    contentTypeKeys: ['financeNews', 'stockNews', 'investment'],
    updateFrequencyKey: 'every30Minutes',
    color: '#e60012',
    icon: '/platform-icons/sina_finance.png'
  },
  {
    code: 'eastmoney',
    contentTypeKeys: ['financeInfo', 'investment', 'stockAnalysis'],
    updateFrequencyKey: 'every30Minutes',
    color: '#ff6600',
    icon: '/platform-icons/eastmoney.jpg'
  },
  {
    code: 'xueqiu',
    contentTypeKeys: ['stockInvestment', 'financeCommunity', 'investmentStrategy'],
    updateFrequencyKey: 'every30Minutes',
    color: '#00aa88',
    icon: '/platform-icons/xueqiu.png'
  },
  {
    code: 'cls',
    contentTypeKeys: ['financeFlash', 'marketUpdates', 'realTimeInfo'],
    updateFrequencyKey: 'every30Minutes',
    color: '#1890ff',
    icon: '/platform-icons/cls.png'
  }
];
