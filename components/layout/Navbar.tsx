'use client'

import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Menu, X, Bell, LogIn, ChevronDown, Globe } from 'lucide-react'
import { useLanguage, Language } from '@/contexts/LanguageContext'
import AuthModal from '@/components/auth/AuthModal'

const LANGS: { code: Language; label: string; flag: string }[] = [
  { code: 'uz', label: "O'zbek", flag: '🇺🇿' },
  { code: 'ru', label: 'Русский', flag: '🇷🇺' },
  { code: 'en', label: 'English', flag: '🇺🇸' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [currentHash, setCurrentHash] = useState('#')
  const [langOpen, setLangOpen] = useState(false)
  const langRef = useRef<HTMLDivElement>(null)
  const { t, language, setLanguage } = useLanguage()

  const navLinks = [
    { label: t('nav.home'),     href: '#'         },
    { label: t('nav.tv'),       href: '#live'     },
    { label: t('nav.movies'),   href: '#movies'   },
    { label: t('nav.series'),   href: '#series'   },
    { label: t('nav.cartoons'), href: '#cartoons' },
    { label: t('nav.anime'),    href: '#anime'    },
    { label: t('nav.clips'),    href: '#clips'    },
    { label: t('nav.pricing'),  href: '#pricing'  },
  ]

  // Scroll detection
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Hash sync
  useEffect(() => {
    const sync = () => setCurrentHash(window.location.hash || '#')
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  // Close lang dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const activeLang = LANGS.find(l => l.code === language) ?? LANGS[0]

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'py-3 bg-void/90 backdrop-blur-xl border-b border-white/5'
            : 'py-6 bg-gradient-to-b from-black/80 to-transparent'
        }`}
      >
        <div className="max-w-[1600px] mx-auto px-6 flex items-center justify-between">
          {/* Logo + Nav Links */}
          <div className="flex items-center gap-8 lg:gap-12">
            {/* Logo — "Holo" in green */}
            <a href="#" className="flex items-center gap-1 group select-none">
              <span className="text-2xl font-black italic tracking-tighter text-[#e50914] group-hover:text-[#ff334b] transition-colors duration-300">
                Holo
              </span>
            </a>

            {/* Desktop Nav */}
            <div className="hidden xl:flex items-center gap-6">
              {navLinks.map((link) => {
                const isActive =
                  (link.href === '#' && (currentHash === '#' || currentHash === '')) ||
                  currentHash === link.href
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    className={`text-sm font-medium transition-colors duration-300 relative py-1 ${
                      isActive ? 'text-[#e50914]' : 'text-white/70 hover:text-white'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.div
                        layoutId="navUnderline"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#e50914] rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                )
              })}
            </div>
          </div>

          {/* Right actions */}
          <div className="hidden xl:flex items-center gap-3">
            {/* Search */}
            <AnimatePresence>
              {searchOpen && (
                <motion.div
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 220, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <input
                    type="text"
                    placeholder={t('nav.search')}
                    className="w-full px-4 py-2 bg-white/10 border border-white/10 rounded-full text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/30"
                    autoFocus
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="w-10 h-10 rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-colors"
              type="button"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            <button className="w-10 h-10 rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-colors" type="button">
              <Bell className="w-[18px] h-[18px]" />
            </button>

            {/* Language dropdown */}
            <div className="relative" ref={langRef}>
              <button
                onClick={() => setLangOpen(prev => !prev)}
                className="flex items-center gap-1.5 h-10 px-3 rounded-full border border-white/10 hover:border-white/25 hover:bg-white/8 text-white text-xs font-semibold transition-all duration-300"
                type="button"
              >
                <Globe className="w-3.5 h-3.5 text-white/70" />
                <span className="uppercase tracking-wide">{activeLang.code}</span>
                <motion.span
                  animate={{ rotate: langOpen ? 180 : 0 }}
                  transition={{ duration: 0.25, ease: 'easeInOut' }}
                >
                  <ChevronDown className="w-3.5 h-3.5 text-white/50" />
                </motion.span>
              </button>

              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.95 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute right-0 top-12 w-40 rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
                    style={{ background: 'rgba(4, 8, 22, 0.97)', backdropFilter: 'blur(24px)' }}
                  >
                    {LANGS.map((lang, i) => (
                      <motion.button
                        key={lang.code}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05, duration: 0.2 }}
                        onClick={() => { setLanguage(lang.code); setLangOpen(false) }}
                        className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors hover:bg-white/8 ${
                          language === lang.code ? 'text-[#e50914]' : 'text-white/75'
                        }`}
                        type="button"
                      >
                        <span className="text-base">{lang.flag}</span>
                        <span>{lang.label}</span>
                        {language === lang.code && (
                          <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#e50914]" />
                        )}
                      </motion.button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Login */}
            <button
              onClick={() => setAuthModalOpen(true)}
              className="flex items-center gap-2 h-10 px-5 rounded-full text-white bg-[#e50914] hover:bg-[#ff334b] transition-all duration-300 text-sm font-semibold ml-1 shadow-lg shadow-[#e50914]/25"
              type="button"
            >
              <LogIn className="w-4 h-4" />
              {t('auth.login.title')}
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="xl:hidden w-10 h-10 rounded-full flex items-center justify-center text-white/60 hover:text-white transition-colors"
            type="button"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-void/98 backdrop-blur-2xl pt-24 px-6 flex flex-col gap-5"
          >
            {navLinks.map((link) => {
              const isActive =
                (link.href === '#' && (currentHash === '#' || currentHash === '')) ||
                currentHash === link.href
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`text-2xl font-bold transition-colors ${isActive ? 'text-[#e50914]' : 'text-white/80 hover:text-white'}`}
                >
                  {link.label}
                </a>
              )
            })}
            <div className="flex gap-3 mt-6 flex-wrap">
              <button
                onClick={() => { setMenuOpen(false); setAuthModalOpen(true) }}
                className="px-6 py-2.5 rounded-full bg-[#e50914] text-white text-sm font-bold shadow-lg shadow-[#e50914]/25"
                type="button"
              >
                {t('auth.login.title')}
              </button>
              {LANGS.map(lang => (
                <button
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  className={`px-4 py-2.5 rounded-full border text-sm font-bold transition-colors ${
                    language === lang.code
                      ? 'border-[#e50914]/40 text-[#e50914] bg-[#e50914]/10'
                      : 'border-white/15 text-white/50'
                  }`}
                  type="button"
                >
                  {lang.flag} {lang.code.toUpperCase()}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} initialMode="login" />
    </>
  )
}
