"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { PUBLIC_API_ORIGIN } from "../../lib/public-api";

const MCP_URL = `${PUBLIC_API_ORIGIN}/mcp`;
const configExample = JSON.stringify({ mcpServers: { "orz-news": { url: MCP_URL } } }, null, 2);
const curlExample = `curl -i '${MCP_URL}' \\
  -H 'Content-Type: application/json' \\
  -H 'Accept: application/json, text/event-stream' \\
  -H 'MCP-Protocol-Version: 2025-11-25' \\
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_hot_news","arguments":{"platform":"weibo","limit":5}}}'`;

const tools = ["list_platforms", "get_hot_news", "search_hot_news", "get_cross_platform_topics", "get_hot_summary"];

function CodeBlock({ label, value }: { label: string; value: string }) {
  const t = useTranslations("apiDocs");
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
          {state === "copied"
            ? t("request.copied")
            : state === "error"
              ? t("request.copyFailed")
              : t("request.copy")}
        </button>
      </div>
      <pre className="overflow-x-auto rounded-xl bg-gray-950 p-4 text-xs leading-6 text-green-300"><code>{value}</code></pre>
    </div>
  );
}

export default function McpDocs() {
  const t = useTranslations("apiDocs.mcp");

  return (
    <section id="mcp" className="mb-10 scroll-mt-24 rounded-3xl border border-primary-100 bg-white p-6 shadow-card dark:border-gray-700 dark:bg-gray-800 md:p-8" aria-labelledby="mcp-title">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-primary-600 dark:text-primary-400">Model Context Protocol</span>
          <h2 id="mcp-title" className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
            {t("title")}
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-gray-600 dark:text-gray-300">
            {t("description")}
          </p>
        </div>
        <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700 dark:bg-green-900/20 dark:text-green-300">
          {t("badge")}
        </span>
      </div>

      <div className="mt-6 rounded-2xl border border-primary-100 bg-primary-50/60 p-4 dark:border-primary-900/40 dark:bg-primary-900/10">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-400">
          {t("serverUrl")}
        </p>
        <p className="mt-2 break-all font-mono text-sm font-semibold text-gray-900 dark:text-gray-100">{MCP_URL}</p>
      </div>

      <div className="mt-7 grid gap-5 xl:grid-cols-2">
        <CodeBlock label={t("clientConfig")} value={configExample} />
        <CodeBlock label={t("curlExample")} value={curlExample} />
      </div>
      <p className="mt-3 text-xs leading-6 text-gray-500 dark:text-gray-400">
        {t.rich("configHint", {
          code: (chunks) => <code className="rounded bg-gray-100 px-1 py-0.5 dark:bg-gray-700">{chunks}</code>,
        })}
      </p>

      <h3 className="mt-8 text-base font-bold text-gray-900 dark:text-white">{t("toolsTitle")}</h3>
      <div className="mt-3 overflow-x-auto rounded-xl border border-gray-100 dark:border-gray-700">
        <table className="w-full min-w-[580px] text-left text-sm">
          <thead className="bg-gray-50 text-xs text-gray-500 dark:bg-gray-900/50 dark:text-gray-400">
            <tr>
              <th className="px-4 py-3">{t("table.tool")}</th>
              <th className="px-4 py-3">{t("table.purpose")}</th>
              <th className="px-4 py-3">{t("table.parameters")}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
            {tools.map((tool) => (
              <tr key={tool} className="text-gray-600 dark:text-gray-300">
                <td className="px-4 py-3 font-mono text-xs font-semibold text-primary-600 dark:text-primary-400">{tool}</td>
                <td className="px-4 py-3">{t(`tools.${tool}.description`)}</td>
                <td className="px-4 py-3 text-xs">{t(`tools.${tool}.params`)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-xs leading-6 text-gray-500 dark:text-gray-400">{t("footnote")}</p>
    </section>
  );
}
