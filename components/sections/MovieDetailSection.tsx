'use client'

import React, { useState, useEffect } from 'react'
import { Play, Film, Plus, Star, ChevronRight } from 'lucide-react'

interface MovieDetail {
  title: string
  year: string
  duration: string
  genre: string
  age: string
  rating: string
  description: string
  director: string
  cast: string
  countries: string
  image: string
}

const moviesDb: Record<string, MovieDetail> = {
  'interstellar': {
    title: 'Interstellar',
    year: '2014',
    duration: '2h 49m',
    genre: 'Sci-Fi / Drama',
    age: '12+',
    rating: '9.1',
    description: 'Yer yashash uchun yaroqsiz holga kelmoqda. Sobiq NASA uchuvchisi Kuper va uning jamoasi insoniyat uchun yangi uy izlab, koinotga yo\'l oladi.',
    director: 'Christopher Nolan',
    cast: 'Matthew McConaughey, Anne Hathaway, Jessica Chastain',
    countries: 'AQSH, Buyuk Britaniya',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000'
  },
  'john wick: chapter 4': {
    title: 'John Wick: Chapter 4',
    year: '2023',
    duration: '2h 49m',
    genre: 'Action / Thriller',
    age: '18+',
    rating: '8.2',
    description: 'John Wick tizimga qarshi chiqadi. Qotillar, qoidalar va o\'tmish — endi hech narsa uning oldida to\'xtay olmaydi.',
    director: 'Chad Stahelski',
    cast: 'Keanu Reeves, Donnie Yen, Bill Skarsgård',
    countries: 'AQSH, Germaniya',
    image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=2000'
  },
  'dune: part two': {
    title: 'Dune: Part Two',
    year: '2024',
    duration: '2h 46m',
    genre: 'Sci-Fi / Adventure',
    age: '12+',
    rating: '8.7',
    description: 'Pol Atreydes va Chani Xarkonnenlarga qarshi qasos yo\'lida birlashadilar. U o\'zining dahshatli kelajagini oldini olishga intiladi.',
    director: 'Denis Villeneuve',
    cast: 'Timothée Chalamet, Zendaya, Rebecca Ferguson',
    countries: 'AQSH, Kanada',
    image: 'https://images.unsplash.com/photo-1547483238-f400e65ccd56?q=80&w=2000'
  },
  'the batman': {
    title: 'The Batman',
    year: '2022',
    duration: '2h 56m',
    genre: 'Action / Crime',
    age: '16+',
    rating: '8.5',
    description: 'Betmen Gotem shahridagi korruptsiyani fosh etadi va shafqatsiz qotil Riddlerga qarshi kurashadi.',
    director: 'Matt Reeves',
    cast: 'Robert Pattinson, Zoë Kravitz, Jeffrey Wright',
    countries: 'AQSH, Buyuk Britaniya',
    image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=2000'
  },
  'the last of us': {
    title: 'The Last of Us',
    year: '2023',
    duration: 'TV Series',
    genre: 'Drama / Action',
    age: '18+',
    rating: '8.8',
    description: 'Zombilar epidemiyasidan keyingi dunyoda Joel va yosh qiz Elining omon qolish uchun qilgan xavfli sayohati.',
    director: 'Craig Mazin',
    cast: 'Pedro Pascal, Bella Ramsey, Gabriel Luna',
    countries: 'AQSH, Kanada',
    image: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=2000'
  }
}

