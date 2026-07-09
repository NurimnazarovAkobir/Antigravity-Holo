import React from 'react'

export default function AdminUsersPage() {
  return (
    <div className="space-y-6 animate-fade-in-up">
      <div>
        <h2 className="text-2xl font-bold text-white mb-1">Foydalanuvchilar</h2>
        <p className="text-white/50 text-sm">Barcha foydalanuvchilar ro'yxati va ularni boshqarish.</p>
      </div>

      <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl">
        <p className="text-white/40 text-center py-12">Foydalanuvchilar jadvali tez orada qo'shiladi...</p>
      </div>
    </div>
  )
}
