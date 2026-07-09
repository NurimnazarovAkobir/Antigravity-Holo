import React from 'react';
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity, Dimensions, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Play, Info } from 'lucide-react-native';

const { height } = Dimensions.get('window');

const slide = {
  title: 'Interstellar',
  image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop',
  imdb: '8.7',
  kinopoisk: '8.6',
  itvRating: '9.8',
  meta: 'Sci-Fi, 2014, 12+, AQSH',
  color: '#60a5fa'
};

export default function HeroSection() {
  return (
    <View style={styles.container}>
      <ImageBackground source={{ uri: slide.image }} style={styles.imageBackground} resizeMode="cover">
        <LinearGradient
          colors={['rgba(2, 6, 23, 0.8)', 'transparent', '#020617']}
          locations={[0, 0.4, 1]}
          style={styles.gradient}
        >
          <View style={styles.content}>
            <Text style={styles.title}>{slide.title}</Text>
            
            <View style={styles.ratingsContainer}>
              <Text style={styles.ratingText}>IMDb {slide.imdb}</Text>
              <Text style={styles.divider}>|</Text>
              <Text style={styles.ratingText}>K {slide.kinopoisk}</Text>
              <Text style={styles.divider}>|</Text>
              <Text style={styles.ratingText}>Holo {slide.itvRating}</Text>
            </View>

            <Text style={styles.metaText}>{slide.meta}</Text>

            <View style={styles.actionsContainer}>
              <TouchableOpacity 
                style={[styles.watchButton, { backgroundColor: slide.color }]}
                onPress={() => Alert.alert("Kino tanlandi", `${slide.title} kinosini tomosha qilish oynasi tez orada qo'shiladi!`)}
                activeOpacity={0.8}
              >
                <Play size={20} color="#fff" fill="#fff" />
                <Text style={styles.watchButtonText}>Tomosha qilish</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.infoButton}
                onPress={() => Alert.alert("Ma'lumot", `${slide.title} haqida to'liq ma'lumot oynasi tez orada qo'shiladi!`)}
                activeOpacity={0.8}
              >
                <Info size={20} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>
        </LinearGradient>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: height * 0.75,
    width: '100%',
    backgroundColor: '#020617',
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
    alignItems: 'flex-start',
  },
  title: {
    fontSize: 48,
    fontWeight: '900',
    color: '#fff',
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginBottom: 10,
  },
  ratingsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  ratingText: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
    fontWeight: 'bold',
  },
  divider: {
    color: 'rgba(255, 255, 255, 0.3)',
    marginHorizontal: 8,
  },
  metaText: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 20,
  },
  actionsContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  watchButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
  },
  watchButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  infoButton: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
