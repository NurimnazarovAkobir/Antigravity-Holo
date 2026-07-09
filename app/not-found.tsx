'use client'

import React from 'react'
import Link from 'next/link'
import { AlertCircle, Home } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#090a0f] flex items-center justify-center p-4 text-white font-sans">
      <div className="max-w-md w-full text-center space-y-6 bg-[#11131b] p-8 rounded-3xl border border-[#1d202d] shadow-2xl">
        <div className="w-16 h-16 bg-red-500/10 border border-red-500/20 text-red-500 rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-red-500/10">
          <AlertCircle className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h1 className="text-6xl font-black text-red-500 tracking-tight">404</h1>
          <h2 className="text-2xl font-bold">Sahifa topilmadi</h2>
          <p className="text-white/50 text-sm leading-relaxed">
            Kechirasiz, siz qidirayotgan sahifa mavjud emas yoki sizda ushbu sahifaga kirish huquqi yo'q.
          </p>
        </div>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold text-sm transition-all shadow-lg shadow-red-600/30 active:scale-95"
          >
            <Home className="w-4 h-4" />
            Bosh sahifaga qaytish
          </Link>
        </div>
      </div>
    </div>
  )
}
