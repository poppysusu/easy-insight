import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu } from 'lucide-react'
import { Sheet } from './ui/Sheet'

const navItems = [
  { name: '首页', path: '/' },
  { name: '竞品库', path: '/library' },
  { name: '对比看看', path: '/compare' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo + Title */}
            <Link to="/" className="flex items-center gap-2">
              <img src="/src/assets/logos/ei.svg" alt="Easy Insight" className="w-8 h-8" />
              <span className="text-base font-bold text-white">Easy Insight</span>
            </Link>

            {/* Nav Items - Centered */}
            <div className="hidden md:flex items-center gap-4 absolute left-1/2 transform -translate-x-1/2">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`px-5 py-2.5 text-sm font-medium rounded-full transition-all duration-300 ${
                      isActive
                        ? 'bg-[#DFDFDF] text-black'
                        : 'bg-surface text-text-secondary hover:bg-[#282828] hover:text-white'
                    }`}
                  >
                    {item.name}
                  </Link>
                )
              })}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(true)}
              className="md:hidden w-10 h-10 bg-[#181818] hover:bg-[#282828] rounded-full flex items-center justify-center transition-all duration-300 border border-white/10"
            >
              <Menu className="text-white" size={20} />
            </button>

            {/* About Button - Right */}
            <div className="hidden md:block">
              <Link
                to="/about"
                className={`px-5 py-2.5 text-sm font-medium rounded-full transition-all duration-300 ${
                  location.pathname === '/about'
                    ? 'bg-[#DFDFDF] text-black'
                    : 'bg-surface text-text-secondary hover:bg-[#282828] hover:text-white'
                }`}
              >
                关于
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Sheet */}
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <div className="flex flex-col gap-3 mt-6">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`px-5 py-4 text-base font-medium transition-all duration-300 rounded-card ${
                  isActive
                    ? 'bg-[#DFDFDF] text-black'
                    : 'text-text-secondary hover:text-white hover:bg-surface'
                }`}
              >
                {item.name}
              </Link>
            )
          })}
          {/* About link for mobile */}
          <Link
            to="/about"
            onClick={() => setIsOpen(false)}
            className={`px-5 py-4 text-base font-medium transition-all duration-300 rounded-card ${
              location.pathname === '/about'
                ? 'bg-[#DFDFDF] text-black'
                : 'text-text-secondary hover:text-white hover:bg-surface'
            }`}
          >
            关于
          </Link>
        </div>
      </Sheet>
    </>
  )
}