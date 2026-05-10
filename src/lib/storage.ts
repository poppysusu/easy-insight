export interface DimensionAnalysis {
  评分: number;
  分析: string;
}

export interface Analysis {
  '市场与商业化': DimensionAnalysis;
  '功能': DimensionAnalysis;
  '交互逻辑': DimensionAnalysis;
  '视觉': DimensionAnalysis;
  '产品迭代': DimensionAnalysis;
}

export interface Product {
  id: string;
  name: string;
  url: string;
  category: string;
  analysis: Analysis;
  totalScore: number;
  screenshotUrl: string;
  userComment: string;
  status: 'analyzing' | 'completed' | 'failed';
  createdAt: string;
  updatedAt: string;
}

const STORAGE_KEY = 'easy_insight_products';

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 11);
}

function getStoredProducts(): Product[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveToStorage(products: Product[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

function initializeDefaultProducts(): Product[] {
  const defaultProducts: Product[] = [
    {
      id: "1",
      name: "Figma",
      url: "https://www.figma.com",
      category: "SaaS",
      totalScore: 94,
      analysis: {
        "市场与商业化": { 评分: 9, 分析: "Figma拥有强大的市场地位，在设计工具领域占据绝对领先优势。凭借浏览器优先策略，成功切入企业市场，商业化路径清晰。" },
        "功能": { 评分: 10, 分析: "矢量编辑、组件系统、原型设计、实时协作等核心功能完善。插件生态丰富，覆盖设计全流程。" },
        "交互逻辑": { 评分: 9, 分析: "多人实时协作是其最大亮点，评论、版本历史、共享库等协同功能设计精妙。拖拽操作流畅自然。" },
        "视觉": { 评分: 10, 分析: "界面简洁克制，工具栏布局合理，暗色模式优雅。设计资产库视觉统一，审美在线。" },
        "产品迭代": { 评分: 9, 分析: "持续快速迭代，Dev Mode、Variables等新功能引领行业。响应用户需求及时，产品路线图清晰。" },
      },
      screenshotUrl: "",
      userComment: "设计工具的协作标杆，组件化思维贯穿产品架构。",
      status: "completed",
      createdAt: "2026-05-03T00:00:00.000Z",
      updatedAt: "2026-05-03T00:00:00.000Z",
    },
    {
      id: "2",
      name: "Stripe",
      url: "https://stripe.com",
      category: "Fintech",
      totalScore: 96,
      analysis: {
        "市场与商业化": { 评分: 10, 分析: "Stripe是金融科技领域的标杆，为全球数百万企业提供支付基础设施。市场覆盖广，品牌认知度高。" },
        "功能": { 评分: 9, 分析: "API设计业界最佳，支付、订阅、风控、全球化等功能完备。文档详尽，集成体验一流。" },
        "交互逻辑": { 评分: 10, 分析: "开发者体验极致，Dashboard清晰易用。支付流程简洁，错误处理友好。" },
        "视觉": { 评分: 9, 分析: "品牌视觉统一，界面专业优雅。品牌元素在产品中一致呈现。" },
        "产品迭代": { 评分: 10, 分析: "持续推出新功能，Stripe Atlas、Sigma等产品延伸自然。技术投入巨大。" },
      },
      screenshotUrl: "",
      userComment: "B端产品与开发者体验的设计教科书。",
      status: "completed",
      createdAt: "2026-05-02T00:00:00.000Z",
      updatedAt: "2026-05-02T00:00:00.000Z",
    },
    {
      id: "3",
      name: "ChatGPT",
      url: "https://chatgpt.com",
      category: "AI与效率工具",
      totalScore: 91,
      analysis: {
        "市场与商业化": { 评分: 10, 分析: "OpenAI凭借ChatGPT引领AI浪潮，用户增长迅猛。Plus订阅模式成功，商业化路径清晰。" },
        "功能": { 评分: 8, 分析: "对话能力强大，插件、GPTs、记忆等功能不断扩展。多模态能力强。" },
        "交互逻辑": { 评分: 9, 分析: "极简对话框设计，降低使用门槛。上下文理解能力强，对话连贯性好。" },
        "视觉": { 评分: 9, 分析: "界面极度简洁，首屏只有对话窗口。视觉干扰最小化，聚焦内容。" },
        "产品迭代": { 评分: 10, 分析: "GPT-4、语音对话、视觉识别等重磅更新频繁。产品路线图雄心勃勃。" },
      },
      screenshotUrl: "",
      userComment: "极简对话式交互确立了LUI新范式。",
      status: "completed",
      createdAt: "2026-05-01T00:00:00.000Z",
      updatedAt: "2026-05-01T00:00:00.000Z",
    },
    {
      id: "4",
      name: "Notion",
      url: "https://www.notion.so",
      category: "AI与效率工具",
      totalScore: 93,
      analysis: {
        "市场与商业化": { 评分: 9, 分析: "Notion作为新一代协作工具，在知识管理和团队协作领域建立了强大的市场地位。" },
        "功能": { 评分: 10, 分析: "Block架构让文档、表格、看板无缝组合。模板生态丰富。" },
        "交互逻辑": { 评分: 9, 分析: "块编辑模式直观高效，斜杠命令提升输入效率。" },
        "视觉": { 评分: 8, 分析: "界面设计简洁现代，暗色模式优雅。" },
        "产品迭代": { 评分: 10, 分析: "持续快速迭代，AI功能集成、数据库增强等功能不断推出。" },
      },
      screenshotUrl: "",
      userComment: "Block架构让文档、表格、看板无缝组合。",
      status: "completed",
      createdAt: "2026-04-30T00:00:00.000Z",
      updatedAt: "2026-04-30T00:00:00.000Z",
    },
    {
      id: "5",
      name: "TikTok",
      url: "https://www.tiktok.com",
      category: "社交与内容",
      totalScore: 90,
      analysis: {
        "市场与商业化": { 评分: 10, 分析: "TikTok席卷全球短视频市场，用户增长迅猛，商业化路径清晰。" },
        "功能": { 评分: 8, 分析: "短视频拍摄、编辑、滤镜等功能完善，直播、电商等延展功能丰富。" },
        "交互逻辑": { 评分: 9, 分析: "全屏沉浸式设计，左右滑动切换视频，操作直观自然。" },
        "视觉": { 评分: 9, 分析: "界面简洁，视觉焦点完全集中在内容上。" },
        "产品迭代": { 评分: 9, 分析: "持续迭代优化，算法推荐精准度不断提升。" },
      },
      screenshotUrl: "",
      userComment: "全屏沉浸式设计与算法分发，重新定义短视频体验。",
      status: "completed",
      createdAt: "2026-04-29T00:00:00.000Z",
      updatedAt: "2026-04-29T00:00:00.000Z",
    },
    {
      id: "6",
      name: "Shopify",
      url: "https://www.shopify.com",
      category: "电商与零售",
      totalScore: 89,
      analysis: {
        "市场与商业化": { 评分: 9, 分析: "Shopify是电商建站领域的领导者，为全球数百万商家提供开店解决方案。" },
        "功能": { 评分: 9, 分析: "电商核心功能完备，主题系统、插件生态、支付物流集成完善。" },
        "交互逻辑": { 评分: 8, 分析: "商家后台清晰易用，主题编辑器拖拽操作直观。" },
        "视觉": { 评分: 8, 分析: "Polaris设计系统确保庞大生态的体验一致性。" },
        "产品迭代": { 评分: 10, 分析: "持续推出新功能，Shopify Fulfillment Network等重磅服务不断完善。" },
      },
      screenshotUrl: "",
      userComment: "Polaris设计系统确保庞大生态的体验一致性。",
      status: "completed",
      createdAt: "2026-04-28T00:00:00.000Z",
      updatedAt: "2026-04-28T00:00:00.000Z",
    },
    {
      id: "7",
      name: "Airbnb",
      url: "https://www.airbnb.com",
      category: "其他",
      totalScore: 92,
      analysis: {
        "市场与商业化": { 评分: 9, 分析: "Airbnb重新定义旅行住宿，建立独特的品牌认知和市场地位。" },
        "功能": { 评分: 9, 分析: "房源管理、预订流程、评价体系等核心功能完善。" },
        "交互逻辑": { 评分: 10, 分析: "搜索预订流程顺畅，情感化设计细节处处体现。" },
        "视觉": { 评分: 10, 分析: "情感化设计的典范，通过视觉叙事建立信任。" },
        "产品迭代": { 评分: 8, 分析: "Experiences等新业务拓展，产品线不断丰富。" },
      },
      screenshotUrl: "",
      userComment: "情感化设计的典范，通过视觉叙事建立信任。",
      status: "completed",
      createdAt: "2026-04-27T00:00:00.000Z",
      updatedAt: "2026-04-27T00:00:00.000Z",
    },
    {
      id: "8",
      name: "Loom",
      url: "https://www.loom.com",
      category: "AI与效率工具",
      totalScore: 87,
      analysis: {
        "市场与商业化": { 评分: 8, 分析: "Loom作为异步视频沟通工具，在远程办公市场建立了独特地位。" },
        "功能": { 评分: 9, 分析: "录屏、编辑、分享等功能完善，AI摘要等新功能不断推出。" },
        "交互逻辑": { 评分: 9, 分析: "录制操作简单，一键分享链接，异步沟通体验流畅。" },
        "视觉": { 评分: 8, 分析: "界面简洁现代，视频预览清晰。" },
        "产品迭代": { 评分: 9, 分析: "持续迭代，AI功能集成、编辑能力增强。" },
      },
      screenshotUrl: "",
      userComment: "异步视频沟通先驱，录屏与消息无缝融合。",
      status: "completed",
      createdAt: "2026-04-26T00:00:00.000Z",
      updatedAt: "2026-04-26T00:00:00.000Z",
    },
  ];

  return defaultProducts;
}

function ensureInitialized(): void {
  const products = getStoredProducts();
  if (products.length === 0) {
    saveToStorage(initializeDefaultProducts());
  }
}

export function getProducts(): Product[] {
  ensureInitialized();
  return getStoredProducts();
}

export function getProductById(id: string): Product | undefined {
  ensureInitialized();
  return getStoredProducts().find(p => p.id === id);
}

export function saveProduct(product: Product): void {
  const products = getStoredProducts();
  const index = products.findIndex(p => p.id === product.id);

  if (index >= 0) {
    products[index] = { ...product, updatedAt: new Date().toISOString() };
  } else {
    products.push(product);
  }

  saveToStorage(products);
}

export function deleteProduct(id: string): void {
  const products = getStoredProducts().filter(p => p.id !== id);
  saveToStorage(products);
}

export function getRecentProducts(n: number = 3): Product[] {
  ensureInitialized();
  return getStoredProducts()
    .filter(p => p.status === 'completed')
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, n);
}

export function createProduct(url: string): Product {
  const cleanedUrl = url.startsWith('http') ? url : `https://${url}`;
  const hostname = new URL(cleanedUrl).hostname.replace('www.', '');

  return {
    id: generateId(),
    name: hostname.charAt(0).toUpperCase() + hostname.slice(1).split('.')[0],
    url: cleanedUrl,
    category: '其他',
    analysis: {
      "市场与商业化": { 评分: 0, 分析: "" },
      "功能": { 评分: 0, 分析: "" },
      "交互逻辑": { 评分: 0, 分析: "" },
      "视觉": { 评分: 0, 分析: "" },
      "产品迭代": { 评分: 0, 分析: "" },
    },
    totalScore: 0,
    screenshotUrl: "",
    userComment: "",
    status: 'analyzing',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export function calculateTotalScore(analysis: Analysis): number {
  const scores = Object.values(analysis).map(d => d.评分);
  const validScores = scores.filter(s => s > 0);
  if (validScores.length === 0) return 0;
  return Math.round((validScores.reduce((a, b) => a + b, 0) / validScores.length) * 10) / 10;
}