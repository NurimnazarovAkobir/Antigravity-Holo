'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Play, Tv, Search, ChevronDown, ChevronRight, ShieldCheck, Users, Target, LayoutGrid, PlayCircle, Sun, Clapperboard, Flame, Globe, Newspaper, Trophy, Sparkles, Baby, Music, BookOpen } from 'lucide-react'

const tvChannels = [
  { id: 1, name: "Zor TV",      currentShow: 'Yuraklar Jangi',      progress: 65, color: '#ff0000', viewers: '124K', bgImage: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=400&q=80' },
  { id: 2, name: 'Sevimli',     currentShow: 'Ertugrul G\'oziy',    progress: 40, color: '#6c63ff', viewers: '89K',  bgImage: 'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?w=400&q=80' },
  { id: 3, name: 'MY5',         currentShow: 'Kechki Yangiliklar',  progress: 85, color: '#0066ff', viewers: '211K', bgImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&q=80' },
  { id: 4, name: 'SPORT TV',    currentShow: 'Chempionlar Ligasi',  progress: 20, color: '#00cc44', viewers: '340K', bgImage: 'https://images.unsplash.com/photo-1589487391730-58f20eb2c308?w=400&q=80' },
  { id: 5, name: 'MILLIY TV',   currentShow: 'Shou-biznes',         progress: 55, color: '#ffaa00', viewers: '67K',  bgImage: 'https://images.unsplash.com/photo-1533561052604-c3beb6fac0e7?w=400&q=80' },
  { id: 6, name: 'KINOTEATR',   currentShow: 'Forsaj 9',            progress: 15, color: '#8800ff', viewers: '53K',  bgImage: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=400&q=80' },
  { id: 7, name: 'YOSHLAR',     currentShow: 'Intellektual Ring',   progress: 45, color: '#ff6600', viewers: '91K',  bgImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&q=80' },
  { id: 8, name: 'JAHON',       currentShow: 'Hujjatli Film',       progress: 70, color: '#0055ff', viewers: '38K',  bgImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&q=80' },
  { id: 9, name: 'UZREPORT TV', currentShow: 'Yangiliklar',         progress: 80, color: '#0088ff', viewers: '156K', bgImage: 'https://images.unsplash.com/photo-1495020689067-958852a7765e?w=400&q=80' },
  { id: 10, name: 'NAVO',       currentShow: 'Musiqa olami',        progress: 30, color: '#ff0055', viewers: '62K',  bgImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&q=80' },
  { id: 11, name: 'TA\'LIM',    currentShow: 'Ta\'limiy dastur',    progress: 50, color: '#00aaff', viewers: '25K',  bgImage: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&q=80' },
  { id: 12, name: 'BOLAJON',    currentShow: 'Multfilmlar',         progress: 90, color: '#00cc00', viewers: '45K',  bgImage: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=400&q=80' },
]

const marqueeChannels = [...tvChannels, ...tvChannels, ...tvChannels]

const categories = [
  { name: 'Barchasi', icon: LayoutGrid },
  { name: 'Yangiliklar', icon: Newspaper },
  { name: 'Sport', icon: Trophy },
  { name: "Ko'ngilochar", icon: Sparkles },
  { name: 'Bolalar', icon: Baby },
  { name: 'Kinoteatr', icon: Clapperboard },
  { name: 'Musica', icon: Music },
  { name: "Ta'limiy", icon: BookOpen },
]

const stats = [
  { value: '50+', label: 'Telekanal', icon: Target, color: 'text-red-500', bg: 'bg-red-500/15', border: 'border-red-500/30' },
  { value: '24/7', label: 'Jonli efir', icon: PlayCircle, color: 'text-purple-500', bg: 'bg-purple-500/15', border: 'border-purple-500/30' },
  { value: '1M+', label: 'Tomoshabinlar', icon: Users, color: 'text-blue-500', bg: 'bg-blue-500/15', border: 'border-blue-500/30' },
  { value: 'HD', label: 'Sifat', icon: ShieldCheck, color: 'text-green-500', bg: 'bg-green-500/15', border: 'border-green-500/30' },
]

function ChannelLogo({ name, color, size = 'lg' }: { name: string, color: string, size?: 'sm' | 'lg' }) {
  const isSm = size === 'sm'
  const iconSize = isSm ? 16 : 36
  const gapClass = isSm ? 'gap-0.5' : 'gap-2'

  if (name.includes('Zor')) {
    return (
      <div className="flex items-center text-white">
        <span className={`${isSm ? 'text-xl' : 'text-5xl'} font-black italic tracking-tighter`} style={{ fontFamily: 'Impact, sans-serif' }}>Z</span>
        <PlayCircle width={isSm ? 14 : 32} height={isSm ? 14 : 32} className={isSm ? 'mx-[1px]' : 'mx-1'} fill="white" stroke={color} />
        <span className={`${isSm ? 'text-xl' : 'text-5xl'} font-black italic tracking-tighter`} style={{ fontFamily: 'Impact, sans-serif' }}>R</span>
        {!isSm && <span className="text-xl font-bold ml-1 self-end mb-1">TV</span>}
      </div>
    )
  }
  if (name.includes('Sevimli')) {
    return (
      <div className={`flex flex-col items-center justify-center ${gapClass} text-white`}>
        <div className="relative flex items-center justify-center" style={{ width: iconSize, height: iconSize }}>
          <div className="absolute inset-0 rounded-full border-2 border-dotted border-red-500 animate-[spin_10s_linear_infinite]" />
          <div className={`bg-red-500 rounded-full ${isSm ? 'w-1.5 h-1.5' : 'w-3 h-3'}`} />
        </div>
        <span className={`${isSm ? 'text-[8px]' : 'text-xl'} font-bold tracking-widest`}>Sevimli</span>
      </div>
    )
  }
  if (name.includes('MY5') || name.includes('My5')) {
    return (
      <div className={`${isSm ? 'text-2xl' : 'text-6xl'} font-black tracking-tighter text-white`}>
        MY<span style={{ color: color }}>5</span>
      </div>
    )
  }
  if (name.includes('SPORT')) {
    return (
      <div className={`flex items-center justify-center gap-1 text-white`}>
        <span className={`${isSm ? 'text-[11px]' : 'text-3xl'} font-black italic tracking-widest`}>SPORT</span>
        <span className={`${isSm ? 'text-[9px] px-1' : 'text-xl px-2 py-0.5'} font-black italic rounded-sm`} style={{ backgroundColor: color }}>TV</span>
      </div>
    )
  }
  if (name.includes('MILLIY')) {
    return (
      <div className={`flex flex-col items-center justify-center ${gapClass} text-white`}>
        <div className="relative flex items-center justify-center">
          <Sun width={iconSize} height={iconSize} color={color} className="animate-[spin_10s_linear_infinite]" />
          <div className="absolute inset-0 flex items-center justify-center">
             <span className={`${isSm ? 'text-[5px]' : 'text-[10px]'} font-bold`} style={{ color: color }}>TV</span>
          </div>
        </div>
        <span className={`${isSm ? 'text-[7px]' : 'text-[14px]'} font-black tracking-widest`}>MILLIY TV</span>
      </div>
    )
  }
  if (name.includes('KINOTEATR')) {
    return (
      <div className={`flex flex-col items-center justify-center ${gapClass} text-white`}>
        <Clapperboard width={iconSize} height={iconSize} color={color} />
        <span className={`${isSm ? 'text-[7px]' : 'text-[14px]'} font-black tracking-widest`}>KINOTEATR</span>
      </div>
    )
  }
  if (name.includes('YOSHLAR')) {
    return (
      <div className={`flex flex-col items-center justify-center ${gapClass} text-white`}>
        <Flame width={iconSize} height={iconSize} color={color} fill={color} />
        <span className={`${isSm ? 'text-[7px]' : 'text-[14px]'} font-black tracking-widest`}>YOSHLAR</span>
      </div>
    )
  }
  if (name.includes('JAHON')) {
    return (
      <div className={`flex flex-col items-center justify-center ${gapClass} text-white`}>
        <Globe width={iconSize} height={iconSize} color={color} />
        <span className={`${isSm ? 'text-[7px]' : 'text-[14px]'} font-black tracking-widest`}>JAHON</span>
      </div>
    )
  }
  if (name.includes('UZREPORT')) {
    return (
      <div className={`flex flex-col items-center justify-center ${gapClass} text-white`}>
        <Globe width={iconSize} height={iconSize} color="white" fill={color} />
        <span className={`${isSm ? 'text-[7px]' : 'text-[14px]'} font-black tracking-widest`}>UZREPORT TV</span>
      </div>
    )
  }
  if (name.includes('NAVO')) {
    return (
      <div className={`flex flex-col items-center justify-center ${gapClass} text-white`}>
        <Music width={iconSize} height={iconSize} color={color} fill={color} />
        <span className={`${isSm ? 'text-[7px]' : 'text-[14px]'} font-black tracking-widest`}>NAVO</span>
      </div>
    )
  }
  if (name.includes('TA\'LIM')) {
    return (
      <div className={`flex flex-col items-center justify-center ${gapClass} text-white`}>
        <BookOpen width={iconSize} height={iconSize} color={color} />
        <span className={`${isSm ? 'text-[7px]' : 'text-[14px]'} font-black tracking-widest`}>TA'LIM</span>
      </div>
    )
  }
  if (name.includes('BOLAJON')) {
    return (
      <div className={`flex flex-col items-center justify-center ${gapClass} text-white`}>
        <Baby width={iconSize} height={iconSize} color={color} />
        <span className={`${isSm ? 'text-[7px]' : 'text-[14px]'} font-black tracking-widest`}>BOLAJON</span>
      </div>
    )
  }

  // Fallback
  return <div className={`${isSm ? 'text-[10px]' : 'text-2xl'} font-black text-center text-white`}>{name}</div>
}

function ChannelCard({ channel, onWatch }: {
  channel: typeof tvChannels[0]
  onWatch: (m: { title: string; isPremium: boolean }) => void
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onWatch({ title: `${channel.name} — Jonli Efir`, isPremium: false })}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
      className="relative group cursor-pointer w-[240px] sm:w-[280px] flex-shrink-0 rounded-xl overflow-hidden border border-white/5 bg-[#080b13]"
      style={{ height: 160 }}
    >
      {/* Background Gradient */}
      <div 
        className="absolute inset-0 opacity-40 transition-opacity duration-500 group-hover:opacity-60" 
        style={{ background: `linear-gradient(135deg, ${channel.color}40 0%, ${channel.color}10 100%)` }} 
      />
      <div 
        className="absolute -top-10 -left-10 w-40 h-40 rounded-full blur-[40px] opacity-20"
        style={{ backgroundColor: channel.color }}
      />
      
      {/* LIVE Badge */}
      <div className="absolute top-2 right-2 bg-[#e50914] text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow-lg z-20">
        LIVE
      </div>

      <div className="p-4 h-full flex flex-col relative z-10 justify-between">
        {/* Center Logo & Name */}
        <div className="flex-grow flex flex-col items-center justify-center -mt-2">
           <ChannelLogo name={channel.name} color={channel.color} size="lg" />
           <p className="text-white font-bold text-sm mt-2 tracking-wide drop-shadow-md">{channel.name === 'Zor TV' ? 'ZOR TV' : channel.name}</p>
           <p className="text-white/60 text-[10px] mt-0.5">{channel.currentShow}</p>
        </div>
        
        {/* Bottom Stats & Play */}
        <div className="flex items-center justify-between mt-auto pt-2 border-t border-white/5">
           <div className="flex items-center gap-1.5">
             <div className="w-1.5 h-1.5 bg-[#e50914] rounded-full" />
             <span className="text-[10px] text-white/60 font-medium">{channel.viewers} tomosha</span>
           </div>
           <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center transition-colors hover:bg-white/20">
              <Play className="w-3 h-3 text-white ml-0.5" fill="white" />
           </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function LiveTVSection({ onWatch, isPage = false }: {
  onWatch: (m: { title: string; isPremium: boolean }) => void
  isPage?: boolean
}) {
  const [activeCategory, setActiveCategory] = useState('Barchasi')

  if (!isPage) {
    return (
      <section id="live" className="relative py-8 px-6 md:px-12 max-w-[1600px] mx-auto select-none group">
        <div className="absolute top-1/2 left-0 w-full h-64 -translate-y-1/2 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(0,245,255,0.04) 0%, transparent 70%)' }} />
        
        {/* Header */}
        <div className="flex items-center justify-between mb-5 relative z-10">
          <h2 className="text-lg md:text-xl font-bold tracking-tight text-white font-sans">
            Telekanallar
          </h2>
          <a 
            href="#live" 
            className="text-xs md:text-sm text-white/50 hover:text-white font-medium transition-colors duration-200 flex items-center"
          >
            Barchasi
            <ChevronRight className="w-4 h-4 ml-0.5" />
          </a>
        </div>

        {/* Content */}
        <div className="relative z-10">
          <div className="w-full overflow-x-auto no-scrollbar pb-4 flex gap-4">
            {tvChannels.map((ch, i) => (
              <div key={`${ch.id}-${i}`}>
                 <ChannelCard channel={ch} onWatch={onWatch} />
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="live" className="relative min-h-screen pt-28 pb-24 bg-[#020612] overflow-hidden">
      {/* Top ambient glow matching the image room lighting */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[600px] bg-red-600/10 blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute top-[20%] right-[-10%] w-[40%] h-[500px] bg-blue-600/10 blur-[150px] pointer-events-none rounded-full" />
      
      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        
        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row items-center justify-between mb-16 gap-12">
          {/* Left Text & Stats */}
          <div className="flex-1">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
              className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight"
            >
              Telekanallar
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
              className="text-lg md:text-xl text-white/60 mb-10 max-w-xl"
            >
              Sevimli telekanallaringizni jonli efirda tomosha qiling
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-wrap gap-4"
            >
              {stats.map((stat, i) => (
                <div key={i} className="flex items-center gap-3 bg-white/5 border border-white/5 hover:bg-white/10 transition-colors rounded-2xl p-2 pr-6 shadow-lg">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${stat.bg} ${stat.border}`}>
                     <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white font-bold text-lg leading-tight">{stat.value}</span>
                    <span className="text-white/50 text-xs font-medium">{stat.label}</span>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right TV Mockup */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.2 }}
            className="flex-1 w-full max-w-[700px] relative perspective-[1200px]"
          >
            {/* Ambient TV Glow behind */}
            <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-purple-500/20 blur-[80px] transform scale-105" />
            
            <div className="relative w-full aspect-[16/9] bg-[#0a0a0a] rounded-xl border-[4px] border-[#1a1a1a] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col transform rotateY-[-8deg] rotateX-[4deg]">
               {/* TV Screen Content */}
               <div className="flex-1 bg-[#050814] relative overflow-hidden">
                  {/* Glare */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-white/5 to-transparent z-20 pointer-events-none mix-blend-overlay" />
                  
                  {/* Grid of channels inside TV - exactly 12 channels like the image */}
                  <div className="absolute inset-0 p-2.5 grid grid-cols-4 grid-rows-3 gap-2">
                    {tvChannels.slice(0, 12).map(ch => (
                      <div key={ch.id} className="rounded-md border border-white/5 overflow-hidden relative shadow-md" style={{ background: `radial-gradient(circle at 50% 50%, ${ch.color}30 0%, #03050a 100%)` }}>
                         <div className="absolute inset-0 flex items-center justify-center p-1">
                           <ChannelLogo name={ch.name} color={ch.color} size="sm" />
                         </div>
                      </div>
                    ))}
                  </div>
               </div>
               {/* TV Bottom Bezel */}
               <div className="h-4 bg-[#111] border-t border-[#222] flex items-center justify-center relative z-20">
                  <div className="w-16 h-0.5 bg-white/10 rounded-full shadow-[0_0_5px_rgba(255,255,255,0.5)]" />
               </div>
            </div>
            
            {/* TV Stand Base */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-48 h-6 bg-[#0a0a0a] rounded-b-lg border-b border-x border-[#222] transform rotateY-[-8deg] rotateX-[4deg]" />
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-72 h-3 bg-black/80 blur-md rounded-full" />
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[120%] h-12 bg-red-500/10 blur-xl rounded-full pointer-events-none" />
          </motion.div>
        </div>

        {/* Categories Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
           <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 hide-scrollbar">
              {categories.map((cat, i) => {
                const Icon = cat.icon
                const isActive = activeCategory === cat.name
                return (
                  <button
                    key={i}
                    onClick={() => setActiveCategory(cat.name)}
                    className={`whitespace-nowrap px-4 py-2.5 rounded-full text-sm font-medium transition-all flex items-center gap-2 border ${
                      isActive 
                        ? 'bg-[#ff0033] text-white border-[#ff0033] shadow-[0_0_15px_rgba(255,0,51,0.4)]' 
                        : 'bg-white/5 text-white/70 border-white/5 hover:bg-white/10 hover:text-white hover:border-white/10'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {cat.name}
                  </button>
                )
              })}
           </div>
           
           <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="relative w-full md:w-64">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <input 
                  type="text" 
                  placeholder="Kanalni qidirish..." 
                  className="w-full bg-[#11131a] border border-white/10 rounded-full py-2.5 pl-11 pr-4 text-sm text-white focus:outline-none focus:border-white/20 transition-colors placeholder:text-white/40"
                />
              </div>
              <button className="flex items-center gap-2 bg-[#11131a] border border-white/10 hover:bg-white/10 rounded-full px-5 py-2.5 text-sm font-medium text-white transition-colors whitespace-nowrap">
                <LayoutGrid className="w-4 h-4 text-white/50" /> Saralash <ChevronDown className="w-4 h-4 text-white/50 ml-1" />
              </button>
           </div>
        </div>

        {/* Channels Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5"
        >
          {tvChannels.map((ch, i) => (
            <motion.div 
              key={ch.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 + i * 0.05 }}
            >
              <ChannelCard channel={ch} onWatch={onWatch} />
            </motion.div>
          ))}
        </motion.div>

      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
    </section>
  )
}
