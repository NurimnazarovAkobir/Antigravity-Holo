'use client'

import React, { useState, useEffect } from 'react'
import ContentTable, { ContentData } from '@/components/dashboard/ContentTable'
import { Plus } from 'lucide-react'
import { api } from '@/lib/api'

export default function AdminContentPage() {
  const [data, setData] = useState<ContentData[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Fetch from real API if available, else use mock
    api.getPublicMovies()
      .then(movies => {
        if (movies && movies.length > 0) {
          const mapped: ContentData[] = movies.map((m, i) => ({
            id: m.id as number,
            title: m.title,
            type: m.genre || 'Film',
            views: Math.floor(Math.random() * 50000) + 1000,
            status: i % 4 === 0 ? 'Draft' : 'Published',
            date: '2026-06-12'
          }))
          setData(mapped)
        } else {
          loadMock()
        }
      })
      .catch(() => loadMock())
      .finally(() => setIsLoading(false))
  }, [])

  const loadMock = () => {
    setData([
      { id: 1, title: 'Inception', type: 'Film', views: 1250320, status: 'Published', date: '2026-06-10' },
      { id: 2, title: 'Stranger Things', type: 'Serial', views: 980124, status: 'Published', date: '2026-06-11' },
      { id: 3, title: 'Yangi Klip 2026', type: 'Klip', views: 450, status: 'Processing', date: '2026-06-12' },
      { id: 4, title: 'Kinomexanik', type: 'Film', views: 0, status: 'Draft', date: '2026-06-12' },
    ])
  }

  const handleDelete = async (id: string | number) => {
    try {
      await api.deleteAdminMovie(id)
      setData(prev => prev.filter(item => item.id !== id))
    } catch (err) {
      console.error('Delete failed, removing locally for demo', err)
      setData(prev => prev.filter(item => item.id !== id))
    }
  }

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">Kontentlarni Boshqarish</h2>
          <p className="text-white/50 text-sm">Barcha filmlar, seriallar va kliplarni shu yerdan boshqarasiz.</p>
        </div>
        
        <button className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-xl font-medium transition-colors shadow-lg shadow-red-600/20">
          <Plus className="w-4 h-4" />
          Yangi Qo'shish
        </button>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <div className="w-8 h-8 border-2 border-red-500/30 border-t-red-500 rounded-full animate-spin"></div>
        </div>
      ) : (
        <ContentTable data={data} onDelete={handleDelete} />
      )}
    </div>
  )
}
