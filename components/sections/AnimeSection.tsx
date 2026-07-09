'use client'

import React from 'react'
import FilteredContentSection, { ContentItem } from './FilteredContentSection'
import { useLanguage } from '@/contexts/LanguageContext'

const animeData: ContentItem[] = [
  { 
    id: 1, 
    title: 'Demon Slayer', 
    rating: '8.7', 
    genre: 'Syonen',
    year: '2019', 
    image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=600&auto=format&fit=crop'
  },
  { 
    id: 2, 
    title: 'Attack on Titan', 
    rating: '9.0', 
    genre: 'Syonen',
    year: '2013', 
    image: 'https://images.unsplash.com/photo-1541562232579-512a21360020?q=80&w=600&auto=format&fit=crop' 
  },
  { 
    id: 3, 
    title: 'Jujutsu Kaisen', 
    rating: '8.5', 
    genre: 'Syonen',
    year: '2020', 
    image: 'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?q=80&w=600&auto=format&fit=crop' 
  },
  { 
    id: 4, 
    title: 'Death Note', 
    rating: '9.0', 
    genre: 'Triller',
    year: '2006', 
    image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=600&auto=format&fit=crop' 
  },
  { 
    id: 5, 
    title: 'Naruto', 
    rating: '8.3', 
    genre: 'Syonen',
    year: '2002', 
    image: 'https://images.unsplash.com/photo-1514539079130-25950c84af65?q=80&w=600&auto=format&fit=crop' 
  },
  { 
    id: 6, 
    title: 'One Piece', 
    rating: '8.9', 
    genre: 'Sarguzasht',
    year: '1999', 
    image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=600&auto=format&fit=crop' 
  },
  { 
    id: 7, 
    title: 'Fullmetal Alchemist', 
    rating: '9.1', 
    genre: 'Syonen',
    year: '2009', 
    image: 'https://images.unsplash.com/photo-1509281373149-e957c6296406?q=80&w=600&auto=format&fit=crop'
  },
  { 
    id: 8, 
    title: 'Hunter x Hunter', 
    rating: '9.0', 
    genre: 'Syonen',
    year: '2011', 
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=600&auto=format&fit=crop'
  },
  { 
    id: 9, 
    title: 'My Hero Academia', 
    rating: '8.4', 
    genre: 'Syonen',
    year: '2016', 
    image: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?q=80&w=600&auto=format&fit=crop'
  },
  { 
    id: 10, 
    title: 'Tokyo Ghoul', 
    rating: '7.8', 
    genre: 'Triller',
    year: '2014', 
    image: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=600&auto=format&fit=crop'
  }
]

export default function AnimeSection({ onWatch }: { onWatch: (movie: { title: string; isPremium: boolean }) => void }) {
  const { t } = useLanguage()

  return (
    <FilteredContentSection 
      id="anime"
      title="Anime"
      subtitle="Yapon animatsiya olamining eng yorqin va hayajonli durdonalari."
      breadcrumb="Bosh sahifa / Anime"
      items={animeData}
      onWatch={onWatch}
      headerBgImage="/images/anime_bg.png"
    />
  )
}
