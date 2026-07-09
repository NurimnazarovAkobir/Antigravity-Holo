import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Navbar from '../components/Navbar';
import HeroCarousel from '../components/HeroCarousel';
import ContentSection from '../components/ContentSection';
import ContinueWatchingSection from '../components/ContinueWatchingSection';
import LiveTVSection from '../components/LiveTVSection';
import SubscriptionSection from '../components/SubscriptionSection';

// ─── Ma'lumotlar bazasi ────────────────────────────

const trendingMovies = [
  { id: '1', title: 'Interstellar', image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=400&auto=format&fit=crop', subtitle: '2014 - 2h 49m', badge: 'YANGI', rating: '9.1' },
  { id: '2', title: 'Oppenheimer', image: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=400&auto=format&fit=crop', subtitle: '2023 - 3h 00m', badge: 'TRENDDA', rating: '8.5', isPremium: true },
  { id: '3', title: 'Dune: Part Two', image: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?q=80&w=400&auto=format&fit=crop', subtitle: '2024 - 2h 46m', badge: 'TRENDDA', rating: '8.8', isPremium: true },
  { id: '4', title: 'The Batman', image: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?q=80&w=400&auto=format&fit=crop', subtitle: '2022 - 2h 56m', badge: 'YANGI', rating: '7.8' },
];

const newReleases = [
  { id: '11', title: 'Sadoqat', image: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=400&auto=format&fit=crop', subtitle: 'Yangi premyera', badge: 'YANGI', rating: '8.0' },
  { id: '12', title: 'Qalbim egasi', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=400&auto=format&fit=crop', subtitle: 'Yangi premyera', badge: 'YANGI', rating: '7.5' },
  { id: '13', title: 'Farz', image: 'https://images.unsplash.com/photo-1580237072617-771c3c892803?q=80&w=400&auto=format&fit=crop', subtitle: 'Yangi premyera', badge: 'YANGI', rating: '8.2', isPremium: true },
  { id: '14', title: 'Mendirman', image: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?q=80&w=400&auto=format&fit=crop', subtitle: 'Yangi premyera', badge: 'YANGI', rating: '9.0', isPremium: true },
];

const popularSeries = [
  { id: '21', title: 'Shogun', image: 'https://images.unsplash.com/photo-1594908900066-3f47337549d8?q=80&w=400&auto=format&fit=crop', subtitle: '1-Fasl', badge: 'TAMONLANGAN', rating: '8.9' },
  { id: '22', title: 'The Last of Us', image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=400&auto=format&fit=crop', subtitle: '1-Fasl', badge: 'YANGI', rating: '8.8' },
  { id: '23', title: 'Stranger Things', image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=400&auto=format&fit=crop', subtitle: '4-Fasl', badge: 'TRENDDA', rating: '8.7' },
  { id: '24', title: 'Loki', image: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?q=80&w=400&auto=format&fit=crop', subtitle: '2-Fasl', badge: 'TAMONLANGAN', rating: '8.2' },
];

const kidsCartoons = [
  { id: '31', title: 'Moana 2', image: 'https://images.unsplash.com/photo-1580237072617-771c3c892803?q=80&w=400&auto=format&fit=crop', subtitle: 'Disney' },
  { id: '32', title: 'Kung Fu Panda 4', image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=400&auto=format&fit=crop', subtitle: 'DreamWorks' },
  { id: '33', title: 'Inside Out 2', image: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=400&auto=format&fit=crop', subtitle: 'Pixar' },
  { id: '34', title: 'Spider-Verse', image: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?q=80&w=400&auto=format&fit=crop', subtitle: 'Sony' },
];

const animeWorld = [
  { id: '41', title: 'Jujutsu Kaisen', image: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?q=80&w=400&auto=format&fit=crop', subtitle: 'Mappa' },
  { id: '42', title: 'Solo Leveling', image: 'https://images.unsplash.com/photo-1594908900066-3f47337549d8?q=80&w=400&auto=format&fit=crop', subtitle: 'A-1 Pictures' },
  { id: '43', title: 'Demon Slayer', image: 'https://images.unsplash.com/photo-1580237072617-771c3c892803?q=80&w=400&auto=format&fit=crop', subtitle: 'Ufotable' },
  { id: '44', title: 'Attack on Titan', image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=400&auto=format&fit=crop', subtitle: 'Mappa' },
];

export default function HomeScreen() {
  const [showSubscription, setShowSubscription] = useState(false);

  const handleItemPress = (item: any) => {
    if (item.isPremium) {
      setShowSubscription(true);
    } else {
      // Normal navigatsiya
      console.log('Navigating to', item.title);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} bounces={false} showsVerticalScrollIndicator={false}>
        <Navbar onOpenPremium={() => setShowSubscription(true)} />
        <HeroCarousel />
        
        <View style={styles.sectionsContainer}>
          <ContinueWatchingSection />
          
          <ContentSection
            title="Trenddagi kinolar"
            data={trendingMovies}
            cardWidth={140}
            cardHeight={210}
            onPressItem={handleItemPress}
          />
          
          <ContentSection
            title="Yangi premyeralar"
            data={newReleases}
            cardWidth={160}
            cardHeight={240}
            onPressItem={handleItemPress}
          />

          <LiveTVSection onOpenPremium={() => setShowSubscription(true)} />
        </View>
      </ScrollView>

      <SubscriptionSection 
        visible={showSubscription} 
        onClose={() => setShowSubscription(false)} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0d16',
  },
  scrollView: {
    flex: 1,
  },
  sectionsContainer: {
    paddingTop: 10,
    paddingBottom: 30,
  },
});
