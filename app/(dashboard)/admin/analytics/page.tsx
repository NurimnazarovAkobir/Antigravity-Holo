'use client'

import React, { useState } from 'react'
import { 
  BarChart3, 
  TrendingUp, 
  DollarSign, 
  Users, 
  Eye, 
  Clock, 
  Download, 
  Filter
} from 'lucide-react'

export default function GeneralAnalyticsPage() {
  const [period, setPeriod] = useState('Shu oy')

  return (
    <div className="space-y-6 pb-8 select-none text-white font-sans">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-[#ff0033]" />
            Umumiy statistika
          </h1>
          <p className="text-xs text-white/50 font-normal mt-0.5">
            Platformaning umumiy ko'rsatkichlari, tahlillar va moliyaviy dinamika
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Period filter buttons */}
          <div className="flex items-center p-1 rounded-xl bg-[#13151c] border border-[#1e212c]">
            {['Bugun', 'Shu hafta', 'Shu oy', 'Shu yil'].map((item) => (
              <button
                key={item}
                onClick={() => setPeriod(item)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  period === item
                    ? 'bg-[#ff0033] text-white shadow-md shadow-red-600/20'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <button className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#13151c] border border-[#1e212c] text-xs text-white/80 hover:bg-[#191c26] transition-colors">
            <Download className="w-3.5 h-3.5 text-white/50" />
            <span>Hisobotni yuklab olish</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-[#11131b] border border-[#1d202d] rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs text-white/50 font-medium">Umumiy daromad</span>
            <div className="p-2 rounded-xl bg-[#142e2b] text-[#10b981]">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-white tracking-tight mt-2">$148.920</div>
          <div className="text-[11px] font-medium text-[#10b981] flex items-center gap-1 mt-1">
            <span>↑ +18.4%</span>
            <span className="text-white/40 font-normal">o'tgan oyga nisbatan</span>
          </div>
        </div>

        <div className="bg-[#11131b] border border-[#1d202d] rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs text-white/50 font-medium">Jami ko'rishlar</span>
            <div className="p-2 rounded-xl bg-[#15273e] text-[#3b82f6]">
              <Eye className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-white tracking-tight mt-2">45.2M</div>
          <div className="text-[11px] font-medium text-[#10b981] flex items-center gap-1 mt-1">
            <span>↑ +22.1%</span>
            <span className="text-white/40 font-normal">o'tgan oyga nisbatan</span>
          </div>
        </div>

        <div className="bg-[#11131b] border border-[#1d202d] rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs text-white/50 font-medium">Yangi obunachilar</span>
            <div className="p-2 rounded-xl bg-[#2b1625] text-[#d946ef]">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-white tracking-tight mt-2">+14.250</div>
          <div className="text-[11px] font-medium text-[#10b981] flex items-center gap-1 mt-1">
            <span>↑ +12.8%</span>
            <span className="text-white/40 font-normal">o'tgan oyga nisbatan</span>
          </div>
        </div>

        <div className="bg-[#11131b] border border-[#1d202d] rounded-2xl p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs text-white/50 font-medium">O'rtacha seans vaqti</span>
            <div className="p-2 rounded-xl bg-[#211a38] text-[#8b5cf6]">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-white tracking-tight mt-2">42 daq</div>
          <div className="text-[11px] font-medium text-[#10b981] flex items-center gap-1 mt-1">
            <span>↑ +5.3%</span>
            <span className="text-white/40 font-normal">o'tgan oyga nisbatan</span>
          </div>
        </div>
      </div>

      {/* Main Charts Grid */}
      <div className="grid grid-cols-12 gap-4">
        {/* Monthly Revenue Dynamic Chart */}
        <div className="col-span-8 bg-[#11131b] border border-[#1d202d] rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-semibold text-white tracking-tight">Oylik daromad dinamikasi ($)</h2>
              <p className="text-[11px] text-white/40 mt-0.5">So'nggi 6 oylik moliya ko'rsatkichlari</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff0033]" />
                <span className="text-white/60">Daromad</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#3b82f6]" />
                <span className="text-white/60">Xarajatlar</span>
              </div>
            </div>
          </div>

          {/* Bar chart graphics */}
          <div className="h-[240px] flex items-end justify-between gap-6 pt-6 px-4 border-b border-white/5">
            {[
              { month: 'Yan', rev: 65, exp: 30, val: '$24.500' },
              { month: 'Fev', rev: 80, exp: 35, val: '$32.100' },
              { month: 'Mar', rev: 70, exp: 28, val: '$28.400' },
              { month: 'Apr', rev: 95, exp: 40, val: '$41.200' },
              { month: 'May', rev: 85, exp: 38, val: '$36.800' },
              { month: 'Iyun', rev: 110, exp: 45, val: '$48.920' },
            ].map((item, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2 group relative">
                {/* Hover Tooltip */}
                <div className="absolute -top-8 bg-[#181b26] border border-[#232738] text-[10px] font-semibold text-white px-2 py-1 rounded shadow opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
                  {item.val}
                </div>
                <div className="w-full flex items-end justify-center gap-1.5 h-[180px]">
                  <div 
                    className="w-4 rounded-t-md bg-[#ff0033] transition-all group-hover:bg-[#ff1a47]" 
                    style={{ height: `${item.rev}%` }} 
                  />
                  <div 
                    className="w-4 rounded-t-md bg-[#3b82f6]/60 transition-all group-hover:bg-[#3b82f6]" 
                    style={{ height: `${item.exp}%` }} 
                  />
                </div>
                <span className="text-xs text-white/50 font-medium">{item.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Traffic Sources Breakdown */}
        <div className="col-span-4 bg-[#11131b] border border-[#1d202d] rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <div>
            <h2 className="text-sm font-semibold text-white tracking-tight">Trafik manbalari</h2>
            <p className="text-[11px] text-white/40 mt-0.5">Foydalanuvchilar kelish kanallari</p>
          </div>

          <div className="space-y-4 my-4">
            {[
              { source: 'Mobil ilova (iOS/Android)', pct: 54, color: '#ff0033' },
              { source: 'Veb-sayt (Desktop)', pct: 28, color: '#8b5cf6' },
              { source: 'Smart TV ilovasi', pct: 12, color: '#3b82f6' },
              { source: 'Boshqa manbalar', pct: 6, color: '#10b981' },
            ].map((item, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-white/70 font-medium">{item.source}</span>
                  <span className="font-semibold text-white">{item.pct}%</span>
                </div>
                <div className="w-full h-2 bg-[#181b26] rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-500" style={{ width: `${item.pct}%`, backgroundColor: item.color }} />
                </div>
              </div>
            ))}
          </div>

          <button className="w-full py-2 rounded-xl bg-[#181b26] border border-[#232738] text-white/80 hover:text-white text-xs font-medium transition-colors">
            To'liq analitikani ko'rish
          </button>
        </div>
      </div>
    </div>
  )
}
