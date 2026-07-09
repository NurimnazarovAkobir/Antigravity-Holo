'use client'

import React, { useState } from 'react'
import ContentTable, { ContentData } from '@/components/dashboard/ContentTable'
import { Plus, Video } from 'lucide-react'

export default function CreatorContentPage() {
  const [data, setData] = useState<ContentData[]>([
    { id: 101, title: 'Yangi Klip 2026', type: 'Klip', views: 450, status: 'Processing', date: '2026-06-12' },
    { id: 102, title: 'Jonli ijro - Konsert', type: 'Video', views: 12500, status: 'Published', date: '2026-05-20' },
    { id: 103, title: 'Vlog #5 - Syomka jarayoni', type: 'Vlog', views: 8900, status: 'Published', date: '2026-05-15' },
  ])

  const handleDelete = (id: string | number) => {
    setData(prev => prev.filter(item => item.id !== id))
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">Mening Videolarim</h2>
          <p className="text-white/50 text-sm">O'zingiz yuklagan barcha videolarni shu yerdan boshqarasiz.</p>
        </div>
        
        <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-600 to-orange-500 hover:from-red-500 hover:to-orange-400 text-white rounded-xl font-medium transition-all shadow-lg shadow-red-600/20">
          <Video className="w-4 h-4" />
          Video Yuklash
        </button>
      </div>

      <ContentTable data={data} onDelete={handleDelete} />
    </div>
  )
}
