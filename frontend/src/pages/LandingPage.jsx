import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Sparkles, Upload, Brain, Flower2, Leaf, Camera, Zap, Target, Info } from 'lucide-react'
import { useRef } from 'react'
import InteractiveDemo from '../components/InteractiveDemo'
import FloatingFlowers from '../components/FloatingFlowers'

export default function LandingPage() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, 200])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.7, ease: "easeOut" }
  }

  const staggerContainer = {
    initial: {},
    whileInView: {
      transition: {
        staggerChildren: 0.1
      }
    },
    viewport: { once: true }
  }

  return (
    <div ref={containerRef} className="overflow-hidden">
      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl" />
        <div className="absolute top-40 right-20 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-green-500/10 rounded-full blur-3xl" />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-24 pb-12">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative z-10"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-500/30 mb-6"
              >
                <Sparkles className="w-4 h-4 text-pink-400" />
                <span className="text-sm font-medium text-pink-300">AI-Powered Flower Recognition</span>
              </motion.div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
                <span className="text-white">From Image to</span>
                <br />
                <span className="text-gradient">Insight</span>
                <span className="text-white">: Identify</span>
                <br />
                <span className="text-white">Flowers with </span>
                <span className="text-gradient-green">AI</span>
              </h1>

              <p className="text-lg text-white/60 mb-8 max-w-lg leading-relaxed">
                Upload a flower photo and let our advanced AI recognize its species, 
                characteristics, and provide detailed botanical information instantly.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link to="/identify">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="group relative px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 rounded-2xl font-semibold text-white overflow-hidden glow-pink"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      <Flower2 className="w-5 h-5" />
                      Identify a Flower
                      <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </span>
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500"
                      initial={{ x: "100%" }}
                      whileHover={{ x: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.button>
                </Link>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => document.getElementById('how-it-works').scrollIntoView({ behavior: 'smooth' })}
                  className="px-8 py-4 glass-card-hover font-semibold text-white/80 flex items-center gap-2"
                >
                  How It Works
                </motion.button>
              </div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="flex gap-8 mt-12 pt-8 border-t border-white/10"
              >
                {[
                  { value: "102+", label: "Flower Species" },
                  { value: "95%", label: "Accuracy" },
                  { value: "<1s", label: "Response Time" }
                ].map((stat, i) => (
                  <div key={i}>
                    <div className="text-2xl font-bold text-gradient">{stat.value}</div>
                    <div className="text-sm text-white/50">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right - Flower Visuals */}
            <motion.div
              style={{ y, opacity }}
              className="relative lg:h-[600px] flex items-center justify-center"
            >
              <FloatingFlowers />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Interactive Demo Section */}
      <section className="relative py-24">
        <div className="container mx-auto px-6">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              See AI in <span className="text-gradient">Action</span>
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Watch how our AI analyzes and identifies flowers in real-time
            </p>
          </motion.div>
          
          <InteractiveDemo />
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="relative py-24">
        <div className="container mx-auto px-6">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              How It <span className="text-gradient-green">Works</span>
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Three simple steps to identify any flower
            </p>
          </motion.div>

          <motion.div
            {...staggerContainer}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: Camera,
                title: "Upload Image",
                description: "Drag & drop or select a flower photo from your device",
                color: "pink",
                step: "01"
              },
              {
                icon: Brain,
                title: "AI Analysis",
                description: "Our neural network analyzes visual patterns and features",
                color: "purple",
                step: "02"
              },
              {
                icon: Leaf,
                title: "Get Results",
                description: "Receive detailed identification with species info and confidence",
                color: "green",
                step: "03"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={{
                  initial: { opacity: 0, y: 40 },
                  whileInView: { opacity: 1, y: 0 }
                }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative group"
              >
                <div className="glass-card-hover p-8 h-full">
                  {/* Step number */}
                  <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center font-bold text-white">
                    {item.step}
                  </div>

                  {/* Icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className={`w-16 h-16 rounded-2xl mb-6 flex items-center justify-center ${
                      item.color === 'pink' ? 'bg-pink-500/20 glow-pink' :
                      item.color === 'purple' ? 'bg-purple-500/20 glow-purple' :
                      'bg-green-500/20 glow-green'
                    }`}
                  >
                    <item.icon className={`w-8 h-8 ${
                      item.color === 'pink' ? 'text-pink-400' :
                      item.color === 'purple' ? 'text-purple-400' :
                      'text-green-400'
                    }`} />
                  </motion.div>

                  <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-white/60">{item.description}</p>

                  {/* Connector line */}
                  {index < 2 && (
                    <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-white/20 to-transparent" />
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="relative py-24">
        <div className="container mx-auto px-6">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Why Choose <span className="text-gradient">FlowerID</span>
            </h2>
          </motion.div>

          <motion.div
            {...staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { icon: Zap, title: "Lightning Fast", desc: "Results in under a second", color: "yellow" },
              { icon: Target, title: "High Accuracy", desc: "Trained on thousands of images", color: "pink" },
              { icon: Info, title: "Rich Details", desc: "Get species info & characteristics", color: "purple" },
              { icon: Sparkles, title: "Easy to Use", desc: "Simple drag & drop interface", color: "green" }
            ].map((feature, i) => (
              <motion.div
                key={i}
                variants={{
                  initial: { opacity: 0, scale: 0.9 },
                  whileInView: { opacity: 1, scale: 1 }
                }}
                whileHover={{ y: -8 }}
                className="glass-card p-6 text-center"
              >
                <div className={`w-12 h-12 mx-auto rounded-xl mb-4 flex items-center justify-center ${
                  feature.color === 'yellow' ? 'bg-yellow-500/20' :
                  feature.color === 'pink' ? 'bg-pink-500/20' :
                  feature.color === 'purple' ? 'bg-purple-500/20' :
                  'bg-green-500/20'
                }`}>
                  <feature.icon className={`w-6 h-6 ${
                    feature.color === 'yellow' ? 'text-yellow-400' :
                    feature.color === 'pink' ? 'text-pink-400' :
                    feature.color === 'purple' ? 'text-purple-400' :
                    'text-green-400'
                  }`} />
                </div>
                <h3 className="font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-white/50">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative glass-card p-12 md:p-16 text-center overflow-hidden"
          >
            {/* Background decorations */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-pink-500/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-20 h-20 mx-auto mb-8"
              >
                <Flower2 className="w-full h-full text-pink-400" />
              </motion.div>
              
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Ready to Identify Your Flower?
              </h2>
              <p className="text-white/60 max-w-xl mx-auto mb-8">
                Experience the power of AI-driven botanical identification
              </p>
              
              <Link to="/identify">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-5 bg-gradient-to-r from-pink-500 to-purple-500 rounded-2xl font-bold text-white text-lg glow-pink"
                >
                  Start Identifying Now
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-white/10">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Flower2 className="w-5 h-5 text-pink-400" />
              <span className="text-white/60 text-sm">FlowerID</span>
            </div>
            <p className="text-white/40 text-sm">
              Powered by MobileNetV2 & TensorFlow
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
