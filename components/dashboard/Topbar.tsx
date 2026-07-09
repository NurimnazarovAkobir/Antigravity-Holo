'use client'

import React from 'react'
import { Bell, Calendar, ChevronDown, Plus } from 'lucide-react'

export default function Topbar({ role = 'admin' }: { role?: 'admin' | 'creator' }) {
  return (
    <header className="h-20 flex items-center justify-between px-8 bg-[#090a0f] sticky top-0 z-40 select-none">
      {/* Left Greeting */}
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
          Xush kelibsiz, Admin! <span className="text-xl">👋</span>
        </h1>
        <p className="text-xs text-white/50 font-normal mt-0.5">
          Bugun platforma faolligi haqida umumiy ma'lumot
        </p>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Date Selector */}
        <button className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#13151c] border border-[#1e212c] text-xs text-white/80 hover:bg-[#191c26] transition-colors">
          <Calendar className="w-3.5 h-3.5 text-white/50" />
          <span>12 May 2024 - 18 May 2024</span>
          <ChevronDown className="w-3.5 h-3.5 text-white/40 ml-1" />
        </button>

        {/* Notification Bell */}
        <button className="relative p-2.5 rounded-xl bg-[#13151c] border border-[#1e212c] text-white/70 hover:text-white hover:bg-[#191c26] transition-colors">
          <Bell className="w-4 h-4" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#ff0033] rounded-full text-[10px] font-bold text-white flex items-center justify-center border-2 border-[#090a0f]">
            8
          </span>
        </button>

        {/* Profile */}
        <div className="flex items-center gap-3 px-3 py-1.5 rounded-xl bg-[#13151c] border border-[#1e212c] cursor-pointer hover:bg-[#191c26] transition-colors">
          <div className="w-8 h-8 rounded-full overflow-hidden border border-white/10 flex-shrink-0">
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop" 
              alt="Admin Profile" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="text-left leading-tight pr-1">
            <div className="text-xs font-semibold text-white">Admin</div>
            <div className="text-[10px] text-white/40">Super Admin</div>
          </div>
        </div>

        {/* Primary Action Button */}
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#ff0033] hover:bg-[#e0002d] text-white text-xs font-semibold shadow-lg shadow-red-600/25 transition-all active:scale-95">
          <Plus className="w-4 h-4" />
          <span>Kontent qo'shish</span>
        </button>
      </div>
    </header>
  )
}
