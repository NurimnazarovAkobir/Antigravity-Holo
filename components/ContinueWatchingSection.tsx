import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Image,
  Animated,
} from 'react-native';
import { Play, ChevronRight } from 'lucide-react-native';

interface ContinueItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  progress: number;
}

const continueData: ContinueItem[] = [
  {
    id: 'c1',
    title: 'Abdullajon',
    subtitle: '1-mavsum, 4-qism',
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=400&auto=format&fit=crop',
    progress: 30,
  },
  {
    id: 'c2',
    title: 'Scorpion',
    subtitle: '2-mavsum, 7-qism',
    image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=400&auto=format&fit=crop',
    progress: 75,
  },
];

export default function ContinueWatchingSection() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 600, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
      <View style={styles.header}>
        <Text style={styles.title}>Davom ettirish</Text>
        <TouchableOpacity style={styles.headerRight} activeOpacity={0.7}>
          <Text style={styles.seeAll}>Barchasi</Text>
          <ChevronRight color="#94a3b8" size={16} />
        </TouchableOpacity>
      </View>

      <FlatList
        horizontal
        data={continueData}
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TouchableOpacity activeOpacity={0.8} style={styles.card}>
            {/* Image Container 16:9 */}
            <View style={styles.imageContainer}>
              <Image source={{ uri: item.image }} style={styles.image} />
              
              {/* Dark Overlay */}
              <View style={styles.overlay} />

              {/* Top Left Badge */}
              <View style={styles.badge}>
                <Text style={styles.badgeText}>DAVOM ETISH</Text>
              </View>

              {/* Play Button */}
              <View style={styles.playButtonContainer}>
                <View style={styles.playButton}>
                  <Play size={18} color="#fff" fill="#fff" style={{ marginLeft: 2 }} />
                </View>
              </View>

              {/* Progress Bar */}
              <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { width: `${item.progress}%` }]} />
              </View>
            </View>

            <Text style={styles.cardTitle} numberOfLines={1}>{item.title}</Text>
            <Text style={styles.cardSubtitle} numberOfLines={1}>{item.subtitle}</Text>
          </TouchableOpacity>
        )}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 28 },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, marginBottom: 12,
  },
  title: { color: '#fff', fontSize: 18, fontWeight: '700' },
  headerRight: { flexDirection: 'row', alignItems: 'center' },
  seeAll: { color: '#94a3b8', fontSize: 13, fontWeight: '500' },
  listContent: { paddingHorizontal: 14 },
  card: { width: 240, marginHorizontal: 6 },
  imageContainer: {
    width: '100%', aspectRatio: 16/9, borderRadius: 8, overflow: 'hidden',
    backgroundColor: '#1e293b', marginBottom: 8, borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)',
  },
  image: { width: '100%', height: '100%' },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.3)' },
  badge: {
    position: 'absolute', top: 8, left: 8, backgroundColor: '#e50914',
    paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4,
  },
  badgeText: { color: '#fff', fontSize: 9, fontWeight: 'bold' },
  playButtonContainer: {
    ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center',
  },
  playButton: {
    width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(0,0,0,0.6)',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center',
  },
  progressTrack: {
    position: 'absolute', bottom: 0, left: 0, right: 0, height: 4, backgroundColor: '#333',
  },
  progressFill: { height: '100%', backgroundColor: '#e50914' },
  cardTitle: { color: '#fff', fontSize: 14, fontWeight: '600', marginBottom: 2 },
  cardSubtitle: { color: '#94a3b8', fontSize: 12 },
});
