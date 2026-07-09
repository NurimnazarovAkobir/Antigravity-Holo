'use client'

import React, { useState } from 'react'
import { 
  Users, 
  MessageSquare, 
  Eye, 
  DollarSign, 
  ChevronDown, 
  Pencil, 
  Trash2, 
  Plus, 
  UploadCloud 
} from 'lucide-react'

// --- MOCK DATA MATCHING SCREENSHOT EXACTLY ---
const STATS = [
  {
    title: 'Jami foydalanuvchilar',
    value: '1.234.567',
    change: '12.5%',
    isPositive: true,
    icon: Users,
    iconBg: 'bg-[#2b1625]',
    iconColor: 'text-[#d946ef]'
  },
  {
    title: 'Faol foydalanuvchilar',
    value: '456.789',
    change: '8.2%',
    isPositive: true,
    icon: MessageSquare,
    iconBg: 'bg-[#211a38]',
    iconColor: 'text-[#8b5cf6]'
  },
  {
    title: "Ko'rishlar",
    value: '12.345.678',
    change: '15.3%',
    isPositive: true,
    icon: Eye,
    iconBg: 'bg-[#15273e]',
    iconColor: 'text-[#3b82f6]'
  },
  {
    title: 'Daromad',
    value: '$45.678',
    change: '7.8%',
    isPositive: true,
    icon: DollarSign,
    iconBg: 'bg-[#142e2b]',
    iconColor: 'text-[#10b981]'
  }
]

