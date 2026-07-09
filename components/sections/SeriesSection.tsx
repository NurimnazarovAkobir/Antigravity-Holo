'use client'

import React from 'react'
import FilteredContentSection, { ContentItem } from './FilteredContentSection'
import { useLanguage } from '@/contexts/LanguageContext'

const seriesData: ContentItem[] = [
  { 
    id: 1, 
    title: 'Breaking Bad', 
    rating: '9.5', 
    genre: 'Kriminal',
    year: '2008', 
    duration: '5 Fasl',
    image: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=600&auto=format&fit=crop'
  },
  { 
    id: 2, 
    title: 'Game of Thrones', 
    rating: '9.2', 
    genre: 'Fantaziya',
    year: '2011', 
    duration: '8 Fasl',
    image: 'https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?q=80&w=600&auto=format&fit=crop' 
  },
  { 
    id: 3, 
    title: 'Stranger Things', 
    rating: '8.7', 
    genre: 'Fantastika',
    year: '2016', 
    duration: '4 Fasl',
    image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=600&auto=format&fit=crop' 
  },
  { 
    id: 4, 
    title: 'The Last of Us', 
    rating: '8.8', 
    genre: 'Drama',
    year: '2023', 
    duration: '1 Fasl',
    image: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=600&auto=format&fit=crop' 
  },
  { 
    id: 5, 
    title: 'The Witcher', 
    rating: '8.2', 
    genre: 'Sarguzasht',
    year: '2019', 
    duration: '3 Fasl',
    image: 'https://images.unsplash.com/photo-1514539079130-25950c84af65?q=80&w=600&auto=format&fit=crop' 
  },
  { 
    id: 6, 
    title: 'Vikings', 
    rating: '8.5', 
    genre: 'Tarixiy',
    year: '2013', 
    duration: '6 Fasl',
    image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=600&auto=format&fit=crop' 
  },
  { 
    id: 7, 
    title: 'Peaky Blinders', 
    rating: '8.8', 
    genre: 'Kriminal',
    year: '2013', 
    duration: '6 Fasl',
    image: 'https://images.unsplash.com/photo-1509281373149-e957c6296406?q=80&w=600&auto=format&fit=crop'
  },
  { 
    id: 8, 
    title: 'Black Mirror', 
    rating: '8.7', 
    genre: 'Fantastika',
    year: '2011', 
    duration: '6 Fasl',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=600&auto=format&fit=crop'
  },
  { 
    id: 9, 
    title: 'Money Heist', 
    rating: '8.3', 
    genre: 'Triller',
    year: '2017', 
    duration: '5 Fasl',
    image: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?q=80&w=600&auto=format&fit=crop'
  },
  { 
    id: 10, 
    title: 'Better Call Saul', 
    rating: '8.9', 
    genre: 'Drama',
    year: '2015', 
    duration: '6 Fasl',
    image: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=600&auto=format&fit=crop'
  },
  { 
    id: 11, 
    title: 'House of the Dragon', 
    rating: '8.5', 
    genre: 'Fantaziya',
    year: '2022', 
    duration: '2 Fasl',
    image: 'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?q=80&w=600&auto=format&fit=crop'
  },
  { 
    id: 12, 
    title: 'Wednesday', 
    rating: '8.3', 
    genre: 'Komediya',
    year: '2022', 
    duration: '1 Fasl',
    image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=600&auto=format&fit=crop'
  }
]

export default function SeriesSection({ onWatch }: { onWatch: (movie: { title: string; isPremium: boolean }) => void }) {
  const { t } = useLanguage()

  return (
    <FilteredContentSection 
      id="series"
      title="Seriallar"
      subtitle="Eng ommabop va reytingi baland seriallarni to'xtovsiz tomosha qiling."
      breadcrumb="Bosh sahifa / Seriallar"
      items={seriesData}
      onWatch={onWatch}
      headerBgImage="https://images.unsplash.com/photo-1574267432553-4b4628081c31?q=80&w=1600&auto=format&fit=crop"
    />
  )
}
