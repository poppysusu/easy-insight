import { useState, useCallback } from 'react'
import { Mail, MessageCircle } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

interface ToastState {
  show: boolean
  message: string
}

export default function About() {
  const [toast, setToast] = useState<ToastState>({ show: false, message: '' })

  const showToast = useCallback((message: string) => {
    setToast({ show: true, message })
    setTimeout(() => {
      setToast({ show: false, message: '' })
    }, 1000)
  }, [])

  const copyToClipboard = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text)
      showToast(`已复制${label}`)
    } catch {
      showToast('复制失败')
    }
  }

  return (
    <div className="min-h-screen bg-background pt-28 pb-16">
      <div className="max-w-[560px] mx-auto px-6 flex flex-col items-center gap-10">

        <div className="flex flex-col items-center gap-6 w-full">
          <img src="/src/assets/logos/ei.svg" alt="Easy Insight" className="w-12 h-12" />
          <h1 className="text-[28px] font-bold gradient-text">Easy Insight</h1>
          <div className="flex flex-col gap-2 text-center">
            <p className="text-white/70 text-base leading-[1.75]">
              AI 驱动的竞品洞察工具，像魔法师一样洞悉竞品的魔法配方。
            </p>
            <p className="text-white/70 text-base leading-[1.75]">
              让每个产品决策都有数据与洞察的支撑。
            </p>
          </div>
          <div className="w-full border-t border-white/10 mt-2" />
        </div>

        <div className="flex flex-col items-center gap-4 w-full">
          <h2 className="text-xl font-semibold text-white">联系我</h2>
          <div className="flex flex-col gap-4">
            <button
              onClick={() => copyToClipboard('mintchocosusu@gmail.com', '邮箱')}
              className="flex items-center gap-2 text-white/70 hover:text-white transition-colors duration-200 cursor-pointer"
            >
              <Mail size={16} />
              <span className="text-base">mintchocosusu@gmail.com</span>
            </button>
            <button
              onClick={() => copyToClipboard('957740196', '小红书ID')}
              className="flex items-center gap-2 text-white/70 hover:text-white transition-colors duration-200 cursor-pointer"
            >
              <MessageCircle size={16} />
              <span className="text-base">957740196</span>
            </button>
          </div>
        </div>

      </div>

      <footer className="text-center mt-16">
        <p className="text-white/40 text-sm">Easy Insight © 2026</p>
      </footer>

      <AnimatePresence>
        {toast.show && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-[#1A1A1A] text-white px-6 py-3 rounded-lg shadow-lg"
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}