import React, { useRef } from 'react';
import {
  Animated,
  TouchableWithoutFeedback,
  Image,
  Text,
  View,
  StyleSheet,
  Alert,
} from 'react-native';

interface AnimatedCardProps {
  title: string;
  image: string;
  subtitle?: string;
  width?: number;
  height?: number;
  borderRadius?: number;
}

export default function AnimatedCard({
  title,
  image,
  subtitle,
  width = 140,
  height = 200,
  borderRadius = 14,
}: AnimatedCardProps) {
  const scale = useRef(new Animated.Value(1)).current;

  const onPressIn = () => {
    Animated.spring(scale, {
      toValue: 0.93,
      useNativeDriver: true,
      speed: 50,
      bounciness: 4,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 12,
      bounciness: 8,
    }).start();
  };

  const onPress = () => {
    Alert.alert(title, `"${title}" sahifasi tez orada qo'shiladi!`);
  };

  return (
    <TouchableWithoutFeedback
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      onPress={onPress}
    >
      <Animated.View style={[styles.card, { width, transform: [{ scale }] }]}>
        <View style={[styles.imageContainer, { width, height, borderRadius }]}>
          <Image
            source={{ uri: image }}
            style={[styles.image, { borderRadius }]}
            resizeMode="cover"
          />
          {/* Subtle gradient overlay at bottom */}
          <View style={[styles.overlay, { borderBottomLeftRadius: borderRadius, borderBottomRightRadius: borderRadius }]} />
        </View>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        {subtitle && (
          <Text style={styles.subtitle} numberOfLines={1}>
            {subtitle}
          </Text>
        )}
      </Animated.View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 6,
  },
  imageContainer: {
    backgroundColor: '#1e293b',
    overflow: 'hidden',
    // Shadow for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    // Shadow for Android
    elevation: 8,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '35%',
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
  title: {
    color: '#fff',
    marginTop: 8,
    fontSize: 13,
    fontWeight: '700',
  },
  subtitle: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 11,
    marginTop: 2,
    fontWeight: '500',
  },
});
