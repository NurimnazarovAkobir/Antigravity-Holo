'use client'

import React from 'react'
import { Bell, Plus } from 'lucide-react'

export default function ArtistTopbar() {
  const artistName = typeof window !== 'undefined' ? (localStorage.getItem('artistName') || 'Akobir') : 'Akobir'
  const firstName = artistName.split(' ')[0]

  return (
    <header className="h-[72px] flex items-center justify-between px-7 bg-[#090a0f] border-b border-[#1a1c24] sticky top-0 z-40 select-none flex-shrink-0">
      {/* Left Greeting */}
      <div>
        <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
          Xush kelibsiz, {firstName}! <span className="text-lg">👋</span>
        </h1>
        <p className="text-xs text-white/40 font-normal mt-0.5">
          Kontentingizni boshqaring va yangilarini yarating.
        </p>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Notification Bell */}
        <button className="relative p-2.5 rounded-xl bg-[#13151c] border border-[#1e212c] text-white/70 hover:text-white hover:bg-[#191c26] transition-colors">
          <Bell className="w-4 h-4" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#ff0033] rounded-full text-[10px] font-bold text-white flex items-center justify-center border-2 border-[#090a0f]">
            3
          </span>
        </button>

        {/* Upload Button */}
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#ff0033] hover:bg-[#e0002d] text-white text-xs font-semibold shadow-lg shadow-red-600/25 transition-all active:scale-95">
          <Plus className="w-4 h-4" />
          <span>Video yuklash</span>
        </button>
      </div>
    </header>
  )
}
