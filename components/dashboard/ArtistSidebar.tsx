'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  Video,
  Upload,
  FileText,
  CalendarClock,
  ListVideo,
  FolderOpen,
  BarChart3,
  Activity,
  Bell,
  UserCircle,
  Settings,
  LogOut,
  AlertTriangle,
  X,
  HelpCircle,
  ExternalLink,
  ChevronDown
} from 'lucide-react'

export default function ArtistSidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const [showLogoutModal, setShowLogoutModal] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)

  const artistName = typeof window !== 'undefined' ? (localStorage.getItem('artistName') || 'Akobir Official') : 'Akobir Official'

  const confirmLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('role')
    localStorage.removeItem('artistName')
    setShowLogoutModal(false)
    router.push('/')
  }

  const menuGroups = [
    {
      group: 'KONTENT',
      items: [
        { name: 'Videolarim', icon: Video, href: '/creator' },
        { name: 'Yuklash', icon: Upload, href: '/creator/content/upload' },
        { name: 'Draftlar', icon: FileText, href: '/creator/content/drafts' },
        { name: 'Rejalashtirilgan', icon: CalendarClock, href: '/creator/content/scheduled' },
        { name: 'Pleylistlar', icon: ListVideo, href: '/creator/content/playlists' },
      ]
    },
    {
      group: 'BOSHQA',
      items: [
        { name: 'Fayllar', icon: FolderOpen, href: '/creator/content/files' },
        { name: 'Hisobotlar', icon: BarChart3, href: '/creator/content/reports' },
        { name: 'Faoliyat tarixi', icon: Activity, href: '/creator/content/activity' },
        { name: 'Bildirishnomalar', icon: Bell, href: '/creator/content/notifications' },
      ]
    },
    {
      group: 'SOZLAMALAR',
      items: [
        { name: 'Profil', icon: UserCircle, href: '/creator/settings/profile' },
        { name: 'Sozlamalar', icon: Settings, href: '/creator/settings' },
      ]
    }
  ]

  return (
    <>
      <aside className="w-60 flex-shrink-0 flex flex-col h-screen sticky top-0 bg-[#0c0d12] border-r border-[#1a1c24] z-50 select-none text-white font-sans">
        {/* Brand Logo */}
        <div className="h-14 flex items-center px-5 flex-shrink-0 border-b border-[#1a1c24]">
          <Link href="/creator" className="flex items-center gap-2 group">
            <span className="text-xl font-black italic tracking-tighter text-[#ff0033] group-hover:opacity-90 transition-opacity">
              Holo
            </span>
            <span className="text-[10px] font-bold tracking-[0.2em] text-white/30 uppercase mt-1">
              STUDIO
            </span>
          </Link>
        </div>

        {/* Artist Profile Card */}
        <div className="px-3 pt-3 flex-shrink-0">
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="w-full flex items-center gap-3 p-2.5 rounded-xl bg-[#14161f] border border-[#1e212d] hover:bg-[#1a1d2a] transition-all group"
          >
            <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-[#ff0033]/30 flex-shrink-0">
              <img
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop"
                alt="Artist"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 text-left min-w-0">
              <div className="text-xs font-semibold text-white truncate">{artistName}</div>
              <div className="flex items-center gap-1 mt-0.5">
                <div className="w-1.5 h-1.5 rounded-full bg-[#ff0033]" />
                <span className="text-[10px] text-white/40 font-medium">Artist</span>
              </div>
            </div>
            <ChevronDown className={`w-3.5 h-3.5 text-white/30 flex-shrink-0 transition-transform duration-200 ${profileOpen ? 'rotate-180' : ''}`} />
          </button>

          <AnimatePresence>
            {profileOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="mt-1 py-1 bg-[#0e1018] border border-[#1e212d] rounded-xl text-xs overflow-hidden">
                  <Link href="/creator/settings/profile" className="flex items-center gap-2.5 px-4 py-2.5 hover:bg-white/5 text-white/70 hover:text-white transition-colors">
                    <UserCircle className="w-3.5 h-3.5" /> Profilni ko'rish
                  </Link>
                  <Link href="/" className="flex items-center gap-2.5 px-4 py-2.5 hover:bg-white/5 text-white/70 hover:text-white transition-colors">
                    <ExternalLink className="w-3.5 h-3.5" /> Saytga o'tish
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Main Navigation */}
        <div className="flex-1 overflow-y-auto px-3 py-2 space-y-3 mt-2 custom-scrollbar">
          {/* Dashboard link */}
          <div>
            <Link href="/creator" className="block">
              <div className={`flex items-center gap-3 px-3 py-2 rounded-xl transition-all ${
                pathname === '/creator' || pathname === '/creator/'
                  ? 'bg-[#251318] text-[#ff0033] font-semibold shadow-sm border border-[#3b161f]'
                  : 'text-white/80 hover:text-white hover:bg-white/5'
              }`}>
                <div className={`p-1 rounded-lg ${pathname === '/creator' || pathname === '/creator/' ? 'bg-[#ff0033]/20 text-[#ff0033]' : 'text-white/70'}`}>
                  <LayoutDashboard className="w-4 h-4" />
                </div>
                <span className="text-xs font-semibold">Boshqaruv paneli</span>
              </div>
            </Link>
          </div>

          {/* Menu Groups */}
          {menuGroups.map((group, gIdx) => (
            <div key={gIdx} className="space-y-0.5">
              <div className="px-3 text-[10px] font-bold tracking-wider text-white/40 uppercase mb-1 mt-2">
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
                        : 'text-white/60 hover:text-white hover:bg-white/[0.06]'
                    }`}>
                      <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-[#ff0033]' : 'text-white/50'}`} />
                      <span className="text-xs font-medium tracking-tight">{item.name}</span>
                    </div>
                  </Link>
                )
              })}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-[#1a1c24] bg-[#0c0d12] flex-shrink-0 space-y-2">
          {/* Help Box */}
          <div className="px-3 py-3 rounded-xl bg-[#14161f] border border-[#1e212d] space-y-2">
            <div className="flex items-center gap-2 text-xs text-white/70">
              <HelpCircle className="w-3.5 h-3.5 text-[#ff0033]" />
              <span className="font-semibold">Yordam kerakmi?</span>
            </div>
            <p className="text-[10px] text-white/35 leading-relaxed">Biz sizga yordam beramiz</p>
            <Link href="#" className="flex items-center gap-1.5 text-[10px] font-semibold text-[#ff0033] hover:text-red-400 transition-colors">
              Yordam markazi <ExternalLink className="w-3 h-3" />
            </Link>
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
            <motion.div
              key="logout-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setShowLogoutModal(false)}
              className="fixed inset-0 z-[200] bg-black/75 backdrop-blur-md"
            />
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
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-px bg-gradient-to-r from-transparent via-[#ff0033]/60 to-transparent" />
                  <button
                    onClick={() => setShowLogoutModal(false)}
                    className="absolute top-4 right-4 w-7 h-7 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white/50 hover:text-white transition-all"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                  <div className="px-7 pt-8 pb-7">
                    <div className="flex justify-center mb-5">
                      <div className="relative">
                        <div className="absolute inset-0 rounded-full bg-[#ff0033]/20 blur-xl scale-150" />
                        <div className="relative w-16 h-16 rounded-2xl bg-[#1f0a0d] border border-[#3b161f] flex items-center justify-center">
                          <AlertTriangle className="w-7 h-7 text-[#ff0033]" />
                        </div>
                      </div>
                    </div>
                    <div className="text-center mb-7">
                      <h2 className="text-lg font-bold text-white mb-2 tracking-tight">Tizimdan chiqish</h2>
                      <p className="text-sm text-white/50 leading-relaxed">
                        Haqiqatan ham tizimdan chiqmoqchimisiz?<br />
                        Barcha sessiyalaringiz tugatiladi.
                      </p>
                    </div>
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
