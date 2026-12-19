Backend project: [Hot News](https://github.com/orz-ai/hot_news)

Live Demo: [Hot News](https://news.orz.ai/)

[中文文档](README.md) | English

# Hot News - Trending Content Aggregation Platform

Hot News is a modern trending content aggregation platform built with Next.js, TypeScript, Tailwind CSS, and Framer Motion. It aggregates popular content from 68 mainstream platforms, including social media, news, tech communities, video platforms, and more, allowing users to quickly stay updated with trending topics across the web.

![Hot News](https://news.orz.ai/wp-content/uploads/2025/09/1759164896-Snipaste_2025-09-30_00-54-07.png)

## Key Features

- **Multi-platform Support**: Supports 68 mainstream platforms including Baidu, Weibo, Zhihu, Bilibili, and more
- **Real-time Updates**: Automatically updates trending data from all platforms every 30 minutes
- **Responsive Design**: Perfect adaptation for both desktop and mobile devices
- **Rich Animations**: Smooth page transitions and animation effects powered by Framer Motion
- **Dark Mode**: Support for light/dark theme switching to protect eye health
- **Performance Optimized**: Built with Next.js best practices ensuring fast loading and optimal performance

## Supported Platforms

| Platform Code | Platform Name      | Content Type                                |
| ------------- | ------------------ | ------------------------------------------- |
| baidu         | Baidu Hot Search   | Social trends, entertainment, events        |
| shaoshupai    | Sspai              | Tech, digital, lifestyle                    |
| weibo         | Weibo Hot Search   | Social media trends, entertainment, events  |
| zhihu         | Zhihu Hot List     | Q&A, in-depth content, social trends        |
| 36kr          | 36Kr               | Tech startups, business news                |
| 52pojie       | 52Pojie Forum      | Technology, software, security              |
| bilibili      | Bilibili           | Videos, anime, gaming, lifestyle            |
| douban        | Douban             | Books, movies, music, culture               |
| hupu          | Hupu               | Sports, gaming, digital                     |
| tieba         | Baidu Tieba        | Interest communities, topic discussions     |
| juejin        | Juejin             | Programming, technical articles             |
| douyin        | Douyin             | Short video trends, entertainment           |
| v2ex          | V2EX               | Technology, programming, creativity         |
| jinritoutiao  | Toutiao            | News, trending events                       |
| tenxunwang    | Tencent News       | General news, entertainment, technology     |
| stackoverflow | Stack Overflow     | Programming Q&A, technical discussions      |
| github        | GitHub Trending    | Open source projects, programming languages |
| hackernews    | Hacker News        | Tech news, startups, programming            |
| sina_finance  | Sina Finance       | Financial news, stock market information    |
| eastmoney     | East Money         | Financial information, investment services  |
| xueqiu        | Xueqiu             | Stock investment, financial community       |
| cls           | Cailianpress       | Financial news, market updates              |
| devto         | DEV Community      | Technical articles, programming             |
| lobsters      | Lobsters           | Technology news, developer discussions      |
| mastodon      | Mastodon Trends    | Social trends, fediverse discussions        |
| jinse         | Jinse Finance      | Financial news, market updates              |
| ithome        | IT之家              | Technology and digital news                 |
| thepaper      | The Paper          | News and social trends                      |
| jin10         | Jin10              | Financial flash news, market updates        |
| wallstreetcn  | WallstreetCN       | Financial news, market analysis             |
| solidot       | Solidot            | Technology news, open-source community      |
| linuxdo       | LinuxDo            | Technology discussions, programming         |
| hellogithub   | HelloGitHub        | Open-source projects, programming           |
| nowcoder      | NowCoder           | Programming Q&A, technology discussions     |
| sina          | Sina Hot List      | News, social trends, events                 |
| netease       | NetEase News       | News, trending events, entertainment        |
| kuaishou      | Kuaishou           | Short-video trends, entertainment           |
| guokr         | Guokr              | Science, technology, in-depth content       |
| ifeng         | ifeng News         | News and trending events                    |
| cctv          | CCTV News          | News and trending events                    |
| sohu          | Sohu News          | News, entertainment, sports                 |
| people        | People's Daily     | News and trending events                    |
| xinhua        | Xinhua News        | News and trending events                    |
| 21jingji      | 21st Century       | Business news and market updates            |
| chinanews     | China News         | News and trending events                    |
| yicai         | Yicai              | Business and financial news                 |
| huxiu         | Huxiu              | Business, technology and culture            |
| ifanr         | ifanr              | Technology, digital products and lifestyle  |
| jiemian       | Jiemian News       | Business and general news                   |
| bbc_zh        | BBC Chinese        | International news and trending events      |
| smzdm         | SMZDM              | Deals, lifestyle and digital trends         |
| qqmusic       | QQ Music           | Music and entertainment                     |
| steam         | Steam              | Gaming                                      |
| taptap        | TapTap             | Gaming                                      |
| iqiyi         | iQIYI              | Video and entertainment                     |
| producthunt   | Product Hunt       | Startups and technology                     |
| huggingface   | Hugging Face       | AI models, open source and tech news        |
| woshipm       | Woshipm            | Product management, operations and business |
| autohome      | Autohome Featured  | Automotive forum posts, buying and ownership |
| dongchedi     | Dongchedi Rankings | Automotive news, models and industry trends |
| aihot         | AIHOT              | AI models, products, industry, papers and opinions |
| csdn          | CSDN Blog Rankings | Technical articles and developer blogs       |
| oschina       | OSChina News       | Open-source news, software releases and developer updates |
| xianzhi       | Xianzhi Community  | Cybersecurity research, vulnerability analysis and security insights |
| anquanke      | Anquanke           | Security news, research and industry updates |
| freebuf       | FreeBuf            | Cybersecurity news, research and community updates |
| secpulse      | Security Pulse     | Security research, threat intelligence and community insights |
| bing          | Bing Trending      | Stories, trends and general news from the Bing homepage |

## Tech Stack

- [Next.js](https://nextjs.org/) - React framework with server-side rendering and static generation
- [TypeScript](https://www.typescriptlang.org/) - Type-safe JavaScript superset
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Framer Motion](https://www.framer.com/motion/) - Powerful animation library
- [Axios](https://axios-http.com/) - Promise-based HTTP client
- [Headless UI](https://headlessui.dev/) - Unstyled UI component library

## Quick Start

1. Clone the repository

```bash
git clone https://github.com/orz-ai/hot_news_front.git
cd hot_news_front
```

2. Install dependencies

```bash
npm install
# or
yarn install
```

3. Configure environment variables

```bash
# Copy environment variables example file
cp .env.example .env.local

# Edit .env.local file as needed
```

4. Start the development server

```bash
npm run dev
# or
yarn dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Environment Variables

The project uses the following environment variables:

| Variable Name            | Description                                             | Default Value                         |
| ------------------------ | ------------------------------------------------------- | ------------------------------------- |
| NEXT_PUBLIC_API_BASE_URL | Browser-facing API URL, embedded during image builds   | https://news.orz.ai/api/v1/dailynews/ |
| SERVER_API_BASE_URL      | API URL used by the Next.js server at container runtime | https://news.orz.ai/api/v1/dailynews/ |
| NEXT_PUBLIC_GA_ID        | Google Analytics ID, embedded during image builds       | Empty                                 |

## Docker Deployment

The repository includes a `Dockerfile`, `docker-compose.yml`, and `docker-compose.release.yml`. The image uses a multi-stage Next.js standalone build, runs as a non-root user, and exposes `/health` for container health checks.

`NEXT_PUBLIC_API_BASE_URL` is embedded in the browser bundle, so changing it requires rebuilding the image. `SERVER_API_BASE_URL` is used only by the Next.js server and can be changed when the container starts. Inside a container, `localhost` refers to the container itself; use `host.docker.internal` when connecting to a backend running on the host.

1. Create the environment file:

   ```bash
   cp .env.example .env
   ```

2. The default configuration uses the API at `https://news.orz.ai`. To connect to your own backend, set:

   ```env
   NEXT_PUBLIC_API_BASE_URL=http://localhost:18080/api/v1/dailynews/
   SERVER_API_BASE_URL=http://host.docker.internal:18080/api/v1/dailynews/
   ```

   For production, use the public API domain that browsers can reach for `NEXT_PUBLIC_API_BASE_URL`.

3. Build and start the service:

   ```bash
   docker compose up -d --build
   ```

4. Check the service:

   ```bash
   docker compose ps
   curl http://127.0.0.1:3001/health
   ```

The frontend is available at `http://127.0.0.1:3001`. Use `docker compose logs -f frontend` to view logs and `docker compose down` to stop the service. Change the host port with `HOTNEWS_FRONTEND_PORT`.

### Publish and Use the Frontend Image

Maintainers can publish the frontend image to Docker Hub:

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

Users do not need to clone the full source code. They only need `docker-compose.release.yml` and `.env`:

```bash
cp .env.example .env
# Update HOTNEWS_FRONTEND_IMAGE, SERVER_API_BASE_URL, and HOTNEWS_FRONTEND_PORT as needed
docker compose -f docker-compose.release.yml pull
docker compose -f docker-compose.release.yml up -d
```

`docker-compose.release.yml` pulls the published frontend image and does not build source locally. The browser-facing API URL is fixed when the image is built; rebuild and publish the image with new build arguments to change it.

## API Usage

Hot News also provides API services that allow developers to fetch trending data from various platforms.

```shell
GET https://news.orz.ai/api/v1/dailynews/?platform=baidu
```

For detailed API documentation, please refer to [here](#).

## Contributing

Pull Requests and Issues are welcome.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
