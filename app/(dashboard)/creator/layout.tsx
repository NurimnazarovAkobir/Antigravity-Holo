'use client'

import React, { useEffect, useState } from 'react'
import { notFound } from 'next/navigation'
import ArtistSidebar from '@/components/dashboard/ArtistSidebar'
import ArtistTopbar from '@/components/dashboard/ArtistTopbar'

export default function CreatorLayout({ children }: { children: React.ReactNode }) {
  const [isAuthorized, setIsAuthorized] = useState<boolean | null>(null)

  useEffect(() => {
    const role = localStorage.getItem('role')
    if (role === 'ARTIST' || role === 'CREATOR' || role === 'ADMIN') {
      setIsAuthorized(true)
    } else {
      setIsAuthorized(false)
    }
  }, [])

  if (isAuthorized === false) {
    notFound()
  }

  if (isAuthorized === null) {
    return (
      <div className="min-h-screen bg-[#090a0f] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-red-500/30 border-t-red-500 rounded-full animate-spin" />
          <span className="text-white/30 text-xs">Yuklanmoqda...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-[#090a0f] text-white font-sans overflow-x-hidden">
      <ArtistSidebar />
      <div className="flex-1 flex flex-col min-h-screen min-w-0">
        <ArtistTopbar />
        <main className="flex-1 p-6 overflow-y-auto bg-[#090a0f]">
          {children}
        </main>
      </div>
    </div>
  )
}
