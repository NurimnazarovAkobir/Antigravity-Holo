'use client'

import React, { useState } from 'react'
import { ChevronDown, Plus, X } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

interface FilterDropdownProps {
  label: string
}

function FilterDropdown({ label }: FilterDropdownProps) {
  return (
    <button className="flex items-center justify-between px-4 py-2.5 rounded-2xl border border-white/10 bg-[#11131a] hover:bg-white/10 hover:border-white/20 transition-all text-sm text-white/80 hover:text-white min-w-[150px]">
      <span>{label}</span>
      <ChevronDown className="w-4 h-4 ml-2 opacity-50" />
    </button>
  )
}

function FilterToggle({ label, isRed = false }: { label: string, isRed?: boolean }) {
  const [active, setActive] = useState(false)
  return (
    <button 
      onClick={() => setActive(!active)}
      className={`flex items-center gap-1.5 px-5 py-2 rounded-full border transition-all text-sm font-medium ${
        active 
          ? (isRed ? 'bg-red-600 border-red-600 text-white shadow-[0_0_15px_rgba(220,38,38,0.4)]' : 'bg-white/10 border-white/30 text-white')
          : (isRed ? 'bg-transparent border-red-600/50 text-red-500 hover:bg-red-600/10' : 'bg-transparent border-white/20 text-white/70 hover:text-white hover:border-white/40')
      }`}
    >
      <Plus className={`w-4 h-4 transition-transform ${active ? 'rotate-45' : ''}`} />
      {label}
    </button>
  )
}

export default function FilterBar() {
  const { t } = useLanguage()

  return (
    <div className="w-full bg-[#0a0d14] border border-white/5 rounded-[2rem] p-6 shadow-2xl">
      {/* Dropdowns Row */}
      <div className="flex flex-wrap items-center gap-4 mb-6">
        <FilterDropdown label="Janr" />
        <FilterDropdown label="Mamlakat" />
        <FilterDropdown label="Reyting bo'yicha saralash" />
        <FilterDropdown label="Yil" />
        <FilterDropdown label="Audio trek" />
        <FilterDropdown label="Subtitr" />
      </div>

      {/* Toggles & Clear Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <FilterToggle label="Bepul" isRed={true} />
          <FilterToggle label="O'zbek tilida" />
        </div>
        
        <button className="flex items-center gap-2 text-sm text-white/40 hover:text-white transition-colors group px-2 py-1">
          <X className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
          Filtrlarni tozalash
        </button>
      </div>
    </div>
  )
}

