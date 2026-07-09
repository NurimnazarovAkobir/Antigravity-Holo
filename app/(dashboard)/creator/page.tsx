'use client'

import React, { useState } from 'react'
import {
  Video,
  CheckCircle2,
  Clock3,
  XCircle,
  Upload,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  FileEdit,
  FolderOpen,
  BarChart2,
  Bell,
  ShieldAlert,
  FileText,
  Subtitles,
} from 'lucide-react'

// ─── MOCK DATA ─────────────────────────────────────────────────────────────────

const STATS = [
  {
    label: "Jami videolar",
    value: "58",
    sub: "Barcha vaqt",
    icon: Video,
    iconBg: "bg-[#1a1535]",
    iconColor: "text-[#8b5cf6]",
  },
  {
    label: "Tasdiqlangan",
    value: "43",
    sub: "74.1%",
    icon: CheckCircle2,
    iconBg: "bg-[#0f2820]",
    iconColor: "text-[#22c55e]",
    subColor: "text-[#22c55e]",
  },
  {
    label: "Moderatsiyada",
    value: "7",
    sub: "12.1%",
    icon: Clock3,
    iconBg: "bg-[#1e1a0e]",
    iconColor: "text-[#f59e0b]",
    subColor: "text-[#f59e0b]",
  },
  {
    label: "Rad etilgan",
    value: "8",
    sub: "13.8%",
    icon: XCircle,
    iconBg: "bg-[#1f0a0d]",
    iconColor: "text-[#ff0033]",
    subColor: "text-[#ff0033]",
  },
  {
    label: "Oxirgi yuklangan",
    value: "2 kun oldin",
    sub: '"So\'nggi qo\'shiq"',
    icon: Upload,
    iconBg: "bg-[#0e1a2a]",
    iconColor: "text-[#3b82f6]",
  },
]

const VIDEOS = [
  {
    id: "HLO-058",
    title: "So'nggi qo'shiq",
    category: "Drama",
    status: "Published",
    lang: "UZ",
    quality: "4K",
    duration: "03:24",
    date: "16 May 2024",
    thumb: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=120&auto=format&fit=crop",
  },
  {
    id: "HLO-057",
    title: "Hayot yo'llari",
    category: "Drama",
    status: "Review",
    lang: "UZ",
    quality: "1080p",
    duration: "02:58",
    date: "15 May 2024",
    thumb: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=120&auto=format&fit=crop",
  },
  {
    id: "HLO-056",
    title: "Taqdir",
    category: "Komediya",
    status: "Draft",
    lang: "UZ",
    quality: "1080p",
    duration: "04:12",
    date: "14 May 2024",
    thumb: "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=120&auto=format&fit=crop",
  },
  {
    id: "HLO-055",
    title: "O'z orzularim",
    category: "Musiqa",
    status: "Rejected",
    lang: "UZ",
    quality: "720p",
    duration: "03:05",
    date: "13 May 2024",
    thumb: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=120&auto=format&fit=crop",
  },
  {
    id: "HLO-054",
    title: "Yelg'iz yo'lovchi",
    category: "Drama",
    status: "Published",
    lang: "UZ",
    quality: "4K",
    duration: "02:41",
    date: "12 May 2024",
    thumb: "https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=120&auto=format&fit=crop",
  },
]

const ACTIVITY = [
  {
    icon: Upload,
    color: "text-[#3b82f6]",
    bg: "bg-[#0e1a2a]",
    title: 'Video yuklandi',
    desc: '"So\'nggi qo\'shiq" video muvaffaqiyatli yuklandi',
    time: "16 May 2024, 14:25",
  },
  {
    icon: FileEdit,
    color: "text-[#8b5cf6]",
    bg: "bg-[#1a1535]",
    title: 'Metadata yangilandi',
    desc: '"Hayot yo\'llari" videosi metadata si yangilandi',
    time: "15 May 2024, 11:10",
  },
  {
    icon: ShieldAlert,
    color: "text-[#f59e0b]",
    bg: "bg-[#1e1a0e]",
    title: 'Moderatsiyaga yuborildi',
    desc: '"Taqdir" videosi moderatsiyaga yuborildi',
    time: "14 May 2024, 09:45",
  },
]

const NOTIFICATIONS = [
  {
    icon: CheckCircle2,
    color: "text-[#22c55e]",
    text: '"So\'nggi qo\'shiq" video tasdiqlandi',
    time: "5 soat oldin",
  },
  {
    icon: Clock3,
    color: "text-[#f59e0b]",
    text: '"Hayot yo\'llari" videosi moderatsiyada',
    time: "5 soat oldin",
  },
  {
    icon: XCircle,
    color: "text-[#ff0033]",
    text: '"O\'z orzularim" video rad etildi',
    time: "1 kun oldin",
  },
]

