"use client";

import { useState } from "react";
import { PUBLIC_API_ORIGIN } from "../../lib/public-api";

const MCP_URL = `${PUBLIC_API_ORIGIN}/mcp`;
const configExample = JSON.stringify({ mcpServers: { "orz-news": { url: MCP_URL } } }, null, 2);
const curlExample = `curl -i '${MCP_URL}' \\
  -H 'Content-Type: application/json' \\
  -H 'Accept: application/json, text/event-stream' \\
  -H 'MCP-Protocol-Version: 2025-11-25' \\
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_hot_news","arguments":{"platform":"weibo","limit":5}}}'`;

const tools = [
  { name: "list_platforms", description: "列出可用的平台代码。", params: "无需参数" },
  { name: "get_hot_news", description: "获取指定平台的热榜。", params: "platform（必填）、date、limit" },
  { name: "search_hot_news", description: "按标题关键词搜索热榜。", params: "keyword（必填）、platform、date、limit" },
  { name: "get_cross_platform_topics", description: "获取已生成的跨平台热点分析。", params: "date、limit" },
  { name: "get_hot_summary", description: "获取已保存的 AI 热点总结。", params: "date；留空返回最新总结" },
];

function CodeBlock({ label, value }: { label: string; value: string }) {
  const [state, setState] = useState<"idle" | "copied" | "error">("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setState("copied");
    } catch {
      setState("error");
    }
  };

  return (
    <div className="min-w-0">
      <div className="mb-2 flex items-center justify-between gap-3">
        <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-200">{label}</h4>
        <button type="button" onClick={copy} className="text-xs font-medium text-primary-600 hover:underline dark:text-primary-400">
          {state === "copied" ? "已复制" : state === "error" ? "复制失败，请手动选择" : "复制"}
        </button>
      </div>
      <pre className="overflow-x-auto rounded-xl bg-gray-950 p-4 text-xs leading-6 text-green-300"><code>{value}</code></pre>
    </div>
  );
}

export default function McpDocs() {
  return (
    <section id="mcp" className="mb-10 scroll-mt-24 rounded-3xl border border-primary-100 bg-white p-6 shadow-card dark:border-gray-700 dark:bg-gray-800 md:p-8" aria-labelledby="mcp-title">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-primary-600 dark:text-primary-400">Model Context Protocol</span>
          <h2 id="mcp-title" className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">MCP 接入文档</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-gray-600 dark:text-gray-300">通过 Streamable HTTP 将热点数据接入支持远程 MCP 的 AI 客户端。工具只读取已保存的数据，不会触发爬虫或重新生成 AI 总结。</p>
        </div>
        <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700 dark:bg-green-900/20 dark:text-green-300">只读 · Streamable HTTP</span>
      </div>

      <div className="mt-6 rounded-2xl border border-primary-100 bg-primary-50/60 p-4 dark:border-primary-900/40 dark:bg-primary-900/10">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-400">MCP 服务地址</p>
        <p className="mt-2 break-all font-mono text-sm font-semibold text-gray-900 dark:text-gray-100">{MCP_URL}</p>
      </div>

      <div className="mt-7 grid gap-5 xl:grid-cols-2">
        <CodeBlock label="客户端配置示例" value={configExample} />
        <CodeBlock label="cURL：获取微博前 5 条热点" value={curlExample} />
      </div>
      <p className="mt-3 text-xs leading-6 text-gray-500 dark:text-gray-400">客户端配置格式因产品而异，需支持远程 Streamable HTTP。自行部署若配置了令牌，请在客户端请求头中设置 Authorization: Bearer &lt;令牌&gt;。</p>

      <h3 className="mt-8 text-base font-bold text-gray-900 dark:text-white">可用工具</h3>
      <div className="mt-3 overflow-x-auto rounded-xl border border-gray-100 dark:border-gray-700">
        <table className="w-full min-w-[580px] text-left text-sm">
          <thead className="bg-gray-50 text-xs text-gray-500 dark:bg-gray-900/50 dark:text-gray-400"><tr><th className="px-4 py-3">工具</th><th className="px-4 py-3">用途</th><th className="px-4 py-3">参数</th></tr></thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-700">{tools.map((tool) => <tr key={tool.name} className="text-gray-600 dark:text-gray-300"><td className="px-4 py-3 font-mono text-xs font-semibold text-primary-600 dark:text-primary-400">{tool.name}</td><td className="px-4 py-3">{tool.description}</td><td className="px-4 py-3 text-xs">{tool.params}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="mt-4 text-xs leading-6 text-gray-500 dark:text-gray-400">日期格式为 YYYY-MM-DD，默认使用 UTC；limit 范围为 1–50。历史热榜为当天最后一次成功爬取的榜单。分析或总结尚未生成时返回暂无结果。</p>
    </section>
  );
}
