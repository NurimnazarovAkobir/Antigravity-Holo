import React from 'react'

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6 animate-fade-in-up">
      <div>
        <h2 className="text-2xl font-bold text-white mb-1">Sozlamalar</h2>
        <p className="text-white/50 text-sm">Tizim sozlamalari bu yerda boshqariladi.</p>
      </div>

      <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl">
        <p className="text-white/40 text-center py-12">Sozlamalar sahifasi tez orada qo'shiladi...</p>
      </div>
    </div>
  )
}
