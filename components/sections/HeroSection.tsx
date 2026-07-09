'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Film, Plus, Star } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

const slides = [
  {
    id: 1,
    title: 'John Wick 4',
    label: 'TRENDDA',
    image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=2000&auto=format&fit=crop',
    year: '2023',
    genre: 'ACTION / THRILLER',
    duration: '2h 49m',
    age: '18+',
    rating: '8.2',
    description: 'John Wick tizimga qarshi chiqadi. Qotillar, qoidalar va o\'tmish — endi hech narsa uning oldida to\'xtay olmaydi.'
  },
  {
    id: 2,
    title: 'Interstellar',
    label: 'YANGI',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop',
    year: '2014',
    genre: 'SCI-FI / DRAMA',
    duration: '2h 49m',
    age: '12+',
    rating: '9.1',
    description: 'Yer yashash uchun yaroqsiz holga kelmoqda. Sobiq NASA uchuvchisi Kuper va insoniyat uchun yangi uy izlab, koinotga yo\'l oladi.'
  },
  {
    id: 3,
    title: 'Dune: Part Two',
    label: 'TRENDDA',
    image: 'https://images.unsplash.com/photo-1547483238-f400e65ccd56?q=80&w=2000&auto=format&fit=crop',
    year: '2024',
    genre: 'SCI-FI / ADVENTURE',
    duration: '2h 46m',
    age: '12+',
    rating: '8.7',
    description: 'Pol Atreydes va Chani Xarkonnenlarga qarshi qasos yo\'lida birlashadilar. U o\'zining dahshatli kelajagini oldini olishga intiladi.'
  },
  {
    id: 4,
    title: 'The Batman',
    label: 'YANGI',
    image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=2000&auto=format&fit=crop',
    year: '2022',
    genre: 'ACTION / CRIME',
    duration: '2h 56m',
    age: '16+',
    rating: '8.5',
    description: 'Betmen Gotem shahridagi korruptsiyani fosh etadi va shafqatsiz qotil Riddlerga qarshi kurashadi.'
  },
  {
    id: 5,
    title: 'The Last of Us',
    label: 'YANGI',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=2000&auto=format&fit=crop',
    year: '2023',
    genre: 'TV SERIES',
    duration: '1 Season',
    age: '18+',
    rating: '8.8',
    description: 'Zombilar epidemiyasidan keyingi dunyoda Joel va yosh qiz Elining omon qolish uchun qilgan xavfli sayohati.'
  }
]

export default function HeroSection({ onWatch }: { onWatch: (movie: { title: string; isPremium: boolean }) => void }) {
  const [current, setCurrent] = useState(0)
  const { t } = useLanguage()

  // Auto slide
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 8000)
    return () => clearInterval(timer)
  }, [])

  const slide = slides[current]

  return (
    <section id="hero" className="relative w-full h-[88vh] min-h-[650px] overflow-hidden bg-void">
      {/* Background Slides */}
      <AnimatePresence mode="popLayout">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 z-0"
        >
          {/* Main Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          />
          {/* Overlays to match the cinematic dark fade */}
          <div className="absolute inset-0 bg-gradient-to-r from-void via-void/45 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-transparent" />
          <div className="absolute inset-0 bg-black/25" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="absolute inset-0 z-10 flex flex-col justify-center px-6 md:px-16 lg:px-24 max-w-[1600px] mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl mt-12"
          >
            {/* Tag/Label */}
            <div className="text-[#e50914] font-black text-xs tracking-wider uppercase mb-3 select-none">
              {slide.label}
            </div>

            {/* Title */}
            <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-black tracking-tight text-white mb-5 max-w-xl font-sans uppercase leading-none">
              {slide.title}
            </h1>

            {/* Meta (Year, Genre, Duration, Rating) */}
            <div className="flex flex-wrap items-center gap-2.5 text-xs md:text-sm text-white/70 font-semibold mb-6">
              <span>{slide.year}</span>
              <span>•</span>
              <span className="uppercase">{slide.genre}</span>
              <span>•</span>
              <span>{slide.duration}</span>
              <span>•</span>
              <span className="px-2 py-0.5 rounded bg-white/10 text-white text-[10px] tracking-wide">{slide.age}</span>
              <span>•</span>
              <span className="flex items-center gap-1 text-yellow-400">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                {slide.rating}
              </span>
            </div>

            {/* Description */}
            <p className="text-white/70 text-sm md:text-base mb-8 max-w-xl leading-relaxed">
              {slide.description}
            </p>

            {/* Actions */}
            <div className="flex items-center gap-3.5">
              <button 
                onClick={() => onWatch({ title: slide.title, isPremium: slide.id === 1 || slide.id === 3 })}
                className="px-8 py-3.5 rounded-full font-bold text-white bg-[#e50914] hover:bg-[#ff334b] flex items-center gap-2.5 hover:scale-105 transition-all shadow-lg shadow-[#e50914]/30"
              >
                <Play className="w-4 h-4 fill-white text-white" />
                {t('hero.watch')}
              </button>
              
              <button 
                onClick={() => onWatch({ title: slide.title, isPremium: slide.id === 1 || slide.id === 3 })}
                className="px-6 py-3.5 rounded-full font-bold text-white bg-[#1a1a1a]/60 hover:bg-[#2a2a2a]/60 border border-white/10 backdrop-blur-md flex items-center gap-2 hover:scale-105 transition-all"
              >
                <Film className="w-4 h-4 text-white/80" />
                Treyler
              </button>
              
              <button className="w-12 h-12 rounded-full border border-white/20 hover:border-white/40 bg-black/20 hover:bg-white/5 flex items-center justify-center text-white transition-all hover:scale-105">
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Right Vertical dashes */}
      <div className="absolute right-6 md:right-10 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-2.5">
        {slides.map((s, i) => (
          <button
            key={s.id}
            onClick={() => setCurrent(i)}
            className={`w-0.5 rounded-full transition-all duration-300 ${
              current === i ? 'bg-[#e50914] h-8' : 'bg-white/20 hover:bg-white/40 h-4'
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Bottom Horizontal Indicators */}
      <div className="absolute bottom-12 right-12 z-20 hidden md:flex items-center gap-2.5">
        {slides.map((s, i) => (
          <button
            key={s.id}
            onClick={() => setCurrent(i)}
            className={`h-1 rounded-full transition-all duration-300 ${
              current === i ? 'w-10 bg-[#e50914]' : 'w-4 bg-white/25 hover:bg-white/50'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
