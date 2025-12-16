import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Flower2, Sparkles } from 'lucide-react'
import { useState, useEffect } from 'react'
import useScrollDirection from '../hooks/useScrollDirection'
import { useResults } from '../contexts/ResultContext'

export default function Navbar() {
  const location = useLocation()
  const scrollDirection = useScrollDirection()
  const [scrollY, setScrollY] = useState(0)
  const { hasResults } = useResults()

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Auto-hide on result page when scrolling down
  const shouldHide = hasResults && scrollDirection === 'down' && scrollY > 100
  
  // Reduce header size when scrolled
  const isScrolled = scrollY > 20

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ 
        y: shouldHide ? -100 : 0, 
        opacity: shouldHide ? 0 : 1 
      }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="fixed top-0 z-50 w-full pointer-events-none"
    >
      <div className={`mx-4 transition-all duration-300 ${isScrolled && hasResults ? 'mt-2' : 'mt-4'}`}>
        <motion.div 
          className="glass-card pointer-events-auto"
          animate={{
            padding: isScrolled && hasResults ? '0.75rem 1.5rem' : '1rem 1.5rem',
            backdropFilter: isScrolled && hasResults ? 'blur(8px)' : 'blur(12px)'
          }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-3 group">
              <motion.div
                whileHover={{ rotate: 180 }}
                transition={{ duration: 0.5 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-pink-500/30 blur-xl rounded-full" />
                <Flower2 className={`relative transition-all ${isScrolled && hasResults ? 'h-6 w-6' : 'h-8 w-8'} text-pink-400`} />
              </motion.div>
              <span className={`font-bold text-gradient transition-all ${isScrolled && hasResults ? 'text-lg' : 'text-xl'}`}>
                FlowerID
              </span>
            </Link>
            
            <div className="flex items-center space-x-2">
              {!hasResults && (
                <Link to="/">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                      location.pathname === '/'
                        ? 'bg-white/10 text-white'
                        : 'text-white/60 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    Home
                  </motion.button>
                </Link>
              )}
              <Link to="/identify">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`rounded-xl text-sm font-medium flex items-center gap-2 transition-all ${
                    isScrolled && hasResults ? 'px-3 py-1.5' : 'px-4 py-2'
                  } ${
                    location.pathname === '/identify' || hasResults
                      ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white glow-pink'
                      : 'bg-white/5 text-white/80 hover:bg-white/10'
                  }`}
                >
                  <Sparkles className={`transition-all ${isScrolled && hasResults ? 'w-3 h-3' : 'w-4 h-4'}`} />
                  {hasResults ? 'Coba Lagi' : 'Identify'}
                </motion.button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.nav>
  )
}
