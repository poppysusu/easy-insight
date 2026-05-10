import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FlaskConical, X, GripVertical } from 'lucide-react'
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts'
import { getProducts, type Product } from '@/lib/storage'

const MOBILE_LEFT_MIN = 180
const MOBILE_LEFT_DEFAULT = 200
const MOBILE_LEFT_MAX = 260
const DESKTOP_LEFT_MIN = 220
const DESKTOP_LEFT_DEFAULT = 260
const DESKTOP_LEFT_MAX = 320

const CATEGORY_COLORS: Record<string, string> = {
  '全部': '#8B61F6',
  'SaaS': '#3B82F6',
  'Fintech': '#10B981',
  'AI与效率工具': '#F59E0B',
  '社交与内容': '#EC4899',
  '电商与零售': '#84CC16',
  '其他': '#6B7280',
  'AI 与效率工具': '#F59E0B',
}

const DIMENSIONS = [
  { key: '市场与商业化', label: '市场' },
  { key: '功能', label: '功能' },
  { key: '交互逻辑', label: '交互' },
  { key: '视觉', label: '视觉' },
  { key: '产品迭代', label: '迭代' },
] as const

const COLORS = [
  { stroke: '#8B61F6', fill: 'rgba(139, 97, 246, 0.3)' },
  { stroke: '#F2CE3D', fill: 'rgba(242, 206, 61, 0.3)' },
  { stroke: '#06B6D4', fill: 'rgba(6, 182, 212, 0.3)' },
  { stroke: '#F97316', fill: 'rgba(249, 115, 22, 0.3)' },
]

function getDimensionDescription(productName: string, dimension: string): string {
  const descriptions: Record<string, Record<string, string>> = {
    'Figma': {
      '市场与商业化': 'Figma拥有强大的市场地位，在设计工具领域占据绝对领先优势。凭借浏览器优先策略，成功切入企业市场，商业化路径清晰。',
      '功能': '矢量编辑、组件系统、原型设计、实时协作等核心功能完善。插件生态丰富，覆盖设计全流程。',
      '交互逻辑': '多人实时协作是其最大亮点，评论、版本历史、共享库等协同功能设计精妙。拖拽操作流畅自然。',
      '视觉': '界面简洁克制，工具栏布局合理，暗色模式优雅。设计资产库视觉统一，审美在线。',
      '产品迭代': '持续快速迭代，Dev Mode、Variables等新功能引领行业。响应用户需求及时，产品路线图清晰。',
    },
    'Stripe': {
      '市场与商业化': 'Stripe是金融科技领域的标杆，为全球数百万企业提供支付基础设施。市场覆盖广，品牌认知度高。',
      '功能': 'API设计业界最佳，支付、订阅、风控、全球化等功能完备。文档详尽，集成体验一流。',
      '交互逻辑': '开发者体验极致，Dashboard清晰易用。支付流程简洁，错误处理友好。',
      '视觉': '品牌视觉统一，界面专业优雅。品牌元素在产品中一致呈现。',
      '产品迭代': '持续推出新功能，Stripe Atlas、Sigma等产品延伸自然。技术投入巨大。',
    },
    'ChatGPT': {
      '市场与商业化': 'OpenAI凭借ChatGPT引领AI浪潮，用户增长迅猛。Plus订阅模式成功，商业化路径清晰。',
      '功能': '对话能力强大，插件、GPTs、记忆等功能不断扩展。多模态能力强。',
      '交互逻辑': '极简对话框设计，降低使用门槛。上下文理解能力强，对话连贯性好。',
      '视觉': '界面极度简洁，首屏只有对话窗口。视觉干扰最小化，聚焦内容。',
      '产品迭代': 'GPT-4、语音对话、视觉识别等重磅更新频繁。产品路线图雄心勃勃。',
    },
    'default': {
      '市场与商业化': '该产品在所属领域具有一定的市场影响力和商业价值。',
      '功能': '产品功能完善，能够满足目标用户的核心需求。',
      '交互逻辑': '用户交互设计合理，操作流程顺畅直观。',
      '视觉': '视觉设计专业，界面美观且保持品牌一致性。',
      '产品迭代': '产品持续迭代优化，不断引入新功能和改进。',
    },
  }

  return descriptions[productName]?.[dimension] || descriptions['default'][dimension]
}

