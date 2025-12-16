import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Flower2 } from 'lucide-react'

const loadingMessages = [
  "Menganalisis pola bunga...",
  "Mendeteksi struktur kelopak...",
  "Mencocokkan dengan database spesies...",
  "Menghitung skor kepercayaan...",
  "Menyiapkan hasil Anda..."
]

export default function LoadingAnalysis() {
  const [messageIndex, setMessageIndex] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const messageInterval = setInterval(() => {
      setMessageIndex(prev => (prev + 1) % loadingMessages.length)
    }, 1200)

    const progressInterval = setInterval(() => {
      setProgress(prev => Math.min(prev + 2, 95))
    }, 100)

    return () => {
      clearInterval(messageInterval)
      clearInterval(progressInterval)
    }
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="glass-card p-12 rounded-3xl text-center"
    >
      {/* Animated flower */}
      <div className="relative w-32 h-32 mx-auto mb-8">
        {/* Glowing background */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 blur-2xl"
        />
        
        {/* Rotating rings */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 rounded-full border-2 border-dashed border-pink-500/30"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          className="absolute inset-2 rounded-full border-2 border-dashed border-purple-500/30"
        />
        
        {/* Center flower */}
        <motion.div
          animate={{ 
            scale: [1, 1.1, 1],
            rotate: [0, 10, -10, 0]
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <Flower2 className="w-16 h-16 text-pink-400" />
        </motion.div>

        {/* Orbiting sparkles */}
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            animate={{ rotate: 360 }}
            transition={{ 
              duration: 3 + i, 
              repeat: Infinity, 
              ease: "linear",
              delay: i * 0.3 
            }}
            className="absolute inset-0"
            style={{ transformOrigin: 'center' }}
          >
            <Sparkles 
              className="absolute text-yellow-400 w-4 h-4"
              style={{ 
                top: '50%', 
                left: i % 2 === 0 ? '0%' : '100%',
                transform: 'translateY(-50%)'
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* Loading text */}
      <motion.div
        key={messageIndex}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className="mb-6"
      >
        <p className="text-xl font-semibold text-white mb-2">
          {loadingMessages[messageIndex]}
        </p>
        <p className="text-white/50">AI sedang bekerja ✨</p>
      </motion.div>

      {/* Progress bar */}
      <div className="max-w-xs mx-auto">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-white/60">Memproses</span>
          <span className="text-pink-400">{progress}%</span>
        </div>
        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 rounded-full"
            style={{ width: `${progress}%` }}
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </div>

      {/* Animated dots */}
      <div className="flex justify-center gap-2 mt-6">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.3, 1, 0.3]
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              delay: i * 0.2
            }}
            className="w-2 h-2 rounded-full bg-pink-400"
          />
        ))}
      </div>
    </motion.div>
  )
}

