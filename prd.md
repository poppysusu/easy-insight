一、产品定义与品牌
要素	内容
产品名称	Easy Insight
一句话定位	AI 驱动的竞品洞察工具
世界观	用户是"魔法师"，竞品分析如研究魔法药剂，洞察对手才能施展强大魔法
Logo	紫色巫师帽，尖端有一颗金色十字星
主色调	紫色（神秘、智慧、魔力）
次要色	金色/黄色（星光、启示、点亮洞察
氛围	魔法实验室，神秘但不阴暗，有趣但不幼稚
二、信息架构
顶部横向导航（全局固定，所有入口始终可点击，不置灰）
├── 首页    (/)
├── 竞品库  (/library)
├── 对比看看 (/compare)
└── 关于    (/about)

产品详情页：/product/:id
三、核心工作流
添加产品：首页输入 URL → 回车或点击魔法烧瓶按钮 → 前端清洗 URL → 调用扣子 API

查看分析结果：API 返回后自动跳转 /product/:id，展示雷达图 + 五维分析卡片 + 用户评论

对比产品：在"对比看看"页面拖动卡片，2-4 个产品横向对比（重叠雷达图 + 指标矩阵）

四、页面功能详细描述
4.1 首页（/）
首屏：行业推荐产品卡片 3D 翻转轮播（7 张，无限单向循环，自动播放 3s/张）

巨型输入框（placeholder："贴个链接，试试AI的分析魔法"），右侧魔法烧瓶图标，回车或点击发起分析

分析中：输入框位置显示魔法药炉动画 + 随机切换咒语提示词（每 3-5 秒切换）

最近分析卡片：0 个不显示，最多 3 个横向平铺，居中，最小宽度 240px，最大 320px，间距 16px，移动端堆叠

4.2 产品详情页（/product/:id）
产品基本信息：首字母圆形Logo（紫色背景，白色文字）、名称、分类标签、总评分（五维算术平均）、访问官网链接

五维雷达图（Recharts）：市场与商业化、功能、交互逻辑、视觉、产品迭代

五个维度分析卡片（仅 AI 分析与评分，无滑块修正）

用户整体评论（统一输入框，存入本地）

产品截图展示（页面底部，使用 screenshot_url，加载失败显示占位 + "重新加载截图"按钮）

4.3 竞品库（/library）
空状态：引导式空状态（药柜插画 + "药柜空空如也，先去首页炼制第一支药剂吧！" + 回首页按钮

有产品时：

工具栏（同行）：左侧分类筛选按钮（全部/SaaS/Fintech/AI与效率工具/社交与内容/电商与零售/其他）+ 右侧视图切换图标（网格/列表/按分类分组）

网格视图（默认）：卡片自适应排列，间距 16px，与首页最近分析卡片样式一致，悬停显示删除按钮，长按3秒删除

列表视图：横条卡片，无评分进度条，只显示综合评分

分组视图：按分类分组展示

无搜索框，无多选对比

4.4 对比看看（/compare）
空状态：引导式空状态（"至少需要两瓶药剂才能进行对决，再去首页分析几个产品吧！" + 回首页按钮

有产品时：左侧 200-300px 栏（输入框 + 产品卡片列表，可拖拽），右侧空态引导或横向对比展示

重叠雷达图：多产品不同 RGBA 颜色 + 不同 stroke-dasharray（实线/虚线/点线）区分

操作：一键清空、逐个删除

4.5 关于（/about）
产品 Logo + 名称、简介、愿景、开发者联系方式

点击复制邮箱/小红书ID，复制成功显示 toast 提示

页脚：Easy Insight © 2026

五、分类标签（6 类）
SaaS | Fintech | AI 与效率工具 | 社交与内容 | 电商与零售 | 其他

六、扣子 API 交互
端点：POST https://api.coze.cn/v1/workflow/run

请求头：Authorization: Bearer {token}，Content-Type: application/json

请求体：{ "user_input": "清洗后的产品URL" }

返回结构：

json
{
  "product_name": "产品名称",
  "category": "六选一",
  "市场与商业化": { "评分": 0-10整数, "分析": "文字" },
  "功能": { "评分": 0-10整数, "分析": "文字" },
  "交互逻辑": { "评分": 0-10整数, "分析": "文字" },
  "视觉": { "评分": 0-10整数, "分析": "文字" },
  "产品迭代": { "评分": 0-10整数, "分析": "文字" },
  "screenshot_url": "https://..."
}
七、数据存储
当前：LocalStorage（src/lib/storage.ts）

