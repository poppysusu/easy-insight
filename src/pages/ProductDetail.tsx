import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { RefreshCw, FlaskConical, Edit3, X, Check } from 'lucide-react'
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts'
import { getProductById, saveProduct, type Product } from '@/lib/storage'

const DIMENSIONS = [
  { key: '市场与商业化', label: '市场' },
  { key: '功能', label: '功能' },
  { key: '交互逻辑', label: '交互' },
  { key: '视觉', label: '视觉' },
  { key: '产品迭代', label: '迭代' },
] as const

const MAX_COMMENT_LENGTH = 1200

function LoadingSpell() {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-6">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        className="relative"
      >
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
          <FlaskConical className="w-12 h-12 text-white" />
        </div>
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 blur-xl" />
      </motion.div>
      <div className="text-center">
        <p className="text-text-secondary mb-2">分析进行中...</p>
        <motion.p
          key={Date.now()}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="text-sm text-white/60"
        >
          正在调配魔法药剂
        </motion.p>
      </div>
    </div>
  )
}

function NotFound({ navigate }: { navigate: () => void }) {
  return (
    <div className="min-h-screen bg-background pt-28 pb-16 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="text-6xl mb-4">🔮</div>
        <h2 className="text-2xl font-bold text-text-main mb-4">找不到该产品</h2>
        <p className="text-text-secondary mb-8">该产品可能已被删除或链接无效</p>
        <button
          onClick={navigate}
          className="px-6 py-3 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 rounded-full text-white font-medium transition-all duration-300"
        >
          返回首页
        </button>
      </div>
    </div>
  )
}

