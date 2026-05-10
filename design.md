# Easy Insight - 视觉规范 (Visual Specification)

## 1. 核心设计原则 (Vibe)
* [cite_start]**调性参考**：严格参考 Spotify 的 Encore 设计语言，打造专业且具有 Z 世代审美吸引力的"暗色模式"界面 [cite: 50]。
* [cite_start]**设计导向**：重点是数据的可读性，界面极其清爽，避免信息堆砌 [cite: 3, 11]。

## 2. 色彩体系 (Color Identity)
* [cite_start]**品牌主色 (Primary)**：`#8B61F6` (活力紫)，用于主按钮、品牌标识和关键交互状态 [cite: 50]。
* [cite_start]**辅助色 (Secondary)**：`#F2CE3D` (明亮黄)，用于行动号召 (CTA) 的高亮标注 [cite: 50]。
* [cite_start]**背景系统 (Surface)**：采用极深灰 `#121212` 作为底色 [cite: 50][cite_start]。容器（Card）使用 `#181818`，通过色值区分层级而非投影，确保界面的沉浸感 [cite: 50]。
* [cite_start]**文字颜色**：正文使用 `rgba(255, 255, 255, 0.7)` 以降低视觉疲劳，仅在重点信息处使用纯白 `#FFFFFF` [cite: 51]。

## 3. 组件样式 (Component Library)
* [cite_start]**按钮 (Buttons)**：采用全圆角胶囊型 (Pill Shape) [cite: 50][cite_start]。主按钮为紫色背景，辅助动作为黄色背景，次要动作为线性边框 [cite: 50]。
* [cite_start]**卡片 (Cards)**：统一使用 16px 圆角 (rounded-2xl) [cite: 50][cite_start]。悬停 (Hover) 状态下显示 `border-primary/50` 边框 + 轻微上浮，增加交互反馈 [cite: 50]。

## 4. 排版与布局 (Typography & Layout)
* [cite_start]**排版逻辑**：采用高对比度的字体阶梯，标题使用粗体 (Bold/800) 并通过负间距处理，使其更具张力 [cite: 51]。
* [cite_start]**间距系统**：严格遵循 8px 网格系统（间距皆为 8, 16, 24, 32...），确保 UI 的间距参数具有高度的逻辑性和复用性 [cite: 51]。

## 5. Logo 规范
- 首字母圆形占位符：48x48px，背景 `#8B61F6`，白色粗体文字
- 圆角：full
- 用于产品卡片、轮播卡片、列表视图

## 6. 开发约束 (Tailwind)
* [cite_start]在生成代码时，所有颜色必须基于此规范定义为 Tailwind 变量或使用工具类（如 `bg-[#8B61F6]`） [cite: 60]。

## 7. 预设组件样式
.glass-card — 毛玻璃卡片背景
.gradient-text — 紫金渐变文字
.btn-primary — 紫色背景圆角按钮
.btn-secondary — 深色金属感按钮
.input-field — 大输入框，深色背景，金色聚焦光晕

## 8. 动画规范
轮播翻转/平移：0.5s ease-out
悬停上浮：0.25s ease
页面元素缓动：使用 framer-motion，type: "spring", stiffness: 100, damping: 15
咒语切换：每 3-5 秒淡入淡出切换
长按删除进度动画：linear 3s
折叠/展开动画：0.3s ease-out
Toast 提示：0.2s fade

## 9. 当前实现的组件

| 组件 | 状态 | 说明 |
|------|------|------|
| Carousel (轮播) | ✅ 完成 | 3D翻转，无限循环，自适应居中 |
| ProductCard (完整模式) | ✅ 完成 | 评分进度条，悬停效果 |
| ProductCard (简洁模式) | ✅ 完成 | 无评分进度条，长按删除 |
| Navbar (导航栏) | ✅ 完成 | 半透明背景，响应式 |
| LoadingSpell (魔法药炉) | ⏳ 占位 | 完整版待开发 |
| EmptyState (空状态) | ✅ 完成 | 药柜插画 + 引导文案 |
| ComparisonCard (对比卡片) | ✅ 完成 | 雷达图 + 维度评分/分析 |
| Toast (复制反馈) | ✅ 完成 | AnimatePresence 淡入淡出 |

## 10. 文件结构

```
src/
├── components/
│   ├── Carousel.tsx          # 3D翻转轮播
│   ├── ProductCard.tsx       # 产品卡片（完整/简洁）
│   ├── Navbar.tsx            # 导航栏
│   ├── FlipCarousel.tsx       # 备用轮播（已废弃，仅作备份）
│   └── LoadingSpell.tsx       # 魔法药炉占位
├── pages/
│   ├── Home.tsx              # 首页（扣子API集成）
│   ├── Library.tsx            # 竞品库（LocalStorage）
│   ├── Compare.tsx           # 对比看看
│   ├── About.tsx             # 关于（点击复制 + Toast）
│   └── ProductDetail.tsx     # 产品详情
├── types/
│   └── index.ts              # TypeScript类型（Product, Analysis）
├── hooks/
│   └── useProducts.ts        # 基于LocalStorage的数据Hook
├── lib/
│   └── storage.ts            # LocalStorage工具模块
└── App.tsx                   # 路由配置
```