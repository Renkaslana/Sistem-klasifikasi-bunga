import { motion } from 'framer-motion'

const flowers = [
  { name: 'Rose', emoji: '🌹', color: 'from-red-500/20 to-pink-500/20', position: 'top-10 left-10' },
  { name: 'Sunflower', emoji: '🌻', color: 'from-yellow-500/20 to-orange-500/20', position: 'top-20 right-20' },
  { name: 'Tulip', emoji: '🌷', color: 'from-pink-500/20 to-rose-500/20', position: 'bottom-20 left-20' },
  { name: 'Hibiscus', emoji: '🌺', color: 'from-red-500/20 to-rose-500/20', position: 'bottom-10 right-10' },
  { name: 'Cherry Blossom', emoji: '🌸', color: 'from-pink-300/20 to-pink-500/20', position: 'top-1/2 left-0' },
]

export default function FloatingFlowers() {
  return (
    <div className="relative w-full h-full min-h-[500px]">
      {/* Central glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-pink-500/30 to-purple-500/30 rounded-full blur-3xl" />
      
      {/* Main flower illustration */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <motion.div
          animate={{ 
            y: [0, -15, 0],
            rotate: [0, 2, -2, 0]
          }}
          transition={{ 
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="relative"
        >
          {/* Main flower card */}
          <div className="glass-card p-8 rounded-3xl glow-pink">
            <div className="text-9xl mb-4 text-center">🌺</div>
            <div className="text-center">
              <div className="text-xl font-bold text-white mb-1">Hibiscus</div>
              <div className="text-sm text-white/60">Malvaceae family</div>
              <div className="mt-3 flex items-center justify-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs text-green-400">AI Ready</span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Floating flower cards */}
      {flowers.map((flower, index) => (
        <motion.div
          key={flower.name}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ 
            duration: 0.5, 
            delay: 0.5 + index * 0.1,
            ease: "backOut"
          }}
          className={`absolute ${flower.position}`}
        >
          <motion.div
            animate={{ 
              y: [0, -10, 0],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ 
              duration: 4 + index,
              repeat: Infinity,
              ease: "easeInOut",
              delay: index * 0.5
            }}
            whileHover={{ scale: 1.1 }}
            className={`glass-card p-4 rounded-2xl cursor-pointer bg-gradient-to-br ${flower.color}`}
          >
            <div className="text-4xl mb-2">{flower.emoji}</div>
            <div className="text-xs font-medium text-white/80">{flower.name}</div>
          </motion.div>
        </motion.div>
      ))}

      {/* Decorative particles */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: [0.3, 0.6, 0.3],
            y: [0, -30, 0],
            x: [0, Math.sin(i) * 20, 0]
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: i * 0.3
          }}
          className="absolute w-2 h-2 rounded-full bg-pink-400/40"
          style={{
            top: `${20 + Math.random() * 60}%`,
            left: `${10 + Math.random() * 80}%`
          }}
        />
      ))}
    </div>
  )
}

