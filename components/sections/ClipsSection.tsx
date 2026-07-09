'use client'

import React from 'react'
import FilteredContentSection, { ContentItem } from './FilteredContentSection'
import { useLanguage } from '@/contexts/LanguageContext'

const clipsData: ContentItem[] = [
  { 
    id: 1, 
    title: 'Blinding Lights', 
    rating: '9.8', 
    genre: 'Pop',
    year: '2019', 
    duration: '4:22',
    image: 'https://images.unsplash.com/photo-1493225457124-a1a2a5f56468?q=80&w=600&auto=format&fit=crop'
  },
  { 
    id: 2, 
    title: 'Shape of You', 
    rating: '9.5', 
    genre: 'Pop',
    year: '2017', 
    duration: '4:23',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=600&auto=format&fit=crop' 
  },
  { 
    id: 3, 
    title: 'Bohemian Rhapsody', 
    rating: '9.9', 
    genre: 'Rock',
    year: '1975', 
    duration: '5:55',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=600&auto=format&fit=crop' 
  },
  { 
    id: 4, 
    title: 'Billie Jean', 
    rating: '9.7', 
    genre: 'Pop',
    year: '1982', 
    duration: '4:55',
    image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=600&auto=format&fit=crop' 
  },
  { 
    id: 5, 
    title: 'Rolling in the Deep', 
    rating: '9.4', 
    genre: 'Pop',
    year: '2010', 
    duration: '3:53',
    image: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?q=80&w=600&auto=format&fit=crop' 
  },
  { 
    id: 6, 
    title: 'Uptown Funk', 
    rating: '9.3', 
    genre: 'Funk',
    year: '2014', 
    duration: '4:30',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=600&auto=format&fit=crop' 
  },
  { 
    id: 7, 
    title: 'Smells Like Teen Spirit', 
    rating: '9.6', 
    genre: 'Rock',
    year: '1991', 
    duration: '4:38',
    image: 'https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?q=80&w=600&auto=format&fit=crop'
  },
  { 
    id: 8, 
    title: 'Despacito', 
    rating: '8.9', 
    genre: 'Pop',
    year: '2017', 
    duration: '4:41',
    image: 'https://images.unsplash.com/photo-1470229722913-7c092bba85f1?q=80&w=600&auto=format&fit=crop'
  },
  { 
    id: 9, 
    title: 'Lose Yourself', 
    rating: '9.5', 
    genre: 'Rap',
    year: '2002', 
    duration: '5:20',
    image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=600&auto=format&fit=crop'
  },
  { 
    id: 10, 
    title: 'Thriller', 
    rating: '9.8', 
    genre: 'Pop',
    year: '1982', 
    duration: '13:42',
    image: 'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?q=80&w=600&auto=format&fit=crop'
  }
]

export default function ClipsSection({ onWatch }: { onWatch: (movie: { title: string; isPremium: boolean }) => void }) {
  const { t } = useLanguage()

  return (
    <FilteredContentSection 
      id="clips"
      title="Kliplar"
      subtitle="Eng mashhur musiqiy kliplar va chartlarni zabt etgan xit taronalar."
      breadcrumb="Bosh sahifa / Kliplar"
      items={clipsData}
      onWatch={onWatch}
      headerBgImage="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1600&auto=format&fit=crop"
    />
  )
}
