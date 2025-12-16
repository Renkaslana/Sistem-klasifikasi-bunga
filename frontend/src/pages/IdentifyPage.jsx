import { useState, useCallback, useEffect } from 'react'
import { useDropzone } from 'react-dropzone'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, Flower2, X, Sparkles } from 'lucide-react'
import { predictFlower } from '../services/api'
import ResultDisplay from '../components/ResultDisplay'
import LoadingAnalysis from '../components/LoadingAnalysis'
import { useResults } from '../contexts/ResultContext'

export default function IdentifyPage() {
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const { setHasResults } = useResults()

  // Update results state when result changes
  useEffect(() => {
    setHasResults(!!result)
  }, [result, setHasResults])

  const onDrop = useCallback((acceptedFiles) => {
    const selectedFile = acceptedFiles[0]
    if (selectedFile) {
      setFile(selectedFile)
      setPreview(URL.createObjectURL(selectedFile))
      setResult(null)
      setError(null)
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp']
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024,
  })

  const handleRemove = () => {
    setFile(null)
    if (preview) {
      URL.revokeObjectURL(preview)
      setPreview(null)
    }
    setResult(null)
    setError(null)
  }

  const handlePredict = async () => {
    if (!file) return

    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const prediction = await predictFlower(file)
      setResult(prediction)
    } catch (err) {
      setError(err.message || 'Failed to identify flower. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen pt-28 pb-16">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-40 left-10 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-12">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-500 mb-6 glow-pink"
            >
              <Flower2 className="w-8 h-8 text-white" />
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Identify Your <span className="text-gradient">Flower</span>
            </h1>
            <p className="text-white/60 max-w-lg mx-auto">
              Upload a flower image and let AI reveal its species, 
              characteristics, and fascinating botanical details
            </p>
          </div>

          {/* Loading State */}
          <AnimatePresence>
            {loading && <LoadingAnalysis />}
          </AnimatePresence>

          {/* Upload Area */}
          {!loading && !result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card p-8 rounded-3xl"
            >
              {!preview ? (
                <div
                  {...getRootProps()}
                  className={`relative cursor-pointer rounded-2xl border-2 border-dashed p-16 text-center transition-all duration-300 ${
                    isDragActive
                      ? 'border-pink-500 bg-pink-500/10'
                      : 'border-white/20 hover:border-pink-500/50 hover:bg-white/5'
                  }`}
                >
                  <input {...getInputProps()} />
                  
                  {/* Animated border on hover */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl pointer-events-none"
                    animate={isDragActive ? {
                      boxShadow: ['0 0 20px rgba(236,72,153,0.3)', '0 0 40px rgba(236,72,153,0.5)', '0 0 20px rgba(236,72,153,0.3)']
                    } : {}}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />

                  <motion.div
                    animate={isDragActive ? { scale: 1.1, y: -10 } : { scale: 1, y: 0 }}
                    transition={{ type: "spring" }}
                    className="mb-6"
                  >
                    <div className="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-br from-pink-500/20 to-purple-500/20 flex items-center justify-center mb-4">
                      <Upload className="w-12 h-12 text-pink-400" />
                    </div>
                  </motion.div>

                  {isDragActive ? (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      <p className="text-xl font-semibold text-pink-400 mb-2">
                        Drop your flower here!
                      </p>
                      <p className="text-white/50">Release to upload</p>
                    </motion.div>
                  ) : (
                    <>
                      <p className="text-xl font-semibold text-white mb-2">
                        Drag & drop a flower image
                      </p>
                      <p className="text-white/50 mb-4">or click to browse</p>
                      <div className="flex items-center justify-center gap-4 text-sm text-white/40">
                        <span>PNG</span>
                        <span>•</span>
                        <span>JPG</span>
                        <span>•</span>
                        <span>WEBP</span>
                        <span>•</span>
                        <span>Max 10MB</span>
                      </div>
                    </>
                  )}

                  {/* Floating flower decorations */}
                  <div className="absolute top-4 left-4 text-4xl opacity-20 float-animation">🌸</div>
                  <div className="absolute bottom-4 right-4 text-4xl opacity-20 float-animation-delay-1">🌺</div>
                  <div className="absolute top-4 right-4 text-3xl opacity-20 float-animation-delay-2">🌷</div>
                </div>
              ) : (
                <div className="relative">
                  <div className="relative rounded-2xl overflow-hidden border border-white/10">
                    <motion.img
                      initial={{ scale: 1.1, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.5 }}
                      src={preview}
                      alt="Preview"
                      className="w-full h-auto max-h-96 object-contain bg-black/20"
                    />
                    
                    {/* Remove button */}
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={handleRemove}
                      className="absolute top-4 right-4 p-2 rounded-full bg-black/50 backdrop-blur-sm text-white hover:bg-red-500/50 transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </motion.button>
                  </div>

                  <div className="mt-6 flex justify-center">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handlePredict}
                      className="group px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 rounded-2xl font-semibold text-white glow-pink flex items-center gap-3"
                    >
                      <Sparkles className="w-5 h-5" />
                      <span>Identify Flower</span>
                      <motion.div
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        →
                      </motion.div>
                    </motion.button>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* Error Display */}
          <AnimatePresence>
            {error && !loading && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="mt-8"
              >
                <div className="glass-card p-6 rounded-2xl border border-red-500/30 bg-red-500/10">
                  <div className="flex items-center gap-3 text-red-400">
                    <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center">
                      ⚠️
                    </div>
                    <div>
                      <p className="font-semibold">Identification Failed</p>
                      <p className="text-sm text-white/60">{error}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Result Display */}
          <AnimatePresence>
            {result && !loading && (
              <ResultDisplay 
                result={result} 
                imageUrl={preview} 
                onReset={handleRemove}
              />
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  )
}
