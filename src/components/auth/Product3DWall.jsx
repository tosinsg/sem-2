import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

// Sample product data - in production, this would be fetched from API
const generateProductCards = () => {
  const products = [
    { id: 1, title: 'Premium Hoodie', color: 'from-blue-500 to-blue-600' },
    { id: 2, title: 'Classic T-Shirt', color: 'from-purple-500 to-purple-600' },
    { id: 3, title: 'Denim Jacket', color: 'from-amber-500 to-amber-600' },
    { id: 4, title: 'Summer Dress', color: 'from-pink-500 to-pink-600' },
    { id: 5, title: 'Formal Pants', color: 'from-slate-500 to-slate-600' },
    { id: 6, title: 'Casual Shorts', color: 'from-emerald-500 to-emerald-600' },
    { id: 7, title: 'Cozy Sweater', color: 'from-orange-500 to-orange-600' },
    { id: 8, title: 'Polo Shirt', color: 'from-cyan-500 to-cyan-600' },
    { id: 9, title: 'Cargo Pants', color: 'from-lime-500 to-lime-600' },
    { id: 10, title: 'Tank Top', color: 'from-red-500 to-red-600' },
    { id: 11, title: 'Windbreaker', color: 'from-indigo-500 to-indigo-600' },
    { id: 12, title: 'Chino Shorts', color: 'from-teal-500 to-teal-600' },
    { id: 13, title: 'Wool Coat', color: 'from-rose-500 to-rose-600' },
    { id: 14, title: 'Linen Shirt', color: 'from-yellow-500 to-yellow-600' },
    { id: 15, title: 'Denim Jeans', color: 'from-blue-600 to-blue-700' },
    { id: 16, title: 'Leather Jacket', color: 'from-gray-700 to-gray-800' },
    { id: 17, title: 'Athletic Shirt', color: 'from-green-500 to-green-600' },
    { id: 18, title: 'Gym Shorts', color: 'from-fuchsia-500 to-fuchsia-600' },
    { id: 19, title: 'Formal Dress', color: 'from-violet-500 to-violet-600' },
    { id: 20, title: 'Casual Jacket', color: 'from-sky-500 to-sky-600' },
    { id: 21, title: 'Summer Top', color: 'from-pink-400 to-pink-500' },
    { id: 22, title: 'Winter Hat', color: 'from-gray-600 to-gray-700' },
    { id: 23, title: 'Sneakers', color: 'from-purple-400 to-purple-500' },
    { id: 24, title: 'Loafers', color: 'from-amber-600 to-amber-700' },
  ]

  return products.map((product, idx) => ({
    ...product,
    delay: idx * 0.02,
  }))
}

const ProductCard = ({ product, index }) => {
  const [isInView, setIsInView] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const cardRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
        }
      },
      { threshold: 0.1 }
    )

    if (cardRef.current) {
      observer.observe(cardRef.current)
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current)
      }
    }
  }, [])

  const handleMouseMove = (e) => {
    if (!cardRef.current) return

    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const rotateX = (y - rect.height / 2) * 0.1
    const rotateY = (x - rect.width / 2) * 0.1

    setMousePosition({ rotateX, rotateY, x, y })
  }

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0, rotateX: 0, rotateY: 0 })
  }

  // Floating animation with staggered timing
  const floatingDuration = 4 + (index % 3)
  const floatingDelay = (index % 4) * 0.5

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
      transition={{
        duration: 0.6,
        delay: product.delay,
        ease: 'easeOut',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: '1000px',
        transformStyle: 'preserve-3d',
      }}
      className="h-full"
    >
      <motion.div
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: floatingDuration,
          delay: floatingDelay,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{
          rotateX: mousePosition.rotateX || 0,
          rotateY: mousePosition.rotateY || 0,
          transformStyle: 'preserve-3d',
        }}
        className="h-full w-full group relative"
      >
        <div
          className={`
            relative w-full h-full rounded-xl overflow-hidden
            bg-gradient-to-br ${product.color}
            shadow-lg transition-all duration-300
            group-hover:shadow-2xl
            before:absolute before:inset-0
            before:bg-gradient-to-t before:from-black/40 before:to-transparent
            before:opacity-60 before:group-hover:opacity-40
          `}
        >
          {/* Product placeholder with gradient and pattern */}
          <div className="w-full h-full flex flex-col items-center justify-center relative overflow-hidden">
            {/* Animated background pattern */}
            <motion.div
              animate={{
                x: [0, 100, 0],
                y: [0, -100, 0],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 1px)',
                backgroundSize: '50px 50px',
              }}
            />

            {/* Product icon/text */}
            <motion.div
              animate={{
                y: [0, -5, 0],
              }}
              transition={{
                duration: 3 + (index % 2),
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative z-10 text-center"
            >
              <div className="w-20 h-20 mx-auto mb-3 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/30 transition-colors">
                <span className="text-3xl">👕</span>
              </div>
              <h3 className="text-white font-semibold text-sm line-clamp-2 px-2">{product.title}</h3>
              <p className="text-white/70 text-xs mt-1">Premium Quality</p>
            </motion.div>

            {/* Hover overlay with shine effect */}
            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              style={{
                translateX: '-100%',
              }}
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Product3DWall() {
  const products = generateProductCards()
  const containerRef = useRef(null)

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 top-0 w-full h-full overflow-hidden -z-10"
      style={{
        perspective: '1200px',
      }}
    >
      {/* Dark gradient overlay with app theme colors */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-slate-900/60 to-black/70 z-10" />

      {/* Animated background gradient with theme colors */}
      <motion.div
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute inset-0"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 50%, rgba(63, 191, 107, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(46, 125, 91, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 40% 20%, rgba(224, 160, 48, 0.05) 0%, transparent 50%)
          `,
          backgroundSize: '200% 200%',
        }}
      />

      {/* Blurred product cards grid */}
      <div className="relative z-0 w-full h-full">
        <div className="absolute inset-0 backdrop-blur-2xl" />

        <div
          className="w-full h-full p-4 md:p-6 lg:p-8"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
            gap: '1rem',
            alignContent: 'start',
          }}
        >
          {products.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>
      </div>

      {/* Vignette effect - darkens edges for focus */}
      <div
        className="absolute inset-0 z-20 pointer-events-none"
        style={{
          boxShadow: 'inset 0 0 120px rgba(0, 0, 0, 0.8)',
        }}
      />
    </div>
  )
}
