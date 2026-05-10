export type ProductCategory = 'SaaS' | 'Fintech' | 'AI与效率工具' | '社交与内容' | '电商与零售' | '其他'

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