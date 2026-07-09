'use client'

import React from 'react'
import FilteredContentSection, { ContentItem } from './FilteredContentSection'
import { useLanguage } from '@/contexts/LanguageContext'

const cartoonsData: ContentItem[] = [
  { 
    id: 1, 
    title: 'Spider-Man', 
    rating: '8.7', 
    genre: 'Animatsiya',
    year: '2023', 
    image: 'https://images.unsplash.com/photo-1608889825103-eb5ed706fc64?q=80&w=600&auto=format&fit=crop'
  },
  { 
    id: 2, 
    title: 'Toy Story', 
    rating: '8.3', 
    genre: 'Sarguzasht',
    year: '1995', 
    image: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=600&auto=format&fit=crop' 
  },
  { 
    id: 3, 
    title: 'Up', 
    rating: '8.3', 
    genre: 'Sarguzasht',
    year: '2009', 
    image: 'https://images.unsplash.com/photo-1436831135709-48bdc150cce5?q=80&w=600&auto=format&fit=crop' 
  },
  { 
    id: 4, 
    title: 'The Lion King', 
    rating: '8.5', 
    genre: 'Sarguzasht',
    year: '1994', 
    image: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=600&auto=format&fit=crop' 
  },
  { 
    id: 5, 
    title: 'Finding Nemo', 
    rating: '8.1', 
    genre: 'Sarguzasht',
    year: '2003', 
    image: 'https://images.unsplash.com/photo-1534067783941-51c9c23ecefd?q=80&w=600&auto=format&fit=crop' 
  },
  { 
    id: 6, 
    title: 'WALL-E', 
    rating: '8.4', 
    genre: 'Fantastika',
    year: '2008', 
    image: 'https://images.unsplash.com/photo-1589254065878-42c9da997008?q=80&w=600&auto=format&fit=crop' 
  },
  { 
    id: 7, 
    title: 'Shrek', 
    rating: '7.9', 
    genre: 'Komediya',
    year: '2001', 
    image: 'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?q=80&w=600&auto=format&fit=crop'
  },
  { 
    id: 8, 
    title: 'Monsters, Inc.', 
    rating: '8.1', 
    genre: 'Komediya',
    year: '2001', 
    image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=600&auto=format&fit=crop'
  },
  { 
    id: 9, 
    title: 'Inside Out', 
    rating: '8.1', 
    genre: 'Oila',
    year: '2015', 
    image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=600&auto=format&fit=crop'
  },
  { 
    id: 10, 
    title: 'Coco', 
    rating: '8.4', 
    genre: 'Sarguzasht',
    year: '2017', 
    image: 'https://images.unsplash.com/photo-1514539079130-25950c84af65?q=80&w=600&auto=format&fit=crop'
  }
]

export default function CartoonsSection({ onWatch }: { onWatch: (movie: { title: string; isPremium: boolean }) => void }) {
  const { t } = useLanguage()

  return (
    <FilteredContentSection 
      id="cartoons"
      title="Multfilmlar"
      subtitle="Bolalar va butun oila a'zolari uchun eng qiziqarli multfilmlar olami."
      breadcrumb="Bosh sahifa / Multfilmlar"
      items={cartoonsData}
      onWatch={onWatch}
      headerBgImage="/images/cartoons_bg.png"
    />
  )
}
