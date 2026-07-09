'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import FilterBar from '@/components/ui/FilterBar'
import { Play, Lock, Star, ChevronLeft, ChevronRight, Film, Calendar, Clapperboard } from 'lucide-react'

export interface ContentItem {
  id: number
  title: string
  image: string
  year?: string
  rating?: string
  duration?: string
  genre?: string
  badge?: string
  isPremium?: boolean
}

interface FilteredContentSectionProps {
  id: string
  title: string
  subtitle?: string
  breadcrumb: string
  items: ContentItem[]
  onWatch: (movie: { title: string; isPremium: boolean }) => void
  headerBgImage?: string
}

function ContentCard({ item, onWatch }: { item: ContentItem; onWatch: (movie: { title: string; isPremium: boolean }) => void }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => {
        window.location.hash = `#movie-detail?title=${encodeURIComponent(item.title)}`
      }}
      className="cursor-pointer group relative flex flex-col aspect-[2/3] w-full rounded-2xl overflow-hidden border border-white/5 transition-all duration-300 hover:scale-[1.02] hover:border-white/20 shadow-lg bg-[#111]"
    >
      {/* Background Image */}
      <img 
        src={item.image} 
        alt={item.title}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      
      {/* Gradient Overlay for text readability at bottom */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#020612] via-[#020612]/60 to-transparent opacity-90 transition-opacity" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-50" />

      {/* Top Badges */}
      <div className="absolute top-3 left-3 flex items-center gap-2 z-20">
         {item.isPremium && (
           <span className="px-2 py-0.5 rounded bg-black/60 backdrop-blur-sm border border-yellow-500/30 text-yellow-400 text-[10px] font-bold">
             <Lock className="w-3 h-3 inline mr-1 -mt-0.5" /> PRO
           </span>
         )}
         {item.badge && (
           <span className="px-2 py-0.5 rounded bg-[#e50914] text-white text-[10px] font-extrabold tracking-wider">
             {item.badge}
           </span>
         )}
      </div>

      {/* Rating (Top Right) */}
      {item.rating && (
        <div className="absolute top-3 right-3 px-2 py-1 rounded bg-black/60 backdrop-blur-md flex items-center gap-1 z-20 shadow-md">
          <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
          <span className="text-white text-xs font-bold">{item.rating}</span>
        </div>
      )}

      {/* Info Block at Bottom */}
      <div className="absolute bottom-0 left-0 w-full p-4 flex flex-col z-20">
        <h3 className="text-white font-extrabold text-[22px] leading-tight mb-2 truncate drop-shadow-md">
          {item.title}
        </h3>
        
        <div className="flex items-center gap-2 text-white/80 text-[10px] mb-4 font-medium">
          {item.genre && (
            <div className="flex items-center gap-1 bg-white/10 border border-white/10 px-2 py-1 rounded-md backdrop-blur-md">
               <Clapperboard className="w-3 h-3 opacity-70" />
               <span>{item.genre}</span>
            </div>
          )}
          {item.year && (
             <div className="flex items-center gap-1 bg-white/10 border border-white/10 px-2 py-1 rounded-md backdrop-blur-md">
               <Calendar className="w-3 h-3 opacity-70" />
               <span>{item.year}</span>
            </div>
          )}
        </div>
        
        {/* Play Button */}
        <button 
          onClick={(e) => {
            e.stopPropagation()
            onWatch({ title: item.title, isPremium: !!item.isPremium })
          }}
          className="w-[140px] py-2 rounded-full border border-red-600 bg-black/60 hover:bg-red-600/20 text-white flex items-center justify-center gap-2 transition-colors duration-300 backdrop-blur-md shadow-[0_0_15px_rgba(255,0,0,0.1)]"
        >
          <Play className="w-3.5 h-3.5 fill-white" />
          <span className="text-xs font-semibold tracking-wide">Ko'rish</span>
        </button>
      </div>
    </div>
  )
}

export default function FilteredContentSection({ id, title, subtitle, breadcrumb, items, onWatch, headerBgImage }: FilteredContentSectionProps) {
  const [currentPage, setCurrentPage] = useState(1)

  return (
    <section id={id} className="relative py-20 min-h-screen">
      {/* Header Background */}
      {headerBgImage && (
        <div className="absolute top-0 left-0 w-full h-[600px] pointer-events-none z-0 overflow-hidden">
           <img src={headerBgImage} alt="" className="absolute right-0 top-0 w-2/3 h-full object-cover opacity-80" style={{ maskImage: 'linear-gradient(to right, transparent, black 40%, black)', WebkitMaskImage: 'linear-gradient(to right, transparent, black 40%, black)' }} />
           <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#020612]/80 to-[#020612]" />
           <div className="absolute inset-0 bg-gradient-to-r from-[#020612] via-[#020612]/80 to-transparent w-full md:w-3/4" />
        </div>
      )}

      <div className="max-w-[1600px] mx-auto px-6 md:px-12 relative z-10">
        {/* Header Content */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 select-none pt-4"
        >
          <div className="text-xs md:text-sm font-semibold text-white/50 flex items-center gap-2 mb-4">
            <a href="#" className="hover:text-white transition-colors">{breadcrumb.split('/')[0]?.trim()}</a>
            <span className="opacity-40">{'>'}</span>
            <span className="text-white">{breadcrumb.split('/')[1]?.trim()}</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-black tracking-tight text-white mb-4 drop-shadow-lg">{title}</h2>
          {subtitle && (
            <p className="text-white/80 text-lg max-w-2xl drop-shadow-md font-medium">{subtitle}</p>
          )}
        </motion.div>

        {/* Filter Bar */}
        <div className="mb-10">
          <FilterBar />
        </div>

        {/* Grid of Items */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-5 gap-y-8">
          {items.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: (i % 6) * 0.05, duration: 0.5 }}
            >
              <ContentCard item={item} onWatch={onWatch} />
            </motion.div>
          ))}
        </div>

        {/* Pagination component */}
        <div className="flex items-center justify-center gap-2 mt-16 text-sm select-none">
          <button 
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/5 hover:border-white/20 transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          {[1, 2, 3, 4].map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`w-8 h-8 rounded-full font-bold flex items-center justify-center transition-all ${
                currentPage === page 
                  ? 'bg-[#e50914] text-white shadow-md shadow-[#e50914]/25' 
                  : 'text-white/50 hover:text-white hover:bg-white/5'
              }`}
            >
              {page}
            </button>
          ))}
          
          <span className="text-white/30 px-1">...</span>
          
          <button
            onClick={() => setCurrentPage(20)}
            className={`w-8 h-8 rounded-full font-bold flex items-center justify-center transition-all ${
              currentPage === 20 
                ? 'bg-[#e50914] text-white shadow-md shadow-[#e50914]/25' 
                : 'text-white/50 hover:text-white hover:bg-white/5'
            }`}
          >
            20
          </button>

          <button 
            onClick={() => setCurrentPage(prev => Math.min(20, prev + 1))}
            className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/5 hover:border-white/20 transition-all"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        .mask-image-gradient {
          mask-image: linear-gradient(to bottom, black 50%, transparent 100%);
          -webkit-mask-image: linear-gradient(to bottom, black 50%, transparent 100%);
        }
      `}} />
    </section>
  )
}
