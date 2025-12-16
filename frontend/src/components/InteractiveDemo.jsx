import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, CheckCircle2 } from 'lucide-react'

const demoSteps = [
  { stage: 'idle', duration: 1500 },
  { stage: 'uploading', duration: 1000 },
  { stage: 'analyzing', duration: 2500 },
  { stage: 'result', duration: 3000 }
]

const flowerData = {
  name: 'Rose',
  scientific: 'Rosa spp.',
  confidence: 0.94,
  description: 'Roses are flowering plants known for their layered petals and fragrant aroma. They are widely cultivated for ornamental and symbolic purposes.',
  characteristics: ['Layered petals', 'Thorny stems', 'Fragrant', 'Various colors'],
  habitat: 'Temperate regions worldwide'
}

export default function InteractiveDemo() {
  const [stage, setStage] = useState('idle')
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const runDemo = async () => {
      for (const step of demoSteps) {
        setStage(step.stage)
        if (step.stage === 'analyzing') {
          // Animate progress
          const interval = setInterval(() => {
            setProgress(prev => Math.min(prev + 5, 100))
          }, step.duration / 20)
          await new Promise(resolve => setTimeout(resolve, step.duration))
          clearInterval(interval)
        } else {
          await new Promise(resolve => setTimeout(resolve, step.duration))
        }
      }
      setProgress(0)
    }

    const interval = setInterval(runDemo, 8000)
    runDemo()
    return () => clearInterval(interval)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="max-w-4xl mx-auto"
    >
      <div className="glass-card p-8 md:p-12 rounded-3xl glow-purple">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Left - Image */}
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-white/5 to-white/0 border border-white/10">
              <AnimatePresence mode="wait">
                {stage === 'idle' && (
                  <motion.div
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="w-full h-full flex items-center justify-center"
                  >
                    <div className="text-center p-8">
                      <div className="text-6xl mb-4">📷</div>
                      <p className="text-white/50">Waiting for image...</p>
                    </div>
                  </motion.div>
                )}

                {stage === 'uploading' && (
                  <motion.div
                    key="uploading"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="w-full h-full flex items-center justify-center bg-gradient-to-br from-pink-500/10 to-purple-500/10"
                  >
                    <div className="text-9xl">🌹</div>
                  </motion.div>
                )}

                {(stage === 'analyzing' || stage === 'result') && (
                  <motion.div
                    key="image"
                    initial={{ opacity: 0, scale: 1.1, filter: 'blur(20px)' }}
                    animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                    transition={{ duration: 0.8 }}
                    className="w-full h-full flex items-center justify-center bg-gradient-to-br from-red-500/20 to-pink-500/20"
                  >
                    <div className="text-9xl">🌹</div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Scanning overlay */}
              {stage === 'analyzing' && (
                <motion.div
                  initial={{ top: '0%' }}
                  animate={{ top: ['0%', '100%', '0%'] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-pink-500 to-transparent"
                />
              )}
            </div>
          </div>

          {/* Right - Results */}
          <div className="flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {stage === 'idle' && (
                <motion.div
                  key="idle-text"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="space-y-4">
                    <div className="h-8 bg-white/5 rounded-lg w-3/4 shimmer overflow-hidden" />
                    <div className="h-4 bg-white/5 rounded-lg w-1/2 shimmer overflow-hidden" />
                    <div className="h-24 bg-white/5 rounded-lg shimmer overflow-hidden" />
                  </div>
                </motion.div>
              )}

              {stage === 'uploading' && (
                <motion.div
                  key="uploading-text"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center"
                >
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white/80">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      ⏳
                    </motion.div>
                    Uploading image...
                  </div>
                </motion.div>
              )}

              {stage === 'analyzing' && (
                <motion.div
                  key="analyzing-text"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-3">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="text-2xl"
                    >
                      <Sparkles className="w-6 h-6 text-pink-400" />
                    </motion.div>
                    <span className="text-lg font-medium text-white">Analyzing flower patterns...</span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-white/60">Processing</span>
                      <span className="text-pink-400">{progress}%</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-pink-500 to-purple-500 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    {['Petal analysis', 'Color mapping', 'Pattern match'].map((step, i) => (
                      <motion.div
                        key={step}
                        initial={{ opacity: 0.5 }}
                        animate={{ opacity: progress > (i + 1) * 30 ? 1 : 0.5 }}
                        className="text-xs text-center"
                      >
                        <div className={`w-8 h-8 mx-auto mb-2 rounded-full flex items-center justify-center ${
                          progress > (i + 1) * 30 ? 'bg-green-500/20 text-green-400' : 'bg-white/10 text-white/40'
                        }`}>
                          {progress > (i + 1) * 30 ? '✓' : i + 1}
                        </div>
                        <span className="text-white/60">{step}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {stage === 'result' && (
                <motion.div
                  key="result-text"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  {/* Flower name */}
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <CheckCircle2 className="w-5 h-5 text-green-400" />
                      <span className="text-xs text-green-400 uppercase tracking-wide">Identified</span>
                    </div>
                    <h3 className="text-3xl font-bold text-white">{flowerData.name}</h3>
                    <p className="text-white/50 italic">{flowerData.scientific}</p>
                  </div>

                  {/* Confidence */}
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-white/60">Confidence</span>
                      <span className="text-green-400 font-semibold">{(flowerData.confidence * 100).toFixed(0)}%</span>
                    </div>
                    <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${flowerData.confidence * 100}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-green-500 to-emerald-400 rounded-full"
                      />
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-white/60 leading-relaxed">
                    {flowerData.description}
                  </p>

                  {/* Characteristics */}
                  <div className="flex flex-wrap gap-2">
                    {flowerData.characteristics.map((char, i) => (
                      <motion.span
                        key={char}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className="px-3 py-1 text-xs rounded-full bg-white/10 text-white/70"
                      >
                        {char}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

