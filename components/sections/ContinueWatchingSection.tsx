'use client'

import React, { useRef, useState } from 'react'
import { Play, ChevronRight, ChevronLeft } from 'lucide-react'

interface ContinueWatchingItem {
  id: string
  title: string
  subtitle: string
  image: string
  progress: number // 0 to 100
  isPremium?: boolean
}

const continueWatchingData: ContinueWatchingItem[] = [
  {
    id: 'c1',
    title: 'Abdullajon',
    subtitle: '1-mavsum, 4-qism',
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=600&auto=format&fit=crop',
    progress: 30,
  },
  {
    id: 'c2',
    title: 'Scorpion',
    subtitle: '2-mavsum, 7-qism',
    image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=600&auto=format&fit=crop',
    progress: 75,
  },
  {
    id: 'c3',
    title: 'Qalbim egasi',
    subtitle: '1-mavsum, 12-qism',
    image: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?q=80&w=600&auto=format&fit=crop',
    progress: 15,
  },
  {
    id: 'c4',
    title: 'Sadoqat',
    subtitle: '1-mavsum, 4-qism',
    image: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?q=80&w=600&auto=format&fit=crop',
    progress: 60,
  },
]

interface ContinueWatchingSectionProps {
  onWatch: (movie: { title: string; isPremium: boolean }) => void
}

export default function ContinueWatchingSection({ onWatch }: ContinueWatchingSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [showLeftArrow, setShowLeftArrow] = useState(false)
  const [showRightArrow, setShowRightArrow] = useState(true)

  const updateArrowVisibility = () => {
    if (containerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = containerRef.current
      setShowLeftArrow(scrollLeft > 5)
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 5)
    }
  }

  const scroll = (direction: 'left' | 'right') => {
    if (containerRef.current) {
      const { clientWidth } = containerRef.current
      const offset = direction === 'left' ? -clientWidth * 0.75 : clientWidth * 0.75
      containerRef.current.scrollBy({ left: offset, behavior: 'smooth' })
    }
  }

  return (
    <section className="relative py-8 px-6 md:px-12 max-w-[1600px] mx-auto select-none group">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-lg md:text-xl font-bold tracking-tight text-white font-sans">
          Davom ettirish
        </h2>
        <a 
          href="#continue" 
          className="text-xs md:text-sm text-white/50 hover:text-white font-medium transition-colors duration-200 flex items-center"
        >
          Barchasi
          <ChevronRight className="w-4 h-4 ml-0.5" />
        </a>
      </div>

      {/* Slider Container */}
      <div className="relative">
        {/* Left Arrow Button */}
        {showLeftArrow && (
          <button
            onClick={() => scroll('left')}
            className="absolute left-[-20px] top-[40%] -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 border border-white/10 flex items-center justify-center text-white hover:bg-[#1a1a1a] z-30 transition-all shadow-md backdrop-blur-sm"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        {/* Right Arrow Button */}
        {showRightArrow && (
          <button
            onClick={() => scroll('right')}
            className="absolute right-[-20px] top-[40%] -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 border border-white/10 flex items-center justify-center text-white hover:bg-[#1a1a1a] z-30 transition-all shadow-md backdrop-blur-sm"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}

        {/* Content */}
        <div
          ref={containerRef}
          onScroll={updateArrowVisibility}
          className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth pb-4"
        >
          {continueWatchingData.map((item) => (
            <div
              key={item.id}
              className="flex-shrink-0 w-[240px] sm:w-[280px] md:w-[320px] cursor-pointer"
              onClick={() => onWatch({ title: item.title, isPremium: !!item.isPremium })}
            >
              {/* Image Container */}
              <div className="w-full aspect-[16/9] rounded-xl overflow-hidden bg-[#141414] border border-white/5 relative group/card mb-3 transition-all duration-300 hover:border-white/20">
                {/* Background Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover opacity-80 group-hover/card:scale-105 transition-transform duration-700"
                />

                {/* Dark overlay specifically for the screenshot look */}
                <div className="absolute inset-0 bg-black/30 group-hover/card:bg-black/10 transition-colors duration-300" />

                {/* Top Left Badge */}
                <div className="absolute top-2 left-2 bg-[#e50914] text-white text-[9px] font-bold px-2 py-0.5 rounded">
                  Davom etish
                </div>

                {/* Play Button Overlay (Center) */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-12 h-12 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center border border-white/10 group-hover/card:bg-[#e50914] group-hover/card:border-transparent transition-all duration-300">
                    <Play className="w-5 h-5 fill-white text-white ml-1" />
                  </div>
                </div>

                {/* Bottom Progress Bar */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#333]">
                  <div 
                    className="h-full bg-[#e50914]" 
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
              </div>

              {/* Text Below */}
              <h3 className="text-white font-bold text-sm truncate mb-0.5 group-hover:text-[#e50914] transition-colors">
                {item.title}
              </h3>
              <p className="text-white/50 text-[11px] truncate">
                {item.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
