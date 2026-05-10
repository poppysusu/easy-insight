/**
 * @deprecated 备用轮播组件（已废弃）
 * 
 * 这是一个早期的轮播实现方案，采用"5张卡片同时展示+中间放大"的布局方式。
 * 
 * 当前生产环境使用的是 `Carousel.tsx`，它实现了：
 * - 单张卡片居中展示
 * - 3D翻转效果
 * - 无缝循环
 * - 自适应容器宽度
 * 
 * 保留此文件作为参考/备份，如需使用请先评估两者差异。
 */
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Product {
  id: string;
  name: string;
  category: string;
  url: string;
  description: string;
}

const TRENDING_PRODUCTS: Product[] = [
  { id: '1', name: 'Notion', category: 'SaaS', url: 'notion.so', description: '新一代生产力平台，将笔记、数据库和协作融为一体，重新定义工作方式。' },
  { id: '2', name: 'Figma', category: 'Design', url: 'figma.com', description: '基于云端的设计协作工具，让团队协作更高效，设计更有创意。' },
  { id: '3', name: 'Linear', category: 'SaaS', url: 'linear.app', description: '面向开发者的Issue管理工具，简洁优雅，专注效率。' },
  { id: '4', name: 'Airtable', category: 'SaaS', url: 'airtable.com', description: '灵活的数据库工具，适合各种业务场景的数据管理需求。' },
  { id: '5', name: 'Slack', category: 'SaaS', url: 'slack.com', description: '团队沟通协作平台，提升团队效率，让工作更顺畅。' },
  { id: '6', name: 'Canva', category: 'Design', url: 'canva.com', description: '简单易用的在线设计工具，人人都是设计师，创意无限。' },
];

const CENTER_SLOT = 2;
const CARD_WIDTH = 260;
const CARD_HEIGHT = 315;
const AUTO_PLAY_INTERVAL = 3000;

function FlipCard({ 
  product, 
  slotIndex,
  onButtonClick 
}: { 
  product: Product; 
  slotIndex: number;
  onButtonClick: (id: string) => void;
}) {
  const isCenter = slotIndex === CENTER_SLOT;

  return (
    <motion.div
      key={product.id}
      layout
      initial={false}
      className="relative cursor-pointer flex-shrink-0"
      style={{
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
        perspective: 1200,
      }}
      animate={{
        scale: isCenter ? 1 : 0.88 - Math.abs(slotIndex - CENTER_SLOT) * 0.03,
        opacity: isCenter ? 1 : 1 - Math.abs(slotIndex - CENTER_SLOT) * 0.12,
        zIndex: isCenter ? 10 : 5,
      }}
      transition={{
        layout: { type: 'spring' as const, stiffness: 200, damping: 25 },
        rotateY: { duration: 0.6, ease: 'easeInOut' as const },
        scale: { duration: 0.5 },
        opacity: { duration: 0.5 },
      }}
    >
      <motion.div
        className="relative w-full h-full"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{
          rotateY: isCenter ? 180 : 0,
        }}
        transition={{
          rotateY: { duration: 0.6, ease: 'easeInOut' as const },
        }}
      >
        {/* Front - Dark Side */}
        <motion.div
          className="absolute inset-0"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div 
            className="w-full h-full bg-surface rounded-card p-5 flex flex-col items-center justify-center border border-white/10"
          >
            <img
              src={`https://www.google.com/s2/favicons?domain=${product.url}&sz=128`}
              alt={product.name}
              className="w-16 h-16 rounded-lg mb-5"
              onError={(e) => {
                e.currentTarget.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23181818' width='100' height='100'/%3E%3Ctext y='.9em' font-size='60' fill='%238B61F6'%3E🔮%3C/text%3E%3C/svg%3E`;
              }}
            />
            <h3 className="text-lg font-bold text-text-main mb-2">{product.name}</h3>
            <span className="text-xs font-medium text-text-secondary bg-background px-3 py-1 rounded-full">
              {product.category}
            </span>
          </div>
        </motion.div>

        {/* Back - Purple Side */}
        <motion.div
          className="absolute inset-0"
          style={{ 
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          <div 
            className="w-full h-full bg-gradient-to-br from-primary to-primary/80 rounded-card p-5 flex flex-col"
          >
            <span className="text-xs font-medium text-secondary uppercase tracking-wider mb-3">
              {product.category}
            </span>
            <h3 className="text-xl font-bold text-white mb-3">{product.name}</h3>
            <p className="text-white/70 text-sm leading-relaxed flex-1 mb-4">
              {product.description}
            </p>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onButtonClick(product.id);
              }}
              className="w-full py-3 bg-black/40 hover:bg-black/60 text-white text-sm font-medium rounded-full transition-all duration-300"
            >
              立即施法
            </button>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function FlipCarousel() {
  const [displayedProducts, setDisplayedProducts] = useState<Product[]>(() => {
    return TRENDING_PRODUCTS.slice(0, 5);
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setDisplayedProducts((prev) => {
        const first = prev[0];
        return [...prev.slice(1), first];
      });
    }, AUTO_PLAY_INTERVAL);
    return () => clearInterval(interval);
  }, []);

  const handleButtonClick = (id: string) => {
    window.location.href = `/product/${id}`;
  };

  return (
    <div className="w-full flex justify-center overflow-hidden">
      <div 
        className="flex gap-4"
        style={{ 
          perspective: 1200,
          transformStyle: 'preserve-3d',
        }}
      >
        <AnimatePresence mode="popLayout">
          {displayedProducts.map((product, index) => (
            <FlipCard
              key={product.id}
              product={product}
              slotIndex={index}
              onButtonClick={handleButtonClick}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Indicator dots */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex justify-center gap-2 mt-8">
        {TRENDING_PRODUCTS.map((_, index) => {
          const displayedIndex = displayedProducts.findIndex(p => p.id === TRENDING_PRODUCTS[index].id);
          const isCenter = displayedIndex === CENTER_SLOT;
          
          return (
            <button
              key={index}
              onClick={() => {
                const targetIndex = TRENDING_PRODUCTS.findIndex(p => p.id === displayedProducts[CENTER_SLOT].id);
                let newProducts = [...displayedProducts];
                const diff = index - targetIndex;
                for (let i = 0; i < Math.abs(diff); i++) {
                  if (diff > 0) {
                    const first = newProducts[0];
                    newProducts = [...newProducts.slice(1), first];
                  } else {
                    const last = newProducts[newProducts.length - 1];
                    newProducts = [last, ...newProducts.slice(0, -1)];
                  }
                }
                setDisplayedProducts(newProducts);
              }}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                isCenter ? 'bg-primary w-6' : 'bg-border hover:bg-text-secondary'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}