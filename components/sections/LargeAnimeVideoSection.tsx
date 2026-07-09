'use client'

import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Volume2, VolumeX, Play, Star } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

export default function LargeAnimeVideoSection({ onWatch }: { onWatch: (movie: { title: string; isPremium: boolean }) => void }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isMuted, setIsMuted] = useState(true)
  const { t } = useLanguage()

  const handleToggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted
      setIsMuted(videoRef.current.muted)
    }
  }

  return (
    <section className="relative w-full py-20 px-6 overflow-hidden bg-void">
      <div className="max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl overflow-hidden aspect-[16/9] w-full border border-white/10 shadow-2xl"
        >
          {/* Loop Video */}
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover z-0"
            src="https://assets.mixkit.co/videos/preview/mixkit-anime-girl-with-a-katana-in-a-cyberpunk-city-40268-large.mp4"
            autoPlay
            loop
            muted
            playsInline
          />

          {/* Gradients Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-void via-void/50 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-transparent z-10" />
          <div className="absolute inset-0 bg-black/10 z-10" />

          {/* Content Overlay */}
          <div className="absolute inset-0 z-20 flex flex-col justify-end p-6 md:p-16 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f97316]/20 border border-[#f97316]/30 text-[#f97316] text-xs font-bold uppercase tracking-wider mb-4 w-fit">
              <Star className="w-3.5 h-3.5 fill-[#f97316]" /> Special Anime Highlight
            </span>
            
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight text-white mb-4">
              Cyberpunk Samurai: Dawn
            </h2>
            
            <p className="text-white/70 text-sm md:text-base mb-8 font-medium leading-relaxed">
              Neon ko'chalar, cheksiz janglar va kelajak umidi. Kelajak texnologiyasi va qadimiy qilichbozlik san'ati to'qnashuvi. Hozirgi kunda eng ommabop bo'lib borayotgan premium animatsiyani tomosha qiling.
            </p>

            <div className="flex items-center gap-4">
              <button 
                onClick={() => onWatch({ title: 'Cyberpunk Samurai: Dawn', isPremium: true })}
                className="px-8 py-4 rounded-xl font-bold bg-[#f97316] hover:bg-[#ea580c] text-white flex items-center gap-2 transition-all hover:scale-105 active:scale-95 shadow-lg shadow-[#f97316]/25 pointer-events-auto"
                type="button"
              >
                <Play className="w-5 h-5 fill-white" />
                {t('hero.watch')}
              </button>

              <button
                onClick={handleToggleMute}
                className="w-14 h-14 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md flex items-center justify-center text-white transition-all active:scale-95 border border-white/10"
                type="button"
              >
                {isMuted ? (
                  <VolumeX className="w-5 h-5 text-white/80" />
                ) : (
                  <Volume2 className="w-5 h-5 text-[#f97316]" />
                )}
              </button>
            </div>
          </div>

          {/* Sound Notification Badge */}
          <div className="absolute top-6 right-6 z-20">
            <button
              onClick={handleToggleMute}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-white text-xs font-semibold hover:bg-black/80 transition-colors"
              type="button"
            >
              {isMuted ? (
                <>
                  <VolumeX className="w-3.5 h-3.5" />
                  <span>Ovozni yoqish</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-[#f97316]" />
                  <span>Ovoz yoniq</span>
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
