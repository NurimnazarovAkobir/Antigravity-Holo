'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  LayoutDashboard, 
  Grid, 
  Film, 
  Tv, 
  Smile, 
  CreditCard, 
  Star, 
  Sliders, 
  Image as ImageIcon, 
  Users, 
  UserCheck, 
  BarChart2, 
  TrendingUp, 
  Settings, 
  ShieldCheck, 
  Moon,
  PlaySquare,
  LogOut,
  AlertTriangle,
  X
} from 'lucide-react'

export default function Sidebar({ role = 'admin' }: { role?: 'admin' | 'creator' }) {
  const pathname = usePathname()
  const router = useRouter()
  const [darkMode, setDarkMode] = useState(true)
  const [showLogoutModal, setShowLogoutModal] = useState(false)

  const confirmLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('role')
    setShowLogoutModal(false)
    router.push('/')
  }

  const menuGroups = [
    {
      group: 'KONTENT',
      items: [
        { name: 'Kategoriyalar', icon: Grid, href: '/admin/categories' },
        { name: 'Filmlar', icon: Film, href: '/admin/movies' },
        { name: 'Seriallar', icon: PlaySquare, href: '/admin/series' },
        { name: 'Multfilmlar', icon: Smile, href: '/admin/cartoons' },
        { name: 'TV kanallar', icon: Tv, href: '/admin/tv' },
        { name: 'Tariflar', icon: CreditCard, href: '/admin/pricing' },
        { name: 'Reytinglar', icon: Star, href: '/admin/ratings' },
      ]
    },
    {
      group: 'BOSHQA',
      items: [
        { name: 'Carousel boshqaruvi', icon: Sliders, href: '/admin/carousel' },
        { name: 'Bannerlar', icon: ImageIcon, href: '/admin/banners' },
        { name: 'Foydalanuvchilar', icon: Users, href: '/admin/users' },
        { name: 'Artistlar', icon: UserCheck, href: '/admin/artists' },
      ]
    },
    {
      group: 'STATISTIKA',
      items: [
        { name: 'Umumiy statistika', icon: BarChart2, href: '/admin/analytics' },
        { name: 'Artist statistika', icon: TrendingUp, href: '/admin/artist-analytics' },
      ]
    },
    {
      group: 'SOZLAMALAR',
      items: [
        { name: 'Sozlamalar', icon: Settings, href: '/admin/settings' },
        { name: 'Tizim loglari', icon: ShieldCheck, href: '/admin/logs' },
      ]
    }
  ]

  return (
    <>
      <aside className="w-64 flex-shrink-0 flex flex-col h-screen sticky top-0 bg-[#0c0d12] border-r border-[#1a1c24] z-50 select-none text-white font-sans">
        {/* Brand Logo */}
        <div className="h-14 flex items-center px-6 pt-1 flex-shrink-0">
          <Link href="/admin" className="flex items-center gap-1.5 group">
            <span className="text-2xl font-black italic tracking-tighter text-[#ff0033] group-hover:opacity-90 transition-opacity">
              Holo
            </span>
          </Link>
        </div>

        {/* Main Navigation */}
        <div className="flex-1 overflow-y-auto px-3 py-2 space-y-4 custom-scrollbar">
          {/* Top Active Dashboard link */}
          <div>
            <Link href="/admin" className="block">
              <div className={`flex items-center gap-3 px-3 py-2 rounded-xl transition-all ${
                pathname === '/admin' || pathname === '/admin/'
                  ? 'bg-[#251318] text-[#ff0033] font-semibold shadow-sm border border-[#3b161f]'
                  : 'text-white/80 hover:text-white hover:bg-white/5'
              }`}>
                <div className={`p-1 rounded-lg ${pathname === '/admin' ? 'bg-[#ff0033]/20 text-[#ff0033]' : 'text-white/70'}`}>
                  <LayoutDashboard className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold">Boshqaruv paneli</span>
              </div>
            </Link>
          </div>

          {/* Menu Groups */}
          {menuGroups.map((group, gIdx) => (
            <div key={gIdx} className="space-y-0.5">
              <div className="px-3 text-[10px] font-bold tracking-wider text-white/50 uppercase mb-1 mt-2">
                {group.group}
              </div>
              {group.items.map((item, iIdx) => {
                const Icon = item.icon
                const isActive = pathname === item.href
                return (
                  <Link key={iIdx} href={item.href} className="block">
                    <div className={`flex items-center gap-3 px-3 py-1.5 rounded-xl transition-colors ${
                      isActive
                        ? 'bg-[#251318] text-[#ff0033] font-semibold border border-[#3b161f]'
                        : 'text-white/70 hover:text-white hover:bg-white/[0.06]'
                    }`}>
                      <Icon className={`w-4 h-4 ${isActive ? 'text-[#ff0033]' : 'text-white/60'}`} />
                      <span className="text-xs font-medium tracking-tight">{item.name}</span>
                    </div>
                  </Link>
                )
              })}
            </div>
          ))}
        </div>

        {/* Footer / Dark mode switch + Logout */}
        <div className="p-3 border-t border-[#1a1c24] bg-[#0c0d12] flex-shrink-0 space-y-2">
          <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#14161f] border border-[#1e212d]">
            <div className="flex items-center gap-2.5 text-xs font-medium text-white/80">
              <Moon className="w-4 h-4 text-white/60" />
              <span>Dark mode</span>
            </div>
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className={`w-9 h-5 flex items-center rounded-full p-0.5 transition-colors duration-200 ${
                darkMode ? 'bg-[#ff0033] justify-end' : 'bg-white/20 justify-start'
              }`}
            >
              <div className="w-4 h-4 rounded-full bg-white shadow-md transform transition-transform" />
            </button>
          </div>

          {/* Logout Button */}
          <button
            onClick={() => setShowLogoutModal(true)}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl bg-[#1f0a0d] border border-[#3b161f] text-[#ff0033] hover:bg-[#2a0d12] hover:border-[#ff0033]/40 transition-all group active:scale-95"
          >
            <LogOut className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            <span className="text-xs font-semibold tracking-tight">Tizimdan chiqish</span>
          </button>
        </div>
      </aside>

      {/* Logout Confirm Modal */}
      <AnimatePresence>
        {showLogoutModal && (
          <>
            {/* Backdrop */}
            <motion.div
              key="logout-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setShowLogoutModal(false)}
              className="fixed inset-0 z-[200] bg-black/75 backdrop-blur-md"
            />

            {/* Modal */}
            <div className="fixed inset-0 z-[201] flex items-center justify-center p-4 pointer-events-none">
              <motion.div
                key="logout-modal"
                initial={{ opacity: 0, scale: 0.85, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85, y: 24 }}
                transition={{ type: 'spring', damping: 26, stiffness: 340 }}
                className="pointer-events-auto w-full max-w-sm"
              >
                <div className="relative bg-[#0e1018] border border-[#1e212d] rounded-2xl shadow-[0_30px_80px_-10px_rgba(0,0,0,0.9)] overflow-hidden">
                  
                  {/* Red glow accent top */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-px bg-gradient-to-r from-transparent via-[#ff0033]/60 to-transparent" />
                  
                  {/* Close button */}
                  <button
                    onClick={() => setShowLogoutModal(false)}
                    className="absolute top-4 right-4 w-7 h-7 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/50 hover:text-white transition-all"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>

                  <div className="px-7 pt-8 pb-7">
                    {/* Icon */}
                    <div className="flex justify-center mb-5">
                      <div className="relative">
                        <div className="absolute inset-0 rounded-full bg-[#ff0033]/20 blur-xl scale-150" />
                        <div className="relative w-16 h-16 rounded-2xl bg-[#1f0a0d] border border-[#3b161f] flex items-center justify-center">
                          <AlertTriangle className="w-7 h-7 text-[#ff0033]" />
                        </div>
                      </div>
                    </div>

                    {/* Text */}
                    <div className="text-center mb-7">
                      <h2 className="text-lg font-bold text-white mb-2 tracking-tight">
                        Tizimdan chiqish
                      </h2>
                      <p className="text-sm text-white/50 leading-relaxed">
                        Haqiqatan ham tizimdan chiqmoqchimisiz?<br />
                        Barcha sessiyalaringiz tugatiladi.
                      </p>
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-3">
                      <button
                        onClick={() => setShowLogoutModal(false)}
                        className="flex-1 py-2.5 rounded-xl bg-[#14161f] border border-[#1e212d] text-white/70 hover:text-white hover:bg-[#1a1d2a] text-sm font-semibold transition-all active:scale-95"
                      >
                        Bekor qilish
                      </button>
                      <button
                        onClick={confirmLogout}
                        className="flex-1 py-2.5 rounded-xl bg-[#ff0033] hover:bg-[#e0002d] text-white text-sm font-semibold shadow-lg shadow-red-600/30 transition-all active:scale-95 flex items-center justify-center gap-2"
                      >
                        <LogOut className="w-4 h-4" />
                        Chiqish
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
