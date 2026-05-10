import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
const SPELLS = [
 '正在调配视觉像素...',
 '正在翻阅市场卷轴...',
 '正在提炼交互逻辑...',
 '正在萃取用户体验...',
 '正在搅拌商业模式...',
 '正在捕捉创新灵感...',
];
export default function LoadingSpell() {
 const [currentSpell, setCurrentSpell] = useState(0);
 useEffect(() => {
 const interval = setInterval(() => {
 setCurrentSpell((prev) => (prev + 1) % SPELLS.length);
 }, 3000);
 return () => clearInterval(interval);
 }, []);
 return (<motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="w-full max-w-2xl mx-auto">
 <div className="relative flex flex-col items-center">
 {/* Outer glow */}
 <motion.div className="absolute inset-0 flex items-center justify-center">
 <motion.div className="w-64 h-64 rounded-full bg-gradient-to-r from-primary/30 to-secondary/30 blur-3xl" animate={{
 scale: [1, 1.3, 1],
 opacity: [0.3, 0.5, 0.3],
 }} transition={{ duration: 3, repeat: Infinity }}/>
 </motion.div>

 {/* Magic flask container */}
 <div className="relative w-40 h-48">
 {/* Flask body */}
 <motion.div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-32 bg-gradient-to-b from-primary/40 to-primary/20 border-2 border-primary/60 rounded-b-full rounded-t-lg backdrop-blur-sm" animate={{
 scale: [1, 1.02, 1],
 }} transition={{ duration: 2, repeat: Infinity }}>
 {/* Liquid */}
 <motion.div className="absolute bottom-0 left-2 right-2 h-20 bg-gradient-to-b from-primary/60 to-secondary/40 rounded-b-full" animate={{
 height: ['16px', '20px', '16px'],
 }} transition={{ duration: 1.5, repeat: Infinity }}/>
 
 {/* Bubbles */}
 {[...Array(5)].map((_, i) => (<motion.div key={i} className="absolute w-2 h-2 bg-secondary/60 rounded-full" style={{
 left: `${30 + i * 12}%`,
 bottom: '25%',
 }} animate={{
 y: [0, -30, 0],
 opacity: [0.6, 1, 0],
 }} transition={{
 duration: 2 + i * 0.3,
 repeat: Infinity,
 delay: i * 0.2,
 }}/>))}
 </motion.div>

 {/* Flask neck */}
 <motion.div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-8 h-16 bg-gradient-to-b from-primary/30 to-primary/50 border-2 border-primary/40 rounded-t-lg backdrop-blur-sm"/>

 {/* Sparkles */}
 {[...Array(6)].map((_, i) => (<motion.div key={`sparkle-${i}`} className="absolute" style={{
 left: `${20 + i * 10}%`,
 top: `${10 + (i % 3) * 20}%`,
 }} animate={{
 scale: [1, 1.5, 1],
 opacity: [0.5, 1, 0.5],
 rotate: [0, 180, 360],
 }} transition={{
 duration: 2 + (i % 2),
 repeat: Infinity,
 }}>
 <svg className="w-4 h-4 text-secondary" viewBox="0 0 24 24" fill="currentColor">
 <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z"/>
 </svg>
 </motion.div>))}

 {/* Glow effect */}
 <motion.div className="absolute inset-0 rounded-full bg-primary/20 blur-xl" animate={{
 opacity: [0.3, 0.6, 0.3],
 scale: [1, 1.2, 1],
 }} transition={{ duration: 2, repeat: Infinity }}/>
 </div>

 {/* Spell text */}
 <AnimatePresence mode="wait">
 <motion.p key={currentSpell} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }} className="mt-12 text-xl text-text-secondary font-medium">
 {SPELLS[currentSpell]}
 </motion.p>
 </AnimatePresence>
 </div>
 </motion.div>);
}