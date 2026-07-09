'use client'

import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Star, Play, ChevronLeft, ChevronRight } from 'lucide-react'

interface CardItem {
  id: number
  title: string
  year: string
  rating: string
  duration: string
  badge?: string
  image: string
  isPremium?: boolean
}

const trendingMovies: CardItem[] = [
  {
    id: 1,
    title: 'Dune: Part Two',
    badge: 'TRENDDA',
    rating: '8.7',
    year: '2024',
    duration: '2h 46m',
    image: 'https://images.unsplash.com/photo-1547483238-f400e65ccd56?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 2,
    title: 'The Batman',
    badge: 'YANGI',
    rating: '8.5',
    year: '2022',
    duration: '2h 56m',
    image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 3,
    title: 'John Wick: Chapter 4',
    badge: 'TRENDDA',
    rating: '8.2',
    year: '2023',
    duration: '2h 49m',
    image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 4,
    title: 'Interstellar',
    badge: 'YANGI',
    rating: '9.1',
    year: '2014',
    duration: '2h 49m',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 5,
    title: 'Top Gun: Maverick',
    badge: 'TRENDDA',
    rating: '8.4',
    year: '2022',
    duration: '2h 10m',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 6,
    title: 'The Last of Us',
    badge: 'YANGI',
    rating: '8.8',
    year: '2023',
    duration: 'TV Series',
    image: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=600&auto=format&fit=crop'
  }
]

const popularSeries: CardItem[] = [
  {
    id: 10,
    title: 'Game of Thrones',
    badge: 'TRENDDA',
    rating: '9.2',
    year: '2011',
    duration: '8 Seasons',
    image: 'https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 11,
    title: 'Stranger Things',
    badge: 'YANGI',
    rating: '8.7',
    year: '5-mavsum',
    duration: '8-qism',
    image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 12,
    title: 'Wednesday',
    badge: 'TRENDDA',
    rating: '8.6',
    year: '1-mavsum',
    duration: '8-qism',
    image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 13,
    title: 'House of the Dragon',
    badge: 'TRENDDA',
    rating: '8.5',
    year: '2022',
    duration: '2 Seasons',
    image: 'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 14,
    title: 'The Witcher',
    badge: 'YANGI',
    rating: '8.2',
    year: '2019',
    duration: '3 Seasons',
    image: 'https://images.unsplash.com/photo-1514539079130-25950c84af65?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 15,
    title: 'Money Heist',
    badge: 'YANGI',
    rating: '8.3',
    year: '2017',
    duration: '5 Seasons',
    image: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?q=80&w=600&auto=format&fit=crop'
  }
]

interface TrendingSectionProps {
  type: 'movies' | 'series'
  onWatch: (movie: { title: string; isPremium: boolean }) => void
}

export default function TrendingSection({ type, onWatch }: TrendingSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [showLeftArrow, setShowLeftArrow] = useState(false)
  const [showRightArrow, setShowRightArrow] = useState(true)

  const items = type === 'movies' ? trendingMovies : popularSeries
  const sectionTitle = type === 'movies' ? 'Trenddagi kinolar' : 'Mashhur seriallar'
  const seeAllHash = type === 'movies' ? '#movies' : '#series'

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
          {sectionTitle}
        </h2>
        <a 
          href={seeAllHash} 
          className="text-xs md:text-sm text-white/50 hover:text-white font-medium transition-colors duration-200 flex items-center"
        >
          Barchasi
          <ChevronRight className="w-4 h-4 ml-0.5" />
        </a>
      </div>

      {/* Slider Container Wrapper with Arrows */}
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

        {/* Horizontal Scroll Content */}
        <div
          ref={containerRef}
          onScroll={updateArrowVisibility}
          className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth pb-4"
        >
          {items.map((item, idx) => (
            <div
              key={item.id}
              className="flex-shrink-0 w-[140px] sm:w-[170px] md:w-[210px] cursor-pointer"
              onClick={() => {
                // Change hash to movie detail page
                window.location.hash = `#movie-detail?title=${encodeURIComponent(item.title)}`
              }}
            >
              {/* Card Poster */}
              <div className="aspect-[2/3] w-full rounded-xl overflow-hidden bg-[#141414] border border-white/5 relative group/card mb-3 shadow-md transition-all duration-300 hover:scale-102 hover:border-white/10">
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-105"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation()
                      onWatch({ title: item.title, isPremium: !!item.isPremium })
                    }}
                    className="w-12 h-12 rounded-full bg-[#e50914] text-white flex items-center justify-center hover:scale-110 transition-transform shadow-lg shadow-[#e50914]/40"
                  >
                    <Play className="w-5 h-5 fill-white ml-0.5 text-white" />
                  </button>
                </div>

                {/* Badge Top Left */}
                {item.badge && (
                  <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-[#e50914] text-white text-[8px] sm:text-[9px] font-bold tracking-wider z-20 uppercase">
                    {item.badge}
                  </span>
                )}

                {/* Rating Top Right */}
                <span className="absolute top-2 right-2 flex items-center gap-1 px-1.5 py-0.5 rounded bg-black/80 text-white text-[9px] sm:text-[10px] font-bold z-20">
                  <Star className="w-2.5 h-2.5 fill-yellow-400 text-yellow-400" />
                  {item.rating}
                </span>
              </div>

              {/* Card Details Below */}
              <h3 className="text-white font-bold text-xs sm:text-sm truncate mb-0.5 group-hover:text-[#e50914] transition-colors">
                {item.title}
              </h3>
              <div className="flex items-center gap-1 text-white/50 text-[10px] sm:text-[11px]">
                <span>{item.year}</span>
                <span>-</span>
                <span>{item.duration}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
