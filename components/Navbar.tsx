import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Search, Bell, Crown, Settings } from 'lucide-react-native';
import SettingsModal from './SettingsModal';

interface Props {
  onOpenPremium?: () => void;
}

export default function Navbar({ onOpenPremium }: Props) {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  return (
    <>
      <View style={styles.container}>
        {/* Logo */}
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>Holo</Text>
        </View>

        {/* Actions */}
        <View style={styles.actions}>
          <TouchableOpacity 
            style={styles.premiumButton} 
            activeOpacity={0.8}
            onPress={onOpenPremium}
          >
            <Crown size={16} color="#fbbf24" style={{ marginRight: 4 }} />
            <Text style={styles.premiumButtonText}>Premium</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconButton}>
            <Search size={22} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Bell size={22} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.settingsButton}
            onPress={() => setIsSettingsOpen(true)}
          >
            <Settings size={22} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      <SettingsModal 
        visible={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 50 : 40,
    paddingBottom: 15,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoText: {
    fontSize: 26,
    fontWeight: '900',
    fontStyle: 'italic',
    color: '#e50914', // Holo Red
    letterSpacing: -0.5,
    textShadowColor: 'rgba(229, 9, 20, 0.4)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 10,
  },
  actions: {
    flexDirection: 'row',
    gap: 16,
    alignItems: 'center',
  },
  iconButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingsButton: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  premiumButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(251, 191, 36, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(251, 191, 36, 0.4)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
  },
  premiumButtonText: {
    color: '#fbbf24',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
