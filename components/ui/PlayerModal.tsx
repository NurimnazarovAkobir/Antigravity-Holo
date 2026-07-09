'use client'

import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Play, Pause, Volume2, VolumeX, Lock, ArrowRight } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

interface PlayerModalProps {
  isOpen: boolean
  onClose: () => void
  movieTitle: string
  isPremium: boolean
  onSubscribeClick: () => void
}

export default function PlayerModal({ isOpen, onClose, movieTitle, isPremium, onSubscribeClick }: PlayerModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(false)
  const [timeLeft, setTimeLeft] = useState(15) // 15 seconds demo timer
  const [trailerEnded, setTrailerEnded] = useState(false)
  const { t } = useLanguage()

  useEffect(() => {
    if (isOpen) {
      setTimeLeft(15)
      setTrailerEnded(false)
      setIsPlaying(true)
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen || !isPremium || trailerEnded) return

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          setTrailerEnded(true)
          setIsPlaying(false)
          if (videoRef.current) {
            videoRef.current.pause()
          }
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [isOpen, isPremium, trailerEnded])

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const handleToggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted
      setIsMuted(videoRef.current.muted)
    }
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
            className="fixed inset-0 z-[200] bg-void/90 backdrop-blur-md"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 z-[201] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="w-full max-w-4xl rounded-3xl overflow-hidden bg-black/90 border border-white/10 shadow-2xl relative aspect-[16/9]"
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 border border-white/10 hover:bg-white/10 flex items-center justify-center text-white z-50 transition-colors pointer-events-auto"
                type="button"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Video Player */}
              {!trailerEnded ? (
                <video
                  ref={videoRef}
                  src="https://assets.mixkit.co/videos/preview/mixkit-space-travel-in-a-futuristic-tunnel-31872-large.mp4"
                  className="w-full h-full object-cover"
                  autoPlay
                  playsInline
                  loop={!isPremium}
                  muted={isMuted}
                />
              ) : (
                <div 
                  className="w-full h-full bg-cover bg-center filter blur-md opacity-30" 
                  style={{ backgroundImage: `url('https://images.unsplash.com/photo-1542816417-0983c9c9ad53?q=80&w=2070')` }} 
                />
              )}

              {/* Gradient Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

              {/* Custom Player HUD controls (When video playing) */}
              {!trailerEnded && (
                <div className="absolute bottom-0 left-0 right-0 p-6 flex items-center justify-between z-30">
                  <div className="flex items-center gap-4 pointer-events-auto">
                    <button
                      onClick={handlePlayPause}
                      className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition-transform"
                      type="button"
                    >
                      {isPlaying ? <Pause className="w-5 h-5 fill-black" /> : <Play className="w-5 h-5 fill-black ml-0.5" />}
                    </button>
                    <button
                      onClick={handleToggleMute}
                      className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
                      type="button"
                    >
                      {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                    <div className="text-white text-sm font-semibold select-none">
                      {movieTitle} {isPremium && <span className="text-[#ffd700] text-xs ml-2 border border-[#ffd700]/30 px-1.5 py-0.5 rounded-full">Treller</span>}
                    </div>
                  </div>

                  {/* Timer for Premium trailer */}
                  {isPremium && (
                    <div className="px-4 py-2 rounded-xl bg-black/60 border border-[#ffd700]/30 backdrop-blur-md text-[#ffd700] font-bold text-xs select-none">
                      Treller yakuniga: {timeLeft}s
                    </div>
                  )}
                </div>
              )}

              {/* Premium Lock Overlay (When trailer ends) */}
              {isPremium && trailerEnded && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-black/85 backdrop-blur-xl p-8 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-[#ffd700]/10 border border-[#ffd700]/30 flex items-center justify-center text-[#ffd700] mb-6 animate-pulse">
                    <Lock className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-black text-white mb-2 uppercase tracking-wide">
                    Treller Yakunlandi!
                  </h3>
                  <p className="text-white/60 text-sm md:text-base max-w-md mb-8 leading-relaxed">
                    "{movieTitle}" filmini to'liq tomosha qilish hamda barcha premium kontentlardan foydalanish uchun obuna bo'lishingiz lozim.
                  </p>
                  <button
                    onClick={() => {
                      onSubscribeClick()
                      onClose()
                    }}
                    className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#ffd700] to-[#ffa500] hover:from-[#ffe875] hover:to-[#ffb732] text-black font-extrabold flex items-center gap-2 hover:scale-105 transition-all shadow-lg shadow-[#ffd700]/20 pointer-events-auto"
                    type="button"
                  >
                    Obuna bo'lish (Sotib olish)
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              )}
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
