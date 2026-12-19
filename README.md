后端项目戳这里：[热点速览](https://github.com/orz-ai/hot_news)

线上地址：[热点速览](https://news.orz.ai/)

中文文档 | [English](README_EN.md)

# 热点速览 - 全网热点聚合平台

热点速览是一个使用 Next.js, TypeScript, Tailwind CSS 和 Framer Motion 构建的现代化热点内容聚合平台。它汇聚了来自 68 个主流平台的热门内容，包括社交媒体、新闻资讯、技术社区、视频平台等多种类型，让用户能够快速了解全网热点。
![热点速览](https://orz.ai/wp-content/uploads/2025/09/1759164896-Snipaste_2025-09-30_00-54-07.png)

## 主要特性

- **多平台支持**：支持 68 个主流平台，包括百度、微博、知乎、B站等
- **实时更新**：每 30 分钟自动更新所有平台的热点数据
- **响应式设计**：完美适配桌面端和移动端
- **丰富动效**：使用 Framer Motion 提供流畅的页面过渡和动画效果
- **暗色模式**：支持明暗主题切换，保护眼睛健康
- **性能优化**：使用 Next.js 的最佳实践，确保页面加载速度和性能

## 支持的平台

| 平台代码 | 平台名称        | 内容类型                 |
| -------- | --------------- | ------------------------ |
| baidu    | 百度热搜        | 社会热点、娱乐、事件     |
| shaoshupai | 少数派        | 科技、数码、生活方式     |
| weibo    | 微博热搜        | 社交媒体热点、娱乐、事件 |
| zhihu    | 知乎热榜        | 问答、深度内容、社会热点 |
| 36kr     | 36氪            | 科技创业、商业资讯       |
| 52pojie  | 吾爱破解        | 技术、软件、安全         |
| bilibili | 哔哩哔哩        | 视频、动漫、游戏、生活   |
| douban   | 豆瓣            | 书影音、文化、讨论       |
| hupu     | 虎扑            | 体育、游戏、数码         |
| tieba    | 百度贴吧        | 兴趣社区、话题讨论       |
| juejin   | 掘金            | 编程、技术文章           |
| douyin   | 抖音            | 短视频热点、娱乐         |
| v2ex     | V2EX            | 技术、编程、创意         |
| jinritoutiao | 今日头条    | 新闻、热点事件           |
| tenxunwang | 腾讯网        | 综合新闻、娱乐、科技     |
| stackoverflow | Stack Overflow | 编程问答、技术讨论   |
| github   | GitHub Trending | 开源项目、编程语言       |
| hackernews | Hacker News   | 科技新闻、创业、编程     |
| sina_finance | 新浪财经    | 财经新闻、股市资讯       |
| eastmoney | 东方财富       | 财经资讯、投资理财       |
| xueqiu   | 雪球            | 股票投资、财经社区       |
| cls      | 财联社          | 财经快讯、市场动态       |
| devto    | DEV Community   | 技术文章、编程           |
| lobsters | Lobsters        | 技术新闻、开发者讨论     |
| mastodon | Mastodon Trends | 社交热点、网络讨论       |
| jinse    | 金色财经        | 财经资讯、市场快讯       |
| ithome   | IT之家          | 科技新闻、数码资讯       |
| thepaper | 澎湃新闻        | 新闻、社会热点           |
| jin10    | 金十数据        | 财经快讯、市场动态       |
| wallstreetcn | 华尔街见闻  | 财经新闻、市场分析       |
| solidot  | Solidot         | 科技新闻、开源资讯       |
| linuxdo  | LinuxDo         | 技术讨论、编程           |
| hellogithub | HelloGitHub  | 开源项目、编程           |
| nowcoder | 牛客            | 编程问答、技术讨论       |
| sina     | 新浪热榜        | 新闻、社会热点、事件     |
| netease  | 网易新闻        | 新闻、热点事件、娱乐     |
| kuaishou | 快手热榜        | 短视频热点、娱乐         |
| guokr    | 果壳            | 科技、科学、深度内容     |
| ifeng    | 凤凰网          | 新闻、热点事件           |
| cctv     | 央视新闻        | 新闻、热点事件           |
| sohu     | 搜狐新闻        | 新闻、娱乐、体育         |
| people   | 人民网          | 新闻、热点事件           |
| xinhua   | 新华网          | 新闻、热点事件           |
| 21jingji | 21财经          | 财经新闻、市场动态       |
| chinanews | 中国新闻网     | 新闻、热点事件           |
| yicai    | 第一财经        | 财经新闻、商业资讯       |
| huxiu    | 虎嗅            | 商业、科技、深度内容     |
| ifanr    | 爱范儿          | 科技、数码、生活方式     |
| jiemian  | 界面新闻        | 商业新闻、热点事件       |
| bbc_zh   | BBC 中文        | 国际新闻、热点事件       |
| smzdm    | 什么值得买      | 优惠好价、生活方式、数码资讯 |
| qqmusic  | QQ 音乐热歌榜   | 音乐、娱乐               |
| steam    | Steam 热销榜    | 游戏                     |
| taptap   | TapTap 热门游戏 | 游戏                     |
| iqiyi    | 爱奇艺热播榜    | 视频、娱乐               |
| producthunt | Product Hunt | 创业、科技               |
| huggingface | Hugging Face | AI 模型、开源项目、科技资讯 |
| woshipm | 人人都是产品经理 | 产品管理、运营、商业深度内容 |
| autohome | 汽车之家精选 | 汽车论坛精选、购车与用车内容 |
| dongchedi | 懂车帝文章排行 | 汽车资讯、车型与行业热点 |
| aihot | AIHOT | AI 模型、产品、行业、论文与观点精选 |
| csdn | CSDN 博客热榜 | 技术文章、开发者博客 |
| oschina | 开源中国资讯 | 开源技术、软件更新、开发者动态 |
| xianzhi | 先知社区 | 网络安全、漏洞分析与安全研究 |
| anquanke | 安全客 | 安全资讯、技术研究与行业动态 |
| freebuf | FreeBuf | 网络安全、技术资讯与安全社区 |
| secpulse | 安全脉搏 | 安全研究、威胁情报与安全社区 |
| bing | 必应热点 | 热门资讯、趋势与综合新闻 |

## 技术栈

- [Next.js](https://nextjs.org/) - React 框架，提供服务端渲染和静态生成
- [TypeScript](https://www.typescriptlang.org/) - 类型安全的 JavaScript 超集
- [Tailwind CSS](https://tailwindcss.com/) - 实用性优先的 CSS 框架
- [Framer Motion](https://www.framer.com/motion/) - 强大的动画库
- [Axios](https://axios-http.com/) - 基于 Promise 的 HTTP 客户端
- [Headless UI](https://headlessui.dev/) - 无样式的 UI 组件库

## 快速开始

1. 克隆仓库

```bash
git clone https://github.com/orz-ai/hot_news_front.git
cd hot_news_front
```

2. 安装依赖

```bash
npm install
# 或
yarn install
```

3. 配置环境变量

```bash
# 复制环境变量示例文件
cp .env.example .env.local

# 根据需要编辑 .env.local 文件
```

4. 启动开发服务器

```bash
npm run dev
# 或
yarn dev
```

5. 在浏览器中打开 [http://localhost:3000](http://localhost:3000)

## 环境变量

项目使用以下环境变量：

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

## API 使用

热点速览还提供了 API 服务，允许开发者获取各平台的热点数据。

```shell
GET https://news.orz.ai/api/v1/dailynews/?platform=baidu
```

详细的 API 文档请参考[此处](#)。

## 贡献指南

欢迎提交 Pull Request 和 Issue。

## 许可证

本项目采用 MIT 许可证。详见 [LICENSE](LICENSE) 文件。
