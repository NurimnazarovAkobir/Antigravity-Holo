'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { LucideIcon } from 'lucide-react'

interface StatCardProps {
  title: string
  value: string | number
  trend: number
  icon: LucideIcon
  color?: 'red' | 'blue' | 'green' | 'purple'
}

const colorMap = {
  red: 'text-red-500 bg-red-500/10 shadow-red-500/20',
  blue: 'text-blue-500 bg-blue-500/10 shadow-blue-500/20',
  green: 'text-emerald-500 bg-emerald-500/10 shadow-emerald-500/20',
  purple: 'text-purple-500 bg-purple-500/10 shadow-purple-500/20',
}

export default function StatCard({ title, value, trend, icon: Icon, color = 'red' }: StatCardProps) {
  const isPositive = trend >= 0
  const colorClass = colorMap[color]

  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl relative overflow-hidden group"
    >
      {/* Background glow on hover */}
      <div className={`absolute top-0 right-0 w-32 h-32 blur-[80px] rounded-full opacity-0 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none ${colorClass.split(' ')[0]}`} />

      <div className="flex items-start justify-between relative z-10">
        <div>
          <p className="text-sm font-medium text-white/50 uppercase tracking-wider mb-2">{title}</p>
          <h3 className="text-3xl font-bold text-white">{value}</h3>
          
          <div className="mt-4 flex items-center gap-2">
            <span className={`text-xs font-bold px-2 py-1 rounded-md ${isPositive ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>
              {isPositive ? '+' : ''}{trend}%
            </span>
            <span className="text-xs text-white/40">o'tgan oydan</span>
          </div>
        </div>
        
        <div className={`p-3 rounded-xl shadow-lg ${colorClass}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </motion.div>
  )
}
