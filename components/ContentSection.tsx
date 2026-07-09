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
import ParallaxCard from './ParallaxCard';
import { LucideIcon, ChevronRight } from 'lucide-react-native';

interface ContentItem {
  id: string;
  title: string;
  image: string;
  subtitle?: string;
  badge?: string;
  rating?: string;
  isPremium?: boolean;
}

interface ContentSectionProps {
  title: string;
  icon?: LucideIcon;
  data: ContentItem[];
  cardWidth?: number;
  cardHeight?: number;
  accentColor?: string;
  onPressItem?: (item: ContentItem) => void;
}

export default function ContentSection({
  title,
  icon: IconComponent,
  data,
  cardWidth = 140,
  cardHeight = 200,
  accentColor = '#e50914', // Holo Red
  onPressItem,
}: ContentSectionProps) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        },
      ]}
    >
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          {IconComponent && (
            <View style={[
              styles.iconContainer, 
              { 
                backgroundColor: `${accentColor}15`, 
                borderColor: `${accentColor}40`,
                shadowColor: accentColor,
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 8,
                elevation: 5,
              }
            ]}>
              <IconComponent color={accentColor} size={20} />
            </View>
          )}
          <Text style={styles.title}>{title}</Text>
        </View>
        <TouchableOpacity style={styles.headerRight} activeOpacity={0.7}>
          <Text style={styles.seeAll}>Barchasi</Text>
          <ChevronRight color="#94a3b8" size={16} />
        </TouchableOpacity>
      </View>

      <FlatList
        horizontal
        data={data}
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <ParallaxCard
            style={[styles.card, { width: cardWidth }]}
            onPress={() => onPressItem ? onPressItem(item) : console.log('Pressed', item.title)}
          >
            <View style={[styles.imageContainer, { height: cardHeight }]}>
              <Image source={{ uri: item.image }} style={styles.image} />
              
              {/* Badge */}
              {item.badge && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{item.badge}</Text>
                </View>
              )}
              
              {/* Rating */}
              {item.rating && (
                <View style={styles.ratingContainer}>
                  <Text style={styles.ratingStar}>⭐</Text>
                  <Text style={styles.ratingText}>{item.rating}</Text>
                </View>
              )}

              {/* Premium Lock Overlay */}
              {item.isPremium && (
                <View style={styles.premiumOverlay}>
                  <View style={styles.lockContainer}>
                    <Text style={styles.lockIcon}>🔒</Text>
                  </View>
                </View>
              )}
            </View>
            <Text style={styles.cardTitle} numberOfLines={1}>
              {item.title}
            </Text>
            {item.subtitle && (
              <Text style={styles.cardSubtitle} numberOfLines={1}>
                {item.subtitle}
              </Text>
            )}
          </ParallaxCard>
        )}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 28,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  title: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  seeAll: {
    color: '#94a3b8',
    fontSize: 13,
    fontWeight: '500',
  },
  listContent: {
    paddingHorizontal: 14,
  },
  card: {
    marginHorizontal: 6,
  },
  imageContainer: {
    width: '100%',
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: '#1e293b',
    marginBottom: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  cardTitle: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 2,
  },
  cardSubtitle: {
    color: '#94a3b8',
    fontSize: 12,
  },
  badge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: '#e50914',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  badgeText: {
    color: '#fff',
    fontSize: 9,
    fontWeight: 'bold',
  },
  ratingContainer: {
    position: 'absolute',
    top: 8,
    right: 8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.8)',
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 4,
  },
  ratingStar: {
    fontSize: 8,
    marginRight: 2,
  },
  ratingText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  premiumOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  lockContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(251, 191, 36, 0.9)', // Gold
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  lockIcon: {
    fontSize: 16,
  },
});
