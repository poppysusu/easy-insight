import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import type { Product } from '@/types'

interface ProductCardProps {
  product: Product
  onClick: () => void
  mode?: 'full' | 'simple'
  onDelete?: (id: string) => void
  bgColor?: string
}

const DIMENSIONS = [
  { key: '市场与商业化', label: '市场' },
  { key: '功能', label: '功能' },
  { key: '交互逻辑', label: '交互' },
  { key: '视觉', label: '视觉' },
  { key: '产品迭代', label: '迭代' },
]

export default function ProductCard({ product, onClick, mode = 'full', onDelete, bgColor }: ProductCardProps) {
  const firstLetter = product.name.charAt(0)
  const [isHovered, setIsHovered] = useState(false)
  const [holdProgress, setHoldProgress] = useState(0)
  const holdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const holdStartRef = useRef<number | null>(null)
  const isHoldingRef = useRef(false)
  const DELETE_DURATION = 3000

  const handleMouseDown = () => {
    if (!onDelete) return
    isHoldingRef.current = true
    holdStartRef.current = Date.now()
    setHoldProgress(0)

    const updateProgress = () => {
      if (!isHoldingRef.current || !holdStartRef.current) return
      const elapsed = Date.now() - holdStartRef.current
      const progress = Math.min(elapsed / DELETE_DURATION, 1)
      setHoldProgress(progress)

      if (progress >= 1) {
        onDelete(product.id)
        isHoldingRef.current = false
      } else {
        holdTimerRef.current = setTimeout(updateProgress, 16)
      }
    }
    updateProgress()
  }

  const handleMouseUpOrLeave = () => {
    isHoldingRef.current = false
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current)
    }
    setHoldProgress(0)
  }

  const handleTouchStart = () => {
    handleMouseDown()
  }

  const handleTouchEnd = () => {
    handleMouseUpOrLeave()
  }

  useEffect(() => {
    return () => {
      if (holdTimerRef.current) clearTimeout(holdTimerRef.current)
    }
  }, [])

  const getIconColor = () => {
    const baseOpacity = isHovered ? 0.8 : 0.4
    const brightness = baseOpacity + holdProgress * 0.6
    return `rgba(255, 255, 255, ${brightness})`
  }

  const getScore = (dimension: string): number => {
    const dim = product.analysis[dimension as keyof typeof product.analysis]
    return dim?.评分 || 0
  }

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -4 }}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="p-6 bg-[#181818] rounded-2xl cursor-pointer border border-transparent hover:border-primary/50 transition-all duration-300 relative"
    >
      {mode === 'simple' && onDelete && (
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute top-3 right-3 group"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute bottom-full right-0 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <div className="bg-[#1f1f1f] text-white text-xs px-3 py-2 rounded-lg whitespace-nowrap border border-white/10">
                  长按删除产品
                </div>
              </div>
              <div
                onMouseDown={handleMouseDown}
                onMouseUp={handleMouseUpOrLeave}
                onMouseLeave={handleMouseUpOrLeave}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors relative overflow-hidden"
              >
                {holdProgress > 0 && (
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-primary to-secondary"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: holdProgress, opacity: holdProgress }}
                    style={{ borderRadius: '100%' }}
                    transition={{ type: 'tween', ease: 'linear' }}
                  />
                )}
                <X size={16} color={getIconColor()} className="relative z-10" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}

      <div className="flex items-center gap-4 mb-4">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg select-none"
          style={{ backgroundColor: bgColor || '#8B61F6' }}
        >
          {firstLetter}
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-text-main">{product.name}</h3>
          <span className="text-xs px-3 py-1 rounded-full bg-white/10 text-white/70">
            {product.category}
          </span>
        </div>
      </div>

      {mode === 'full' && product.analysis && (
        <div className="space-y-2 mb-4">
          {DIMENSIONS.map((dim) => {
            const score = getScore(dim.key)
            return (
              <div key={dim.key} className="flex items-center gap-2">
                <span className="text-xs text-text-secondary w-8">{dim.label}</span>
                <div className="flex-1 h-1.5 bg-background rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${score * 10}%` }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                  />
                </div>
                <span className="text-xs text-text-secondary w-8 text-right">
                  {score > 0 ? score : '--'}
                </span>
              </div>
            )
          })}
        </div>
      )}

      <div className="flex items-center justify-between pt-4 border-t border-border">
        <span className="text-sm text-text-secondary">综合评分</span>
        <span className="text-3xl font-bold text-[#8B61F6]">
          {product.totalScore || '--'}
        </span>
      </div>
    </motion.div>
  )
}