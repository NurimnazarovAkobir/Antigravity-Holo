'use client'

import React, { createContext, useContext, useState, ReactNode } from 'react'

export type Language = 'uz' | 'ru' | 'en'

type Translations = {
  [key in Language]: {
    [key: string]: string
  }
}

const translations: Translations = {
  uz: {
    // Navbar
    'nav.home': 'Bosh sahifa',
    'nav.tv': 'TV',
    'nav.movies': 'Filmlar',
    'nav.series': 'Seriallar',
    'nav.cartoons': 'Multfilmlar',
    'nav.anime': 'Anime',
    'nav.live': 'Live',
    'nav.pricing': 'Tariflar',
    'nav.clips': 'Kliplar',
    'nav.search': 'Qidirish...',
    // Filters
    'filter.genre': 'Janr',
    'filter.country': 'Mamlakat',
    'filter.rating': 'Reyting bo\'yicha sara...',
    'filter.year': 'Yil',
    'filter.audio': 'Audiotrek',
    'filter.subtitle': 'Subtitr',
    'filter.free': 'Bepul',
    'filter.uzbek': 'O\'zbek tilida',
    'filter.clear': 'Filtrlarni tozalash',
    // Hero
    'hero.watch': 'Ko\'rish',
    'hero.share': 'Ulashish',
    // Pricing
    'pricing.lite': 'Lite',
    'pricing.tvChannels': 'TV kanallar',
    'pricing.moviesAndSeries': 'filmlar va seriallar',
    'pricing.cartoons': 'multfilmlar',
    'pricing.devices': 'Qurilmalar',
    'pricing.includes': 'O\'z ichiga oladi:',
    'pricing.buy': 'so\'mdan sotib oling',
    'pricing.additional': 'Qo\'shimcha obunalar',
    // Featured & Trending sections
    'featured.label': 'Eng Kutilayotganlar',
    'featured.title1': 'Tez kunda ekranlarda',
    'featured.title2': 'Katta premyeralar',
    'trending.label': 'Eng Trenddagilar',
    'trending.title1': 'Trenddagilar',
    'trending.title2': 'Kino va Shoular',
    'trending.drag': 'Slayd qilish uchun torting',
    // Auth
    'auth.login.title': 'Tizimga kirish',
    'auth.register.title': 'Ro\'yxatdan o\'tish',
    'auth.name': 'Ism',
    'auth.name.placeholder': 'Ismingiz',
    'auth.surname': 'Familiya',
    'auth.surname.placeholder': 'Familiyangiz',
    'auth.email': 'Elektron pochta yoki telefon',
    'auth.password': 'Parol',
    'auth.submit.login': 'Kirish',
    'auth.submit.register': 'Ro\'yxatdan o\'tish',
    'auth.switch.register': 'Akkauntingiz yo\'qmi? Ro\'yxatdan o\'ting',
    'auth.switch.login': 'Akkauntingiz bormi? Kirish',
  },
  ru: {
    // Navbar
    'nav.home': 'Главная',
    'nav.tv': 'ТВ',
    'nav.movies': 'Фильмы',
    'nav.series': 'Сериалы',
    'nav.cartoons': 'Мультфильмы',
    'nav.anime': 'Аниме',
    'nav.live': 'Лайв',
    'nav.pricing': 'Тарифы',
    'nav.clips': 'Клипы',
    'nav.search': 'Поиск...',
    // Filters
    'filter.genre': 'Жанр',
    'filter.country': 'Страна',
    'filter.rating': 'По рейтингу...',
    'filter.year': 'Год',
    'filter.audio': 'Аудиодорожка',
    'filter.subtitle': 'Субтитры',
    'filter.free': 'Бесплатно',
    'filter.uzbek': 'На узбекском',
    'filter.clear': 'Очистить фильтры',
    // Hero
    'hero.watch': 'Смотреть',
    'hero.share': 'Поделиться',
    // Pricing
    'pricing.lite': 'Лайт',
    'pricing.tvChannels': 'ТВ каналов',
    'pricing.moviesAndSeries': 'фильмов и сериалов',
    'pricing.cartoons': 'мультфильмов',
    'pricing.devices': 'Устройств',
    'pricing.includes': 'Включает в себя:',
    'pricing.buy': 'сум за месяц',
    'pricing.additional': 'Дополнительные подписки',
    // Featured & Trending sections
    'featured.label': 'Самые Ожидаемые',
    'featured.title1': 'Скоро на экранах',
    'featured.title2': 'Большие премьеры',
    'trending.label': 'В Тренде',
    'trending.title1': 'В тренде',
    'trending.title2': 'Фильмы и шоу',
    'trending.drag': 'Перетащите для прокрутки',
    // Auth
    'auth.login.title': 'Вход',
    'auth.register.title': 'Регистрация',
    'auth.name': 'Имя',
    'auth.name.placeholder': 'Ваше имя',
    'auth.surname': 'Фамилия',
    'auth.surname.placeholder': 'Ваша фамилия',
    'auth.email': 'Email или телефон',
    'auth.password': 'Пароль',
    'auth.submit.login': 'Войти',
    'auth.submit.register': 'Зарегистрироваться',
    'auth.switch.register': 'Нет аккаунта? Регистрация',
    'auth.switch.login': 'Есть аккаунт? Войти',
  },
  en: {
    // Navbar
    'nav.home': 'Home',
    'nav.tv': 'TV',
    'nav.movies': 'Movies',
    'nav.series': 'Series',
    'nav.cartoons': 'Cartoons',
    'nav.anime': 'Anime',
    'nav.live': 'Live',
    'nav.pricing': 'Pricing',
    'nav.clips': 'Clips',
    'nav.search': 'Search...',
    // Filters
    'filter.genre': 'Genre',
    'filter.country': 'Country',
    'filter.rating': 'By rating...',
    'filter.year': 'Year',
    'filter.audio': 'Audio',
    'filter.subtitle': 'Subtitle',
    'filter.free': 'Free',
    'filter.uzbek': 'In Uzbek',
    'filter.clear': 'Clear filters',
    // Hero
    'hero.watch': 'Watch',
    'hero.share': 'Share',
    // Pricing
    'pricing.lite': 'Lite',
    'pricing.tvChannels': 'TV channels',
    'pricing.moviesAndSeries': 'movies & series',
    'pricing.cartoons': 'cartoons',
    'pricing.devices': 'Devices',
    'pricing.includes': 'Includes:',
    'pricing.buy': 'UZS / month',
    'pricing.additional': 'Additional subscriptions',
    // Featured & Trending sections
    'featured.label': 'Most Anticipated',
    'featured.title1': 'Coming Soon to Screens',
    'featured.title2': 'Grand Premieres',
    'trending.label': 'Trending Now',
    'trending.title1': 'Trending',
    'trending.title2': 'Movies & Shows',
    'trending.drag': 'Drag to scroll',
    // Auth
    'auth.login.title': 'Sign In',
    'auth.register.title': 'Register',
    'auth.name': 'First Name',
    'auth.name.placeholder': 'First Name',
    'auth.surname': 'Last Name',
    'auth.surname.placeholder': 'Last Name',
    'auth.email': 'Email or phone',
    'auth.password': 'Password',
    'auth.submit.login': 'Sign In',
    'auth.submit.register': 'Register',
    'auth.switch.register': 'No account? Register',
    'auth.switch.login': 'Have an account? Sign In',
  }
}

interface LanguageContextProps {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('uz')

  const t = (key: string): string => {
    return translations[language][key] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
