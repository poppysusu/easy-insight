import { motion } from 'framer-motion';
interface FlipCardProps {
 product: {
 id: string;
 name: string;
 category: string;
 url: string;
 description: string;
 };
 isCenter: boolean;
 distance: number;
 onClick: () => void;
}
export default function FlipCard({ product, isCenter, distance, onClick }: FlipCardProps) {
 const getCardStyle = () => {
 if (isCenter) {
 return {
 rotateY: 180,
 scale: 1,
 zIndex: 10,
 x: 0,
 opacity: 1,
 };
 }
 return {
 rotateY: 0,
 scale: 0.85 - Math.abs(distance) * 0.05,
 zIndex: 10 - Math.abs(distance) * 2,
 x: distance * 200,
 opacity: 1 - Math.abs(distance) * 0.2,
 };
 };
 return (<motion.div className="absolute cursor-pointer" style={{ transformStyle: 'preserve-3d' }} animate={getCardStyle()} transition={{
 type: 'spring',
 stiffness: 100,
 damping: 20,
 rotateY: { type: 'spring', stiffness: 150, damping: 25 },
 }} onClick={onClick}>
 <div className="relative" style={{ transformStyle: 'preserve-3d' }}>
 {/* Front Side - Dark Card */}
 <div className="absolute inset-0 w-64 h-80 bg-surface border border-border rounded-card p-5 backface-hidden" style={{ backfaceVisibility: 'hidden' }}>
 <img src={`https://www.google.com/s2/favicons?domain=${product.url}&sz=128`} alt={product.name} className="w-16 h-16 rounded-lg mb-4 mx-auto" onError={(e) => {
 e.currentTarget.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%23181818' width='100' height='100'/%3E%3Ctext y='.9em' font-size='60' fill='%238B61F6'%3E🔮%3C/text%3E%3C/svg%3E`;
 }}/>
 <h3 className="text-xl font-bold text-text-main text-center mb-2">
 {product.name}
 </h3>
 <span className="text-xs font-medium text-text-secondary bg-surface/50 px-3 py-1 rounded-full inline-block">
 {product.category}
 </span>
 </div>

 {/* Back Side - Purple Card */}
 <div className="absolute inset-0 w-64 h-80 bg-gradient-to-br from-primary to-primary/80 rounded-card p-6 backface-hidden" style={{
 backfaceVisibility: 'hidden',
 transform: 'rotateY(180deg)',
 }}>
 <span className="text-xs font-medium text-secondary uppercase tracking-wider">
 {product.category}
 </span>
 <h3 className="text-2xl font-bold text-white mt-3 mb-4">
 {product.name}
 </h3>
 <p className="text-white/80 text-sm leading-relaxed">
 {product.description}
 </p>
 </div>
 </div>
 </motion.div>);
}

