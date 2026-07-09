'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Tv, ShieldAlert, Download, Monitor, Users, ChevronDown, HelpCircle, Lock } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

interface FAQItem {
  question: string
  answer: string
}

const faqsUz: FAQItem[] = [
  {
    question: 'Holo obunasini qanday bekor qilish mumkin?',
    answer: 'Obunani istalgan vaqtda shaxsiy kabinetingiz orqali bekor qilishingiz mumkin. Bekor qilingandan so\'ng ham to\'langan muddat oxirigacha xizmatdan foydalanish faol bo\'lib qoladi.'
  },
  {
    question: 'Qaysi qurilmalarda tomosha qilish mumkin?',
    answer: 'Holo ilovasi barcha Smart TV, Android/iOS telefon va planshetlari, shuningdek veb-brauzerlar orqali kompyuterlarda ishlaydi.'
  },
  {
    question: 'Obunani to\'lash usullari qanaqa?',
    answer: 'Uzcard, Humo, Visa hamda Mastercard xalqaro to\'lov tizimlari orqali to\'lash imkoniyati mavjud. Shuningdek Click va Payme ilovalari integratsiyalangan.'
  },
  {
    question: 'Premium obuna afzalliklari nimada?',
    answer: 'Premium obuna sizga 4K Ultra HD gacha bo\'lgan sifatda, hech qanday reklamalarsiz, 4 tagacha qurilmada bir vaqtning o\'zida tomosha qilish imkonini beradi.'
  }
]

const faqsRu: FAQItem[] = [
  {
    question: 'Как отменить подписку Holo?',
    answer: 'Вы можете отменить подписку в любое время в личном кабинете. Доступ к просмотру сохранится до конца оплаченного периода.'
  },
  {
    question: 'На каких устройствах можно смотреть?',
    answer: 'Приложение Holo работает на Smart TV, смартфонах и планшетах Android/iOS, а также на ПК через веб-браузер.'
  },
  {
    question: 'Каковы способы оплаты?',
    answer: 'Поддерживаются Uzcard, Humo, Visa и Mastercard. Также доступны переводы через Click и Payme.'
  },
  {
    question: 'В чем преимущества премиум-подписки?',
    answer: 'Премиум дает доступ к качеству 4K Ultra HD, полному отсутствию рекламы и просмотру на 4 устройствах одновременно.'
  }
]

const faqsEn: FAQItem[] = [
  {
    question: 'How do I cancel my Holo subscription?',
    answer: 'You can cancel your subscription at any time in your profile settings. Access remains active until the end of the current billing cycle.'
  },
  {
    question: 'What devices are supported?',
    answer: 'Holo is supported on all Smart TVs, Android/iOS devices, tablets, and desktops via web browsers.'
  },
  {
    question: 'What are the payment methods?',
    answer: 'We accept Uzcard, Humo, Visa, and Mastercard cards. Local apps like Click and Payme are also fully supported.'
  },
  {
    question: 'What are the benefits of Premium?',
    answer: 'Premium unlocks up to 4K Ultra HD quality, removes all advertisements, and allows streaming on up to 4 devices concurrently.'
  }
]