function EmptyStateNoProducts({ navigate }: { navigate: (path: string) => void }) {
  return (
    <div className="min-h-screen bg-background pt-28 pb-16 px-4 sm:px-6 flex items-center justify-center">
      <div className="text-center max-w-md">
        <motion.div
          animate={{ rotate: [0, -10, 10, 0] }}
          transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
          className="inline-block"
        >
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center mx-auto mb-6">
            <FlaskConical className="w-12 h-12 text-white" />
          </div>
        </motion.div>
        <h2 className="text-2xl font-bold text-text-main mb-4">
          需要两个以上产品才能进行对比
        </h2>
        <p className="text-text-secondary mb-8">
          去首页分析产品吧！
        </p>
        <button
          onClick={() => navigate('/')}
          className="px-8 py-3 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 rounded-full text-white font-medium transition-all duration-300"
        >
          去首页
        </button>
      </div>
    </div>
  )
}

function EmptyStateRight() {
  return (
    <div className="flex flex-col items-center justify-center h-full min-h-[400px]">
      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center mb-6">
        <FlaskConical className="w-6 h-6 text-primary" />
      </div>
      <p className="text-text-secondary">
        拖动产品卡片到此处开始对比
      </p>
    </div>
  )
}

function ProductCardLeft({
  product,
  isSelected,
  isDisabled,
  onDragStart,
  onClick,
}: {
  product: Product;
  isSelected: boolean;
  isDisabled: boolean;
  onDragStart: (e: React.DragEvent, p: Product) => void;
  onClick: () => void;
}) {
  return (
    <div
      draggable={!isDisabled && !isSelected}
      onDragStart={(e) => onDragStart(e, product)}
      onClick={onClick}
      className={`
        p-4 rounded-2xl transition-all duration-300 cursor-grab
        ${isSelected ? 'border-2 border-primary opacity-60' : 'bg-[#181818]'}
        ${isDisabled && !isSelected ? 'opacity-40 cursor-not-allowed' : ''}
        ${!isDisabled && !isSelected ? 'hover:bg-[#282828] hover:-translate-y-0.5' : ''}
      `}
    >
      <div className="flex items-center gap-3">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0"
          style={{ backgroundColor: CATEGORY_COLORS[product.category] || CATEGORY_COLORS['其他'] }}
        >
          {product.name.charAt(0)}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-text-main font-medium truncate">
            {product.name}
          </p>
          <p className="text-xs text-text-secondary truncate">
            {product.category}
          </p>
        </div>
      </div>
    </div>
  )
}

