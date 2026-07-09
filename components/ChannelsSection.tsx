import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { ChevronRight } from 'lucide-react-native';

const channels = [
  { id: '1', name: 'ITV Cinema', image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?q=80&w=400&auto=format&fit=crop', isHD: true }, // Replace with actual logo URLs if possible
  { id: '2', name: "ZO'R TV", image: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?q=80&w=400&auto=format&fit=crop', isHD: true },
  { id: '3', name: 'Setanta Sports 1', image: 'https://images.unsplash.com/photo-1461896836934-bd45ba24e69f?q=80&w=400&auto=format&fit=crop', isHD: true },
  { id: '4', name: 'My5', image: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?q=80&w=400&auto=format&fit=crop', isHD: false },
];

export default function ChannelsSection() {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.header} activeOpacity={0.7}>
        <Text style={styles.title}>Channels</Text>
        <ChevronRight color="#fff" size={20} />
      </TouchableOpacity>

      <FlatList
        horizontal
        data={channels}
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} activeOpacity={0.8}>
            <View style={styles.cardInner}>
              {/* This mimics the white card with logo in center */}
              <Image source={{ uri: item.image }} style={styles.logo} resizeMode="cover" />
              
              {item.isHD && (
                <View style={styles.hdBadge}>
                  <Text style={styles.hdText}>HD</Text>
                </View>
              )}
            </View>
            <Text style={styles.channelName} numberOfLines={1}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    marginBottom: 28,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
    marginRight: 4,
  },
  listContent: {
    paddingHorizontal: 14,
  },
  card: {
    marginHorizontal: 6,
    width: 120, // Match screenshot proportions roughly
  },
  cardInner: {
    width: 120,
    height: 100,
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    marginBottom: 8,
  },
  logo: {
    width: '80%',
    height: '60%',
  },
  hdBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: '#4ade80',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  hdText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  channelName: {
    color: '#94a3b8',
    fontSize: 14,
    textAlign: 'center',
  },
});
