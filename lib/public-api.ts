export type ApiParameter = {
  name: string;
  required?: boolean;
  placeholder?: string;
  placeholderKey?: string;
  defaultValue?: string;
  type?: "text" | "date" | "number" | "url" | "select";
  options?: Array<{ value: string; labelKey: string }>;
};

export const PUBLIC_API_ORIGIN = "https://news.orz.ai";

export type PublicApiGroup = "hotLists" | "analysis" | "aiSummary" | "tools" | "system";

export type PublicEndpoint = {
  id: string;
  group: PublicApiGroup;
  path: string;
  parameters: ApiParameter[];
};

const date: ApiParameter = {
  name: "date",
  type: "date",
};

const refresh: ApiParameter = {
  name: "refresh",
  type: "select",
  options: [
    { value: "", labelKey: "defaultFalse" },
    { value: "true", labelKey: "true" },
    { value: "false", labelKey: "false" },
  ],
};

const platforms: ApiParameter = {
  name: "platforms",
  placeholder: "baidu,weibo,zhihu",
};

export const PUBLIC_ENDPOINTS: PublicEndpoint[] = [
  {
    id: "platform-news",
    group: "hotLists",
    path: "/api/v1/dailynews/",
    parameters: [
      { name: "platform", required: true, defaultValue: "baidu", placeholder: "baidu" },
      date,
    ],
  },
  {
    id: "all-news",
    group: "hotLists",
    path: "/api/v1/dailynews/all",
    parameters: [date],
  },
  {
    id: "multi-news",
    group: "hotLists",
    path: "/api/v1/dailynews/multi",
    parameters: [{ ...platforms, required: true, defaultValue: "baidu,weibo,zhihu" }, date],
  },
  {
    id: "search-news",
    group: "hotLists",
    path: "/api/v1/dailynews/search",
    parameters: [
      { name: "keyword", required: true, defaultValue: "AI", placeholder: "AI" },
      platforms,
      date,
      { name: "limit", type: "number", defaultValue: "20", placeholder: "20" },
    ],
  },
  {
    id: "trend-analysis",
    group: "analysis",
    path: "/api/v1/analysis/trend",
    parameters: [
      date,
      {
        name: "type",
        type: "select",
        defaultValue: "main",
        options: [
          { value: "main", labelKey: "main" },
          { value: "platform", labelKey: "platform" },
          { value: "cross", labelKey: "cross" },
          { value: "advanced", labelKey: "advanced" },
        ],
      },
    ],
  },
  { id: "platform-comparison", group: "analysis", path: "/api/v1/analysis/platform-comparison", parameters: [date] },
  { id: "cross-platform", group: "analysis", path: "/api/v1/analysis/cross-platform", parameters: [date, refresh] },
  { id: "advanced-analysis", group: "analysis", path: "/api/v1/analysis/advanced", parameters: [date, refresh] },
  { id: "prediction", group: "analysis", path: "/api/v1/analysis/prediction", parameters: [date] },
  {
    id: "keyword-cloud",
    group: "analysis",
    path: "/api/v1/analysis/keyword-cloud",
    parameters: [
      date,
      platforms,
      { name: "category", placeholderKey: "categoryExample" },
      { name: "keyword_count", type: "number", defaultValue: "200", placeholder: "200" },
      refresh,
    ],
  },
  {
    id: "data-visualization",
    group: "analysis",
    path: "/api/v1/analysis/data-visualization",
    parameters: [date, platforms, refresh],
  },
  {
    id: "trend-forecast",
    group: "analysis",
    path: "/api/v1/analysis/trend-forecast",
    parameters: [
      date,
      {
        name: "time_range",
        type: "select",
        defaultValue: "24h",
        options: [
          { value: "24h", labelKey: "24h" },
          { value: "7d", labelKey: "7d" },
          { value: "30d", labelKey: "30d" },
        ],
      },
      refresh,
    ],
  },
  { id: "hot-summary", group: "aiSummary", path: "/api/v1/llm/hot-summary", parameters: [date, refresh] },
  { id: "latest-summary", group: "aiSummary", path: "/api/v1/llm/hot-summary/latest", parameters: [] },
  {
    id: "website-meta",
    group: "tools",
    path: "/api/v1/tools/website-meta/",
    parameters: [
      { name: "url", required: true, type: "url", defaultValue: "https://v2ex.com/", placeholder: "https://example.com/" },
    ],
  },
  { id: "health", group: "system", path: "/health", parameters: [] },
];