const POPULAR_CONTENT = [
  { id: 1, title: 'John Wick 4', views: '2.5M ko\'rish', change: '12%', isPositive: true, cover: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=200&auto=format&fit=crop' },
  { id: 2, title: 'The Last of Us', views: '2.1M ko\'rish', change: '9%', isPositive: true, cover: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=200&auto=format&fit=crop' },
  { id: 3, title: 'Game of Thrones', views: '1.8M ko\'rish', change: '14%', isPositive: true, cover: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=200&auto=format&fit=crop' },
  { id: 4, title: 'Naruto', views: '1.6M ko\'rish', change: '8%', isPositive: true, cover: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=200&auto=format&fit=crop' },
  { id: 5, title: 'Spider-Man', views: '1.2M ko\'rish', change: '3%', isPositive: false, cover: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=200&auto=format&fit=crop' }
]

const CAROUSEL_LIST = [
  {
    id: 1,
    title: 'Bosh sahifa carousel',
    count: '8 ta kontent',
    covers: [
      'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=120&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=120&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=120&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=120&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=120&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=120&auto=format&fit=crop'
    ]
  },
  {
    id: 2,
    title: 'Top 10 carousel',
    count: '10 ta kontent',
    covers: [
      'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=120&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=120&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1489599808221-31bb3b0b4b96?q=80&w=120&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?q=80&w=120&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?q=80&w=120&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1512070679279-8988d32161be?q=80&w=120&auto=format&fit=crop'
    ]
  },
  {
    id: 3,
    title: 'Yangi filmlar carousel',
    count: '12 ta kontent',
    covers: [
      'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=120&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=120&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=120&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=120&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=120&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=120&auto=format&fit=crop'
    ]
  },
  {
    id: 4,
    title: 'Multfilmlar carousel',
    count: '15 ta kontent',
    covers: [
      'https://images.unsplash.com/photo-1567099934003-0f8b6c4ef9f2?q=80&w=120&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=120&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1492725764893-90b379c2b6e7?q=80&w=120&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1508672019048-805c876b67e2?q=80&w=120&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1513007352250-cb509115f3c4?q=80&w=120&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1511185307590-3af72a9dfc4a?q=80&w=120&auto=format&fit=crop'
    ]
  }
]

const TOP_ARTISTS = [
  { id: 1, name: 'Keanu Reeves', count: '12 ta kontent', views: '2.5M ko\'rish', progress: 92, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop' },
  { id: 2, name: 'Pedro Pascal', count: '8 ta kontent', views: '2.1M ko\'rish', progress: 80, avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150&auto=format&fit=crop' },
  { id: 3, name: 'Emilia Clarke', count: '7 ta kontent', views: '1.8M ko\'rish', progress: 68, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop' },
  { id: 4, name: 'Tom Holland', count: '6 ta kontent', views: '1.6M ko\'rish', progress: 58, avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=150&auto=format&fit=crop' },
  { id: 5, name: 'Zendaya', count: '5 ta kontent', views: '1.2M ko\'rish', progress: 44, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop' }
]

// --- CUSTOM SVG CHARTS TO GUARANTEE PIXEL-PERFECT REPRODUCTION ---

function ViewsAreaChart() {
  // Chart points matching screenshot curve
  const points = [
    { x: 30, y: 180, label: '12 May' },
    { x: 95, y: 130, label: '13 May' },
    { x: 160, y: 155, label: '14 May' },
    { x: 225, y: 70, label: '15 May' },
    { x: 290, y: 125, label: '16 May' },
    { x: 355, y: 100, label: '17 May' },
    { x: 420, y: 185, label: '18 May' }
  ]

  // Create smooth SVG path string
  const pathD = `M 30,180 C 65,150 75,130 95,130 C 125,130 140,155 160,155 C 190,155 200,70 225,70 C 255,70 270,125 290,125 C 320,125 335,100 355,100 C 385,100 400,185 420,185`
  const areaD = `${pathD} L 420,230 L 30,230 Z`

  return (
    <div className="relative w-full h-[240px] pt-2">
      <svg viewBox="0 0 450 250" className="w-full h-full overflow-visible">
        <defs>
          <linearGradient id="redGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff0033" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#ff0033" stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {/* Y-Axis Grid Lines & Labels */}
        <g className="text-[10px] fill-white/30 font-sans">
          <text x="0" y="20">8M</text>
          <line x1="25" y1="16" x2="440" y2="16" stroke="rgba(255,255,255,0.03)" />

          <text x="0" y="70">6M</text>
          <line x1="25" y1="66" x2="440" y2="66" stroke="rgba(255,255,255,0.03)" />

          <text x="0" y="120">4M</text>
          <line x1="25" y1="116" x2="440" y2="116" stroke="rgba(255,255,255,0.03)" />

          <text x="0" y="170">2M</text>
          <line x1="25" y1="166" x2="440" y2="166" stroke="rgba(255,255,255,0.03)" />

          <text x="5" y="230">0</text>
          <line x1="25" y1="230" x2="440" y2="230" stroke="rgba(255,255,255,0.05)" />
        </g>

        {/* Gradient Area */}
        <path d={areaD} fill="url(#redGradient)" />

        {/* Red Line */}
        <path d={pathD} fill="none" stroke="#ff0033" strokeWidth="2.5" strokeLinecap="round" />

        {/* Points & X-Labels */}
        {points.map((pt, idx) => (
          <g key={idx}>
            <circle cx={pt.x} cy={pt.y} r="3.5" fill="#ff0033" className="transition-all hover:r-5 cursor-pointer" />
            <text x={pt.x} y="248" textAnchor="middle" className="text-[10px] fill-white/40 font-sans">
              {pt.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  )
}

function DeviceDonutChart() {
  const devices = [
    { label: 'Mobil telefonlar', pct: '48%', color: '#ff0033' },
    { label: 'Smart TV', pct: '28%', color: '#8b5cf6' },
    { label: 'Kompyuter', pct: '16%', color: '#3b82f6' },
    { label: 'Planshet', pct: '8%', color: '#06d6a0' }
  ]

  return (
    <div className="flex items-center justify-between gap-3 h-[210px] px-1">
      {/* Donut Graphic */}
      <div className="relative w-32 h-32 flex-shrink-0 flex items-center justify-center">
        <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
          {/* Donut segments */}
          {/* Mobil 48% */}
          <circle cx="50" cy="50" r="38" fill="none" stroke="#ff0033" strokeWidth="16" strokeDasharray="114.6 238.7" strokeDashoffset="0" />
          {/* Smart TV 28% */}
          <circle cx="50" cy="50" r="38" fill="none" stroke="#8b5cf6" strokeWidth="16" strokeDasharray="66.8 238.7" strokeDashoffset="-116" />
          {/* Kompyuter 16% */}
          <circle cx="50" cy="50" r="38" fill="none" stroke="#3b82f6" strokeWidth="16" strokeDasharray="38.2 238.7" strokeDashoffset="-184" />
          {/* Planshet 8% */}
          <circle cx="50" cy="50" r="38" fill="none" stroke="#06d6a0" strokeWidth="16" strokeDasharray="19.1 238.7" strokeDashoffset="-223" />
        </svg>
      </div>

      {/* Legend */}
      <div className="flex-1 space-y-3 pl-1 min-w-0">
        {devices.map((dev, idx) => (
          <div key={idx} className="flex items-center justify-between text-xs min-w-0">
            <div className="flex items-center gap-2 min-w-0 pr-1">
              <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: dev.color }} />
              <span className="text-white/80 font-medium truncate text-xs">{dev.label}</span>
            </div>
            <span className="font-bold text-white text-xs flex-shrink-0 ml-auto">{dev.pct}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function AdminDashboardPage() {
  const [videoTitle, setVideoTitle] = useState('')
  const [category, setCategory] = useState('')
  const [description, setDescription] = useState('')

  return (
    <div className="space-y-5 pb-8 select-none text-white font-sans">
      {/* ─── ROW 1: 4 STAT CARDS ─── */}
      <div className="grid grid-cols-4 gap-4">
        {STATS.map((stat, idx) => {
          const Icon = stat.icon
          return (
            <div 
              key={idx} 
              className="bg-[#11131b] border border-[#1d202d] rounded-2xl p-4 flex items-center justify-between shadow-sm hover:border-[#2a2e40] transition-colors"
            >
              <div className="flex items-center gap-3.5">
                <div className={`w-12 h-12 rounded-xl ${stat.iconBg} flex items-center justify-center flex-shrink-0`}>
                  <Icon className={`w-5 h-5 ${stat.iconColor}`} />
                </div>
                <div>
                  <div className="text-xs text-white/50 font-medium">{stat.title}</div>
                  <div className="text-xl font-bold text-white tracking-tight mt-0.5">{stat.value}</div>
                  <div className="text-[11px] font-medium text-[#10b981] flex items-center gap-1 mt-1">
                    <span>↑ {stat.change}</span>
                    <span className="text-white/40 font-normal">bu hafta</span>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* ─── ROW 2: 3 CARDS GRID (Views, Devices, Top Content) ─── */}
      <div className="grid grid-cols-12 gap-4">
        {/* Card 1: Ko'rishlar statistikasi (5 cols) */}
        <div className="col-span-5 bg-[#11131b] border border-[#1d202d] rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-semibold text-white tracking-tight">Ko'rishlar statistikasi</h2>
            <button className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#181b26] border border-[#232738] text-xs text-white/70 hover:bg-[#1f2332] transition-colors">
              <span>Kunlik</span>
              <ChevronDown className="w-3 h-3 text-white/40" />
            </button>
          </div>
          <ViewsAreaChart />
        </div>

        {/* Card 2: Qurilma bo'yicha (4 cols) */}
        <div className="col-span-4 bg-[#11131b] border border-[#1d202d] rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-semibold text-white tracking-tight">Qurilma bo'yicha</h2>
          </div>
          <DeviceDonutChart />
        </div>

        {/* Card 3: Eng ommabop kontentlar (3 cols) */}
        <div className="col-span-3 bg-[#11131b] border border-[#1d202d] rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-white tracking-tight">Eng ommabop kontentlar</h2>
            <button className="text-xs text-white/50 hover:text-white transition-colors">Barchasi</button>
          </div>

          <div className="space-y-2.5 flex-1">
            {POPULAR_CONTENT.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-1.5 rounded-xl hover:bg-white/[0.02] transition-colors">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-xs font-semibold text-white/40 w-3 text-center">{item.id}</span>
                  <div className="w-9 h-11 rounded-lg overflow-hidden flex-shrink-0 border border-white/10">
                    <img src={item.cover} alt={item.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-white truncate">{item.title}</div>
                    <div className="text-[10px] text-white/40 mt-0.5">{item.views}</div>
                  </div>
                </div>

                <div className={`text-xs font-semibold flex items-center gap-0.5 ${item.isPositive ? 'text-[#10b981]' : 'text-[#ff0033]'}`}>
                  <span>{item.isPositive ? '↑' : '↓'}</span>
                  <span>{item.change}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ─── ROW 3: 3 CARDS GRID (Carousel Management, Video Upload, Top Artists) ─── */}
      <div className="grid grid-cols-12 gap-4">
        {/* Card 1: Carousel boshqaruvi (~45% width -> 5 cols) */}
        <div className="col-span-5 bg-[#11131b] border border-[#1d202d] rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-white tracking-tight">Carousel boshqaruvi</h2>
            <button className="text-xs text-white/50 hover:text-white transition-colors">Barchasi</button>
          </div>

          {/* Carousel rows */}
          <div className="space-y-3 flex-1">
            {CAROUSEL_LIST.map((row) => (
              <div key={row.id} className="p-3 rounded-xl bg-[#151722] border border-[#202433] flex items-center justify-between gap-3">
                <div className="w-32 flex-shrink-0">
                  <div className="text-xs font-semibold text-white leading-tight">{row.title}</div>
                  <div className="text-[10px] text-white/40 mt-1">{row.count}</div>
                </div>

                {/* Horizontal poster thumbnails strip */}
                <div className="flex items-center gap-1.5 overflow-hidden">
                  {row.covers.map((c, i) => (
                    <div key={i} className="w-7 h-9 rounded-md overflow-hidden flex-shrink-0 border border-white/10">
                      <img src={c} alt="Poster" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1 flex-shrink-0">
                  <button className="p-1.5 rounded-lg text-white/40 hover:text-white hover:bg-white/5 transition-colors">
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button className="p-1.5 rounded-lg text-[#ff0033]/70 hover:text-[#ff0033] hover:bg-[#ff0033]/10 transition-colors">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Add New Carousel Button */}
          <button className="w-full mt-4 py-2.5 rounded-xl border border-dashed border-[#ff0033]/30 text-[#ff0033] hover:bg-[#ff0033]/5 text-xs font-medium flex items-center justify-center gap-2 transition-colors">
            <Plus className="w-4 h-4" />
            <span>Yangi carousel qo'shish</span>
          </button>
        </div>

        {/* Card 2: Video yuklash (~30% width -> 4 cols) */}
        <div className="col-span-4 bg-[#11131b] border border-[#1d202d] rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <h2 className="text-sm font-semibold text-white tracking-tight mb-3">Video yuklash</h2>

          <div className="space-y-3.5 flex-1">
            {/* Drag & Drop Box */}
            <div className="border border-dashed border-white/15 rounded-xl p-4 text-center bg-[#151722]/50 hover:bg-[#151722] cursor-pointer transition-colors">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-2 text-white/70">
                <UploadCloud className="w-5 h-5" />
              </div>
              <div className="text-xs font-medium text-white/90">Videoni tanlang yoki bu yerga torting</div>
              <div className="text-[10px] text-white/40 mt-1">MP4, MOV, AVI, MKV. Maksimal 10GB</div>
            </div>

            {/* Title Field */}
            <div>
              <label className="block text-[11px] text-white/60 font-medium mb-1">Sarlavha</label>
              <input 
                type="text" 
                value={videoTitle}
                onChange={(e) => setVideoTitle(e.target.value)}
                placeholder="Video sarlavhasini kiriting" 
                className="w-full px-3 py-2 rounded-xl bg-[#151722] border border-[#202433] text-xs text-white placeholder:text-white/30 focus:outline-none focus:border-[#ff0033]/50 transition-colors"
              />
            </div>

            {/* Category Field */}
            <div>
              <label className="block text-[11px] text-white/60 font-medium mb-1">Kategoriya</label>
              <div className="relative">
                <select 
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[#151722] border border-[#202433] text-xs text-white/70 appearance-none focus:outline-none focus:border-[#ff0033]/50 cursor-pointer transition-colors"
                >
                  <option value="" disabled>Kategoriya tanlang</option>
                  <option value="filmlar" className="bg-[#11131b]">Filmlar</option>
                  <option value="seriallar" className="bg-[#11131b]">Seriallar</option>
                  <option value="multfilmlar" className="bg-[#11131b]">Multfilmlar</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-white/40 absolute right-3 top-2.5 pointer-events-none" />
              </div>
            </div>

            {/* Description Field */}
            <div>
              <label className="block text-[11px] text-white/60 font-medium mb-1">Tavsif</label>
              <textarea 
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Video haqida qisqacha ma'lumot" 
                className="w-full px-3 py-2 rounded-xl bg-[#151722] border border-[#202433] text-xs text-white placeholder:text-white/30 focus:outline-none focus:border-[#ff0033]/50 resize-none transition-colors"
              />
            </div>
          </div>

          {/* Submit Button */}
          <button className="w-full mt-3 py-2.5 rounded-xl bg-[#ff0033] hover:bg-[#e0002d] text-white text-xs font-semibold shadow-lg shadow-red-600/20 transition-all active:scale-95">
            Yuklash
          </button>
        </div>

        {/* Card 3: Top artistlar (~25% width -> 3 cols) */}
        <div className="col-span-3 bg-[#11131b] border border-[#1d202d] rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-white tracking-tight">Top artistlar</h2>
            <button className="text-xs text-white/50 hover:text-white transition-colors">Barchasi</button>
          </div>

          <div className="space-y-3.5 flex-1">
            {TOP_ARTISTS.map((artist) => (
              <div key={artist.id} className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 border border-white/10">
                      <img src={artist.avatar} alt={artist.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-white truncate">{artist.name}</div>
                      <div className="text-[10px] text-white/40">{artist.count}</div>
                    </div>
                  </div>
                  <div className="text-[11px] text-white/70 font-medium ml-2">{artist.views}</div>
                </div>

                {/* Red Progress Bar */}
                <div className="w-full h-1.5 bg-[#1a1d29] rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-[#ff0033] rounded-full transition-all duration-500" 
                    style={{ width: `${artist.progress}%` }} 
                  />
                </div>
              </div>
            ))}
          </div>

          {/* All Artists Button */}
          <button className="w-full mt-4 py-2 rounded-xl bg-[#181b26] border border-[#232738] text-white/80 hover:text-white hover:bg-[#1f2332] text-xs font-medium transition-colors">
            Barcha artistlar
          </button>
        </div>
      </div>
    </div>
  )
}
