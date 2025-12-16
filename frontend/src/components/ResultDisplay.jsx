import { motion } from 'framer-motion'
import { CheckCircle2, AlertTriangle, Leaf, Palette, MapPin, RefreshCw } from 'lucide-react'

export default function ResultDisplay({ result, imageUrl, onReset }) {
  const { top_prediction, top_3, confidence_level } = result

  // Use flower info from API response, or fallback to defaults
  const flowerInfo = {
    description: top_prediction.description || 'Spesies bunga yang indah ini merupakan bagian dari keragaman dunia botani. Setiap bunga memiliki karakteristik unik yang membuatnya istimewa di kerajaan tumbuhan.',
    characteristics: top_prediction.characteristics || ['Kelopak unik', 'Keindahan alami', 'Mekar musiman'],
    colors: top_prediction.colors || ['Beragam'],
    habitat: top_prediction.habitat || 'Berbagai habitat tergantung spesies'
  }

  const getConfidenceColor = (level) => {
    switch (level) {
      case 'high': return { bg: 'from-green-500 to-emerald-400', text: 'text-green-400', glow: 'glow-green' }
      case 'medium': return { bg: 'from-yellow-500 to-orange-400', text: 'text-yellow-400', glow: '' }
      case 'low': return { bg: 'from-red-500 to-orange-400', text: 'text-red-400', glow: '' }
      default: return { bg: 'from-gray-500 to-gray-400', text: 'text-gray-400', glow: '' }
    }
  }

  const colors = getConfidenceColor(confidence_level)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      transition={{ duration: 0.6 }}
      className="mt-8 space-y-6"
    >
      {/* Main Result Card */}
      <div className="glass-card rounded-3xl overflow-hidden glow-pink">
        <div className="grid md:grid-cols-2 gap-0">
          {/* Image */}
          <div className="relative">
            <motion.div
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6 }}
              className="h-full"
            >
              <img
                src={imageUrl}
                alt="Identified flower"
                className="w-full h-full min-h-[300px] object-cover"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              
              {/* Confidence badge */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.3 }}
                className={`absolute bottom-4 left-4 px-4 py-2 rounded-full bg-gradient-to-r ${colors.bg} text-white font-semibold flex items-center gap-2`}
              >
                {confidence_level === 'high' ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <AlertTriangle className="w-4 h-4" />
                )}
                {(top_prediction.confidence * 100).toFixed(0)}% Kepercayaan
              </motion.div>
            </motion.div>
          </div>

          {/* Info */}
          <div className="p-8">
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-sm mb-4"
            >
              <CheckCircle2 className="w-4 h-4" />
              Berhasil Diidentifikasi
            </motion.div>

            {/* Flower name */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="text-4xl font-bold text-white mb-2">
                {top_prediction.label}
              </h2>
              <p className="text-white/50 italic mb-6">
                ID Spesies: {top_prediction.category_id}
              </p>
            </motion.div>

            {/* Confidence bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mb-6"
            >
              <div className="flex justify-between text-sm mb-2">
                <span className="text-white/60">Tingkat Kepercayaan</span>
                <span className={`font-semibold ${colors.text}`}>
                  {confidence_level === 'high' ? 'Tinggi' : confidence_level === 'medium' ? 'Sedang' : 'Rendah'}
                </span>
              </div>
              <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${top_prediction.confidence * 100}%` }}
                  transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
                  className={`h-full bg-gradient-to-r ${colors.bg} rounded-full`}
                />
              </div>
            </motion.div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="p-4 rounded-xl bg-white/5 border border-white/10 mb-4"
            >
              <h4 className="text-sm font-semibold text-white/80 mb-2 flex items-center gap-2">
                <Leaf className="w-4 h-4 text-green-400" />
                Tentang bunga ini
              </h4>
              <p className="text-sm text-white/60 leading-relaxed">
                {flowerInfo.description}
              </p>
            </motion.div>

            {/* Actions */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex gap-3"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onReset}
                className="flex-1 px-4 py-3 rounded-xl bg-white/10 text-white font-medium flex items-center justify-center gap-2 hover:bg-white/20 transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                Coba Lagi
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Characteristics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="grid md:grid-cols-3 gap-4"
      >
        {/* Characteristics */}
        <div className="glass-card p-6 rounded-2xl">
          <h4 className="text-sm font-semibold text-white/80 mb-3 flex items-center gap-2">
            <Leaf className="w-4 h-4 text-green-400" />
            Karakteristik
          </h4>
          <div className="flex flex-wrap gap-2">
            {flowerInfo.characteristics.map((char, i) => (
              <motion.span
                key={char}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + i * 0.1 }}
                className="px-3 py-1 text-xs rounded-full bg-green-500/20 text-green-400"
              >
                {char}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Colors */}
        <div className="glass-card p-6 rounded-2xl">
          <h4 className="text-sm font-semibold text-white/80 mb-3 flex items-center gap-2">
            <Palette className="w-4 h-4 text-pink-400" />
            Warna Khas
          </h4>
          <div className="flex flex-wrap gap-2">
            {flowerInfo.colors.map((color, i) => (
              <motion.span
                key={color}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + i * 0.1 }}
                className="px-3 py-1 text-xs rounded-full bg-pink-500/20 text-pink-400"
              >
                {color}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Habitat */}
        <div className="glass-card p-6 rounded-2xl">
          <h4 className="text-sm font-semibold text-white/80 mb-3 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-purple-400" />
            Habitat
          </h4>
          <p className="text-sm text-white/60">{flowerInfo.habitat}</p>
        </div>
      </motion.div>

      {/* Top 3 Predictions */}
      {top_3 && top_3.length > 1 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="glass-card p-6 rounded-2xl"
        >
          <h3 className="text-lg font-semibold text-white mb-4">Identifikasi Alternatif</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {top_3.map((pred, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className={`p-4 rounded-xl border transition-all ${
                  index === 0 
                    ? 'bg-gradient-to-br from-pink-500/20 to-purple-500/20 border-pink-500/30' 
                    : 'bg-white/5 border-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                    index === 0 
                      ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white'
                      : 'bg-white/10 text-white/60'
                  }`}>
                    {index + 1}
                  </div>
                  <span className={`font-bold ${index === 0 ? 'text-pink-400' : 'text-white/60'}`}>
                    {(pred.confidence * 100).toFixed(1)}%
                  </span>
                </div>
                <h4 className="font-semibold text-white mb-2">{pred.label}</h4>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pred.confidence * 100}%` }}
                    transition={{ duration: 0.8, delay: 1 + index * 0.1 }}
                    className={`h-full rounded-full ${
                      index === 0 
                        ? 'bg-gradient-to-r from-pink-500 to-purple-500'
                        : 'bg-white/30'
                    }`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Low confidence warning */}
      {confidence_level === 'low' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="glass-card p-6 rounded-2xl border border-yellow-500/30 bg-yellow-500/10"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-yellow-500/20 flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-6 h-6 text-yellow-400" />
            </div>
            <div>
              <h4 className="font-semibold text-yellow-400 mb-2">Tips untuk Hasil Lebih Baik</h4>
              <ul className="text-sm text-white/60 space-y-1">
                <li>• Gunakan foto yang jelas dan terang</li>
                <li>• Pastikan bunga dalam fokus</li>
                <li>• Tangkap seluruh bunga termasuk kelopak</li>
                <li>• Hindari gambar yang buram atau gelap</li>
              </ul>
            </div>
          </div>
        </motion.div>
      )}

      {/* AI Feedback */}
      {confidence_level !== 'high' && top_3 && top_3.length > 1 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="glass-card p-6 rounded-2xl"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
              🤖
            </div>
            <p className="text-white/70">
              <span className="text-purple-400 font-medium">Catatan AI: </span>
              Gambar ini menunjukkan kemiripan dengan {top_3[1]?.label} dan {top_3[2]?.label || 'spesies lain'}. 
              Coba unggah gambar yang lebih jelas untuk hasil yang lebih akurat.
            </p>
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}
