'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Flame, Rocket, Ghost, Laugh, Film, Mountain } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

const genres = [
  {
    name: 'Action',
    icon: Flame,
    gradient: 'linear-gradient(135deg, #1b0000 0%, #3d0a1a 100%)',
    accent: '#ff2d55',
    particleColor: '#ff2d55',
    count: '2,840',
    description: 'Explosive thrills & epic battles',
  },
  {
    name: 'Sci-Fi',
    icon: Rocket,
    gradient: 'linear-gradient(135deg, #0a0a2e 0%, #1a0533 100%)',
    accent: '#6c63ff',
    particleColor: '#6c63ff',
    count: '1,920',
    description: 'Explore futures beyond imagination',
  },
  {
    name: 'Horror',
    icon: Ghost,
    gradient: 'linear-gradient(135deg, #0a0a0a 0%, #1a0a1a 100%)',
    accent: '#b388ff',
    particleColor: '#b388ff',
    count: '1,560',
    description: 'Face your deepest fears',
  },
  {
    name: 'Comedy',
    icon: Laugh,
    gradient: 'linear-gradient(135deg, #2d1b00 0%, #3d2a0a 100%)',
    accent: '#ffd700',
    particleColor: '#ffd700',
    count: '3,200',
    description: 'Laughter, joy & feel-good stories',
  },
  {
    name: 'Documentary',
    icon: Film,
    gradient: 'linear-gradient(135deg, #001a2e 0%, #0a2e3d 100%)',
    accent: '#00f5ff',
    particleColor: '#00f5ff',
    count: '980',
    description: 'Real stories that inspire',
  },
  {
    name: 'Adventure',
    icon: Mountain,
    gradient: 'linear-gradient(135deg, #0d1f0d 0%, #1a2e0a 100%)',
    accent: '#69f0ae',
    particleColor: '#69f0ae',
    count: '2,100',
    description: 'Journey into the unknown',
  },
]

function GenreIsland({ genre, index }: { genre: typeof genres[0]; index: number }) {
  const [hovered, setHovered] = useState(false)
  const Icon = genre.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 60, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        delay: index * 0.08,
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group cursor-pointer"
      style={{
        animation: `float-slow ${7 + index * 0.5}s ease-in-out ${index * 0.3}s infinite`,
      }}
    >
      <motion.div
        whileHover={{ scale: 1.05, rotateX: -5, rotateY: 5 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        className="relative rounded-2xl overflow-hidden p-8 h-[280px] flex flex-col justify-between"
        style={{
          background: genre.gradient,
          transformStyle: 'preserve-3d',
          perspective: 800,
        }}
      >
        {/* Ambient glow */}
        <div
          className="absolute inset-0 transition-opacity duration-700"
          style={{
            background: `radial-gradient(circle at 30% 30%, ${genre.accent}15, transparent 70%)`,
            opacity: hovered ? 1 : 0.3,
          }}
        />

        {/* Floating particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: hovered ? [0, -(10 + i * 8), 0] : 0,
              x: hovered ? [0, (i % 2 ? 1 : -1) * (5 + i * 3), 0] : 0,
              opacity: hovered ? [0, 0.6, 0] : 0,
            }}
            transition={{
              duration: 2 + i * 0.3,
              repeat: Infinity,
              delay: i * 0.15,
            }}
            className="absolute w-1 h-1 rounded-full"
            style={{
              background: genre.particleColor,
              left: `${15 + i * 13}%`,
              bottom: `${20 + i * 5}%`,
              boxShadow: `0 0 6px ${genre.particleColor}`,
            }}
          />
        ))}

        {/* Icon */}
        <div className="relative z-10">
          <motion.div
            animate={{ scale: hovered ? 1.15 : 1, rotate: hovered ? 10 : 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="w-14 h-14 rounded-xl flex items-center justify-center mb-4"
            style={{ background: genre.accent + '15', border: `1px solid ${genre.accent}25` }}
          >
            <Icon className="w-7 h-7" style={{ color: genre.accent }} />
          </motion.div>
        </div>

        {/* Text */}
        <div className="relative z-10">
          <h3 className="text-xl font-bold mb-1">{genre.name}</h3>
          <p className="text-sm text-white/35 leading-relaxed mb-3">{genre.description}</p>
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium" style={{ color: genre.accent }}>
              {genre.count}
            </span>
            <motion.span
              animate={{ x: hovered ? 4 : 0 }}
              className="text-xs"
              style={{ color: genre.accent }}
            >
              →
            </motion.span>
          </div>
        </div>

        {/* Hover border glow */}
        <motion.div
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            boxShadow: `inset 0 0 0 1px ${genre.accent}30, 0 0 60px ${genre.accent}10`,
          }}
        />
      </motion.div>
    </motion.div>
  )
}

export default function GenresSection() {
  const { t } = useLanguage()

  return (
    <section id="genres" className="relative py-32 px-6">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-20"
        >
          <span className="section-label mb-4 block">{t('genres.label')}</span>
          <h2 className="section-title mb-6">
            {t('genres.title1')}<br />
            <span className="text-white/30">{t('genres.title2')}</span>
          </h2>
          <p className="text-white/35 text-lg font-light max-w-lg mx-auto">
            {t('genres.desc')}
          </p>
        </motion.div>

        {/* Genre Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {genres.map((genre, i) => (
            <GenreIsland key={genre.name} genre={genre} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
