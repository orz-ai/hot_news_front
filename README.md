<div align="center">

<pre>
  _   _  ___ _____   _   _ _______        ______
 | | | |/ _ \_   _| | \ | | ____\ \      / / ___|
 | |_| | | | || |   |  \| |  _|  \ \ /\ / /\___ \
 |  _  | |_| || |   | |\  | |___  \ V  V /  ___) |
 |_| |_|\___/ |_|   |_| \_|_____|  \_/\_/  |____/
</pre>

**跨平台热点，用你喜欢的方式阅读。**

[![Stars](https://img.shields.io/github/stars/orz-ai/hot_news_front?style=flat-square&label=stars&color=f97316)](https://github.com/orz-ai/hot_news_front/stargazers) [![Last commit](https://img.shields.io/github/last-commit/orz-ai/hot_news_front?style=flat-square&label=last%20commit&color=fb7185)](https://github.com/orz-ai/hot_news_front/commits/main) [![Next.js](https://img.shields.io/badge/Next.js-13-111827?style=flat-square)](https://nextjs.org/) [![TypeScript](https://img.shields.io/badge/TypeScript-enabled-2563eb?style=flat-square)](https://www.typescriptlang.org/) [![API](https://img.shields.io/badge/API-Hot%20News-0f766e?style=flat-square)](https://github.com/orz-ai/hot_news)

[简体中文](README.md) / [English](README_EN.md)

[在线体验](https://news.orz.ai/) · [后端项目](https://github.com/orz-ai/hot_news) · [API 文档](https://news.orz.ai/api/v1/docs)

[功能一览](#功能一览) · [快速开始](#快速开始) · [环境变量](#环境变量) · [支持的平台](#支持的平台)

</div>

---

热点速览是 Hot News 的 Web 前端，聚合新闻、社交、科技、财经与开发者社区的热门内容。数据由[后端服务](https://github.com/orz-ai/hot_news)提供，默认爬取间隔为 30 分钟；实际更新取决于各平台的爬取情况。

![热点速览页面](<https://orz.ai/wp-content/uploads/2025/09/1759164896-Snipaste_2025-09-30_00-54-07.png>)

## 功能一览

| | |
| --- | --- |
| **[01] 聚合阅读**<br>浏览 68 个已接入平台的热榜，支持平台详情与全部平台视图。 | **[02] 历史回看**<br>按日期、平台和关键词筛选历史热点。 |
| **[03] 个性化界面**<br>切换报纸或经典首页、明暗模式，并设置常用平台。 | **[04] 多语言与分析**<br>支持六种界面语言，展示后端提供的分析和热点总结。 |

```text
  NEWS SOURCES  -->  HOT NEWS API  -->  NEXT.JS FRONTEND
                                         |
                              BROWSE / HISTORY / SETTINGS
```

## 快速开始

准备 Node.js 18 或更新版本和 npm。后端可以使用默认的线上服务，也可以[自行部署](https://github.com/orz-ai/hot_news#docker-部署)。

```sh
git clone https://github.com/orz-ai/hot_news_front.git
cd hot_news_front
npm ci
npm run dev
```

打开 [http://localhost:3001](http://localhost:3001)。项目的开发与生产启动脚本均使用端口 `3001`。

```sh
npm run build
npm run start
```

## 环境变量

如需修改默认后端，在项目根目录自行创建 `.env.local`：

```dotenv
NEXT_PUBLIC_API_BASE_URL=https://news.orz.ai/api/v1/dailynews/
```

| 变量名                   | 描述                                      | 默认值                                   |
| ------------------------ | ----------------------------------------- | ---------------------------------------- |
| NEXT_PUBLIC_API_BASE_URL | 浏览器访问的 API 基础 URL，构建时写入前端 | https://news.orz.ai/api/v1/dailynews/ |
| SERVER_API_BASE_URL      | Next.js 服务端访问的 API 基础 URL         | https://news.orz.ai/api/v1/dailynews/ |
| NEXT_PUBLIC_GA_ID        | Google Analytics ID，构建时写入前端       | 空                                       |

## Docker 部署

仓库提供前端 `Dockerfile`、`docker-compose.yml` 和 `docker-compose.release.yml`。镜像采用 Next.js standalone 多阶段构建，使用非 root 用户运行，并通过 `/health` 提供健康检查。

`NEXT_PUBLIC_API_BASE_URL` 会被写入浏览器端代码，修改后需要重新构建镜像。`SERVER_API_BASE_URL` 只供 Next.js 服务端使用，可以在容器启动时修改。容器内的 `localhost` 指向容器自身，因此连接宿主机上的后端时应使用 `host.docker.internal`。

1. 创建环境变量文件：

   ```bash
   cp .env.example .env
   ```

2. 默认配置会直接使用 `https://news.orz.ai` 的 API。连接自己的后端时，在 `.env` 中设置：

   ```env
   NEXT_PUBLIC_API_BASE_URL=http://localhost:18080/api/v1/dailynews/
   SERVER_API_BASE_URL=http://host.docker.internal:18080/api/v1/dailynews/
   ```

   正式环境部署时，将 `NEXT_PUBLIC_API_BASE_URL` 换成浏览器可以访问的公开域名。

3. 构建并启动：

   ```bash
   docker compose up -d --build
   ```

4. 检查服务：

   ```bash
   docker compose ps
   curl http://127.0.0.1:3001/health
   ```

前端地址为 `http://127.0.0.1:3001`。查看日志使用 `docker compose logs -f frontend`，停止服务使用 `docker compose down`。前端宿主机端口可以通过 `HOTNEWS_FRONTEND_PORT` 修改。

### 发布和使用前端镜像

维护者可以将前端镜像推送到 Docker Hub：

```bash
docker login
docker build \
  --build-arg NEXT_PUBLIC_API_BASE_URL=https://news.orz.ai/api/v1/dailynews/ \
  -t orzai/hotnews-frontend:1.0.0 \
  -t orzai/hotnews-frontend:latest \
  .
docker push orzai/hotnews-frontend:1.0.0
docker push orzai/hotnews-frontend:latest
```

使用者不需要克隆完整源码，只需要 `docker-compose.release.yml` 和 `.env`：

```bash
cp .env.example .env
# 根据需要修改 HOTNEWS_FRONTEND_IMAGE、SERVER_API_BASE_URL 和 HOTNEWS_FRONTEND_PORT
docker compose -f docker-compose.release.yml pull
docker compose -f docker-compose.release.yml up -d
```

`docker-compose.release.yml` 只拉取已发布的前端镜像，不会在本地构建源码。浏览器的 API 地址已经在镜像构建时确定，如需更换公开 API 地址，需要使用新的构建参数重新构建并发布镜像。

API 地址应指向后端的 `/api/v1/dailynews/` 路径。如果服务端与浏览器使用不同地址，需要分别配置 `SERVER_API_BASE_URL` 和 `NEXT_PUBLIC_API_BASE_URL`；浏览器访问的地址还需允许相应跨域请求。

## 技术栈

[Next.js](https://nextjs.org/) · [React](https://react.dev/) · [TypeScript](https://www.typescriptlang.org/) · [Tailwind CSS](https://tailwindcss.com/) · [Framer Motion](https://www.framer.com/motion/)

## 支持的平台

✅ 表示前端已接入该平台，不代表上游服务实时可用。

<details>
<summary>展开查看全部平台及代码</summary>

| 平台代码 | 平台名称        | 内容类型                 | 状态 |
| -------- | --------------- | ------------------------ | --- |
| baidu    | 百度热搜        | 社会热点、娱乐、事件     | ✅ |
| shaoshupai | 少数派        | 科技、数码、生活方式     | ✅ |
| weibo    | 微博热搜        | 社交媒体热点、娱乐、事件 | ✅ |
| zhihu    | 知乎热榜        | 问答、深度内容、社会热点 | ✅ |
| 36kr     | 36氪            | 科技创业、商业资讯       | ✅ |
| 52pojie  | 吾爱破解        | 技术、软件、安全         | ✅ |
| bilibili | 哔哩哔哩        | 视频、动漫、游戏、生活   | ✅ |
| douban   | 豆瓣            | 书影音、文化、讨论       | ✅ |
| hupu     | 虎扑            | 体育、游戏、数码         | ✅ |
| tieba    | 百度贴吧        | 兴趣社区、话题讨论       | ✅ |
| juejin   | 掘金            | 编程、技术文章           | ✅ |
| douyin   | 抖音            | 短视频热点、娱乐         | ✅ |
| v2ex     | V2EX            | 技术、编程、创意         | ✅ |
| jinritoutiao | 今日头条    | 新闻、热点事件           | ✅ |
| tenxunwang | 腾讯网        | 综合新闻、娱乐、科技     | ✅ |
| stackoverflow | Stack Overflow | 编程问答、技术讨论   | ✅ |
| github   | GitHub Trending | 开源项目、编程语言       | ✅ |
| hackernews | Hacker News   | 科技新闻、创业、编程     | ✅ |
| sina_finance | 新浪财经    | 财经新闻、股市资讯       | ✅ |
| eastmoney | 东方财富       | 财经资讯、投资理财       | ✅ |
| xueqiu   | 雪球            | 股票投资、财经社区       | ✅ |
| cls      | 财联社          | 财经快讯、市场动态       | ✅ |
| devto    | DEV Community   | 技术文章、编程           | ✅ |
| lobsters | Lobsters        | 技术新闻、开发者讨论     | ✅ |
| mastodon | Mastodon Trends | 社交热点、网络讨论       | ✅ |
| jinse    | 金色财经        | 财经资讯、市场快讯       | ✅ |
| ithome   | IT之家          | 科技新闻、数码资讯       | ✅ |
| thepaper | 澎湃新闻        | 新闻、社会热点           | ✅ |
| jin10    | 金十数据        | 财经快讯、市场动态       | ✅ |
| wallstreetcn | 华尔街见闻  | 财经新闻、市场分析       | ✅ |
| solidot  | Solidot         | 科技新闻、开源资讯       | ✅ |
| linuxdo  | LinuxDo         | 技术讨论、编程           | ✅ |
| hellogithub | HelloGitHub  | 开源项目、编程           | ✅ |
| nowcoder | 牛客            | 编程问答、技术讨论       | ✅ |
| sina     | 新浪热榜        | 新闻、社会热点、事件     | ✅ |
| netease  | 网易新闻        | 新闻、热点事件、娱乐     | ✅ |
| kuaishou | 快手热榜        | 短视频热点、娱乐         | ✅ |
| guokr    | 果壳            | 科技、科学、深度内容     | ✅ |
| ifeng    | 凤凰网          | 新闻、热点事件           | ✅ |
| cctv     | 央视新闻        | 新闻、热点事件           | ✅ |
| sohu     | 搜狐新闻        | 新闻、娱乐、体育         | ✅ |
| people   | 人民网          | 新闻、热点事件           | ✅ |
| xinhua   | 新华网          | 新闻、热点事件           | ✅ |
| 21jingji | 21财经          | 财经新闻、市场动态       | ✅ |
| chinanews | 中国新闻网     | 新闻、热点事件           | ✅ |
| yicai    | 第一财经        | 财经新闻、商业资讯       | ✅ |
| huxiu    | 虎嗅            | 商业、科技、深度内容     | ✅ |
| ifanr    | 爱范儿          | 科技、数码、生活方式     | ✅ |
| jiemian  | 界面新闻        | 商业新闻、热点事件       | ✅ |
| bbc_zh   | BBC 中文        | 国际新闻、热点事件       | ✅ |
| smzdm    | 什么值得买      | 优惠好价、生活方式、数码资讯 | ✅ |
| qqmusic  | QQ 音乐热歌榜   | 音乐、娱乐               | ✅ |
| steam    | Steam 热销榜    | 游戏                     | ✅ |
| taptap   | TapTap 热门游戏 | 游戏                     | ✅ |
| iqiyi    | 爱奇艺热播榜    | 视频、娱乐               | ✅ |
| producthunt | Product Hunt | 创业、科技               | ✅ |
| huggingface | Hugging Face | AI 模型、开源项目、科技资讯 | ✅ |
| woshipm | 人人都是产品经理 | 产品管理、运营、商业深度内容 | ✅ |
| autohome | 汽车之家精选 | 汽车论坛精选、购车与用车内容 | ✅ |
| dongchedi | 懂车帝文章排行 | 汽车资讯、车型与行业热点 | ✅ |
| aihot | AIHOT | AI 模型、产品、行业、论文与观点精选 | ✅ |
| csdn | CSDN 博客热榜 | 技术文章、开发者博客 | ✅ |
| oschina | 开源中国资讯 | 开源技术、软件更新、开发者动态 | ✅ |
| xianzhi | 先知社区 | 网络安全、漏洞分析与安全研究 | ✅ |
| anquanke | 安全客 | 安全资讯、技术研究与行业动态 | ✅ |
| freebuf | FreeBuf | 网络安全、技术资讯与安全社区 | ✅ |
| secpulse | 安全脉搏 | 安全研究、威胁情报与安全社区 | ✅ |
| bing | 必应热点 | 热门资讯、趋势与综合新闻 | ✅ |

</details>

## 相关项目

- [Hot News 后端](https://github.com/orz-ai/hot_news)：采集、存储、REST API 和 MCP 服务。
- [在线 API 文档](https://news.orz.ai/api/v1/docs)：接口与请求参数。

欢迎通过 Issue 或 Pull Request 参与改进。
