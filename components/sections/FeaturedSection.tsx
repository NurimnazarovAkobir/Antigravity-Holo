'use client'

import React, { useRef, useState, useCallback } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Play, Star, Clock, Plus, Lock, Globe } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

interface Movie {
  id: number
  title: string
  year: string
  rating: number
  duration: string
  genre: string
  bgGradient: string
  accentColor: string
  isPremium: boolean
}

const movies: Movie[] = [
  {
    id: 1,
    title: 'Stellar Odyssey',
    year: '2025',
    rating: 9.2,
    duration: '2h 34m',
    genre: 'Sci-Fi',
    bgGradient: 'linear-gradient(135deg, #0a1628 0%, #1a0533 100%)',
    accentColor: '#6c63ff',
    isPremium: true
  },
  {
    id: 2,
    title: 'Crimson Dawn',
    year: '2025',
    rating: 8.8,
    duration: '2h 12m',
    genre: 'Action',
    bgGradient: 'linear-gradient(135deg, #1b0000 0%, #2d0a1a 100%)',
    accentColor: '#ff2d55',
    isPremium: false
  },
  {
    id: 3,
    title: 'Neon Requiem',
    year: '2024',
    rating: 9.0,
    duration: '1h 58m',
    genre: 'Thriller',
    bgGradient: 'linear-gradient(135deg, #001a2e 0%, #0a1929 100%)',
    accentColor: '#00f5ff',
    isPremium: true
  },
  {
    id: 4,
    title: 'The Last Garden',
    year: '2025',
    rating: 8.5,
    duration: '2h 05m',
    genre: 'Drama',
    bgGradient: 'linear-gradient(135deg, #0d1f0d 0%, #1a2e0a 100%)',
    accentColor: '#69f0ae',
    isPremium: false
  },
]

function MovieCard3D({ movie, onWatch }: { movie: Movie; onWatch: (movie: { title: string; isPremium: boolean }) => void }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 300, damping: 30 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 300, damping: 30 })

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    x.set(px)
    y.set(py)
  }, [x, y])

  const handleMouseLeave = useCallback(() => {
    x.set(0)
    y.set(0)
    setIsHovered(false)
  }, [x, y])

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={() => onWatch({ title: movie.title, isPremium: movie.isPremium })}
      style={{
        perspective: 1000,
      }}
      className="group cursor-pointer"
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ z: 30 }}
        transition={{ type: 'spring', stiffness: 200, damping: 25 }}
        className="relative rounded-2xl overflow-hidden"
      >
        {/* Card background */}
        <div
          className="aspect-[2/3] relative"
          style={{ background: movie.bgGradient }}
        >
          {/* Decorative elements */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="w-32 h-32 rounded-full blur-[60px] transition-all duration-700"
              style={{
                background: movie.accentColor,
                opacity: isHovered ? 0.4 : 0.15,
              }}
            />
          </div>

          {/* Movie play overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{ scale: isHovered ? 1.1 : 1, opacity: isHovered ? 1 : 0.6 }}
              transition={{ duration: 0.4 }}
              className="w-20 h-20 rounded-full border-2 flex items-center justify-center"
              style={{ borderColor: movie.accentColor + '60', backgroundColor: 'rgba(0,0,0,0.2)' }}
            >
              <Play
                className="w-8 h-8 ml-1 transition-colors duration-300"
                style={{ color: movie.accentColor }}
                fill={isHovered ? movie.accentColor : 'transparent'}
              />
            </motion.div>
          </div>

          {/* Badges (Premium vs Bepul) */}
          <div className="absolute top-4 left-4 flex items-center gap-1">
            {movie.isPremium ? (
              <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#ffd700]/20 border border-[#ffd700]/30 text-[#ffd700] text-[9px] font-bold uppercase tracking-wider">
                <Lock className="w-2.5 h-2.5" /> Premium
              </span>
            ) : (
              <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#4ade80]/20 border border-[#4ade80]/30 text-[#4ade80] text-[9px] font-bold uppercase tracking-wider">
                <Globe className="w-2.5 h-2.5" /> Bepul
              </span>
            )}
          </div>

          {/* Rating Badge */}
          <div className="absolute top-4 right-4 flex items-center gap-1 bg-black/40 backdrop-blur-sm rounded-full px-3 py-1">
            <Star className="w-3 h-3 fill-gold text-gold" />
            <span className="text-xs font-semibold text-gold">{movie.rating}</span>
          </div>

          {/* Bottom info */}
          <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/90 via-black/40 to-transparent">
            <motion.div
              animate={{ y: isHovered ? -8 : 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <span
                className="text-[10px] font-semibold uppercase tracking-[0.15em] mb-2 block"
                style={{ color: movie.accentColor }}
              >
                {movie.genre}
              </span>
              <h3 className="text-lg font-bold mb-1 leading-tight text-white">{movie.title}</h3>
              <div className="flex items-center gap-3 text-white/40 text-xs">
                <span>{movie.year}</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {movie.duration}
                </span>
              </div>
            </motion.div>
          </div>

          {/* Hover glow border */}
          <motion.div
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 rounded-2xl pointer-events-none"
            style={{
              boxShadow: `inset 0 0 0 1px ${movie.accentColor}40, 0 0 40px ${movie.accentColor}15`,
            }}
          />
        </div>

        {/* 3D reflection */}
        <div
          className="h-16 -mt-1 opacity-20 blur-[2px]"
          style={{
            background: movie.bgGradient,
            transform: 'scaleY(-1)',
            maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.3), transparent)',
            WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.3), transparent)',
          }}
        />
      </motion.div>
    </motion.div>
  )
}

export default function FeaturedSection({ onWatch }: { onWatch: (movie: { title: string; isPremium: boolean }) => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const { t } = useLanguage()

  return (
    <section id="featured" className="relative py-12">
      <div className="max-w-[1400px] mx-auto px-6" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8"
        >
          <span className="section-label mb-3 block">{t('featured.label')}</span>
          <h2 className="section-title">
            {t('featured.title1')}<br />
            <span className="text-white/30">{t('featured.title2')}</span>
          </h2>
        </motion.div>

        {/* Movie Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-6">
          {movies.map((movie, i) => (
            <motion.div
              key={movie.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                delay: i * 0.1,
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <MovieCard3D movie={movie} onWatch={onWatch} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
