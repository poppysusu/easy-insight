export interface ProductAnalysis {
  '市场与商业化': number;
  '功能': number;
  '交互逻辑': number;
  '视觉': number;
  '产品迭代': number;
}

export interface ProductData {
  id: string;
  name: string;
  url: string;
  category: string;
  total_score: number;
  analysis: ProductAnalysis;
  user_comment: string;
  created_at: string;
}

export const productsData: ProductData[] = [
  {
    id: "1",
    name: "Figma",
    url: "https://www.figma.com",
    category: "SaaS",
    total_score: 94,
    analysis: { "市场与商业化": 9, "功能": 10, "交互逻辑": 9, "视觉": 10, "产品迭代": 9 },
    user_comment: "设计工具的协作标杆，组件化思维贯穿产品架构。",
    created_at: "2026-05-03"
  },
  {
    id: "2",
    name: "Stripe",
    url: "https://stripe.com",
    category: "Fintech",
    total_score: 96,
    analysis: { "市场与商业化": 10, "功能": 9, "交互逻辑": 10, "视觉": 9, "产品迭代": 10 },
    user_comment: "B端产品与开发者体验的设计教科书。",
    created_at: "2026-05-02"
  },
  {
    id: "3",
    name: "ChatGPT",
    url: "https://chatgpt.com",
    category: "AI 工具",
    total_score: 91,
    analysis: { "市场与商业化": 10, "功能": 8, "交互逻辑": 9, "视觉": 9, "产品迭代": 10 },
    user_comment: "极简对话式交互确立了LUI新范式。",
    created_at: "2026-05-01"
  },
  {
    id: "4",
    name: "Notion",
    url: "https://www.notion.so",
    category: "效率工具",
    total_score: 93,
    analysis: { "市场与商业化": 9, "功能": 10, "交互逻辑": 9, "视觉": 8, "产品迭代": 10 },
    user_comment: "Block架构让文档、表格、看板无缝组合。",
    created_at: "2026-04-30"
  },
  {
    id: "5",
    name: "TikTok",
    url: "https://www.tiktok.com",
    category: "社交与内容",
    total_score: 90,
    analysis: { "市场与商业化": 10, "功能": 8, "交互逻辑": 9, "视觉": 9, "产品迭代": 9 },
    user_comment: "全屏沉浸式设计与算法分发，重新定义短视频体验。",
    created_at: "2026-04-29"
  },
  {
    id: "6",
    name: "Shopify",
    url: "https://www.shopify.com",
    category: "电商与零售",
    total_score: 89,
    analysis: { "市场与商业化": 9, "功能": 9, "交互逻辑": 8, "视觉": 8, "产品迭代": 10 },
    user_comment: "Polaris设计系统确保庞大生态的体验一致性。",
    created_at: "2026-04-28"
  },
  {
    id: "7",
    name: "Airbnb",
    url: "https://www.airbnb.com",
    category: "其他",
    total_score: 92,
    analysis: { "市场与商业化": 9, "功能": 9, "交互逻辑": 10, "视觉": 10, "产品迭代": 8 },
    user_comment: "情感化设计的典范，通过视觉叙事建立信任。",
    created_at: "2026-04-27"
  },
  {
    id: "8",
    name: "Loom",
    url: "https://www.loom.com",
    category: "效率工具",
    total_score: 87,
    analysis: { "市场与商业化": 8, "功能": 9, "交互逻辑": 9, "视觉": 8, "产品迭代": 9 },
    user_comment: "异步视频沟通先驱，录屏与消息无缝融合。",
    created_at: "2026-04-26"
  }
];