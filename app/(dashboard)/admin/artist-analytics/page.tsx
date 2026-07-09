'use client'

import React, { useState } from 'react'
import { 
  TrendingUp, 
  UserCheck, 
  Star, 
  Film, 
  Eye, 
  Award, 
  Search,
  ChevronRight
} from 'lucide-react'

const ARTISTS_ANALYTICS_DATA = [
  {
    id: 1,
    name: 'Keanu Reeves',
    role: 'Aktyor / Produsser',
    views: '12.5M ko\'rish',
    contentCount: 12,
    rating: '4.9',
    growth: '+18.2%',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
    topMovie: 'John Wick 4'
  },
  {
    id: 2,
    name: 'Pedro Pascal',
    role: 'Aktyor',
    views: '9.8M ko\'rish',
    contentCount: 8,
    rating: '4.8',
    growth: '+14.5%',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop',
    topMovie: 'The Last of Us'
  },
  {
    id: 3,
    name: 'Emilia Clarke',
    role: 'Aktrisa',
    views: '8.4M ko\'rish',
    contentCount: 7,
    rating: '4.7',
    growth: '+11.0%',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop',
    topMovie: 'Game of Thrones'
  },
  {
    id: 4,
    name: 'Tom Holland',
    role: 'Aktyor',
    views: '7.6M ko\'rish',
    contentCount: 6,
    rating: '4.6',
    growth: '+9.4%',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=200&auto=format&fit=crop',
    topMovie: 'Spider-Man: No Way Home'
  },
  {
    id: 5,
    name: 'Zendaya',
    role: 'Aktrisa / Model',
    views: '6.9M ko\'rish',
    contentCount: 5,
    rating: '4.9',
    growth: '+15.8%',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    topMovie: 'Dune: Part Two'
  },
  {
    id: 6,
    name: 'Christopher Nolan',
    role: 'Rejissyor',
    views: '15.2M ko\'rish',
    contentCount: 9,
    rating: '5.0',
    growth: '+22.4%',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop',
    topMovie: 'Oppenheimer'
  }
]

export default function ArtistAnalyticsPage() {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredArtists = ARTISTS_ANALYTICS_DATA.filter(a => 
    a.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.role.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6 pb-8 select-none text-white font-sans">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[#ff0033]" />
            Artist statistika
          </h1>
          <p className="text-xs text-white/50 font-normal mt-0.5">
            Platformadagi barcha ijodkorlar, ularning mashhurligi va statistikasi
          </p>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 text-white/40 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Artist izlash..."
            className="pl-9 pr-4 py-2 rounded-xl bg-[#13151c] border border-[#1e212c] text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-[#ff0033]/50 w-64 transition-colors"
          />
        </div>
      </div>

      {/* Top Spotlight Card */}
      <div className="bg-gradient-to-r from-[#1f1218] via-[#151722] to-[#11131b] border border-[#3b1622] rounded-2xl p-6 shadow-md flex items-center justify-between">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-[#ff0033]/40 shadow-lg flex-shrink-0">
            <img src={ARTISTS_ANALYTICS_DATA[0].avatar} alt="Top Artist" className="w-full h-full object-cover" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-md bg-[#ff0033]/20 text-[#ff0033] text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                <Award className="w-3 h-3" /> OY ARTISTI
              </span>
              <span className="text-xs text-white/40">#1 O'rinda</span>
            </div>
            <h2 className="text-xl font-bold text-white mt-1">{ARTISTS_ANALYTICS_DATA[0].name}</h2>
            <p className="text-xs text-white/60 mt-0.5">Eng ko'p ko'rilgan film: <span className="text-white font-medium">{ARTISTS_ANALYTICS_DATA[0].topMovie}</span></p>
          </div>
        </div>

        <div className="flex items-center gap-8 border-l border-white/10 pl-8">
          <div>
            <div className="text-xs text-white/40">Jami ko'rishlar</div>
            <div className="text-lg font-bold text-[#ff0033] mt-0.5">{ARTISTS_ANALYTICS_DATA[0].views}</div>
          </div>
          <div>
            <div className="text-xs text-white/40">Kontentlar</div>
            <div className="text-lg font-bold text-white mt-0.5">{ARTISTS_ANALYTICS_DATA[0].contentCount} ta</div>
          </div>
          <div>
            <div className="text-xs text-white/40">O'sish dinamikasi</div>
            <div className="text-lg font-bold text-[#10b981] mt-0.5">{ARTISTS_ANALYTICS_DATA[0].growth}</div>
          </div>
        </div>
      </div>

      {/* Artists Table */}
      <div className="bg-[#11131b] border border-[#1d202d] rounded-2xl p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-white tracking-tight">Artistlar reytingi va tahlili</h3>
          <span className="text-xs text-white/40">Jami {filteredArtists.length} ta artist</span>
        </div>

        <div className="space-y-2.5">
          {filteredArtists.map((artist, index) => (
            <div 
              key={artist.id} 
              className="p-3 rounded-xl bg-[#151722] border border-[#202433] flex items-center justify-between hover:border-[#ff0033]/30 transition-colors"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span className="text-xs font-bold text-white/40 w-5 text-center">{index + 1}</span>
                <div className="w-10 h-10 rounded-full overflow-hidden border border-white/10 flex-shrink-0">
                  <img src={artist.avatar} alt={artist.name} className="w-full h-full object-cover" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-white flex items-center gap-2">
                    {artist.name}
                    <span className="text-[10px] font-normal text-white/40 px-2 py-0.5 rounded bg-white/5">
                      {artist.role}
                    </span>
                  </div>
                  <div className="text-[10px] text-white/40 mt-0.5">Top proyekt: {artist.topMovie}</div>
                </div>
              </div>

              <div className="flex items-center gap-10">
                <div className="text-right">
                  <div className="text-xs font-semibold text-white">{artist.views}</div>
                  <div className="text-[10px] text-white/40">ko'rishlar soni</div>
                </div>

                <div className="text-right w-20">
                  <div className="text-xs font-semibold text-white">{artist.contentCount} ta</div>
                  <div className="text-[10px] text-white/40">kontent</div>
                </div>

                <div className="flex items-center gap-1 bg-[#231d16] text-[#f59e0b] px-2.5 py-1 rounded-lg border border-[#3d2f1c] text-xs font-bold">
                  <Star className="w-3.5 h-3.5 fill-[#f59e0b]" />
                  <span>{artist.rating}</span>
                </div>

                <div className="text-xs font-semibold text-[#10b981] w-16 text-right">
                  {artist.growth}
                </div>

                <button className="p-1.5 rounded-lg text-white/40 hover:text-white hover:bg-white/5 transition-colors">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
