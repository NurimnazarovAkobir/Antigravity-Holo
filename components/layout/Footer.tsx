'use client'

import React from 'react'
import { Send, Phone, PlaySquare, Smartphone, Monitor, Youtube, Instagram, Music2 } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative pt-20 pb-8 px-6 bg-[#0a0d16] border-t border-[#e50914]/20 shadow-[0_-10px_40px_rgba(229,9,20,0.05)]">
      <div className="max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 mb-16">
          
          {/* Biz haqimizda */}
          <div className="lg:col-span-1">
            <h4 className="text-white font-bold mb-6">Biz haqimizda</h4>
            <ul className="space-y-4">
              <li><a href="#contact" className="text-sm text-white/50 hover:text-white transition-colors">Kontaktlar</a></li>
              <li><a href="#support" className="text-sm text-white/50 hover:text-white transition-colors">Qo'llab-quvvatlash</a></li>
              <li><a href="#pricing" className="text-sm text-white/50 hover:text-white transition-colors">Tariflar</a></li>
              <li><a href="#partners" className="text-sm text-white/50 hover:text-white transition-colors">Hamkorlar</a></li>
            </ul>
          </div>

          {/* Katalog */}
          <div className="lg:col-span-1">
            <h4 className="text-white font-bold mb-6">Katalog</h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-4">
              <a href="#live" className="text-sm text-white/50 hover:text-white transition-colors">TV</a>
              <a href="#live" className="text-sm text-white/50 hover:text-white transition-colors">Live</a>
              <a href="#movies" className="text-sm text-white/50 hover:text-white transition-colors">Filmlar</a>
              <a href="#anime" className="text-sm text-white/50 hover:text-white transition-colors">Anime</a>
              <a href="#series" className="text-sm text-white/50 hover:text-white transition-colors">Seriallar</a>
              <a href="#clips" className="text-sm text-white/50 hover:text-white transition-colors">UZ Video</a>
              <a href="#cartoons" className="text-sm text-white/50 hover:text-white transition-colors">Multfilmlar</a>
              <a href="https://itrack.uz" target="_blank" rel="noopener noreferrer" className="text-sm text-white/50 hover:text-white transition-colors">iTrack.uz</a>
            </div>
          </div>

          {/* Qo'llab-quvvatlash */}
          <div className="lg:col-span-1">
            <h4 className="text-white font-bold mb-6">Qo'llab-quvvatlash</h4>
            <div className="flex flex-col gap-3">
              <a href="https://t.me/holo_support" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-[#1e293b]/50 hover:bg-[#e50914]/20 hover:border-[#e50914]/50 transition-all rounded-xl px-4 py-3 border border-white/5 shadow-lg">
                <Send className="w-5 h-5 text-white" />
                <span className="text-sm font-medium">Chatga yozish</span>
              </a>
              <a href="tel:+998712024202" className="flex items-center gap-3 bg-[#1e293b]/50 hover:bg-[#e50914]/20 hover:border-[#e50914]/50 transition-all rounded-xl px-4 py-3 border border-white/5 shadow-lg">
                <Phone className="w-5 h-5 text-white" />
                <span className="text-sm font-medium">71-202-4-202</span>
              </a>
            </div>
          </div>

          {/* Ilovalar */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-bold mb-6">Ilovalar</h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <a href="https://apps.apple.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-black/80 backdrop-blur-md border border-white/10 hover:border-[#e50914]/60 hover:shadow-[0_0_15px_rgba(229,9,20,0.3)] transition-all rounded-xl px-3 py-2">
                <Smartphone className="w-6 h-6 text-white" />
                <div className="flex flex-col">
                  <span className="text-[9px] text-white/50 leading-tight">Download on the</span>
                  <span className="text-sm font-bold leading-tight text-white">App Store</span>
                </div>
              </a>
              <a href="https://play.google.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-black/80 backdrop-blur-md border border-white/10 hover:border-[#e50914]/60 hover:shadow-[0_0_15px_rgba(229,9,20,0.3)] transition-all rounded-xl px-3 py-2">
                <PlaySquare className="w-6 h-6 text-white" />
                <div className="flex flex-col">
                  <span className="text-[9px] text-white/50 leading-tight">GET IT ON</span>
                  <span className="text-sm font-bold leading-tight text-white">Google Play</span>
                </div>
              </a>
              <a href="https://galaxystore.samsung.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-black/80 backdrop-blur-md border border-white/10 hover:border-[#e50914]/60 hover:shadow-[0_0_15px_rgba(229,9,20,0.3)] transition-all rounded-xl px-3 py-2">
                <Smartphone className="w-6 h-6 text-white" />
                <div className="flex flex-col">
                  <span className="text-[9px] text-white/50 leading-tight">Available on</span>
                  <span className="text-sm font-bold leading-tight text-white">Galaxy Store</span>
                </div>
              </a>
              <a href="#smart-tv" className="flex items-center gap-3 bg-[#1e293b]/60 border border-white/10 hover:border-[#e50914]/60 hover:shadow-[0_0_15px_rgba(229,9,20,0.3)] transition-all rounded-xl px-3 py-2">
                <Monitor className="w-6 h-6 text-white" />
                <div className="flex flex-col">
                  <span className="text-[9px] text-white/50 leading-tight">Application for</span>
                  <span className="text-sm font-bold leading-tight text-white">Smart TV</span>
                </div>
              </a>
              <a href="https://appgallery.huawei.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 bg-black/80 border border-white/10 hover:border-[#e50914]/60 hover:shadow-[0_0_15px_rgba(229,9,20,0.3)] transition-all rounded-xl px-3 py-2">
                <Smartphone className="w-6 h-6 text-white" />
                <div className="flex flex-col">
                  <span className="text-[9px] text-white/50 leading-tight">Explore it on</span>
                  <span className="text-sm font-bold leading-tight text-white">App Gallery</span>
                </div>
              </a>
              <a href="#tb-application" className="flex items-center justify-center bg-gradient-to-r from-[#ff3b30] to-[#e50914] shadow-[0_4px_15px_rgba(229,9,20,0.5)] border border-transparent hover:scale-105 transition-transform rounded-xl px-3 py-2">
                <span className="text-white font-black text-xl italic tracking-tighter">TB</span>
                <span className="text-white text-[10px] font-bold ml-1 tracking-widest leading-none drop-shadow-md">APPLICATION</span>
              </a>
            </div>
          </div>

          {/* Ijtimoiy tarmoqlar */}
          <div className="lg:col-span-1">
            <h4 className="text-white font-bold mb-6">Ijtimoiy tarmoqlar</h4>
            <div className="grid grid-cols-2 gap-3">
              <a href="https://t.me/holo_uz" target="_blank" rel="noopener noreferrer" title="Telegram" className="w-12 h-12 rounded-xl bg-[#1e293b]/50 border border-white/5 flex items-center justify-center hover:bg-[#e50914]/20 hover:border-[#e50914]/50 hover:shadow-[0_0_15px_rgba(229,9,20,0.4)] transition-all group">
                <Send className="w-5 h-5 text-white/70 group-hover:text-white group-hover:scale-110 transition-all" />
              </a>
              <a href="https://instagram.com/holo_uz" target="_blank" rel="noopener noreferrer" title="Instagram" className="w-12 h-12 rounded-xl bg-[#1e293b]/50 border border-white/5 flex items-center justify-center hover:bg-[#e50914]/20 hover:border-[#e50914]/50 hover:shadow-[0_0_15px_rgba(229,9,20,0.4)] transition-all group">
                <Instagram className="w-5 h-5 text-white/70 group-hover:text-white group-hover:scale-110 transition-all" />
              </a>
              <a href="https://youtube.com/@holo_uz" target="_blank" rel="noopener noreferrer" title="YouTube" className="w-12 h-12 rounded-xl bg-[#1e293b]/50 border border-white/5 flex items-center justify-center hover:bg-[#e50914]/20 hover:border-[#e50914]/50 hover:shadow-[0_0_15px_rgba(229,9,20,0.4)] transition-all group">
                <Youtube className="w-5 h-5 text-white/70 group-hover:text-white group-hover:scale-110 transition-all" />
              </a>
              <a href="https://tiktok.com/@holo_uz" target="_blank" rel="noopener noreferrer" title="TikTok" className="w-12 h-12 rounded-xl bg-[#1e293b]/50 border border-white/5 flex items-center justify-center hover:bg-[#e50914]/20 hover:border-[#e50914]/50 hover:shadow-[0_0_15px_rgba(229,9,20,0.4)] transition-all group">
                <Music2 className="w-5 h-5 text-white/70 group-hover:text-white group-hover:scale-110 transition-all" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            © 2015 - 2026 Holo (LLC ALPHAZET TECHNOLOGIES). v1.52.1
          </p>
          <div className="flex items-center gap-6">
            <a href="#oferta" className="text-xs text-white/40 hover:text-white transition-colors">Ommaviy oferta</a>
            <a href="#privacy" className="text-xs text-white/40 hover:text-white transition-colors">Maxfiylik siyosati</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
