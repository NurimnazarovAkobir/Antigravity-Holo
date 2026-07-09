'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import HeroSection from '@/components/sections/HeroSection'
import LiveTVSection from '@/components/sections/LiveTVSection'
import MoviesSection from '@/components/sections/MoviesSection'
import SeriesSection from '@/components/sections/SeriesSection'
import CartoonsSection from '@/components/sections/CartoonsSection'
import AnimeSection from '@/components/sections/AnimeSection'
import ClipsSection from '@/components/sections/ClipsSection'
import PricingSection from '@/components/sections/PricingSection'
import FeaturedSection from '@/components/sections/FeaturedSection'
import TrendingSection from '@/components/sections/TrendingSection'
import ContinueWatchingSection from '@/components/sections/ContinueWatchingSection'
import MovieDetailSection from '@/components/sections/MovieDetailSection'
import LargeAnimeVideoSection from '@/components/sections/LargeAnimeVideoSection'
import PlayerModal from '@/components/ui/PlayerModal'

type SectionType = 'home' | 'movies' | 'series' | 'cartoons' | 'anime' | 'clips' | 'pricing' | 'live' | 'movie-detail'

const sectionVariants = {
  initial: { opacity: 0, y: 32, filter: 'blur(6px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, y: -20, filter: 'blur(4px)', transition: { duration: 0.35, ease: [0.7, 0, 0.8, 0.3] } },
}

// Background color per scroll section
const bgMap: Record<string, string> = {
  'section-hero':     'radial-gradient(circle at 50% 10%, #160a2b 0%, #0a0d16 100%)',
  'section-featured': '#0a0d16',
  'section-continue': '#0a0d16',
  'section-trending': '#0a0d16',
  'section-live':     '#0a0d16',
  'section-anime':    '#0a0d16',
}

export default function Home() {
  const [activeSection, setActiveSection] = useState<SectionType>('home')
  const [activeMovie, setActiveMovie] = useState<{ title: string; isPremium: boolean } | null>(null)
  const [activeBg, setActiveBg] = useState(bgMap['section-hero'])

  // Hash-based routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash
      let cleanHash = hash
      if (hash.includes('?')) {
        cleanHash = hash.split('?')[0]
      }
      const map: Record<string, SectionType> = {
        '#movies': 'movies', '#series': 'series', '#cartoons': 'cartoons',
        '#anime': 'anime', '#clips': 'clips', '#pricing': 'pricing', '#live': 'live',
        '#movie-detail': 'movie-detail'
      }
      const next = map[cleanHash] ?? 'home'
      setActiveSection(next)

      window.scrollTo({ top: 0 })
    }
    handleHashChange()
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  // Intersection Observer for ambient background shift
  useEffect(() => {
    if (activeSection !== 'home') {
      setActiveBg('#0a0d16')
      return
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && bgMap[e.target.id]) {
            setActiveBg(bgMap[e.target.id])
          }
        })
      },
      { rootMargin: '-30% 0px -40% 0px', threshold: 0.1 }
    )
    Object.keys(bgMap).forEach((id) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [activeSection])

  const handleWatch = (movie: { title: string; isPremium: boolean }) => setActiveMovie(movie)
  const handleSubscribeClick = () => { window.location.hash = '#pricing' }

  return (
    <main
      className="min-h-screen text-white flex flex-col"
      style={{ background: activeBg, transition: 'background 1.4s cubic-bezier(0.16,1,0.3,1)' }}
    >
      <Navbar />

      <div className="flex-grow pt-20">
        <AnimatePresence mode="wait">
          {activeSection === 'home' && (
            <motion.div key="home" variants={sectionVariants} initial="initial" animate="animate" exit="exit" className="bg-[#0a0d16]">
              <div id="section-hero"><HeroSection onWatch={handleWatch} /></div>
              <div id="section-continue"><ContinueWatchingSection onWatch={handleWatch} /></div>
              <div id="section-trending-movies"><TrendingSection type="movies" onWatch={handleWatch} /></div>
              <div id="section-live-preview"><LiveTVSection onWatch={handleWatch} isPage={false} /></div>
              <div id="section-trending-series"><TrendingSection type="series" onWatch={handleWatch} /></div>
            </motion.div>
          )}

          {activeSection === 'movies' && (
            <motion.div key="movies" variants={sectionVariants} initial="initial" animate="animate" exit="exit">
              <MoviesSection onWatch={handleWatch} />
            </motion.div>
          )}
          {activeSection === 'series' && (
            <motion.div key="series" variants={sectionVariants} initial="initial" animate="animate" exit="exit">
              <SeriesSection onWatch={handleWatch} />
            </motion.div>
          )}
          {activeSection === 'cartoons' && (
            <motion.div key="cartoons" variants={sectionVariants} initial="initial" animate="animate" exit="exit">
              <CartoonsSection onWatch={handleWatch} />
            </motion.div>
          )}
          {activeSection === 'anime' && (
            <motion.div key="anime" variants={sectionVariants} initial="initial" animate="animate" exit="exit">
              <AnimeSection onWatch={handleWatch} />
            </motion.div>
          )}
          {activeSection === 'clips' && (
            <motion.div key="clips" variants={sectionVariants} initial="initial" animate="animate" exit="exit">
              <ClipsSection onWatch={handleWatch} />
            </motion.div>
          )}
          {activeSection === 'pricing' && (
            <motion.div key="pricing" variants={sectionVariants} initial="initial" animate="animate" exit="exit">
              <PricingSection />
            </motion.div>
          )}
          {activeSection === 'live' && (
            <motion.div key="live" variants={sectionVariants} initial="initial" animate="animate" exit="exit">
              <LiveTVSection onWatch={handleWatch} isPage={true} />
            </motion.div>
          )}
          {activeSection === 'movie-detail' && (
            <motion.div key="movie-detail" variants={sectionVariants} initial="initial" animate="animate" exit="exit">
              <MovieDetailSection onWatch={handleWatch} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Footer />

      <PlayerModal
        isOpen={activeMovie !== null}
        onClose={() => setActiveMovie(null)}
        movieTitle={activeMovie?.title || ''}
        isPremium={activeMovie?.isPremium || false}
        onSubscribeClick={handleSubscribeClick}
      />
    </main>
  )
}
