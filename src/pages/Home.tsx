import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FlaskConical, ArrowRight } from 'lucide-react';
import LoadingSpell from '@/components/LoadingSpell';
import ProductCard from '@/components/ProductCard';
import Carousel from '@/components/Carousel';
import { getRecentProducts, getProducts, saveProduct, type Product } from '@/lib/storage';

const CATEGORY_COLORS: Record<string, string> = {
  '全部': '#8B61F6',
  'SaaS': '#3B82F6',
  'Fintech': '#10B981',
  'AI与效率工具': '#F59E0B',
  '社交与内容': '#EC4899',
  '电商与零售': '#84CC16',
  '其他': '#6B7280',
  'AI 与效率工具': '#F59E0B',
};

export default function Home() {
  const navigate = useNavigate();
  const [url, setUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [recentProducts, setRecentProducts] = useState<Product[]>([]);

  useEffect(() => {
    setRecentProducts(getRecentProducts(3));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    const cleanedUrl = url.startsWith('http') ? url : `https://${url}`;

    const existingProducts = getProducts();
    const existing = existingProducts.find(p => p.url === cleanedUrl && p.status === 'completed');
    if (existing) {
      navigate(`/product/${existing.id}`);
      return;
    }

    setIsLoading(true);

    try {
      const analyzingProduct: Product = {
        id: Date.now().toString(36) + Math.random().toString(36).substring(2, 11),
        name: new URL(cleanedUrl).hostname.replace('www.', '').split('.')[0].charAt(0).toUpperCase() +
              new URL(cleanedUrl).hostname.replace('www.', '').split('.')[0].slice(1),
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

      saveProduct(analyzingProduct);

      const response = await fetch('https://api.coze.cn/v1/workflow/run', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${import.meta.env.VITE_COZE_API_TOKEN || ''}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user_input: cleanedUrl,
        }),
      });

      if (!response.ok) {
        throw new Error('API request failed');
      }

      const data = await response.json();

      if (data.code === 0 && data.data) {
        const result = data.data;
        const analysis = {
          "市场与商业化": { 评分: result["市场与商业化"]?.评分 || 0, 分析: result["市场与商业化"]?.分析 || "" },
          "功能": { 评分: result["功能"]?.评分 || 0, 分析: result["功能"]?.分析 || "" },
          "交互逻辑": { 评分: result["交互逻辑"]?.评分 || 0, 分析: result["交互逻辑"]?.分析 || "" },
          "视觉": { 评分: result["视觉"]?.评分 || 0, 分析: result["视觉"]?.分析 || "" },
          "产品迭代": { 评分: result["产品迭代"]?.评分 || 0, 分析: result["产品迭代"]?.分析 || "" },
        };

        const validScores = Object.values(analysis).map(d => d.评分).filter(s => s > 0);
        const totalScore = validScores.length > 0
          ? Math.round((validScores.reduce((a, b) => a + b, 0) / validScores.length) * 10) / 10
          : 0;

        const updatedProduct: Product = {
          ...analyzingProduct,
          name: result.product_name || analyzingProduct.name,
          category: result.category || '其他',
          analysis,
          totalScore,
          screenshotUrl: result.screenshot_url || "",
          status: 'completed',
          updatedAt: new Date().toISOString(),
        };

        saveProduct(updatedProduct);
        navigate(`/product/${updatedProduct.id}`);
      } else {
        const failedProduct: Product = {
          ...analyzingProduct,
          status: 'failed',
          updatedAt: new Date().toISOString(),
        };
        saveProduct(failedProduct);
        setIsLoading(false);
        alert('分析失败，请重试');
      }
    } catch (error) {
      console.error('Analysis error:', error);
      setIsLoading(false);
      alert('分析失败，请检查网络连接后重试');
    }
  };

  const handleProductClick = (product: Product) => {
    navigate(`/product/${product.id}`);
  };

  return (
    <div className="bg-background pt-20 sm:pt-28 overflow-x-hidden">
      <section className="flex flex-col items-center justify-center px-4 sm:px-6">
        <div className="w-full mb-8 sm:mb-12">
          <Carousel />
        </div>

        <div className="relative w-full max-w-6xl mx-auto mb-8">
          <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
            <div className="w-full h-24 sm:h-32 bg-gradient-radial from-primary/15 via-secondary/10 to-transparent rounded-full blur-3xl" />
          </div>

          <AnimatePresence mode="wait">
            {!isLoading ? (
              <motion.form
                key="form"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onSubmit={handleSubmit}
                className="relative"
              >
                <div className="relative flex items-center">
                  <input
                    type="text"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="贴个链接，试试 AI 的分析魔法"
                    className="w-full px-6 sm:px-8 h-16 bg-[#DFDFDF] rounded-full text-xs sm:text-sm text-black placeholder:text-gray-500 focus:outline-none transition-all duration-300 pr-20 sm:pr-24"
                  />
                  <button
                    type="submit"
                    disabled={!url.trim()}
                    className="absolute right-1.5 sm:right-2 w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 disabled:opacity-50 disabled:cursor-not-allowed rounded-full flex items-center justify-center transition-all duration-300 group"
                  >
                    <FlaskConical className="text-white w-5 h-5 sm:w-6 sm:h-6" />
                  </button>
                </div>
              </motion.form>
            ) : (
              <LoadingSpell key="loading" />
            )}
          </AnimatePresence>
        </div>
      </section>

      <section className="py-12 sm:py-16 pb-48 sm:pb-56">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-6 sm:mb-8">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-medium text-white/70">最近分析</h2>
              <button
                onClick={() => navigate('/library')}
                className="flex items-center gap-2 text-sm font-medium text-white/70 hover:text-white transition-colors"
              >
                <span>全部</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {recentProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 justify-items-start">
              {recentProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="min-w-[200px] max-w-[400px] w-full"
                >
                  <ProductCard
                    product={product}
                    onClick={() => handleProductClick(product)}
                    bgColor={CATEGORY_COLORS[product.category] || CATEGORY_COLORS['其他']}
                  />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🔮</div>
              <h3 className="text-xl font-semibold text-text-main mb-2">魔法药柜空空</h3>
              <p className="text-text-secondary">输入产品 URL，开始你的竞品洞察之旅</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}