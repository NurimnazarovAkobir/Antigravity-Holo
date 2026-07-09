'use client'

import React, { useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'

const storyBeats = [
  {
    label: '01',
    title: 'A Universe\nof Stories',
    description: 'From timeless classics to bold new originals, immerse yourself in an ever-expanding library curated for every mood, every moment.',
    accent: '#6c63ff',
  },
  {
    label: '02',
    title: 'Crafted for\nVisionaries',
    description: 'Experience cinema the way it was meant to be — in stunning 4K HDR with Dolby Atmos. Every pixel, every sound, meticulously delivered.',
    accent: '#00f5ff',
  },
  {
    label: '03',
    title: 'Your Cinema,\nEverywhere',
    description: 'Seamlessly switch between devices. Start on your phone, continue on your TV. Your universe follows you wherever you go.',
    accent: '#ff2d55',
  },
]

function StoryBeat({ beat, index }: { beat: typeof storyBeats[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: false, amount: 0.5 })

  return (
    <div
      ref={ref}
      className="min-h-screen flex items-center justify-center px-6 relative"
    >
      {/* Large background number */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={isInView ? { opacity: 0.03, scale: 1 } : { opacity: 0, scale: 0.8 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
      >
        <span
          className="text-[30vw] font-black leading-none"
          style={{ color: beat.accent }}
        >
          {beat.label}
        </span>
      </motion.div>

      {/* Content */}
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="section-label mb-6 block"
          style={{ color: beat.accent }}
        >
          Chapter {beat.label}
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="section-title mb-8 whitespace-pre-line"
        >
          {beat.title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-white/40 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto font-light"
        >
          {beat.description}
        </motion.p>

        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="w-24 h-[2px] mx-auto mt-10 origin-center"
          style={{ background: `linear-gradient(90deg, transparent, ${beat.accent}, transparent)` }}
        />
      </div>

      {/* Ambient glow */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full blur-[200px] opacity-[0.04] pointer-events-none"
        style={{ background: beat.accent }}
      />
    </div>
  )
}

export default function StorySection() {
  return (
    <section id="story" className="relative">
      {storyBeats.map((beat, i) => (
        <StoryBeat key={i} beat={beat} index={i} />
      ))}
    </section>
  )
}
