import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { ChevronDown } from 'lucide-react-native';
import ParallaxCard from '../components/ParallaxCard';

const filterTabs = ['Barchasi', 'Filmlar', 'Seriallar', 'Multfilmlar', 'Anime', 'Kliplar'];
const sortFilters = ['Eng yangi', 'Mashhur', 'Reyting', 'A-Z'];

const movies = [
  { id: '1', title: 'Farz', year: '2026', image: 'https://images.unsplash.com/photo-1580237072617-771c3c892803?q=80&w=400&auto=format&fit=crop' },
  { id: '2', title: 'Abdullajon', year: '2024', image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=400&auto=format&fit=crop' },
  { id: '3', title: 'Sadoqat', year: '2023', image: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=400&auto=format&fit=crop' },
  { id: '4', title: 'Qalbim egasi', year: '2025', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=400&auto=format&fit=crop' },
  { id: '5', title: 'Mendirman', year: '2024', image: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?q=80&w=400&auto=format&fit=crop' },
  { id: '6', title: 'Dunyo ishlari', year: '2023', image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=400&auto=format&fit=crop' },
];

export default function MoviesScreen() {
  const [activeTab, setActiveTab] = useState('Barchasi');
  const [activeSort, setActiveSort] = useState('Eng yangi');

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Filmlar</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Main Tabs */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsScroll}>
          {filterTabs.map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[
                styles.tab,
                activeTab === tab && styles.activeTab
              ]}
              onPress={() => setActiveTab(tab)}
              activeOpacity={0.7}
            >
              <Text style={[
                styles.tabText,
                activeTab === tab && styles.activeTabText
              ]}>{tab}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Sort Filters */}
        <View style={styles.sortContainer}>
          {sortFilters.map((sort) => (
            <TouchableOpacity key={sort} style={styles.sortItem} onPress={() => setActiveSort(sort)}>
              <Text style={[styles.sortText, activeSort === sort && styles.activeSortText]}>{sort}</Text>
              <ChevronDown size={14} color={activeSort === sort ? '#e50914' : '#9ca3af'} style={{marginLeft: 4}} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Movie Grid */}
        <View style={styles.grid}>
          {movies.map((movie) => (
            <ParallaxCard key={movie.id} style={styles.movieCard} onPress={() => {}}>
              <Image source={{ uri: movie.image }} style={styles.movieImage} />
              <Text style={styles.movieTitle} numberOfLines={1}>{movie.title}</Text>
              <Text style={styles.movieYear}>{movie.year}</Text>
            </ParallaxCard>
          ))}
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0d16',
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  tabsScroll: {
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 20,
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  activeTab: {
    borderColor: '#e50914',
    backgroundColor: 'rgba(229, 9, 20, 0.1)',
  },
  tabText: {
    color: '#9ca3af',
    fontSize: 14,
    fontWeight: '500',
  },
  activeTabText: {
    color: '#e50914',
  },
  sortContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 16,
  },
  sortItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sortText: {
    color: '#9ca3af',
    fontSize: 14,
    fontWeight: '500',
  },
  activeSortText: {
    color: '#e50914',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    justifyContent: 'space-between',
    rowGap: 24,
  },
  movieCard: {
    width: '31%', // 3 columns
  },
  movieImage: {
    width: '100%',
    aspectRatio: 2/3,
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: '#1f2937',
  },
  movieTitle: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 2,
  },
  movieYear: {
    color: '#9ca3af',
    fontSize: 12,
  },
});
