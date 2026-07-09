import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ImageBackground,
  TouchableOpacity,
  FlatList,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Play, Info } from 'lucide-react-native';

const { width, height } = Dimensions.get('window');

const CAROUSEL_DATA = [
  {
    id: '1',
    title: 'FARZ',
    image: 'https://images.unsplash.com/photo-1580237072617-771c3c892803?q=80&w=600&auto=format&fit=crop',
    meta: 'Drama • 2026 • 12+ • O\'zbekiston',
  },
  {
    id: '2',
    title: 'DUNE',
    image: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?q=80&w=600&auto=format&fit=crop',
    meta: 'Fantastika • 2024 • 16+ • AQSH',
  },
];

export default function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollX = useRef(new Animated.Value(0)).current;
  const flatListRef = useRef<FlatList>(null);

  const viewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems && viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  }).current;

  const viewConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

  const renderItem = ({ item, index }: { item: typeof CAROUSEL_DATA[0], index: number }) => {
    // 3D aylanish va kichrayish uchun hisoblash
    const inputRange = [
      (index - 1) * width,
      index * width,
      (index + 1) * width
    ];

    const rotateY = scrollX.interpolate({
      inputRange,
      outputRange: ['15deg', '0deg', '-15deg'],
      extrapolate: 'clamp',
    });

    const scale = scrollX.interpolate({
      inputRange,
      outputRange: [0.9, 1, 0.9],
      extrapolate: 'clamp',
    });

    const translateX = scrollX.interpolate({
      inputRange,
      outputRange: [width * 0.1, 0, -width * 0.1], // Parallax effect
      extrapolate: 'clamp',
    });

    return (
      <Animated.View style={[
        styles.slide, 
        { 
          transform: [
            { perspective: 1500 }, // Deeper 3D perspective
            { rotateY },
            { scale },
            { translateX }
          ] 
        }
      ]}>
        <ImageBackground source={{ uri: item.image }} style={styles.imageBackground} resizeMode="cover">
          <LinearGradient
            colors={['rgba(10, 13, 22, 0.1)', 'rgba(10, 13, 22, 0.6)', '#0a0d16']} // Match new bg color
            locations={[0, 0.5, 1]}
            style={styles.gradient}
          >
            <View style={styles.content}>
              {/* Top Badge (Netflix style N Series / Original) */}
              <View style={styles.originalBadge}>
                <Text style={styles.originalBadgeText}>H</Text>
                <Text style={styles.originalText}>HOLO ORIGINAL</Text>
              </View>

              <Text style={styles.heroTitle}>{item.title}</Text>
              <Text style={styles.metaText}>{item.meta}</Text>
              
              <View style={styles.buttonsContainer}>
                {/* Play Button (Netflix Style: White bg, black text) */}
                <TouchableOpacity style={[styles.actionButton, styles.playButton]} activeOpacity={0.8}>
                  <Play size={20} color="#000" fill="#000" style={{ marginLeft: 2 }} />
                  <Text style={styles.playButtonText}>Play</Text>
                </TouchableOpacity>
              </View>
            </View>
          </LinearGradient>
        </ImageBackground>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={CAROUSEL_DATA}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        onViewableItemsChanged={viewableItemsChanged}
        viewabilityConfig={viewConfig}
        bounces={false}
      />
      <View style={styles.pagination}>
        {CAROUSEL_DATA.map((_, i) => {
          const isActive = i === currentIndex;
          return (
            <View
              key={i.toString()}
              style={[
                styles.dot,
                isActive && styles.activeDot,
              ]}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: height * 0.75, // Cinematic taller height
    width: '100%',
    backgroundColor: '#0a0d16',
  },
  slide: {
    width: width,
    height: '100%',
  },
  imageBackground: {
    width: '100%',
    height: '100%',
  },
  gradient: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 20,
    paddingBottom: 40,
  },
  content: {
    alignItems: 'center',
    width: '100%',
  },
  originalBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 4,
  },
  originalBadgeText: {
    color: '#e50914',
    fontSize: 16,
    fontWeight: '900',
    fontStyle: 'italic',
  },
  originalText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 3,
  },
  heroTitle: {
    fontSize: 52,
    fontWeight: '900',
    color: '#fff',
    marginBottom: 12,
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  metaText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 24,
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  buttonsContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'center',
    gap: 12,
    paddingHorizontal: 20,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 4,
    gap: 8,
  },
  playButton: {
    backgroundColor: '#fff',
  },
  playButtonText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  },
  infoButton: {
    backgroundColor: 'rgba(81, 84, 91, 0.7)',
  },
  infoButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  pagination: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: 20,
    alignSelf: 'center',
    gap: 6,
  },
  dot: {
    height: 4,
    width: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 2,
  },
  activeDot: {
    width: 16,
    backgroundColor: '#fff',
  },
});
