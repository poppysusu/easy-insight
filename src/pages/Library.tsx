import { useState, useMemo, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { LayoutGrid, List, FolderTree, ArrowRight } from 'lucide-react'
import { getProducts, deleteProduct as removeProduct, type Product } from '@/lib/storage'
import ProductCard from '@/components/ProductCard'

const CATEGORIES = ['全部', 'SaaS', 'Fintech', 'AI与效率工具', '社交与内容', '电商与零售', '其他'] as const

type ViewMode = 'grid' | 'list' | 'grouped'
type CategoryFilter = typeof CATEGORIES[number]

const CATEGORY_COLORS: Record<string, string> = {
  '全部': '#8B61F6',
  'SaaS': '#3B82F6',
  'Fintech': '#10B981',
  'AI与效率工具': '#F59E0B',
  '社交与内容': '#EC4899',
  '电商与零售': '#84CC16',
  '其他': '#6B7280',
}

export default function Library() {
  const navigate = useNavigate()
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('全部')
  const [viewMode, setViewMode] = useState<ViewMode>('grid')
  const [localProducts, setLocalProducts] = useState<Product[]>([])

  useEffect(() => {
    setLocalProducts(getProducts())
  }, [])

  const handleDelete = (id: string) => {
    removeProduct(id)
    setLocalProducts(getProducts())
  }

  const filteredProducts = useMemo(() => {
    const completed = localProducts.filter(p => p.status === 'completed')
    if (selectedCategory === '全部') return completed
    return completed.filter(p => p.category === selectedCategory)
  }, [selectedCategory, localProducts])

  const groupedProducts = useMemo(() => {
    const groups: Record<string, Product[]> = {}
    filteredProducts.forEach(product => {
      const cat = product.category || '其他'
      if (!groups[cat]) groups[cat] = []
      groups[cat].push(product)
    })
    return groups
  }, [filteredProducts])

  const handleProductClick = (product: Product) => {
    navigate(`/product/${product.id}`)
  }

  const renderGridView = () => (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 justify-items-start">
      <AnimatePresence mode="popLayout">
        {filteredProducts.map((product, index) => (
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
              mode="simple"
              onDelete={handleDelete}
              bgColor={CATEGORY_COLORS[product.category] || CATEGORY_COLORS['其他']}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )

  const renderListView = () => (
    <div className="flex flex-col gap-3">
      <AnimatePresence mode="popLayout">
        {filteredProducts.map((product) => {
          const firstLetter = product.name.charAt(0)
          return (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              onClick={() => handleProductClick(product)}
              className="flex items-center gap-4 p-4 bg-[#181818] rounded-2xl cursor-pointer hover:border hover:border-primary/50 transition-all duration-300"
            >
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg select-none flex-shrink-0"
                  style={{ backgroundColor: CATEGORY_COLORS[product.category] || CATEGORY_COLORS['其他'] }}
                >
                  {firstLetter}
                </div>
                <h3 className="text-base font-semibold text-text-main truncate">{product.name}</h3>
                <span className="text-xs px-3 py-1 rounded-full bg-white/10 text-white/70 flex-shrink-0">
                  {product.category}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-[#8B61F6]">{product.totalScore}</span>
                <ArrowRight className="w-5 h-5 text-text-secondary" />
              </div>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )

  const renderGroupedView = () => (
    <div className="flex flex-col gap-8">
      {Object.entries(groupedProducts).map(([category, categoryProducts]) => (
        <div key={category} className="space-y-4">
          <h3 className="text-sm font-medium text-text-secondary uppercase tracking-wider">
            {category}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 justify-items-start">
            {categoryProducts.map((product, index) => (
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
                  mode="simple"
                  onDelete={handleDelete}
                  bgColor={CATEGORY_COLORS[product.category] || CATEGORY_COLORS['其他']}
                />
              </motion.div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )

  const completedCount = localProducts.filter(p => p.status === 'completed').length

  if (completedCount === 0) {
    return (
      <div className="min-h-screen bg-background pt-28 pb-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col items-center justify-center min-h-[400px] gap-6">
            <div className="w-32 h-32 flex items-center justify-center text-6xl bg-surface rounded-full border border-border">
              🗄️
            </div>
            <div className="text-center">
              <p className="text-text-secondary mb-6">药柜空空如也，先去首页炼制第一支药剂吧！</p>
              <button
                onClick={() => navigate('/')}
                className="px-6 py-3 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 rounded-full text-white font-medium transition-all duration-300"
              >
                去首页
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background pt-28 pb-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedCategory === cat
                    ? 'text-white'
                    : 'bg-surface text-text-secondary hover:text-text-main'
                }`}
                style={selectedCategory === cat ? { backgroundColor: CATEGORY_COLORS[cat] } : {}}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex gap-2 bg-surface p-1 rounded-full w-fit">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-full transition-all duration-300 ${
                viewMode === 'grid'
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:text-text-main'
              }`}
            >
              <LayoutGrid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-full transition-all duration-300 ${
                viewMode === 'list'
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:text-text-main'
              }`}
            >
              <List className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('grouped')}
              className={`p-2 rounded-full transition-all duration-300 ${
                viewMode === 'grouped'
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:text-text-main'
              }`}
            >
              <FolderTree className="w-5 h-5" />
            </button>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 gap-2">
            <p className="text-text-secondary">该分类暂无产品</p>
            <button
              onClick={() => setSelectedCategory('全部')}
              className="text-primary hover:underline"
            >
              查看全部
            </button>
          </div>
        ) : (
          <>
            {viewMode === 'grid' && renderGridView()}
            {viewMode === 'list' && renderListView()}
            {viewMode === 'grouped' && renderGroupedView()}
          </>
        )}
      </div>
    </div>
  )
}