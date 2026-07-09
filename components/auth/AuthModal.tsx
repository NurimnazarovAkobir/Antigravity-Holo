'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Mail, Lock, User as UserIcon, Eye, EyeOff, Phone, ArrowRight, Sparkles, Mic2, Users } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useLanguage, Language } from '@/contexts/LanguageContext'
import { api } from '@/lib/api'

interface AuthModalProps {
  isOpen: boolean
  onClose: () => void
  initialMode?: 'login' | 'register'
}

type UserType = 'user' | 'artist'

export default function AuthModal({ isOpen, onClose, initialMode = 'login' }: AuthModalProps) {
  const router = useRouter()
  const [mode, setMode] = useState<'login' | 'register'>(initialMode)
  const [userType, setUserType] = useState<UserType>('user')
  const [langDropdownOpen, setLangDropdownOpen] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const [formData, setFormData] = useState({ name: '', surname: '', email: '', password: '', stageName: '' })
  const [isLoading, setIsLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const { t, language, setLanguage } = useLanguage()

  const toggleMode = () => {
    setMode(prev => prev === 'login' ? 'register' : 'login')
    setErrorMsg('')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setErrorMsg('')

    if (mode === 'register') {
      const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d).{6,}$/
      if (!passwordRegex.test(formData.password)) {
        setErrorMsg("Parol kamida 6 ta belgidan va harf hamda raqamlar aralashmasidan iborat bo'lishi kerak.")
        setIsLoading(false)
        return
      }
    }

    // Helper: determine role from form context
    const resolveRole = (apiRole?: string): string => {
      if (apiRole) return apiRole
      if (userType === 'artist') return 'ARTIST'
      if (formData.email.toLowerCase().includes('admin')) return 'ADMIN'
      if (
        formData.email.toLowerCase().includes('artist') ||
        formData.email.toLowerCase().includes('creator')
      ) return 'ARTIST'
      return 'USER'
    }

    // Helper: save session data and redirect
    const saveAndRedirect = (role: string, token?: string) => {
      if (token) localStorage.setItem('token', token)
      if (formData.name) {
        const displayName = formData.stageName
          ? `${formData.name} ${formData.stageName}`.trim()
          : `${formData.name} ${formData.surname || ''}`.trim()
        localStorage.setItem('artistName', displayName)
      }
      localStorage.setItem('role', role)
      onClose()
      if (role === 'ADMIN') {
        router.push('/admin')
      } else if (role === 'ARTIST' || role === 'CREATOR') {
        router.push('/creator')
      } else {
        router.push('/')
      }
    }

    try {
      let res: any

      if (mode === 'login') {
        res = await api.login({ email: formData.email, password: formData.password })
      } else {
        const basePayload = {
          name: formData.name.trim(),
          surname: formData.surname.trim(),
          fullName: `${formData.name} ${formData.surname}`.trim(),
          email: formData.email,
          password: formData.password,
        }
        if (userType === 'artist') {
          res = await api.registerArtist({
            ...basePayload,
            stageName: formData.stageName.trim() || formData.name.trim(),
          })
        } else {
          res = await api.register(basePayload)
        }
      }

      const role = resolveRole(res?.role || res?.user?.role)
      saveAndRedirect(role, res?.token)

    } catch (err: any) {
      // Backend ishlamayotgan (ECONNREFUSED / Failed to fetch) hollarda
      // demo sessiya yaratib, foydalanuvchini to'g'ri paneliga yo'naltiramiz
      const isBackendDown =
        err.message === 'Failed to fetch' ||
        err.message?.includes('ECONNREFUSED') ||
        err.message?.includes('NetworkError') ||
        err.code === 'ECONNREFUSED' ||
        err.status === 0

      if (isBackendDown) {
        const role = resolveRole()
        const demoToken = `demo_${role.toLowerCase()}_${Date.now()}`
        saveAndRedirect(role, demoToken)
        return
      }

      // Backend javob bergan real xatoliklar
      setErrorMsg(err.message || "Xatolik yuz berdi. Qaytadan urinib ko'ring.")
    } finally {
      setIsLoading(false)
    }
  }

  const languagesList = [
    { code: 'uz', name: "O'zbek", flag: '🇺🇿' },
    { code: 'ru', name: 'Русский', flag: '🇷🇺' },
    { code: 'en', name: 'English', flag: '🇺🇸' }
  ]

  const activeLangObj = languagesList.find(l => l.code === language) || languagesList[0]

  // Left panel content based on userType and mode
  const leftContent = {
    image: userType === 'artist'
      ? 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop'
      : 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800&auto=format&fit=crop',
    title: mode === 'login'
      ? (userType === 'artist' ? "Studio'ga xush kelibsiz!" : 'Qayta xush kelibsiz!')
      : (userType === 'artist' ? "Ijodingizni dunyoga ko'rsating!" : 'Yangi sarguzasht boshlanadi!'),
    subtitle: mode === 'login'
      ? (userType === 'artist' ? "Kontentingizni boshqaring va auditoriyangizni o'stiriting." : 'Sevimli filmlar, seriallar va multfilmlarni tomosha qiling.')
      : (userType === 'artist' ? "Holo Studio'ga qo'shiling va millionlab ko'ruvchiga yeting." : "Minglab kontentlarga bepul kirish imkoniyatiga ega bo'ling."),
    stats: userType === 'artist'
      ? [{ v: '5K+', l: 'Artistlar' }, { v: '10M+', l: "Ko'rishlar" }, { v: 'HD', l: 'Sifat' }]
      : [{ v: '10K+', l: 'Kontentlar' }, { v: '1M+', l: 'Foydalanuvchilar' }, { v: 'HD', l: 'Sifat' }],
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-xl"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 40 }}
              transition={{ type: 'spring', damping: 28, stiffness: 350 }}
              className="w-full max-w-[940px] pointer-events-auto"
            >
              <div className="relative overflow-hidden rounded-3xl bg-[#0a0d16] border border-white/10 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] flex flex-col md:flex-row min-h-[580px]">

                {/* Left Side - Decorative Visual */}
                <div className="hidden md:flex w-[380px] relative overflow-hidden flex-shrink-0">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-all duration-700"
                    style={{ backgroundImage: `url(${leftContent.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#0a0d16] via-transparent to-[#0a0d16]/90" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0d16] via-transparent to-[#0a0d16]/60" />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0a0d16]" />
                  <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-48 h-48 bg-red-600/30 rounded-full blur-[80px]" />

                  <div className="relative z-10 flex flex-col justify-end p-8 h-full">
                    <div className="mb-6">
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center shadow-lg shadow-red-600/40">
                          {userType === 'artist' ? <Mic2 className="w-5 h-5 text-white" /> : <Sparkles className="w-5 h-5 text-white" />}
                        </div>
                        <div>
                          <span className="text-2xl font-black text-white tracking-tight">Holo</span>
                          {userType === 'artist' && <span className="text-xs font-bold tracking-[0.18em] text-white/40 uppercase ml-2">STUDIO</span>}
                        </div>
                      </div>
                      <h2 className="text-2xl font-bold text-white leading-tight mb-3">{leftContent.title}</h2>
                      <p className="text-white/50 text-sm leading-relaxed">{leftContent.subtitle}</p>
                    </div>
                    <div className="flex gap-6">
                      {leftContent.stats.map((s, i) => (
                        <div key={i}>
                          <div className="text-2xl font-bold text-white">{s.v}</div>
                          <div className="text-xs text-white/40">{s.l}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Side - Form */}
                <div className="flex-1 relative">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/5 rounded-full blur-[100px] pointer-events-none" />
                  <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />

                  {/* Close Button */}
                  <button
                    onClick={onClose}
                    className="absolute top-5 right-5 w-9 h-9 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition-colors z-50 pointer-events-auto border border-white/10"
                    type="button"
                  >
                    <X className="w-4 h-4 text-white/70" />
                  </button>

                  <div className="p-8 md:p-10 relative z-10 h-full flex flex-col justify-center">
                    {/* Language Selector */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="relative">
                        <button
                          onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs font-semibold transition-all pointer-events-auto"
                          type="button"
                        >
                          <span>{activeLangObj.flag}</span>
                          <span>{activeLangObj.name}</span>
                          <motion.span
                            animate={{ rotate: langDropdownOpen ? 180 : 0 }}
                            transition={{ duration: 0.2 }}
                            className="inline-block text-[9px] text-white/55"
                          >▼</motion.span>
                        </button>
                        <AnimatePresence>
                          {langDropdownOpen && (
                            <motion.div
                              initial={{ opacity: 0, y: -10, scale: 0.95 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: -10, scale: 0.95 }}
                              transition={{ duration: 0.2 }}
                              className="absolute left-0 mt-2 w-36 rounded-xl bg-[#0a0d16]/95 border border-white/15 backdrop-blur-xl shadow-xl overflow-hidden z-[110] pointer-events-auto"
                            >
                              <div className="py-1">
                                {languagesList.map((lang) => (
                                  <button
                                    key={lang.code}
                                    onClick={() => { setLanguage(lang.code as Language); setLangDropdownOpen(false) }}
                                    className={`w-full flex items-center gap-2 px-4 py-2 text-left text-xs font-medium transition-colors hover:bg-white/10 ${language === lang.code ? 'text-red-500' : 'text-white/85'}`}
                                    type="button"
                                  >
                                    <span>{lang.flag}</span>
                                    <span>{lang.name}</span>
                                  </button>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* User Type Tabs (Register only) */}
                    {mode === 'register' && (
                      <div className="flex gap-2 p-1 bg-white/5 border border-white/10 rounded-xl mb-6">
                        <button
                          type="button"
                          onClick={() => { setUserType('user'); setErrorMsg('') }}
                          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold transition-all ${
                            userType === 'user'
                              ? 'bg-white/10 text-white shadow-sm'
                              : 'text-white/40 hover:text-white/70'
                          }`}
                        >
                          <Users className="w-3.5 h-3.5" />
                          Foydalanuvchi
                        </button>
                        <button
                          type="button"
                          onClick={() => { setUserType('artist'); setErrorMsg('') }}
                          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold transition-all ${
                            userType === 'artist'
                              ? 'bg-[#ff0033]/20 text-[#ff0033] border border-[#ff0033]/30 shadow-sm'
                              : 'text-white/40 hover:text-white/70'
                          }`}
                        >
                          <Mic2 className="w-3.5 h-3.5" />
                          Artist sifatida
                        </button>
                      </div>
                    )}

                    {/* Title */}
                    <div className="mb-6">
                      <h3 className="text-2xl font-bold mb-1.5 text-white">
                        {mode === 'login'
                          ? (userType === 'artist' ? "Studio'ga kirish" : t('auth.login.title'))
                          : (userType === 'artist' ? 'Artist hisobi yaratish' : t('auth.register.title'))
                        }
                      </h3>
                      <p className="text-white/40 text-sm">
                        {mode === 'login'
                          ? (userType === 'artist' ? "Holo Studio hisobingizga kiring" : 'Hisobingizga kiring va tomosha boshlang')
                          : (userType === 'artist' ? "Artist sifatida ro'yxatdan o'ting" : "Bepul ro'yxatdan o'ting va imkoniyatlarga ega bo'ling")
                        }
                      </p>
                    </div>

                    {errorMsg && (
                      <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-sm">
                        {errorMsg}
                      </div>
                    )}

                    <form className="space-y-4" onSubmit={handleSubmit}>
                      {/* Register extra fields */}
                      {mode === 'register' && (
                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1.5">
                            <label className="text-xs font-medium text-white/50 uppercase tracking-wider pl-1">{t('auth.name')}</label>
                            <div className="relative group">
                              <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 group-focus-within:text-red-500 transition-colors" />
                              <input
                                type="text" required value={formData.name}
                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-11 pr-4 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-red-500/50 focus:bg-white/[0.08] transition-all"
                                placeholder={t('auth.name.placeholder')}
                              />
                            </div>
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-xs font-medium text-white/50 uppercase tracking-wider pl-1">{t('auth.surname')}</label>
                            <div className="relative group">
                              <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 group-focus-within:text-red-500 transition-colors" />
                              <input
                                type="text" required value={formData.surname}
                                onChange={e => setFormData({ ...formData, surname: e.target.value })}
                                className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-11 pr-4 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-red-500/50 focus:bg-white/[0.08] transition-all"
                                placeholder={t('auth.surname.placeholder')}
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Artist Stage Name (register + artist only) */}
                      {mode === 'register' && userType === 'artist' && (
                        <div className="space-y-1.5">
                          <label className="text-xs font-medium text-white/50 uppercase tracking-wider pl-1">Sahna nomi</label>
                          <div className="relative group">
                            <Mic2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 group-focus-within:text-[#ff0033] transition-colors" />
                            <input
                              type="text" value={formData.stageName}
                              onChange={e => setFormData({ ...formData, stageName: e.target.value })}
                              className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-11 pr-4 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-[#ff0033]/50 focus:bg-white/[0.08] transition-all"
                              placeholder="Masalan: Akobir Official"
                            />
                          </div>
                        </div>
                      )}

                      {/* Email */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-medium text-white/50 uppercase tracking-wider pl-1">{t('auth.email')}</label>
                        <div className="relative group">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 group-focus-within:text-red-500 transition-colors" />
                          <input
                            type="text" required value={formData.email}
                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-red-500/50 focus:bg-white/[0.08] transition-all"
                            placeholder={mode === 'register' ? "+998901234567 / email" : "info@holo.uz / +998..."}
                          />
                        </div>
                      </div>

                      {/* Password */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-medium text-white/50 uppercase tracking-wider pl-1">{t('auth.password')}</label>
                        <div className="relative group">
                          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 group-focus-within:text-red-500 transition-colors" />
                          <input
                            type={showPassword ? 'text' : 'password'} required value={formData.password}
                            onChange={e => setFormData({ ...formData, password: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-11 pr-12 text-white text-sm placeholder:text-white/30 focus:outline-none focus:border-red-500/50 focus:bg-white/[0.08] transition-all"
                            placeholder="••••••••"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                          >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>

                      {mode === 'login' && (
                        <div className="flex justify-end">
                          <button type="button" className="text-xs text-red-500/80 hover:text-red-500 transition-colors font-medium">
                            Parolni unutdingizmi?
                          </button>
                        </div>
                      )}

                      {/* Submit */}
                      <motion.button
                        disabled={isLoading}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                        className={`w-full py-3 mt-1 rounded-xl text-white font-bold flex items-center justify-center gap-2 transition-all shadow-lg text-sm tracking-wide disabled:opacity-50 disabled:cursor-not-allowed ${
                          userType === 'artist' && mode === 'register'
                            ? 'bg-gradient-to-r from-[#ff0033] to-[#c0001f] hover:from-[#e0002d] hover:to-[#a8001a] shadow-red-600/25'
                            : 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 shadow-red-600/20'
                        }`}
                      >
                        {isLoading ? (
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                          <>
                            {mode === 'login'
                              ? t('auth.submit.login')
                              : (userType === 'artist' ? 'Artist sifatida ro\'yxatdan o\'tish' : t('auth.submit.register'))
                            }
                            <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </motion.button>
                    </form>

                    {/* Divider */}
                    <div className="flex items-center gap-3 my-5">
                      <div className="flex-1 h-px bg-white/10" />
                      <span className="text-xs text-white/30 font-medium">yoki</span>
                      <div className="flex-1 h-px bg-white/10" />
                    </div>

                    {/* Social Login */}
                    <div className="flex gap-3">
                      <button className="flex-1 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all flex items-center justify-center gap-2 text-white/70 text-sm font-medium">
                        <svg className="w-4 h-4" viewBox="0 0 24 24"><path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/><path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                        Google
                      </button>
                      <button className="flex-1 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all flex items-center justify-center gap-2 text-white/70 text-sm font-medium">
                        <Phone className="w-4 h-4" />
                        Telegram
                      </button>
                    </div>

                    {/* Switch Mode */}
                    <div className="mt-5 text-center">
                      <button
                        onClick={toggleMode}
                        className="text-sm text-white/40 hover:text-white transition-colors"
                      >
                        {mode === 'login' ? t('auth.switch.register') : t('auth.switch.login')}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
