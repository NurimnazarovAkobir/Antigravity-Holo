import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Play } from 'lucide-react-native';

const filterTabs = ['Barchasi', 'O\'zbekiston', 'Sport', 'Kino', 'Yangiliklar'];

const channels = [
  {
    id: '1',
    name: 'ZOR TV',
    isHD: true,
    logo: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?q=80&w=400&auto=format&fit=crop',
    currentProgram: 'Kinoman',
    time: '17:30 - 19:30',
    progress: 0.6,
  },
  {
    id: '2',
    name: 'Sevimli TV',
    isHD: true,
    logo: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?q=80&w=400&auto=format&fit=crop',
    currentProgram: 'Yangi kun',
    time: '17:00 - 19:00',
    progress: 0.8,
  },
  {
    id: '3',
    name: 'UzReport TV',
    isHD: true,
    logo: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?q=80&w=400&auto=format&fit=crop',
    currentProgram: 'Yangiliklar',
    time: '18:00 - 19:00',
    progress: 0.3,
  },
  {
    id: '4',
    name: 'Milliy TV',
    isHD: true,
    logo: 'https://images.unsplash.com/photo-1461896836934-bd45ba24e69f?q=80&w=400&auto=format&fit=crop',
    currentProgram: 'Ma\'naviyat',
    time: '17:20 - 19:20',
    progress: 0.5,
  },
];

export default function LiveScreen() {
  const [activeTab, setActiveTab] = useState('Barchasi');

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Jonli TV</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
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
      </View>

      {/* Channel List */}
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.listContent}>
        {channels.map((channel) => (
          <TouchableOpacity key={channel.id} style={styles.card} activeOpacity={0.9}>
            
            {/* Big Thumbnail */}
            <View style={styles.thumbnailContainer}>
              <Image source={{ uri: channel.logo }} style={styles.thumbnail} resizeMode="cover" />
              <View style={styles.liveBadge}>
                <View style={styles.liveDot} />
                <Text style={styles.liveText}>JONLI</Text>
              </View>
              <View style={styles.progressBg}>
                <View style={[styles.progressFill, { width: `${channel.progress * 100}%` }]} />
              </View>
            </View>

            {/* Info Row Below Thumbnail */}
            <View style={styles.infoRow}>
              <View style={styles.logoContainer}>
                <Image source={{ uri: channel.logo }} style={styles.logo} resizeMode="cover" />
              </View>

              <View style={styles.infoContainer}>
                <View style={styles.titleRow}>
                  <Text style={styles.channelName}>{channel.name}</Text>
                  {channel.isHD && (
                    <View style={styles.hdBadge}>
                      <Text style={styles.hdText}>HD</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.programText} numberOfLines={2}>
                  Hozir: {channel.currentProgram}
                </Text>
                <Text style={styles.timeText}>{channel.time}</Text>
              </View>
              
              <View style={styles.playButton}>
                <Play size={16} color="#fff" fill="#fff" />
              </View>
            </View>

          </TouchableOpacity>
        ))}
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
    paddingBottom: 16,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },
  tabsContainer: {
    marginBottom: 20,
  },
  tabsScroll: {
    paddingHorizontal: 20,
    gap: 12,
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
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: 'transparent',
    marginBottom: 24,
  },
  thumbnailContainer: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: 12,
    backgroundColor: '#1e293b',
    overflow: 'hidden',
    position: 'relative',
    marginBottom: 12,
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  liveBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: '#e50914',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#fff',
    marginRight: 4,
  },
  liveText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  progressBg: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#e50914',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  logoContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1e293b',
    overflow: 'hidden',
    marginRight: 12,
    marginTop: 4,
  },
  logo: {
    width: '100%',
    height: '100%',
  },
  infoContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  channelName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 8,
  },
  hdBadge: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  hdText: {
    color: '#9ca3af',
    fontSize: 10,
    fontWeight: 'bold',
  },
  programText: {
    color: '#d1d5db',
    fontSize: 14,
    marginBottom: 4,
  },
  timeText: {
    color: '#9ca3af',
    fontSize: 12,
  },
  playButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
    marginTop: 4,
    backgroundColor: 'rgba(229, 9, 20, 0.1)',
    borderRadius: 16,
  },
});