function FAQAccordion({ item }: { item: FAQItem }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border-b border-white/10 py-4">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between text-left font-bold text-sm md:text-base text-white/80 hover:text-white transition-colors"
        type="button"
      >
        <span>{item.question}</span>
        <motion.div
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-5 h-5 text-white/40" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="pt-3 text-xs md:text-sm text-white/60 leading-relaxed">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function PricingSection() {
  const { language, t } = useLanguage()
  const [billingCycle, setBillingCycle] = useState<'oy' | 'yil'>('oy')

  const faqs = language === 'uz' ? faqsUz : language === 'ru' ? faqsRu : faqsEn

  const getPrice = (basePrice: number) => {
    if (billingCycle === 'yil') {
      const annualPrice = basePrice * 12 * 0.8 // 20% discount
      return Math.round(annualPrice / 12).toLocaleString()
    }
    return basePrice.toLocaleString()
  }

  return (
    <section id="pricing" className="relative py-12 px-6 md:px-12 min-h-screen max-w-[1400px] mx-auto">
      {/* Header & Toggle */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 select-none">
        <div>
          <div className="text-xs md:text-sm font-semibold text-white/50 flex items-center gap-2 mb-3">
            <a href="#" className="hover:text-white transition-colors">Bosh sahifa</a>
            <span>/</span>
            <span className="text-white">Tariflar</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">Tariflar</h2>
        </div>

        {/* Oy / Yil Switcher */}
        <div className="flex items-center gap-3 self-start md:self-auto">
          <div className="bg-[#141414] border border-white/10 rounded-full p-1 flex">
            <button
              onClick={() => setBillingCycle('oy')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                billingCycle === 'oy' 
                  ? 'bg-[#e50914] text-white' 
                  : 'text-white/50 hover:text-white'
              }`}
              type="button"
            >
              Oy
            </button>
            <button
              onClick={() => setBillingCycle('yil')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
                billingCycle === 'yil' 
                  ? 'bg-[#e50914] text-white' 
                  : 'text-white/50 hover:text-white'
              }`}
              type="button"
            >
              Yil
              <span className="text-[9px] bg-white text-[#e50914] px-1 rounded-full font-black">-20%</span>
            </button>
          </div>
        </div>
      </div>

      {/* Grid of Plans */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        
        {/* Plan 1: Mobil */}
        <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 flex flex-col justify-between hover:border-white/10 transition-colors shadow-md relative">
          <div>
            <h3 className="text-lg font-bold text-white/50 mb-2">Mobil</h3>
            <div className="mb-6">
              <span className="text-3xl font-black text-white">{getPrice(19000)}</span>
              <span className="text-xs text-white/40 ml-1">so'm / oy</span>
            </div>
            <ul className="space-y-3.5 mb-8 text-xs md:text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#e50914] shrink-0 mt-0.5" />
                <span>1 ta qurilmada</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#e50914] shrink-0 mt-0.5" />
                <span>SD sifat</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#e50914] shrink-0 mt-0.5" />
                <span>Reklamalar bilan</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#e50914] shrink-0 mt-0.5" />
                <span>Offline yuklab olish</span>
              </li>
            </ul>
          </div>
          <button className="w-full py-2.5 rounded-xl border border-white/10 text-white bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all text-xs font-bold" type="button">
            Tanlash
          </button>
        </div>

        {/* Plan 2: Standart (ENG OMMABOP) */}
        <div className="bg-[#141414] border border-[#e50914] rounded-2xl p-6 flex flex-col justify-between hover:border-[#ff334b] transition-colors shadow-xl shadow-[#e50914]/5 relative">
          <div className="absolute top-[-12px] left-1/2 -translate-x-1/2 bg-[#e50914] text-white text-[9px] font-extrabold uppercase px-3 py-1 rounded-full tracking-wider shadow">
            Eng ommabop
          </div>
          <div>
            <h3 className="text-lg font-bold text-white mb-2 mt-1">Standart</h3>
            <div className="mb-6">
              <span className="text-3xl font-black text-white">{getPrice(39000)}</span>
              <span className="text-xs text-white/40 ml-1">so'm / oy</span>
            </div>
            <ul className="space-y-3.5 mb-8 text-xs md:text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#e50914] shrink-0 mt-0.5" />
                <span>2 ta qurilmada</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#e50914] shrink-0 mt-0.5" />
                <span>Full HD sifat</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#e50914] shrink-0 mt-0.5" />
                <span>Reklamasiz</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#e50914] shrink-0 mt-0.5" />
                <span>Offline yuklab olish</span>
              </li>
            </ul>
          </div>
          <button className="w-full py-2.5 rounded-xl bg-[#e50914] hover:bg-[#ff334b] text-white transition-all text-xs font-bold shadow-lg shadow-[#e50914]/25" type="button">
            Tanlash
          </button>
        </div>

        {/* Plan 3: Premium */}
        <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 flex flex-col justify-between hover:border-white/10 transition-colors shadow-md relative">
          <div>
            <h3 className="text-lg font-bold text-white/50 mb-2">Premium</h3>
            <div className="mb-6">
              <span className="text-3xl font-black text-white">{getPrice(59000)}</span>
              <span className="text-xs text-white/40 ml-1">so'm / oy</span>
            </div>
            <ul className="space-y-3.5 mb-8 text-xs md:text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#e50914] shrink-0 mt-0.5" />
                <span>4 ta qurilmada</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#e50914] shrink-0 mt-0.5" />
                <span>4K Ultra HD sifat</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#e50914] shrink-0 mt-0.5" />
                <span>Reklamasiz</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#e50914] shrink-0 mt-0.5" />
                <span>Offline yuklab olish</span>
              </li>
            </ul>
          </div>
          <button className="w-full py-2.5 rounded-xl border border-white/10 text-white bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all text-xs font-bold" type="button">
            Tanlash
          </button>
        </div>

        {/* Plan 4: Oilaviy */}
        <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 flex flex-col justify-between hover:border-white/10 transition-colors shadow-md relative">
          <div>
            <h3 className="text-lg font-bold text-white/50 mb-2">Oilaviy</h3>
            <div className="mb-6">
              <span className="text-3xl font-black text-white">{getPrice(89000)}</span>
              <span className="text-xs text-white/40 ml-1">so'm / oy</span>
            </div>
            <ul className="space-y-3.5 mb-8 text-xs md:text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#e50914] shrink-0 mt-0.5" />
                <span>6 ta qurilmada</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#e50914] shrink-0 mt-0.5" />
                <span>4K Ultra HD sifat</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#e50914] shrink-0 mt-0.5" />
                <span>Reklamasiz</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#e50914] shrink-0 mt-0.5" />
                <span>Offline yuklab olish</span>
              </li>
            </ul>
          </div>
          <button className="w-full py-2.5 rounded-xl border border-white/10 text-white bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all text-xs font-bold" type="button">
            Tanlash
          </button>
        </div>

      </div>

      {/* Feature Icons Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 mb-20 border-t border-b border-white/5 py-10 select-none">
        <div className="flex flex-col items-center text-center gap-2">
          <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-[#e50914] mb-2 border border-white/5">
            <Monitor className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-sm text-white">4K UHD Sifat</h4>
          <p className="text-white/40 text-[10px] sm:text-xs">Maksimal tiniq tasvir</p>
        </div>

        <div className="flex flex-col items-center text-center gap-2">
          <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-[#e50914] mb-2 border border-white/5">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-sm text-white">Reklamasiz</h4>
          <p className="text-white/40 text-[10px] sm:text-xs">Cheklovsiz tomosha</p>
        </div>

        <div className="flex flex-col items-center text-center gap-2">
          <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-[#e50914] mb-2 border border-white/5">
            <Download className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-sm text-white">Offline yuklash</h4>
          <p className="text-white/40 text-[10px] sm:text-xs">Tarmoqsiz ko'rish</p>
        </div>

        <div className="flex flex-col items-center text-center gap-2">
          <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-[#e50914] mb-2 border border-white/5">
            <Tv className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-sm text-white">Ko'p qurilmada</h4>
          <p className="text-white/40 text-[10px] sm:text-xs">Istagan ekranda</p>
        </div>

        <div className="flex flex-col items-center text-center gap-2">
          <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-[#e50914] mb-2 border border-white/5">
            <Users className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-sm text-white">Bolalar rejimi</h4>
          <p className="text-white/40 text-[10px] sm:text-xs">Xavfsiz kontent filtri</p>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-3xl mx-auto mb-12">
        <h3 className="text-xl md:text-2xl font-bold tracking-tight text-white mb-6 select-none">
          Ko'p so'raladigan savollar
        </h3>
        <div className="flex flex-col">
          {faqs.map((faq, idx) => (
            <FAQAccordion key={idx} item={faq} />
          ))}
        </div>
      </div>
    </section>
  )
}
