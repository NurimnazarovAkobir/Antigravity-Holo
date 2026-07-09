import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Search, Popcorn, Swords, Castle, Heart, Smile, Baby } from 'lucide-react-native';

const categories = [
  { id: '1', name: 'Drama', icon: Popcorn, isSelected: true },
  { id: '2', name: 'Komediya', icon: Smile, isSelected: false },
  { id: '3', name: 'Fantastika', icon: Swords, isSelected: false },
  { id: '4', name: 'Jangari', icon: Swords, isSelected: false },
  { id: '5', name: 'Tarixiy', icon: Castle, isSelected: false },
  { id: '6', name: 'Detektiv', icon: Search, isSelected: false },
  { id: '7', name: 'Romantika', icon: Heart, isSelected: false },
  { id: '8', name: 'Multfilm', icon: Baby, isSelected: false },
];

const recommended = [
  { id: 'r1', title: 'Farz', subtitle: 'Drama, 2026', image: 'https://images.unsplash.com/photo-1580237072617-771c3c892803?q=80&w=400&auto=format&fit=crop' },
  { id: 'r2', title: 'Abdullajon', subtitle: 'Drama, 2024', image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=400&auto=format&fit=crop' },
  { id: 'r3', title: 'Qalbim egasi', subtitle: 'Drama, 2025', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=400&auto=format&fit=crop' },
];

export default function SearchScreen() {
  const [query, setQuery] = useState('');

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Qidiruv</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Search Bar */}
        <View style={styles.searchBar}>
          <Search color="#9ca3af" size={20} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Film, serial yoki kanal qidirish"
            placeholderTextColor="#6b7280"
            value={query}
            onChangeText={setQuery}
          />
        </View>

        {/* Categories */}
        <Text style={styles.sectionTitle}>Kategoriyalar</Text>
        <View style={styles.categoriesGrid}>
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.categoryCard,
                  cat.isSelected && styles.categoryCardSelected
                ]}
                activeOpacity={0.7}
              >
                <Icon color={cat.isSelected ? '#e50914' : '#9ca3af'} size={20} />
                <Text style={[
                  styles.categoryText,
                  cat.isSelected && styles.categoryTextSelected
                ]}>{cat.name}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Recommended */}
        <Text style={styles.sectionTitle}>Tavsiya etilgan</Text>
        <View style={styles.recommendedGrid}>
          {recommended.map((item) => (
            <TouchableOpacity key={item.id} style={styles.recommendedCard} activeOpacity={0.8}>
              <View style={styles.recommendedImageContainer}>
                <Image source={{ uri: item.image }} style={styles.recommendedImage} />
                <View style={styles.playOverlay}>
                  <View style={styles.playCircle}>
                    <Text style={{color: '#fff', fontSize: 10, marginLeft: 2}}>▶</Text>
                  </View>
                </View>
              </View>
              <Text style={styles.recommendedTitle} numberOfLines={1}>{item.title}</Text>
              <Text style={styles.recommendedSubtitle} numberOfLines={1}>{item.subtitle}</Text>
            </TouchableOpacity>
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
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1f2937',
    borderRadius: 12,
    height: 50,
    paddingHorizontal: 16,
    marginBottom: 30,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    color: '#fff',
    fontSize: 15,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  categoryCard: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1f2937',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  categoryCardSelected: {
    borderColor: '#e50914',
    borderWidth: 1,
    backgroundColor: 'rgba(229, 9, 20, 0.1)',
  },
  categoryText: {
    color: '#d1d5db',
    fontSize: 15,
    fontWeight: '500',
    marginLeft: 12,
  },
  categoryTextSelected: {
    color: '#e50914',
  },
  recommendedGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  recommendedCard: {
    width: '31%',
  },
  recommendedImageContainer: {
    width: '100%',
    height: 140,
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 8,
    position: 'relative',
  },
  recommendedImage: {
    width: '100%',
    height: '100%',
  },
  playOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  recommendedTitle: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  recommendedSubtitle: {
    color: '#9ca3af',
    fontSize: 12,
    marginTop: 2,
  },
});