function AnalysisFailed({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="min-h-screen bg-background pt-28 pb-16 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="text-6xl mb-4">💥</div>
        <h2 className="text-2xl font-bold text-text-main mb-4">分析失败</h2>
        <p className="text-text-secondary mb-8">魔法药剂调配失败，请重试</p>
        <button
          onClick={onRetry}
          className="px-6 py-3 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 rounded-full text-white font-medium transition-all duration-300 flex items-center gap-2 mx-auto"
        >
          <RefreshCw className="w-5 h-5" />
          重新分析
        </button>
      </div>
    </div>
  )
}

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

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [failed, setFailed] = useState(false)
  const [isEditingComment, setIsEditingComment] = useState(false)
  const [comment, setComment] = useState('')
  const [tempComment, setTempComment] = useState('')
  const [imageError, setImageError] = useState(false)
  const [imageLoading, setImageLoading] = useState(true)

  useEffect(() => {
    if (!id) {
      setLoading(false)
      return
    }

    const foundProduct = getProductById(id)

    if (foundProduct) {
      setProduct(foundProduct)
      setComment(foundProduct.userComment || '')
      setFailed(foundProduct.status === 'failed')
      setLoading(false)
    } else {
      setLoading(false)
    }
  }, [id])

  const handleSaveComment = () => {
    if (!product) return
    const updated = { ...product, userComment: tempComment }
    saveProduct(updated)
    setProduct(updated)
    setComment(tempComment)
    setIsEditingComment(false)
  }

  const handleCancelEdit = () => {
    setTempComment(comment)
    setIsEditingComment(false)
  }

  const handleStartEdit = () => {
    setTempComment(comment)
    setIsEditingComment(true)
  }

  const handleRetryAnalysis = () => {
    setFailed(false)
    setLoading(true)
    setTimeout(() => {
      if (id) {
        const refreshed = getProductById(id)
        if (refreshed) {
          setProduct(refreshed)
        } else {
          setFailed(true)
        }
      }
      setLoading(false)
    }, 1500)
  }

  const handleImageRetry = () => {
    setImageError(false)
    setImageLoading(true)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <LoadingSpell />
      </div>
    )
  }

  if (failed || !product) {
    if (!product) {
      return <NotFound navigate={() => navigate('/')} />
    }
    return <AnalysisFailed onRetry={handleRetryAnalysis} />
  }

  const domain = product.url.replace(/^https?:\/\//, '').split('/')[0]
  const logoUrl = `https://www.google.com/s2/favicons?domain=${domain}&sz=64`

  const radarData = DIMENSIONS.map(dim => ({
    dimension: `${dim.label}\n${product.analysis[dim.key]?.评分 || 0}`,
    value: product.analysis[dim.key]?.评分 || 0,
    fullMark: 10,
  }))

  return (
    <div className="min-h-screen bg-background pt-28 pb-16 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-4">
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          <div className="bg-[#1A1A1A] rounded-2xl p-8 flex flex-col justify-between">
            <div className="flex flex-col gap-2 items-center lg:items-start text-center lg:text-left">
              <div className="relative w-16 h-16 mb-2">
                <div className="absolute inset-0 rounded-xl bg-[#8B61F6] flex items-center justify-center text-white font-bold text-xl">
                  {product.name.charAt(0)}
                </div>
                <img
                  src={logoUrl}
                  alt={product.name}
                  className="w-full h-full rounded-xl bg-surface"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.style.display = 'none'
                  }}
                />
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-text-main">{product.name}</h1>
              <span className="text-xs px-3 py-1 rounded-full bg-white/10 text-white/70 w-fit">
                {product.category}
              </span>
            </div>
            <div className="flex justify-center lg:justify-start mt-4 lg:mt-6">
              <a
                href={product.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 bg-white/10 hover:bg-white/20 text-white font-medium rounded-full transition-all duration-300 px-5 py-2.5 text-sm w-fit"
              >
                官网
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-external-link">
                  <path d="M15 3h6v6"></path>
                  <path d="M10 14 21 3"></path>
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                </svg>
              </a>
            </div>
          </div>

          <div className="bg-[#1A1A1A] rounded-2xl p-8 flex flex-col items-center">
            <div className="w-full h-[200px] sm:h-[240px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData} margin={{ top: 20, right: 30, bottom: 20, left: 30 }}>
                  <PolarGrid stroke="rgba(255,255,255,0.1)" />
                  <PolarAngleAxis
                    dataKey="dimension"
                    tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 10 }}
                  />
                  <Radar
                    name="评分"
                    dataKey="value"
                    stroke="#8B61F6"
                    fill="#8B61F6"
                    fillOpacity={0.3}
                    strokeWidth={2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <span className="text-sm text-text-secondary">综合评分</span>
              <span className="text-2xl font-bold gradient-text">{product.totalScore}</span>
            </div>
          </div>
        </motion.section>

        <h2 className="text-sm font-medium text-white/70 mt-4">AI 分析</h2>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-[#1A1A1A] rounded-2xl p-8"
        >
          <div className="space-y-6">
            {DIMENSIONS.map((dim, index) => (
              <motion.div
                key={dim.key}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
                className={index < DIMENSIONS.length - 1 ? 'border-b border-white/10 pb-6 mb-6' : ''}
              >
                <div className="flex items-center gap-4 mb-2">
                  <h3 className="text-base font-semibold text-text-main">{dim.key}</h3>
                  <span className="text-2xl font-bold gradient-text">
                    {product.analysis[dim.key]?.评分 || 0}
                  </span>
                </div>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {product.analysis[dim.key]?.分析 || getDimensionDescription(product.name, dim.key)}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <div className="flex items-center justify-between mt-4">
          <h2 className="text-sm font-medium text-white/70">我的分析</h2>
          <button
            onClick={handleStartEdit}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-text-secondary hover:text-text-main transition-all duration-300"
          >
            <Edit3 className="w-4 h-4" />
          </button>
        </div>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-[#1A1A1A] rounded-2xl p-8"
        >
          <AnimatePresence mode="wait">
            {!isEditingComment ? (
              <motion.div
                key="view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="min-h-[80px]"
              >
                {comment ? (
                  <p className="text-text-secondary leading-relaxed">{comment}</p>
                ) : (
                  <p className="text-text-secondary">添加评价</p>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="edit"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <textarea
                  value={tempComment}
                  onChange={(e) => setTempComment(e.target.value.slice(0, MAX_COMMENT_LENGTH))}
                  placeholder="写下你对这个产品的评价…"
                  className="w-full min-h-[120px] max-h-[400px] px-4 py-3 bg-background rounded-xl text-text-main placeholder:text-text-secondary/50 border border-border focus:outline-none focus:border-primary/50 transition-all duration-300 resize-y"
                />
                <div className="flex items-center justify-between mt-4">
                  <span className="text-sm text-text-secondary">
                    {tempComment.length}/{MAX_COMMENT_LENGTH}
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={handleCancelEdit}
                      className="px-4 py-2 rounded-full text-text-secondary hover:text-text-main hover:bg-white/10 transition-all duration-300 flex items-center gap-2"
                    >
                      <X className="w-4 h-4" />
                      取消
                    </button>
                    <button
                      onClick={handleSaveComment}
                      disabled={!tempComment.trim()}
                      className="px-5 py-2 bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 disabled:opacity-50 disabled:cursor-not-allowed rounded-full text-white font-medium transition-all duration-300 flex items-center gap-2"
                    >
                      <Check className="w-4 h-4" />
                      保存
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.section>

        <h2 className="text-sm font-medium text-white/70 mt-4">产品截图</h2>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-[#1A1A1A] rounded-2xl p-8"
        >
          <div className="relative aspect-video bg-background rounded-xl overflow-hidden">
            {imageLoading && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
              </div>
            )}
            {product.screenshotUrl && !imageError ? (
              <img
                src={product.screenshotUrl}
                alt={product.name}
                className="w-full h-full object-cover"
                onLoad={() => setImageLoading(false)}
                onError={() => {
                  setImageError(true)
                  setImageLoading(false)
                }}
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                <div className="text-4xl">🖼️</div>
                <p className="text-text-secondary text-sm">截图加载失败</p>
                <button
                  onClick={handleImageRetry}
                  className="flex items-center gap-2 px-4 py-2 bg-surface hover:bg-surface/80 rounded-full text-text-main text-sm transition-all duration-300"
                >
                  <RefreshCw className="w-4 h-4" />
                  重新加载
                </button>
              </div>
            )}
          </div>
        </motion.section>
      </div>
    </div>
  )
}