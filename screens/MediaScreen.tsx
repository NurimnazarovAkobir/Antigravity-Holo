import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Clapperboard } from 'lucide-react-native';

export default function MediaScreen() {
  return (
    <View style={styles.container}>
      <Clapperboard color="#4ade80" size={64} style={styles.icon} />
      <Text style={styles.title}>Media Sahifasi</Text>
      <Text style={styles.subtitle}>Barcha media fayllar va ro'yxatlar tez orada bu yerga qo'shiladi.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  icon: {
    marginBottom: 20,
  },
  title: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    color: '#94a3b8',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
});
