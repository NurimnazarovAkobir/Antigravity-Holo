'use client'

import React, { useEffect, useState } from 'react'
import { notFound } from 'next/navigation'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [isAuthorized, setIsAuthorized] = useState<boolean | null>(null)

  useEffect(() => {
    const role = localStorage.getItem('role')
    if (role === 'ADMIN') {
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
        <div className="w-8 h-8 border-2 border-red-500/30 border-t-red-500 rounded-full animate-spin" />
      </div>
    )
  }

  return <>{children}</>
}
