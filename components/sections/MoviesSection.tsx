'use client'

import React, { useState, useEffect } from 'react'
import FilteredContentSection, { ContentItem } from './FilteredContentSection'
import { useLanguage } from '@/contexts/LanguageContext'
import { api } from '@/lib/api'

const moviesData: ContentItem[] = [
  { 
    id: 1, 
    title: 'Kinomexanik', 
    rating: '8.4', 
    genre: 'Drama',
    year: '2023', 
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=600&auto=format&fit=crop'
  },
  { 
    id: 2, 
    title: 'Level Up', 
    rating: '8.2', 
    genre: 'Fantastika',
    year: '2023', 
    image: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?q=80&w=600&auto=format&fit=crop' 
  },
  { 
    id: 3, 
    title: 'Eskilarning TVsi', 
    rating: '8.0', 
    genre: 'Drama',
    year: '2022', 
    image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?q=80&w=600&auto=format&fit=crop' 
  },
  { 
    id: 4, 
    title: 'Oq to\'lqinlar', 
    rating: '7.6', 
    genre: 'Melodrama',
    year: '2023', 
    image: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=600&auto=format&fit=crop'
  },
  { 
    id: 5, 
    title: 'Kadr ortida', 
    rating: '8.3', 
    genre: 'Hujjatli',
    year: '2022', 
    image: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=600&auto=format&fit=crop' 
  },
  { 
    id: 6, 
    title: 'Sahna ortida', 
    rating: '8.6', 
    genre: 'Drama',
    year: '2023', 
    image: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=600&auto=format&fit=crop' 
  },
  { 
    id: 7, 
    title: 'Fight Club', 
    rating: '8.8', 
    genre: 'Triller',
    year: '1999', 
    image: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?q=80&w=600&auto=format&fit=crop'
  },
  { 
    id: 8, 
    title: 'Pulp Fiction', 
    rating: '8.9', 
    genre: 'Kriminal',
    year: '1994', 
    image: 'https://images.unsplash.com/photo-1593085512500-5d55148d6f0d?q=80&w=600&auto=format&fit=crop'
  },
  { 
    id: 9, 
    title: 'The Matrix', 
    rating: '8.7', 
    genre: 'Fantastika',
    year: '1999', 
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=600&auto=format&fit=crop'
  },
  { 
    id: 10, 
    title: 'The Godfather', 
    rating: '9.2', 
    genre: 'Kriminal',
    year: '1972', 
    image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=600&auto=format&fit=crop'
  }
]

export default function MoviesSection({ onWatch }: { onWatch: (movie: { title: string; isPremium: boolean }) => void }) {
  const { t } = useLanguage()
  const [movies, setMovies] = useState<ContentItem[]>(moviesData)

  useEffect(() => {
    api.getPublicMovies()
      .then(data => {
        if (data && data.length > 0) {
          const mapped = data.map(m => ({
            id: m.id as number,
            title: m.title,
            rating: m.rating?.toString() || '0',
            genre: m.genre || '',
            year: m.year?.toString() || '',
            image: m.image || 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=600&auto=format&fit=crop'
          }))
          setMovies(mapped)
        }
      })
      .catch(err => console.error('Failed to load movies', err))
  }, [])

  return (
    <FilteredContentSection 
      id="movies"
      title="Filmlar"
      subtitle="Sevimli filmlaringizni kashf eting va hozirdan tomosha boshlang."
      breadcrumb="Bosh sahifa / Filmlar"
      items={movies}
      onWatch={onWatch}
      headerBgImage="https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=1600&auto=format&fit=crop"
    />
  )
}
