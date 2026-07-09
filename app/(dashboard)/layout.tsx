'use client'

import React from 'react'
import Sidebar from '@/components/dashboard/Sidebar'
import Topbar from '@/components/dashboard/Topbar'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-[#090a0f] text-white font-sans overflow-x-hidden">
      {/* Sidebar */}
      <Sidebar role="admin" />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-screen min-w-0">
        <Topbar role="admin" />
        <main className="flex-1 p-6 overflow-y-auto bg-[#090a0f]">
          {children}
        </main>
      </div>
    </div>
  )
}
