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
  | 'automotive'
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
  },
  {
    code: 'devto',
    contentTypeKeys: ['technology', 'techArticle', 'programming'],
    updateFrequencyKey: 'every30Minutes',
    color: '#0a0a0a',
    icon: '/platform-icons/devto.svg'
  },
  {
    code: 'lobsters',
    contentTypeKeys: ['programming', 'tech', 'techDiscussion'],
    updateFrequencyKey: 'every30Minutes',
    color: '#e33a32',
    icon: '/platform-icons/lobsters.svg'
  },
  {
    code: 'mastodon',
    contentTypeKeys: ['socialMediaHotspot', 'discussion'],
    updateFrequencyKey: 'every30Minutes',
    color: '#6364ff',
    icon: '/platform-icons/mastodon.svg'
  },
  {
    code: 'jinse',
    contentTypeKeys: ['financeNews', 'financeFlash', 'marketUpdates'],
    updateFrequencyKey: 'every30Minutes',
    color: '#d4a017',
    icon: '/platform-icons/jinse.svg'
  },
  {
    code: 'ithome',
    contentTypeKeys: ['techNews', 'technology'],
    updateFrequencyKey: 'every30Minutes',
    color: '#d71920',
    icon: '/platform-icons/ithome.png'
  },
  {
    code: 'thepaper',
    contentTypeKeys: ['news', 'socialHotspot'],
    updateFrequencyKey: 'every30Minutes',
    color: '#222222',
    icon: '/platform-icons/thepaper.png'
  },
  {
    code: 'jin10',
    contentTypeKeys: ['financeFlash', 'marketUpdates', 'realTimeInfo'],
    updateFrequencyKey: 'every30Minutes',
    color: '#d9a400',
    icon: '/platform-icons/jin10.png'
  },
  {
    code: 'wallstreetcn',
    contentTypeKeys: ['financeNews', 'marketUpdates'],
    updateFrequencyKey: 'every30Minutes',
    color: '#2f71ff',
    icon: '/platform-icons/wallstreetcn.png'
  },
  {
    code: 'solidot',
    contentTypeKeys: ['techNews', 'technology'],
    updateFrequencyKey: 'every30Minutes',
    color: '#0b716e',
    icon: '/platform-icons/solidot.png'
  },
  {
    code: 'linuxdo',
    contentTypeKeys: ['techDiscussion', 'programming'],
    updateFrequencyKey: 'every30Minutes',
    color: '#f0a000',
    icon: '/platform-icons/linuxdo.png'
  },
  {
    code: 'hellogithub',
    contentTypeKeys: ['openSourceProject', 'programming'],
    updateFrequencyKey: 'every30Minutes',
    color: '#24292f',
    icon: '/platform-icons/hellogithub.png'
  },
  {
    code: 'nowcoder',
    contentTypeKeys: ['programmingQa', 'techDiscussion'],
    updateFrequencyKey: 'every30Minutes',
    color: '#2db7f5',
    icon: '/platform-icons/nowcoder.png'
  },
  {
    code: 'sina',
    contentTypeKeys: ['news', 'socialHotspot', 'hotEvent'],
    updateFrequencyKey: 'every30Minutes',
    color: '#ff8200',
    icon: '/platform-icons/sina.png'
  },
  {
    code: 'netease',
    contentTypeKeys: ['news', 'hotEvent', 'entertainment'],
    updateFrequencyKey: 'every30Minutes',
    color: '#d82c2c',
    icon: '/platform-icons/netease.png'
  },
  {
    code: 'kuaishou',
    contentTypeKeys: ['shortVideoHotspot', 'entertainment', 'socialHotspot'],
    updateFrequencyKey: 'every30Minutes',
    color: '#ff4906',
    icon: '/platform-icons/kuaishou.png'
  },
  {
    code: 'guokr',
    contentTypeKeys: ['technology', 'deepContent', 'life'],
    updateFrequencyKey: 'every30Minutes',
    color: '#7dbb42',
    icon: '/platform-icons/guokr.png'
  },
  {
    code: 'ifeng',
    contentTypeKeys: ['news', 'hotEvent'],
    updateFrequencyKey: 'every30Minutes',
    color: '#d71920',
    icon: '/platform-icons/ifeng.png'
  },
  {
    code: 'cctv',
    contentTypeKeys: ['news', 'hotEvent'],
    updateFrequencyKey: 'every30Minutes',
    color: '#c8102e',
    icon: '/platform-icons/cctv.png'
  },
  {
    code: 'sohu',
    contentTypeKeys: ['news', 'entertainment', 'sports'],
    updateFrequencyKey: 'every30Minutes',
    color: '#ff5a00',
    icon: '/platform-icons/sohu.png'
  },
  {
    code: 'people',
    contentTypeKeys: ['news', 'hotEvent'],
    updateFrequencyKey: 'every30Minutes',
    color: '#c7000b',
    icon: '/platform-icons/people.png'
  },
  {
    code: 'xinhua',
    contentTypeKeys: ['news', 'hotEvent'],
    updateFrequencyKey: 'every30Minutes',
    color: '#b30000',
    icon: '/platform-icons/xinhua.png'
  },
  {
    code: '21jingji',
    contentTypeKeys: ['financeNews', 'marketUpdates', 'businessNews'],
    updateFrequencyKey: 'every30Minutes',
    color: '#1a5fb4',
    icon: '/platform-icons/21jingji.png'
  },
  {
    code: 'chinanews',
    contentTypeKeys: ['news', 'hotEvent'],
    updateFrequencyKey: 'every30Minutes',
    color: '#d71920',
    icon: '/platform-icons/chinanews.png'
  },
  {
    code: 'yicai',
    contentTypeKeys: ['financeNews', 'businessNews', 'marketUpdates'],
    updateFrequencyKey: 'every30Minutes',
    color: '#c8102e',
    icon: '/platform-icons/yicai.png'
  },
  {
    code: 'huxiu',
    contentTypeKeys: ['techStartup', 'businessNews', 'technology'],
    updateFrequencyKey: 'every30Minutes',
    color: '#e3a008',
    icon: '/platform-icons/huxiu.png'
  },
  {
    code: 'ifanr',
    contentTypeKeys: ['technology', 'digital', 'techNews'],
    updateFrequencyKey: 'every30Minutes',
    color: '#0078d7',
    icon: '/platform-icons/ifanr.png'
  },
  {
    code: 'jiemian',
    contentTypeKeys: ['news', 'businessNews', 'hotEvent'],
    updateFrequencyKey: 'every30Minutes',
    color: '#1f6feb',
    icon: '/platform-icons/jiemian.png'
  },
  {
    code: 'bbc_zh',
    contentTypeKeys: ['news', 'hotEvent'],
    updateFrequencyKey: 'every30Minutes',
    color: '#bb1919',
    icon: '/platform-icons/bbc_zh.png'
  },
  {
    code: 'smzdm',
    contentTypeKeys: ['lifestyle', 'digital', 'businessNews'],
    updateFrequencyKey: 'every30Minutes',
    color: '#e62828',
    icon: '/platform-icons/smzdm.png'
  },
  {
    code: 'qqmusic',
    contentTypeKeys: ['booksMoviesMusic', 'entertainment'],
    updateFrequencyKey: 'every30Minutes',
    color: '#31c27c',
    icon: '/platform-icons/qqmusic.png'
  },
  {
    code: 'steam',
    contentTypeKeys: ['gaming'],
    updateFrequencyKey: 'every30Minutes',
    color: '#1b2838',
    icon: '/platform-icons/steam.svg'
  },
  {
    code: 'taptap',
    contentTypeKeys: ['gaming'],
    updateFrequencyKey: 'every30Minutes',
    color: '#24c8db',
    icon: '/platform-icons/taptap.png'
  },
  {
    code: 'iqiyi',
    contentTypeKeys: ['video', 'entertainment'],
    updateFrequencyKey: 'every30Minutes',
    color: '#00be06',
    icon: '/platform-icons/iqiyi.png'
  },
  {
    code: 'producthunt',
    contentTypeKeys: ['startup', 'technology'],
    updateFrequencyKey: 'every30Minutes',
    color: '#da552f',
    icon: '/platform-icons/producthunt.png'
  },
  {
    code: 'huggingface',
    contentTypeKeys: ['technology', 'openSourceProject', 'techNews'],
    updateFrequencyKey: 'every30Minutes',
    color: '#e5a900',
    icon: '/platform-icons/huggingface.svg'
  },
  {
    code: 'woshipm',
    contentTypeKeys: ['businessNews', 'deepContent', 'technology'],
    updateFrequencyKey: 'every30Minutes',
    color: '#2b6cb0',
    icon: '/platform-icons/woshipm.png'
  },
  {
    code: 'autohome',
    contentTypeKeys: ['automotive', 'interestCommunity'],
    updateFrequencyKey: 'every30Minutes',
    color: '#d71920',
    icon: '/platform-icons/autohome.png'
  },
  {
    code: 'dongchedi',
    contentTypeKeys: ['automotive', 'news'],
    updateFrequencyKey: 'every30Minutes',
    color: '#ff5c00',
    icon: '/platform-icons/dongchedi.png'
  },
  {
    code: 'aihot',
    contentTypeKeys: ['technology', 'techNews'],
    updateFrequencyKey: 'every30Minutes',
    color: '#d97757',
    icon: '/platform-icons/aihot.png'
  },
  {
    code: 'csdn',
    contentTypeKeys: ['technology', 'techArticle', 'programming'],
    updateFrequencyKey: 'every30Minutes',
    color: '#fc5531',
    icon: '/platform-icons/csdn.png'
  },
  {
    code: 'oschina',
    contentTypeKeys: ['technology', 'openSourceProject', 'techNews'],
    updateFrequencyKey: 'every30Minutes',
    color: '#3caf55',
    icon: '/platform-icons/oschina.png'
  },
  {
    code: 'xianzhi',
    contentTypeKeys: ['security', 'techArticle', 'techDiscussion'],
    updateFrequencyKey: 'every30Minutes',
    color: '#1677ff',
    icon: '/platform-icons/xianzhi.svg'
  },
  {
    code: 'anquanke',
    contentTypeKeys: ['security', 'techNews', 'news'],
    updateFrequencyKey: 'every30Minutes',
    color: '#ff6a00',
    icon: '/platform-icons/anquanke.ico'
  },
  {
    code: 'freebuf',
    contentTypeKeys: ['security', 'techNews', 'news'],
    updateFrequencyKey: 'every30Minutes',
    color: '#16a47c',
    icon: '/platform-icons/freebuf.ico'
  },
  {
    code: 'secpulse',
    contentTypeKeys: ['security', 'technology', 'techArticle'],
    updateFrequencyKey: 'every30Minutes',
    color: '#d9363e',
    icon: '/platform-icons/secpulse.png'
  },
  {
    code: 'bing',
    contentTypeKeys: ['news', 'hotEvent', 'technology'],
    updateFrequencyKey: 'every30Minutes',
    color: '#0078d4',
    icon: '/platform-icons/bing.png'
  }
];