function ComparisonCard({
  product,
  index,
  onRemove,
}: {
  product: Product;
  index: number;
  onRemove: () => void;
}) {
  const color = COLORS[index % COLORS.length]
  const radarData = DIMENSIONS.map(dim => ({
    dimension: `${dim.label}\n${product.analysis[dim.key]?.评分 || 0}`,
    value: product.analysis[dim.key]?.评分 || 0,
    fullMark: 10,
  }))
  const [expanded, setExpanded] = useState<Record<string, boolean>>({})

  const toggleExpand = (key: string) => {
    setExpanded(prev => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div className="bg-[#181818] rounded-2xl relative flex-shrink-0 w-[165px] sm:w-[200px] md:w-[260px] lg:w-[1fr]">
      <div className="p-4 sm:p-6">
        <button
          onClick={onRemove}
          className="absolute top-3 sm:top-4 right-3 sm:right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-text-secondary hover:text-text-main transition-all duration-300"
        >
          <X className="w-3 sm:w-4 h-3 sm:h-4" />
        </button>

        <div className="mb-4 sm:mb-6">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm mb-2"
            style={{ backgroundColor: CATEGORY_COLORS[product.category] || CATEGORY_COLORS['其他'] }}
          >
            {product.name.charAt(0)}
          </div>
          <h3 className="text-base font-bold text-text-main mb-1">{product.name}</h3>
          <p className="text-xs px-2 py-0.5 rounded-full bg-white/10 text-white/70 inline-block mb-3">
            {product.category}
          </p>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold text-text-main">综合评分</span>
            <span className="text-base font-bold gradient-text">{product.totalScore}</span>
          </div>
        </div>

        <div className="mb-4 sm:mb-8">
          <div className="w-full aspect-square max-w-[140px] mx-auto">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis
                  dataKey="dimension"
                  tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 7, fontFamily: 'inherit', textAnchor: 'middle', dy: 4 }}
                  tickLine={{ stroke: 'transparent' }}
                />
                <Radar
                  name="评分"
                  dataKey="value"
                  stroke={color.stroke}
                  fill={color.stroke}
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="border-t border-white/10 my-4"></div>

        <div className="space-y-3 sm:space-y-5">
          {DIMENSIONS.map(dim => {
            const description = product.analysis[dim.key]?.分析 || getDimensionDescription(product.name, dim.key)
            const isLong = description.length > 60
            const shouldShowExpand = isLong && !expanded[dim.key]

            return (
              <div key={dim.key}>
                <div className="flex items-center gap-2 sm:gap-3 mb-1 sm:mb-2">
                  <h4 className="text-xs sm:text-sm font-semibold text-text-main">{dim.label}</h4>
                  <span className="text-base sm:text-lg font-bold" style={{ color: color.stroke }}>
                    {product.analysis[dim.key]?.评分 || 0}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                  {shouldShowExpand ? `${description.slice(0, 60)}...` : description}
                </p>
                {isLong && (
                  <button
                    onClick={() => toggleExpand(dim.key)}
                    className="text-xs text-primary hover:text-primary/80 mt-1 transition-colors"
                  >
                    {expanded[dim.key] ? '收起' : '展开'}
                  </button>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default function Compare() {
  const navigate = useNavigate()
  const [productList, setProductList] = useState<Product[]>([])
  const [comparePool, setComparePool] = useState<Product[]>([])
  const [draggingProduct, setDraggingProduct] = useState<Product | null>(null)
  const [isDragOver, setIsDragOver] = useState(false)
  const [isDraggingDivider, setIsDraggingDivider] = useState(false)
  const [leftWidth, setLeftWidth] = useState(DESKTOP_LEFT_DEFAULT)
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' && window.innerWidth < 768)
  const containerRef = useRef<HTMLDivElement>(null)
  const touchStartYRef = useRef<number>(0)
  const touchDraggingIdRef = useRef<string | null>(null)

  useEffect(() => {
    const products = getProducts().filter(p => p.status === 'completed')
    setProductList(products)
  }, [])

  useEffect(() => {
    const updateIsMobile = () => {
      const mobile = window.innerWidth < 768
      setIsMobile(mobile)
      if (mobile) {
        setLeftWidth(MOBILE_LEFT_DEFAULT)
      } else {
        setLeftWidth(DESKTOP_LEFT_DEFAULT)
      }
    }

    updateIsMobile()
    window.addEventListener('resize', updateIsMobile)
    return () => window.removeEventListener('resize', updateIsMobile)
  }, [])

  const handleMouseDown = () => {
    setIsDraggingDivider(true)
  }

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDraggingDivider || !containerRef.current) return

    const containerRect = containerRef.current.getBoundingClientRect()
    const minWidth = isMobile ? MOBILE_LEFT_MIN : DESKTOP_LEFT_MIN
    const maxWidth = isMobile ? MOBILE_LEFT_MAX : DESKTOP_LEFT_MAX
    
    const newWidth = e.clientX - containerRect.left
    const clampedWidth = Math.max(minWidth, Math.min(maxWidth, newWidth))
    
    setLeftWidth(clampedWidth)
  }

  const handleMouseUp = () => {
    setIsDraggingDivider(false)
  }

  useEffect(() => {
    if (isDraggingDivider) {
      window.addEventListener('mousemove', handleMouseMove)
      window.addEventListener('mouseup', handleMouseUp)
      return () => {
        window.removeEventListener('mousemove', handleMouseMove)
        window.removeEventListener('mouseup', handleMouseUp)
      }
    }
  }, [isDraggingDivider])

  const handleDragStart = (e: React.DragEvent, product: Product) => {
    setDraggingProduct(product)
    e.dataTransfer.effectAllowed = 'copy'
    e.dataTransfer.setData('text/plain', product.id)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'copy'
    setIsDragOver(true)
  }

  const handleDragLeave = () => {
    setIsDragOver(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)

    if (!draggingProduct) return
    if (comparePool.some(p => p.id === draggingProduct.id)) return
    if (comparePool.length >= 4) return

    setComparePool([...comparePool, draggingProduct])
    setDraggingProduct(null)
  }

  const handleRemove = (id: string) => {
    setComparePool(comparePool.filter(p => p.id !== id))
  }

  const handleClickAdd = (product: Product) => {
    if (comparePool.some(p => p.id === product.id)) return
    if (comparePool.length >= 4) return
    setComparePool([...comparePool, product])
  }

  const handleTouchMoveGlobal = (e: TouchEvent) => {
    if (!touchDraggingIdRef.current) return
    const touchY = e.touches[0].clientY
    const diff = touchY - touchStartYRef.current
    if (diff > 30) {
      const targetElement = document.elementFromPoint(e.touches[0].clientX, touchY)
      if (targetElement && targetElement.closest('[data-compare-area]')) {
        setIsDragOver(true)
      } else {
        setIsDragOver(false)
      }
    }
  }

  const handleTouchEndGlobal = () => {
    if (touchDraggingIdRef.current && isDragOver && draggingProduct) {
      if (!comparePool.some(p => p.id === draggingProduct.id) && comparePool.length < 4) {
        setComparePool(prev => [...prev, draggingProduct])
      }
    }
    touchDraggingIdRef.current = null
    setDraggingProduct(null)
    setIsDragOver(false)
    window.removeEventListener('touchmove', handleTouchMoveGlobal)
    window.removeEventListener('touchend', handleTouchEndGlobal)
  }

  const handleTouchStart = (e: React.TouchEvent, product: Product) => {
    if (comparePool.some(p => p.id === product.id) || comparePool.length >= 4) return
    touchStartYRef.current = e.touches[0].clientY
    touchDraggingIdRef.current = product.id
    setDraggingProduct(product)
    window.addEventListener('touchmove', handleTouchMoveGlobal, { passive: true })
    window.addEventListener('touchend', handleTouchEndGlobal)
  }

  const completedProducts = productList.filter(p => p.status === 'completed')

  if (completedProducts.length < 2) {
    return <EmptyStateNoProducts navigate={navigate} />
  }

  const isFull = comparePool.length >= 4

  return (
    <div className="min-h-screen bg-background pt-28 pb-16">
      {isMobile ? (
        <div className="flex flex-col min-h-[calc(100vh-112px)]">
          <div className="lg:hidden px-4 sm:px-6 py-4 border-b border-white/10">
            <div
              className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide"
            >
              {completedProducts.map(product => (
                <button
                  key={product.id}
                  draggable={!comparePool.some(p => p.id === product.id) && !isFull}
                  onDragStart={(e) => handleDragStart(e, product)}
                  onClick={() => handleClickAdd(product)}
                  onTouchStart={(e) => handleTouchStart(e, product)}
                  disabled={comparePool.some(p => p.id === product.id) || isFull}
                  className={`
                    flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-full border transition-all duration-300
                    ${comparePool.some(p => p.id === product.id) ? 'border-primary/50 bg-primary/10 text-primary' : 'border-border bg-[#181818] text-text-main'}
                    ${isFull && !comparePool.some(p => p.id === product.id) ? 'opacity-40 cursor-not-allowed' : 'hover:bg-[#282828]'}
                    ${touchDraggingIdRef.current === product.id ? 'opacity-50 scale-95' : ''}
                  `}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm"
                    style={{ backgroundColor: CATEGORY_COLORS[product.category] || CATEGORY_COLORS['其他'] }}
                  >
                    {product.name.charAt(0)}
                  </div>
                  <span className="text-sm">{product.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div
            className="flex-1 p-4 sm:p-6 overflow-y-auto"
            data-compare-area="true"
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <div className={`transition-all duration-300 ${isDragOver ? 'bg-primary/5' : ''}`}>
              <AnimatePresence mode="wait">
                {comparePool.length === 0 ? (
                  <motion.div
                    key="empty-right"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="min-h-[400px]"
                  >
                    <EmptyStateRight />
                  </motion.div>
                ) : comparePool.length === 1 ? (
                  <motion.div
                    key="one-product"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="max-w-[280px]">
                      <ComparisonCard
                        product={comparePool[0]}
                        index={0}
                        onRemove={() => handleRemove(comparePool[0].id)}
                      />
                    </div>
                    <div className="mt-6 text-center">
                      <p className="text-text-secondary text-sm">
                        继续添加产品进行对比
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="compare-table"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                  >
                    <div className="hidden lg:block overflow-x-auto">
                      <div className="flex gap-4 min-w-max items-start">
                        {comparePool.map((product, index) => (
                          <ComparisonCard
                            key={product.id}
                            product={product}
                            index={index}
                            onRemove={() => handleRemove(product.id)}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="lg:hidden overflow-x-auto pb-4">
                      <div className="flex gap-3 min-w-max">
                        {comparePool.map((product, index) => (
                          <ComparisonCard
                            key={product.id}
                            product={product}
                            index={index}
                            onRemove={() => handleRemove(product.id)}
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      ) : (
        <div ref={containerRef} className="flex min-h-[calc(100vh-112px)] relative">
          <div
            className="h-full border-r border-white/10 bg-background overflow-hidden"
            style={{ width: leftWidth }}
          >
            <div className="h-full flex flex-col pt-0 pr-4 pb-4 pl-4 overflow-y-auto">
              <div className="space-y-3">
                {completedProducts.map(product => (
                  <ProductCardLeft
                    key={product.id}
                    product={product}
                    isSelected={comparePool.some(p => p.id === product.id)}
                    isDisabled={isFull}
                    onDragStart={handleDragStart}
                    onClick={() => handleClickAdd(product)}
                  />
                ))}
              </div>
            </div>
          </div>

          <div
            className={`w-2 cursor-col-resize flex items-center justify-center hover:bg-white/10 transition-colors select-none ${isDraggingDivider ? 'bg-primary/50' : 'bg-white/5'}`}
            onMouseDown={handleMouseDown}
          >
            <GripVertical className="w-3 h-3 text-text-secondary/50" />
          </div>

          <div
            className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto"
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <div className={`transition-all duration-300 ${isDragOver ? 'bg-primary/5' : ''}`}>
              <AnimatePresence mode="wait">
                {comparePool.length === 0 ? (
                  <motion.div
                    key="empty-right"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="min-h-[400px]"
                  >
                    <EmptyStateRight />
                  </motion.div>
                ) : comparePool.length === 1 ? (
                  <motion.div
                    key="one-product"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="max-w-[400px]">
                      <ComparisonCard
                        product={comparePool[0]}
                        index={0}
                        onRemove={() => handleRemove(comparePool[0].id)}
                      />
                    </div>
                    <div className="mt-6">
                      <p className="text-text-secondary text-sm">
                        继续添加产品进行对比
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="compare-table"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                  >
                    <div className="overflow-x-auto">
                      <div className="flex gap-4 min-w-max items-start">
                        {comparePool.map((product, index) => (
                          <ComparisonCard
                            key={product.id}
                            product={product}
                            index={index}
                            onRemove={() => handleRemove(product.id)}
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}