// Similar movies database
const similarMovies = [
  { id: 101, title: 'Gravity', rating: '8.3', year: '2013', duration: '1h 31m', image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=600' },
  { id: 102, title: 'The Martian', rating: '8.5', year: '2015', duration: '2h 21m', image: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?q=80&w=600' },
  { id: 103, title: 'Dune', rating: '8.0', year: '2021', duration: '2h 35m', image: 'https://images.unsplash.com/photo-1547483238-f400e65ccd56?q=80&w=600' },
  { id: 104, title: 'Arrival', rating: '7.9', year: '2016', duration: '1h 56m', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=600' },
  { id: 105, title: 'Blade Runner 2048', rating: '8.0', year: '2017', duration: '2h 44m', image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=600' }
]

interface MovieDetailSectionProps {
  onWatch: (movie: { title: string; isPremium: boolean }) => void
}

export default function MovieDetailSection({ onWatch }: MovieDetailSectionProps) {
  const [movie, setMovie] = useState<MovieDetail>(moviesDb['interstellar'])
  const [activeTab, setActiveTab] = useState<'tavsif' | 'aktyorlar' | 'treylerlar' | 'oxshash'>('tavsif')

  useEffect(() => {
    const handleSync = () => {
      const hash = window.location.hash
      if (hash.includes('?')) {
        const query = hash.split('?')[1]
        const params = new URLSearchParams(query)
        const titleParam = params.get('title')
        if (titleParam) {
          const lower = titleParam.toLowerCase()
          if (moviesDb[lower]) {
            setMovie(moviesDb[lower])
          } else {
            // search key match
            const foundKey = Object.keys(moviesDb).find(k => k.includes(lower) || lower.includes(k))
            if (foundKey) {
              setMovie(moviesDb[foundKey])
            } else {
              // Create dynamic basic item if not matched
              setMovie({
                title: titleParam,
                year: '2024',
                duration: '2h 15m',
                genre: 'Kino / Serial',
                age: '16+',
                rating: '8.0',
                description: 'Holo platformasidagi sevimli film va seriallaringizdan biri. Uni yuqori sifatda tomosha qiling.',
                director: 'Holo Studios',
                cast: 'Taniqli aktyorlar jamoasi',
                countries: 'O\'zbekiston',
                image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=2000'
              })
            }
          }
        }
      }
    }

    handleSync()
    window.addEventListener('hashchange', handleSync)
    return () => window.removeEventListener('hashchange', handleSync)
  }, [])

  return (
    <section className="relative w-full min-h-screen bg-void text-white pb-16">
      {/* Background Banner Hero */}
      <div className="absolute top-0 left-0 w-full h-[65vh] overflow-hidden z-0">
        <div 
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url(${movie.image})` }}
        />
        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-void via-void/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-transparent" />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 pt-24 md:pt-36 flex flex-col gap-10">
        
        {/* Breadcrumbs */}
        <div className="text-xs md:text-sm font-semibold text-white/50 flex items-center gap-2 select-none">
          <a href="#" className="hover:text-white transition-colors">Bosh sahifa</a>
          <ChevronRight className="w-3.5 h-3.5" />
          <a href="#movies" className="hover:text-white transition-colors">Kino</a>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-white">{movie.title}</span>
        </div>

        {/* Hero Info Grid */}
        <div className="max-w-3xl mt-4">
          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-5 uppercase font-sans">
            {movie.title}
          </h1>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-3 text-xs md:text-sm text-white/80 font-bold mb-6">
            <span>{movie.year}</span>
            <span>•</span>
            <span>{movie.duration}</span>
            <span>•</span>
            <span>{movie.genre}</span>
            <span>•</span>
            <span className="px-1.5 py-0.5 rounded bg-white/10 text-white text-[10px]">{movie.age}</span>
            <span>•</span>
            <span className="flex items-center gap-1 text-yellow-400">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              {movie.rating}
            </span>
          </div>

          {/* Description */}
          <p className="text-white/70 text-sm md:text-base leading-relaxed mb-8 select-text">
            {movie.description}
          </p>

          {/* Action Buttons */}
          <div className="flex items-center gap-4">
            <button 
              onClick={() => onWatch({ title: movie.title, isPremium: true })}
              className="px-8 py-3.5 rounded-full font-bold text-white bg-[#e50914] hover:bg-[#ff334b] flex items-center gap-2.5 transition-all shadow-lg shadow-[#e50914]/30 hover:scale-105"
            >
              <Play className="w-4 h-4 fill-white text-white" />
              Tomosha qilish
            </button>
            
            <button 
              onClick={() => onWatch({ title: movie.title, isPremium: false })}
              className="px-6 py-3.5 rounded-full font-bold text-white bg-[#1a1a1a]/60 hover:bg-[#2a2a2a]/60 border border-white/10 backdrop-blur-md flex items-center gap-2 transition-all hover:scale-105"
            >
              <Film className="w-4 h-4 text-white/80" />
              Treyler
            </button>
            
            <button className="w-12 h-12 rounded-full border border-white/20 hover:border-white/40 bg-black/20 hover:bg-white/5 flex items-center justify-center text-white transition-all hover:scale-105">
              <Plus className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Sections */}
        <div className="mt-8 border-b border-white/10">
          <div className="flex items-center gap-8 text-sm md:text-base font-bold pb-px overflow-x-auto no-scrollbar">
            {[
              { id: 'tavsif', label: 'Tavsif' },
              { id: 'aktyorlar', label: 'Aktyorlar' },
              { id: 'treylerlar', label: 'Treylerlar' },
              { id: 'oxshash', label: 'O\'xshash' }
            ].map((tab) => {
              const active = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`pb-3 relative transition-colors ${
                    active ? 'text-white' : 'text-white/40 hover:text-white/80'
                  }`}
                >
                  {tab.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#e50914] rounded-full" />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Tab Content Display */}
        <div className="min-h-[120px]">
          {activeTab === 'tavsif' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm md:text-base leading-relaxed">
              <div className="flex flex-col gap-3.5">
                <div>
                  <span className="text-white/40 block text-xs font-semibold mb-1 uppercase tracking-wide">Rejissyor</span>
                  <span className="font-bold text-white">{movie.director}</span>
                </div>
                <div>
                  <span className="text-white/40 block text-xs font-semibold mb-1 uppercase tracking-wide">Mamlakat</span>
                  <span className="font-bold text-white">{movie.countries}</span>
                </div>
              </div>
              <div className="md:col-span-2">
                <span className="text-white/40 block text-xs font-semibold mb-1 uppercase tracking-wide">Bosh rollarda</span>
                <span className="font-bold text-white leading-relaxed">{movie.cast}</span>
              </div>
            </div>
          )}

          {activeTab === 'aktyorlar' && (
            <p className="text-white/70 leading-relaxed text-sm md:text-base">
              Bosh rollarda: {movie.cast}. Qo'shimcha aktyorlar jamoasi ma'lumotlari tez kunda yuklanadi.
            </p>
          )}

          {activeTab === 'treylerlar' && (
            <div className="aspect-[16/9] w-full max-w-xl rounded-2xl overflow-hidden bg-black/40 border border-white/10 flex items-center justify-center relative cursor-pointer group" onClick={() => onWatch({ title: movie.title, isPremium: false })}>
              <img src={movie.image} alt="Trailer Poster" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-102 transition-transform duration-500" />
              <div className="w-16 h-16 rounded-full bg-black/60 border border-white/20 flex items-center justify-center text-white z-10 group-hover:bg-[#e50914] group-hover:border-transparent transition-colors">
                <Play className="w-6 h-6 fill-white ml-0.5 text-white" />
              </div>
            </div>
          )}

          {activeTab === 'oxshash' && (
            <p className="text-white/60 text-sm md:text-base">
              Quyidagi o'xshash kinolar ro'yxatidan tomosha qilishingiz mumkin.
            </p>
          )}
        </div>

        {/* Similar Movies Section */}
        <div className="mt-8 border-t border-white/5 pt-12">
          <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white mb-6">
            O'xshash kinolar
          </h2>
          
          <div className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth pb-4">
            {similarMovies.map((sim) => (
              <div
                key={sim.id}
                onClick={() => {
                  window.location.hash = `#movie-detail?title=${encodeURIComponent(sim.title)}`
                }}
                className="flex-shrink-0 w-[130px] sm:w-[160px] md:w-[200px] cursor-pointer group"
              >
                {/* Poster */}
                <div className="aspect-[2/3] w-full rounded-xl overflow-hidden bg-[#141414] border border-white/5 relative mb-3 transition-all duration-300 group-hover:scale-102 group-hover:border-white/10">
                  <img src={sim.image} alt={sim.title} className="w-full h-full object-cover" />
                  <span className="absolute top-2.5 right-2.5 flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-black/60 backdrop-blur-sm text-yellow-400 text-[9px] font-bold z-10 border border-white/5">
                    <Star className="w-2.5 h-2.5 fill-current" />
                    {sim.rating}
                  </span>
                </div>
                {/* Info */}
                <h3 className="text-white font-bold text-xs sm:text-sm truncate mb-1 group-hover:text-[#e50914] transition-colors">
                  {sim.title}
                </h3>
                <div className="flex items-center gap-1.5 text-white/50 text-[10px] sm:text-xs">
                  <span>{sim.year}</span>
                  <span>•</span>
                  <span>{sim.duration}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
