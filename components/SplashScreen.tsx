import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions } from 'react-native';
import { Audio } from 'expo-av';

const { width, height } = Dimensions.get('window');

interface SplashScreenProps {
  onFinish: () => void;
}

export default function SplashScreen({ onFinish }: SplashScreenProps) {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    let soundObj: Audio.Sound | null = null;

    async function playSound() {
      try {
        const { sound } = await Audio.Sound.createAsync(
           require('../assets/startup.mp3')
        );
        soundObj = sound;
        await sound.setVolumeAsync(0.2); // Ovozni pasaytirish
        await sound.playAsync();
      } catch (error) {
        console.log("Sound error:", error);
      }
    }
    
    playSound();

    // Fade in
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start(() => {
      // Hold for a moment, then fade out
      setTimeout(() => {
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        }).start(async () => {
          if (soundObj) {
            await soundObj.stopAsync();
            await soundObj.unloadAsync();
          }
          onFinish();
        });
      }, 2500); // Jami 3.9 soniya bo'ladi (800+2500+600)
    });

    return () => {
      if (soundObj) {
        soundObj.unloadAsync();
      }
    };
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View style={{ opacity: fadeAnim, flexDirection: 'row', alignItems: 'center' }}>
        <Text style={styles.logoText}>Holo</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width,
    height,
    backgroundColor: '#0a0d16',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: 9999,
  },
  logoText: {
    fontSize: 64,
    fontWeight: '900',
    fontStyle: 'italic',
    color: '#e50914',
    letterSpacing: -2,
    textShadowColor: 'rgba(229, 9, 20, 0.4)',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 15,
  },
});
