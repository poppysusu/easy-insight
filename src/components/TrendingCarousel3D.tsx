import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const TRENDING_PRODUCTS = [
  { id: '1', name: 'Notion', category: 'SaaS', url: 'notion.so', description: '新一代生产力平台，将笔记、数据库和协作融为一体。' },
  { id: '2', name: 'Figma', category: 'Design', url: 'figma.com', description: '基于云端的设计协作工具，让团队协作更高效。' },
  { id: '3', name: 'Linear', category: 'SaaS', url: 'linear.app', description: '面向开发者的Issue管理工具，简洁优雅。' },
  { id: '4', name: 'Airtable', category: 'SaaS', url: 'airtable.com', description: '灵活的数据库工具，适合各种业务场景。' },
  { id: '5', name: 'Slack', category: 'SaaS', url: 'slack.com', description: '团队沟通协作平台，提升团队效率。' },
  { id: '6', name: 'Canva', category: 'Design', url: 'canva.com', description: '简单易用的在线设计工具，人人都是设计师。' },
];

export default function TrendingCarousel3D() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % TRENDING_PRODUCTS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleManualNavigate = (newIndex: number) => {
    setDirection(newIndex > currentIndex ? 1 : -1);
    setCurrentIndex(newIndex);
  };

  return (
    <div className="w-full perspective-1000">
      <div className="relative h-64 flex items-center justify-center">
        <AnimatePresence mode="wait">
          {TRENDING_PRODUCTS.map((product, index) => {
            const distance = index - currentIndex;
            const isCenter = distance === 0;
            const isAdjacent = Math.abs(distance) === 1;
            const isFar = Math.abs(distance) > 1;
            
            if (isFar && !isAdjacent) return null;

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, rotateY: direction > 0 ? -45 : 45, scale: 0.8 }}
                animate={{
                  opacity: isCenter ? 1 : isAdjacent ? 0.7 : 0,
                  rotateY: isCenter ? 0 : isAdjacent ? (distance > 0 ? 30 : -30) : 0,
                  scale: isCenter ? 1 : isAdjacent ? 0.85 : 0.7,
                  zIndex: isCenter ? 10 : isAdjacent ? 5 : 1,
                  x: isCenter ? 0 : distance * 180,
                }}
                exit={{ opacity: 0, rotateY: direction > 0 ? 45 : -45, scale: 0.8 }}
                transition={{ duration: 0.5 }}
                className="absolute"
                onClick={() => handleManualNavigate(index)}
              >
                {isCenter ? (
                  <div className="w-80 h-56 bg-gradient-to-br from-primary to-primary/60 rounded-card p-6 cursor-pointer hover:shadow-hover transition-shadow">
                    <span className="text-xs font-medium text-secondary uppercase tracking-wider">
                      {product.category}
                    </span>
                    <h3 className="text-2xl font-bold text-white mt-2 mb-3">
                      {product.name}
                    </h3>
                    <p className="text-text-secondary text-sm leading-relaxed mb-6">
                      {product.description}
                    </p>
                    <button className="flex items-center gap-2 px-4 py-2 bg-white text-black rounded-pill text-sm font-medium hover:bg-text-secondary transition-colors">
                      <span>分析一下</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                ) : (
                  <div className="w-48 h-64 bg-surface border border-border rounded-card overflow-hidden cursor-pointer hover:border-primary/50 transition-all">
                    <img
                      src={`https://www.google.com/s2/favicons?domain=${product.url}&sz=128`}
                      alt={product.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23181818' width='100' height='100'/%3E%3Ctext y='.9em' font-size='60' fill='%238B61F6'%3E🔮%3C/text%3E%3C/svg%3E`;
                      }}
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                      <h4 className="text-white font-medium text-sm">{product.name}</h4>
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Indicator dots */}
      <div className="flex justify-center gap-2 mt-8">
        {TRENDING_PRODUCTS.map((_, index) => (
          <button
            key={index}
            onClick={() => handleManualNavigate(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentIndex ? 'bg-primary w-6' : 'bg-border hover:bg-text-secondary'
            }`}
          />
        ))}
      </div>
    </div>
  );
}