const TIPS = [
  {
    icon: ShieldAlert,
    iconBg: "bg-[#1e1a0e]",
    iconColor: "text-[#f59e0b]",
    title: "Sifat talablariga rioya qiling",
    desc: "Videolar 1080p yoki undan yuqori sifatda bo'lishi kerak.",
  },
  {
    icon: FileText,
    iconBg: "bg-[#0e1a2a]",
    iconColor: "text-[#3b82f6]",
    title: "Metadata to'liq bo'lsin",
    desc: "To'liq va aniq ma'lumotlar tezroq tasdiqlashga yordam beradi.",
  },
  {
    icon: Subtitles,
    iconBg: "bg-[#1a1535]",
    iconColor: "text-[#8b5cf6]",
    title: "Subtitle qo'shishni unutmang",
    desc: "Kamida UZ yoki EN tilidagi subtitle qo'shing.",
  },
]

// ─── STATUS BADGE ─────────────────────────────────────────────────────────────
function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    Published: "bg-[#0f2820] text-[#22c55e] border border-[#16472d]",
    Review: "bg-[#1e1a0e] text-[#f59e0b] border border-[#3d3010]",
    Draft: "bg-[#14161f] text-white/50 border border-[#1e212d]",
    Rejected: "bg-[#1f0a0d] text-[#ff0033] border border-[#3b161f]",
  }
  const label: Record<string, string> = {
    Published: "Published",
    Review: "Review",
    Draft: "Draft",
    Rejected: "Rejected",
  }
  return (
    <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold tracking-wide ${map[status] || ''}`}>
      {label[status] || status}
    </span>
  )
}

// ─── DONUT CHART ─────────────────────────────────────────────────────────────
function DonutChart() {
  const segments = [
    { pct: 74.1, color: "#22c55e", label: "Tasdiqlangan", count: 43 },
    { pct: 12.1, color: "#f59e0b", label: "Moderatsiyada", count: 7 },
    { pct: 10.3, color: "#8b5cf6", label: "Draft", count: 6 },
    { pct: 13.8, color: "#ff0033", label: "Rad etilgan", count: 8 },
  ]
  const r = 38
  const circ = 2 * Math.PI * r
  let offset = 0

  return (
    <div className="flex items-center gap-5">
      <div className="relative flex-shrink-0">
        <svg viewBox="0 0 100 100" className="w-[120px] h-[120px] -rotate-90">
          {segments.map((s, i) => {
            const dash = (s.pct / 100) * circ
            const el = (
              <circle
                key={i}
                cx="50" cy="50" r={r}
                fill="none"
                stroke={s.color}
                strokeWidth="14"
                strokeDasharray={`${dash} ${circ}`}
                strokeDashoffset={-offset}
              />
            )
            offset += dash
            return el
          })}
        </svg>
      </div>
      <div className="space-y-2.5 flex-1">
        {segments.map((s, i) => (
          <div key={i} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: s.color }} />
              <span className="text-white/70">{s.label}</span>
            </div>
            <span className="font-bold text-white">{s.count} ta ({s.pct}%)</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── TABS ─────────────────────────────────────────────────────────────────────
const TABS = ["Barchasi", "Tasdiqlangan", "Moderatsiyada", "Draft", "Rad etilgan"]

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────
export default function ArtistDashboardPage() {
  const [activeTab, setActiveTab] = useState("Barchasi")
  const [page, setPage] = useState(1)

  const filteredVideos = activeTab === "Barchasi"
    ? VIDEOS
    : VIDEOS.filter(v => {
        if (activeTab === "Tasdiqlangan") return v.status === "Published"
        if (activeTab === "Moderatsiyada") return v.status === "Review"
        if (activeTab === "Draft") return v.status === "Draft"
        if (activeTab === "Rad etilgan") return v.status === "Rejected"
        return true
      })

  return (
    <div className="space-y-5 pb-8 text-white font-sans">

      {/* ─── ROW 1: STAT CARDS ─── */}
      <div className="grid grid-cols-5 gap-3">
        {STATS.map((s, i) => {
          const Icon = s.icon
          return (
            <div key={i} className="bg-[#11131b] border border-[#1d202d] rounded-2xl p-4 flex items-center gap-3 hover:border-[#2a2e40] transition-colors">
              <div className={`w-10 h-10 rounded-xl ${s.iconBg} flex items-center justify-center flex-shrink-0`}>
                <Icon className={`w-5 h-5 ${s.iconColor}`} />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] text-white/45 font-medium truncate">{s.label}</div>
                <div className="text-base font-bold text-white tracking-tight leading-tight mt-0.5 truncate">{s.value}</div>
                {s.sub && <div className={`text-[10px] font-medium mt-0.5 ${s.subColor || 'text-white/35'} truncate`}>{s.sub}</div>}
              </div>
            </div>
          )
        })}
      </div>

      {/* ─── ROW 2: TABLE + RIGHT PANEL ─── */}
      <div className="grid grid-cols-12 gap-4">

        {/* ── Video Table (8 cols) ── */}
        <div className="col-span-8 bg-[#11131b] border border-[#1d202d] rounded-2xl overflow-hidden flex flex-col">
          {/* Table Header */}
          <div className="px-5 pt-5 pb-0">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold text-white">So'nggi videolar</h2>
              <button className="text-xs text-[#ff0033] font-semibold hover:text-red-400 transition-colors">
                Barchasini ko'rish
              </button>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 border-b border-[#1d202d] -mx-5 px-5">
              {TABS.map(tab => (
                <button
                  key={tab}
                  onClick={() => { setActiveTab(tab); setPage(1) }}
                  className={`pb-2.5 px-1 text-xs font-semibold transition-colors border-b-2 -mb-px ${
                    activeTab === tab
                      ? 'text-[#ff0033] border-[#ff0033]'
                      : 'text-white/40 border-transparent hover:text-white/70'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Table */}
          <div className="flex-1 overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[#1d202d] text-white/40 uppercase tracking-wider text-[10px]">
                  <th className="px-5 py-3 text-left font-semibold">Video</th>
                  <th className="px-3 py-3 text-left font-semibold">Kategoriya</th>
                  <th className="px-3 py-3 text-left font-semibold">Holati</th>
                  <th className="px-3 py-3 text-left font-semibold">Til</th>
                  <th className="px-3 py-3 text-left font-semibold">Sifat</th>
                  <th className="px-3 py-3 text-left font-semibold">Davomiyligi</th>
                  <th className="px-3 py-3 text-left font-semibold">Yaratilgan sana</th>
                  <th className="px-3 py-3" />
                </tr>
              </thead>
              <tbody>
                {filteredVideos.map((v, i) => (
                  <tr key={i} className="border-b border-[#1d202d]/60 hover:bg-white/[0.02] transition-colors">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-8 rounded-lg overflow-hidden flex-shrink-0 border border-white/10">
                          <img src={v.thumb} alt={v.title} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <div className="font-semibold text-white text-xs">{v.title}</div>
                          <div className="text-[10px] text-white/35 mt-0.5">ID: #{v.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3 text-white/60">{v.category}</td>
                    <td className="px-3 py-3"><StatusBadge status={v.status} /></td>
                    <td className="px-3 py-3 text-white/60">{v.lang}</td>
                    <td className="px-3 py-3 text-white/60">{v.quality}</td>
                    <td className="px-3 py-3 text-white/60">{v.duration}</td>
                    <td className="px-3 py-3 text-white/45">{v.date}</td>
                    <td className="px-3 py-3">
                      <button className="p-1.5 rounded-lg text-white/30 hover:text-white hover:bg-white/5 transition-colors">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-5 py-3 border-t border-[#1d202d] flex items-center justify-between text-xs text-white/40">
            <span>1–{filteredVideos.length} / 58 natija</span>
            <div className="flex items-center gap-1">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} className="p-1.5 rounded-lg hover:bg-white/5 transition-colors disabled:opacity-30">
                <ChevronLeft className="w-4 h-4" />
              </button>
              {[1, 2, 3, '...', 12].map((p, i) => (
                <button
                  key={i}
                  onClick={() => typeof p === 'number' && setPage(p)}
                  className={`w-7 h-7 rounded-lg text-xs font-semibold transition-colors ${
                    page === p
                      ? 'bg-[#ff0033] text-white'
                      : 'hover:bg-white/5 text-white/40'
                  }`}
                >
                  {p}
                </button>
              ))}
              <button onClick={() => setPage(p => p + 1)} className="p-1.5 rounded-lg hover:bg-white/5 transition-colors">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* ── Right Column (4 cols) ── */}
        <div className="col-span-4 flex flex-col gap-4">

          {/* Tezkor amallar */}
          <div className="bg-[#11131b] border border-[#1d202d] rounded-2xl p-4">
            <h3 className="text-sm font-bold text-white mb-3">Tezkor amallar</h3>
            <div className="grid grid-cols-2 gap-2.5">
              {[
                { icon: Upload, label: "Video yuklash", sub: "Yangi video qo'shing", iconBg: "bg-[#0e1a2a]", iconColor: "text-[#3b82f6]" },
                { icon: FileEdit, label: "Draft yaratish", sub: "Yangi draft boshlang", iconBg: "bg-[#1a1535]", iconColor: "text-[#8b5cf6]" },
                { icon: FolderOpen, label: "Fayllar boshqaruvi", sub: "Barcha fayllaringiz", iconBg: "bg-[#0f2820]", iconColor: "text-[#22c55e]" },
                { icon: BarChart2, label: "Hisobotlar", sub: "Excel / PDF yuklab oling", iconBg: "bg-[#1f0a0d]", iconColor: "text-[#ff0033]" },
              ].map((a, i) => {
                const Icon = a.icon
                return (
                  <button key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-[#151722] border border-[#202433] hover:bg-[#1a1d2a] hover:border-[#2a2e40] transition-all text-left group">
                    <div className={`w-8 h-8 rounded-lg ${a.iconBg} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                      <Icon className={`w-4 h-4 ${a.iconColor}`} />
                    </div>
                    <div>
                      <div className="text-[11px] font-bold text-white leading-tight">{a.label}</div>
                      <div className="text-[9px] text-white/35 mt-0.5 leading-tight">{a.sub}</div>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Bildirishnomalar */}
          <div className="bg-[#11131b] border border-[#1d202d] rounded-2xl p-4 flex-1">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-white">Bildirishnomalar</h3>
              <button className="text-[10px] text-[#ff0033] font-semibold hover:text-red-400 transition-colors">Barchasi</button>
            </div>
            <div className="space-y-3">
              {NOTIFICATIONS.map((n, i) => {
                const Icon = n.icon
                return (
                  <div key={i} className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/[0.02] transition-colors">
                    <Icon className={`w-4 h-4 mt-0.5 flex-shrink-0 ${n.color}`} />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs text-white/80 leading-snug">{n.text}</div>
                      <div className="text-[10px] text-white/30 mt-0.5">{n.time}</div>
                    </div>
                    <button className="text-white/20 hover:text-white/50 transition-colors">
                      <MoreHorizontal className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )
              })}
            </div>
            <button className="w-full mt-3 text-center text-[11px] text-[#ff0033] font-semibold hover:text-red-400 transition-colors">
              Barcha bildirishnomalar →
            </button>
          </div>
        </div>
      </div>

      {/* ─── ROW 3: KONTENT HOLATI + FAOLIYAT + FOYDALI ─── */}
      <div className="grid grid-cols-12 gap-4">

        {/* Kontent holati (4 cols) */}
        <div className="col-span-4 bg-[#11131b] border border-[#1d202d] rounded-2xl p-5">
          <h3 className="text-sm font-bold text-white mb-4">Kontent holati</h3>
          <DonutChart />
        </div>

        {/* So'nggi faoliyat (4 cols) */}
        <div className="col-span-4 bg-[#11131b] border border-[#1d202d] rounded-2xl p-5">
          <h3 className="text-sm font-bold text-white mb-4">So'nggi faoliyat</h3>
          <div className="space-y-4">
            {ACTIVITY.map((a, i) => {
              const Icon = a.icon
              return (
                <div key={i} className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-xl ${a.bg} flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-4 h-4 ${a.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-semibold text-white">{a.title}</div>
                    <div className="text-[10px] text-white/40 mt-0.5 leading-snug">{a.desc}</div>
                    <div className="text-[10px] text-white/25 mt-1">{a.time}</div>
                  </div>
                </div>
              )
            })}
          </div>
          <button className="w-full mt-4 text-center text-[11px] text-[#ff0033] font-semibold hover:text-red-400 transition-colors">
            Barcha faoliyat →
          </button>
        </div>

        {/* Foydali ma'lumotlar (4 cols) */}
        <div className="col-span-4 bg-[#11131b] border border-[#1d202d] rounded-2xl p-5">
          <h3 className="text-sm font-bold text-white mb-4">Foydali ma'lumotlar</h3>
          <div className="space-y-3.5">
            {TIPS.map((tip, i) => {
              const Icon = tip.icon
              return (
                <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-[#151722] border border-[#202433]">
                  <div className={`w-8 h-8 rounded-lg ${tip.iconBg} flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-4 h-4 ${tip.iconColor}`} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold text-white leading-tight">{tip.title}</div>
                    <div className="text-[10px] text-white/40 mt-0.5 leading-relaxed">{tip.desc}</div>
                  </div>
                </div>
              )
            })}
          </div>
          <button className="w-full mt-4 text-center text-[11px] text-[#ff0033] font-semibold hover:text-red-400 transition-colors">
            Batafsil ko'rish →
          </button>
        </div>
      </div>
    </div>
  )
}
