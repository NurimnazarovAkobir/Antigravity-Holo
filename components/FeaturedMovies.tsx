import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, Alert } from 'react-native';

const movies = [
  { id: '1', title: 'The Last of Us', image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=400&auto=format&fit=crop' },
  { id: '2', title: 'Oppenheimer', image: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=400&auto=format&fit=crop' },
  { id: '3', title: 'Dune: Part Two', image: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?q=80&w=400&auto=format&fit=crop' },
  { id: '4', title: 'John Wick 4', image: 'https://images.unsplash.com/photo-1594908900066-3f47337549d8?q=80&w=400&auto=format&fit=crop' },
];

export default function FeaturedMovies() {
  const handleMoviePress = (title: string) => {
    Alert.alert("Kino tanlandi", `${title} kinosini tomosha qilish oynasi tez orada qo'shiladi!`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Trenddagi kinolar</Text>
      <FlatList
        horizontal
        data={movies}
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card} 
            activeOpacity={0.8}
            onPress={() => handleMoviePress(item.title)}
          >
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    marginBottom: 30,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 20,
    marginBottom: 15,
  },
  listContainer: {
    paddingHorizontal: 15,
  },
  card: {
    marginHorizontal: 5,
    width: 140,
  },
  image: {
    width: 140,
    height: 200,
    borderRadius: 12,
    backgroundColor: '#1e293b',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  title: {
    color: '#fff',
    marginTop: 8,
    fontSize: 14,
    fontWeight: '600',
  },
});
