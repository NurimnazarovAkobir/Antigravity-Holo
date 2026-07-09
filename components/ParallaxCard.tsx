import React, { useRef } from 'react';
import {
  Animated,
  TouchableWithoutFeedback,
  StyleSheet,
  View,
  StyleProp,
  ViewStyle,
} from 'react-native';

interface ParallaxCardProps {
  children: React.ReactNode;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  scaleValue?: number;
}

export default function ParallaxCard({
  children,
  onPress,
  style,
  scaleValue = 0.95,
}: ParallaxCardProps) {
  const scale = useRef(new Animated.Value(1)).current;
  const rotateX = useRef(new Animated.Value(0)).current;
  const rotateY = useRef(new Animated.Value(0)).current;

  const handlePressIn = (e: any) => {
    // Karta bosilganda kichraytirish va 3D burish effekti
    Animated.spring(scale, {
      toValue: scaleValue,
      useNativeDriver: true,
      friction: 5,
      tension: 100,
    }).start();

    // Oddiy qilib pastga bir oz egish effekti
    Animated.spring(rotateX, {
      toValue: 5, // 5 gradus
      useNativeDriver: true,
      friction: 5,
      tension: 100,
    }).start();
  };

  const handlePressOut = () => {
    // Qaytib joyiga kelishi
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      friction: 3,
      tension: 100,
    }).start();

    Animated.spring(rotateX, {
      toValue: 0,
      useNativeDriver: true,
      friction: 3,
      tension: 100,
    }).start();
  };

  const animatedStyle = {
    transform: [
      { perspective: 800 }, // 3D chuqurlik effekti uchun asosiy omil
      { scale },
      {
        rotateX: rotateX.interpolate({
          inputRange: [-10, 10],
          outputRange: ['-10deg', '10deg'],
        }),
      },
    ],
  };

  return (
    <TouchableWithoutFeedback
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={onPress}
      delayPressIn={0}
    >
      <Animated.View style={[styles.container, style, animatedStyle]}>
        {children}
      </Animated.View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    // Shadow qo'shilsa havoda turgandek ko'rinadi
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 10,
  },
});
