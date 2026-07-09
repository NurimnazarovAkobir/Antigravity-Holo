import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { Play, ChevronRight, Tv } from 'lucide-react-native';

const tvChannels = [
  { id: '1', name: "Zor TV",      currentShow: 'Yuraklar Jangi',      color: '#ff0000', viewers: '124K' },
  { id: '2', name: 'Sevimli',     currentShow: 'Ertugrul G\'oziy',    color: '#6c63ff', viewers: '89K' },
  { id: '3', name: 'MY5',         currentShow: 'Kechki Yangiliklar',  color: '#0066ff', viewers: '211K' },
  { id: '4', name: 'SPORT TV',    currentShow: 'Chempionlar Ligasi',  color: '#00cc44', viewers: '340K', isPremium: true },
  { id: '5', name: 'MILLIY TV',   currentShow: 'Shou-biznes',         color: '#ffaa00', viewers: '67K' },
];

interface Props {
  onOpenPremium?: () => void;
}

export default function LiveTVSection({ onOpenPremium }: Props) {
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
        <View style={styles.headerLeft}>
          <View style={styles.iconContainer}>
            <Tv color="#ef4444" size={18} />
          </View>
          <Text style={styles.title}>Telekanallar</Text>
        </View>
        <TouchableOpacity style={styles.headerRight} activeOpacity={0.7}>
          <Text style={styles.seeAll}>Barchasi</Text>
          <ChevronRight color="#94a3b8" size={16} />
        </TouchableOpacity>
      </View>

      <FlatList
        horizontal
        data={tvChannels}
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TouchableOpacity 
            activeOpacity={0.8} 
            style={styles.card}
            onPress={() => item.isPremium && onOpenPremium ? onOpenPremium() : console.log('Watch TV', item.name)}
          >
            {/* Background Base */}
            <View style={[StyleSheet.absoluteFillObject, styles.cardBg, { borderTopWidth: 2, borderTopColor: item.color }]} />

            {/* LIVE Badge */}
            <View style={styles.liveBadge}>
              <Text style={styles.liveBadgeText}>LIVE</Text>
            </View>

            {/* Center Logo/Name */}
            <View style={styles.centerContent}>
              <Text style={[styles.logoText, { color: item.color }]}>{item.name}</Text>
              <Text style={styles.showText}>{item.currentShow}</Text>
            </View>

            {/* Bottom Row */}
            <View style={styles.bottomRow}>
              <View style={styles.viewersContainer}>
                <View style={styles.redDot} />
                <Text style={styles.viewersText}>{item.viewers} tomosha</Text>
              </View>
              {item.isPremium ? (
                <View style={styles.lockContainer}>
                  <Text style={styles.lockIcon}>🔒</Text>
                </View>
              ) : (
                <View style={styles.playButton}>
                  <Play size={12} color="#fff" fill="#fff" style={{ marginLeft: 2 }} />
                </View>
              )}
            </View>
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
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  iconContainer: {
    width: 28, height: 28, borderRadius: 8, backgroundColor: 'rgba(239, 68, 68, 0.15)',
    borderWidth: 1, borderColor: 'rgba(239, 68, 68, 0.3)', alignItems: 'center', justifyContent: 'center', marginRight: 8,
  },
  title: { color: '#fff', fontSize: 18, fontWeight: '700' },
  headerRight: { flexDirection: 'row', alignItems: 'center' },
  seeAll: { color: '#94a3b8', fontSize: 13, fontWeight: '500' },
  listContent: { paddingHorizontal: 14 },
  
  card: {
    width: 240, height: 140, marginHorizontal: 6, borderRadius: 12, overflow: 'hidden', padding: 12,
    justifyContent: 'space-between',
  },
  cardBg: { backgroundColor: '#080b13', borderColor: 'rgba(255,255,255,0.05)', borderWidth: 1, borderRadius: 12 },
  liveBadge: {
    alignSelf: 'flex-end', backgroundColor: '#e50914', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, zIndex: 10,
  },
  liveBadgeText: { color: '#fff', fontSize: 9, fontWeight: 'bold' },
  
  centerContent: { alignItems: 'center', justifyContent: 'center', flex: 1, marginTop: -10, zIndex: 10 },
  logoText: { fontSize: 22, fontWeight: '900', fontStyle: 'italic' },
  showText: { color: 'rgba(255,255,255,0.6)', fontSize: 11, marginTop: 4 },
  
  bottomRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.05)', paddingTop: 8, zIndex: 10 },
  viewersContainer: { flexDirection: 'row', alignItems: 'center' },
  redDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#e50914', marginRight: 4 },
  viewersText: { color: 'rgba(255,255,255,0.6)', fontSize: 10, fontWeight: '500' },
  playButton: { width: 24, height: 24, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center' },
  lockContainer: { width: 24, height: 24, borderRadius: 12, backgroundColor: 'rgba(251, 191, 36, 0.2)', borderWidth: 1, borderColor: '#fbbf24', alignItems: 'center', justifyContent: 'center' },
  lockIcon: { fontSize: 10 },
});
