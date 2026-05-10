import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
const TRENDING_PRODUCTS = [
 { id: '1', name: 'Notion', category: 'SaaS', url: 'notion.so' },
 { id: '2', name: 'Figma', category: 'Design', url: 'figma.com' },
 { id: '3', name: 'Linear', category: 'SaaS', url: 'linear.app' },
 { id: '4', name: 'Airtable', category: 'SaaS', url: 'airtable.com' },
 { id: '5', name: 'Slack', category: 'SaaS', url: 'slack.com' },
 { id: '6', name: 'Canva', category: 'Design', url: 'canva.com' },
 { id: '7', name: 'Webflow', category: 'SaaS', url: 'webflow.com' },
 { id: '8', name: 'Loom', category: 'SaaS', url: 'loom.com' },
];
export default function TrendingCarousel() {
 const [currentIndex, setCurrentIndex] = useState(0);
 const [direction, setDirection] = useState(0);
 const containerRef = useRef<HTMLDivElement>(null);
 const itemsToShow = 5;
 useEffect(() => {
 const interval = setInterval(() => {
 setDirection(1);
 setCurrentIndex((prev) => (prev + 1) % (TRENDING_PRODUCTS.length - itemsToShow + 1));
 }, 4000);
 return () => clearInterval(interval);
 }, []);
 const visibleProducts = TRENDING_PRODUCTS.slice(currentIndex, currentIndex + itemsToShow);
 const scroll = () => {
 if (containerRef.current) {
 containerRef.current.scrollBy({
 left: direction * 200,
 behavior: 'smooth',
 });
 }
 };
 useEffect(() => {
 scroll();
 }, [currentIndex, direction]);
 return (<div className="w-full overflow-hidden mb-12">
 <div className="flex items-center justify-between mb-4">
 <h2 className="text-lg font-semibold text-text-secondary">行业热门</h2>
 <div className="flex items-center gap-2">
 <button onClick={() => {
 setDirection(-1);
 setCurrentIndex((prev) => Math.max(0, prev - 1));
 }} className="w-8 h-8 bg-surface border border-border rounded-full flex items-center justify-center text-text-secondary hover:text-white hover:border-primary/50 transition-all">
 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/>
 </svg>
 </button>
 <button onClick={() => {
 setDirection(1);
 setCurrentIndex((prev) => Math.min(TRENDING_PRODUCTS.length - itemsToShow, prev + 1));
 }} className="w-8 h-8 bg-surface border border-border rounded-full flex items-center justify-center text-text-secondary hover:text-white hover:border-primary/50 transition-all">
 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
 </svg>
 </button>
 </div>
 </div>

 <div ref={containerRef} className="flex gap-4 overflow-x-auto scrollbar-hide">
 <AnimatePresence mode="popLayout">
 {visibleProducts.map((product, index) => (<motion.div key={product.id} initial={{ opacity: 0, x: direction > 0 ? 50 : -50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: direction > 0 ? -50 : 50 }} transition={{ duration: 0.4, delay: index * 0.1 }} className="flex-shrink-0 w-36">
 <div className="glass-card p-4 cursor-pointer hover:border-primary/50 transition-all duration-300 group">
 <div className="flex items-center gap-3 mb-3">
 <img src={`https://www.google.com/s2/favicons?domain=${product.url}&sz=64`} alt={product.name} className="w-10 h-10 rounded-lg"/>
 <ExternalLink className="w-4 h-4 text-text-secondary opacity-0 group-hover:opacity-100 transition-opacity"/>
 </div>
 <h3 className="font-medium text-text-main text-sm">{product.name}</h3>
 <span className="text-xs text-text-secondary">{product.category}</span>
 </div>
 </motion.div>))}
 </AnimatePresence>
 </div>
 </div>);
}