数据结构（Product 接口）：
{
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

Analysis 结构：
{
  "市场与商业化": { 评分: number; 分析: string };
  "功能": { 评分: number; 分析: string };
  "交互逻辑": { 评分: number; 分析: string };
  "视觉": { 评分: number; 分析: string };
  "产品迭代": { 评分: number; 分析: string };
}

API 函数：
- getProducts(): Product[] - 获取所有产品
- getProductById(id: string): Product | undefined - 根据 ID 获取单个产品
- saveProduct(product: Product): void - 保存/更新产品（新增或更新）
- deleteProduct(id: string): void - 删除产品
- getRecentProducts(n: number = 3): Product[] - 获取最近 n 个已完成产品

初始化：首次访问时自动加载 8 条示例产品数据到 LocalStorage

分析流程：
用户提交 URL → 创建 status: 'analyzing' 占位记录 → Loading 动画
扣子返回 → 更新记录为 'completed' → 跳转详情页
API 失败 → 更新产品 status 为 'failed' → 展示错误提示，允许重试

八、边界与错误状态
API 失败/超时：错误空状态 + 重试按钮
截图加载失败：占位图 + 重新加载按钮
竞品库/对比页数据不足：引导式空状态，按钮回首页
导航入口永远可点击

十、响应式要求
全局导航：桌面端横向，移动端汉堡菜单
各页面移动式自适应，卡片堆叠或隐藏部分信息

十一、当前开发进度（2026-05-05）

✅ 已完成：

**首页（/）**
- 3D翻转轮播组件（7张行业标杆产品，无限循环，3s自动播放）
- 自适应容器居中（动态获取containerWidth）
- 巨型输入框（placeholder："贴个链接，试试AI的分析魔法"）
- 扣子API集成（POST https://api.coze.cn/v1/workflow/run）
- URL去重检查（已分析产品直接跳转详情页）
- 分析状态管理（analyzing → completed/failed）
- 最近分析卡片（最多显示3个，按createdAt降序排序）
- 首字母圆形Logo占位符（48x48，背景#8B61F6）

**竞品库（/library）**
- 三种视图切换：网格视图（默认）、列表视图、分组视图
- 分类筛选：全部/SaaS/Fintech/AI与效率工具/社交与内容/电商与零售/其他
- 产品删除功能：悬停显示删除按钮，长按3秒触发删除，带进度动画
- 空状态：药柜插画 + "药柜空空如也，先去首页炼制第一支药剂吧！"
- LocalStorage 数据持久化

**产品详情页（/product/:id）**
- 产品信息卡片（Logo + 名称 + 分类标签 + 总评分 + 访问官网按钮）
- 左右布局（桌面端）/ 上下布局（移动端）
- 五维雷达图（Recharts，市场/功能/交互/视觉/迭代）
- 评分详情卡片（5维度分段，含分隔线）
- 用户点评（展示/编辑两种状态，字数计数1200字限制，实时保存到LocalStorage）
- 产品截图展示（占位图 + 重新加载按钮）
- 边界处理：加载中/产品不存在/分析失败/重试

**对比看看页（/compare）**
- 左侧产品列表（可拖拽，支持折叠/展开）
- 横向滑动折叠动画（240px → 0，0.3s ease-out）
- 折叠按钮位于分割线上（ChevronLeft/ChevronRight图标）
- 右侧对比区域：空态/1个产品/2-4个产品三种状态
- 苹果风格对比表格（等分列宽，横向滚动）
- 产品对比卡片：基本信息 + 雷达图 + 5维度评分/分析
- 四色雷达图（紫/金/青/橙）
- 清空按钮（Trash2图标，深色背景）
- 移动端：顶部横条产品选择 + 卡片堆叠布局

**关于页（/about）**
- Logo：Wand图标（64x64，主题紫色#8B61F6）
- 产品名称：Easy Insight（28px Bold，紫金渐变）
- 简介文案（两行，白色/70，16px，行高1.75）
- 联系方式：邮箱（mintchocosusu@gmail.com）+ 小红书（957740196）
- 点击复制功能 + toast 反馈（1秒自动消失）
- 页脚：Easy Insight © 2026
- 响应式布局（最大宽度560px）

**数据层**
- src/lib/storage.ts（LocalStorage 工具模块）
- src/types/index.ts（统一类型定义）
- src/hooks/useProducts.ts（基于LocalStorage的数据Hook）
- 8条示例产品数据初始化

**共享组件**
- src/components/ProductCard.tsx（完整模式/简洁模式，支持长按删除）
- src/components/Carousel.tsx（3D翻转轮播）
- src/components/Navbar.tsx（半透明背景，响应式）
- src/components/LoadingSpell.tsx（魔法药炉占位动画）

❌ 待开发：
- 魔法药炉Loading动画（完整版，带咒语切换效果）
- Supabase数据持久化（可选升级方向，目前LocalStorage已满足需求）

**技术栈**
- React 18 + TypeScript + Vite
- Tailwind CSS
- Framer Motion（动画）
- Recharts（雷达图）
- Lucide React（图标）
- LocalStorage（数据持久化）
