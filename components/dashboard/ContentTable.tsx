'use client'

import React from 'react'
import { MoreVertical, Edit2, Trash2, Eye } from 'lucide-react'

export interface ContentData {
  id: string | number
  title: string
  type: string
  views: number
  status: 'Published' | 'Draft' | 'Processing'
  date: string
}

interface ContentTableProps {
  data: ContentData[]
  onDelete?: (id: string | number) => void
}

export default function ContentTable({ data, onDelete }: ContentTableProps) {
  return (
    <div className="w-full bg-white/5 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-xl">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 bg-white/[0.02]">
              <th className="py-4 px-6 text-xs font-semibold text-white/50 uppercase tracking-wider">Sarlavha</th>
              <th className="py-4 px-6 text-xs font-semibold text-white/50 uppercase tracking-wider">Turi</th>
              <th className="py-4 px-6 text-xs font-semibold text-white/50 uppercase tracking-wider">Ko'rishlar</th>
              <th className="py-4 px-6 text-xs font-semibold text-white/50 uppercase tracking-wider">Holat</th>
              <th className="py-4 px-6 text-xs font-semibold text-white/50 uppercase tracking-wider">Sana</th>
              <th className="py-4 px-6 text-xs font-semibold text-white/50 uppercase tracking-wider text-right">Amallar</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item.id} className="border-b border-white/5 hover:bg-white/[0.03] transition-colors group">
                <td className="py-4 px-6">
                  <div className="font-semibold text-white">{item.title}</div>
                </td>
                <td className="py-4 px-6 text-sm text-white/70">{item.type}</td>
                <td className="py-4 px-6 text-sm text-white/70">{item.views.toLocaleString()}</td>
                <td className="py-4 px-6">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${
                    item.status === 'Published' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                    item.status === 'Draft' ? 'bg-white/10 text-white/70 border-white/20' :
                    'bg-amber-500/10 text-amber-400 border-amber-500/20'
                  }`}>
                    {item.status}
                  </span>
                </td>
                <td className="py-4 px-6 text-sm text-white/50">{item.date}</td>
                <td className="py-4 px-6 text-right">
                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-1.5 rounded-lg text-white/40 hover:text-white hover:bg-white/10 transition-colors">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 rounded-lg text-white/40 hover:text-blue-400 hover:bg-blue-400/10 transition-colors">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => onDelete?.(item.id)}
                      className="p-1.5 rounded-lg text-white/40 hover:text-red-400 hover:bg-red-400/10 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td colSpan={6} className="py-12 text-center text-white/40 text-sm">
                  Hech qanday kontent topilmadi
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
