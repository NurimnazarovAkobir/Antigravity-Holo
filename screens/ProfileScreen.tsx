import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Switch,
} from 'react-native';
import {
  Settings,
  Clock,
  Download,
  Globe,
  Moon,
  LogOut,
  ChevronRight,
} from 'lucide-react-native';
import AuthScreen from './AuthScreen';

export default function ProfileScreen() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  if (!isAuthenticated) {
    return <AuthScreen onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profil</Text>
        <TouchableOpacity style={styles.headerIcon}>
          <Settings size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* User Card */}
        <TouchableOpacity style={styles.userCard} activeOpacity={0.8}>
          <Image source={{ uri: 'https://i.pravatar.cc/150' }} style={styles.avatar} />
          <View style={styles.userInfo}>
            <Text style={styles.userName}>Abrorbek</Text>
            <Text style={styles.userEmail}>abrorbek@gmail.com</Text>
          </View>
          <ChevronRight size={20} color="#6b7280" />
        </TouchableOpacity>

        {/* Menu Items */}
        <View style={styles.menuGroup}>
          
          <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
            <View style={styles.menuItemLeft}>
              <Clock size={20} color="#9ca3af" style={styles.menuIcon} />
              <Text style={styles.menuText}>Ko'rish tarixi</Text>
            </View>
            <ChevronRight size={20} color="#6b7280" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
            <View style={styles.menuItemLeft}>
              <Download size={20} color="#9ca3af" style={styles.menuIcon} />
              <Text style={styles.menuText}>Yuklamalar</Text>
            </View>
            <ChevronRight size={20} color="#6b7280" />
          </TouchableOpacity>
        </View>

        <View style={styles.menuGroup}>
          <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
            <View style={styles.menuItemLeft}>
              <Settings size={20} color="#9ca3af" style={styles.menuIcon} />
              <Text style={styles.menuText}>Sozlamalar</Text>
            </View>
            <ChevronRight size={20} color="#6b7280" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
            <View style={styles.menuItemLeft}>
              <Globe size={20} color="#9ca3af" style={styles.menuIcon} />
              <Text style={styles.menuText}>Til</Text>
            </View>
            <View style={styles.menuRight}>
              <Text style={styles.menuValue}>O'zbekcha</Text>
              <ChevronRight size={20} color="#6b7280" />
            </View>
          </TouchableOpacity>

          <View style={styles.menuItem}>
            <View style={styles.menuItemLeft}>
              <Moon size={20} color="#9ca3af" style={styles.menuIcon} />
              <Text style={styles.menuText}>Dark mode</Text>
            </View>
            <Switch 
              value={isDarkMode} 
              onValueChange={setIsDarkMode}
              trackColor={{ false: '#374151', true: '#e50914' }}
              thumbColor="#fff"
            />
          </View>
        </View>

        <View style={styles.menuGroup}>
          <TouchableOpacity style={styles.menuItem} activeOpacity={0.7} onPress={() => setIsAuthenticated(false)}>
            <View style={styles.menuItemLeft}>
              <LogOut size={20} color="#ef4444" style={styles.menuIcon} />
              <Text style={[styles.menuText, { color: '#ef4444' }]}>Chiqish</Text>
            </View>
          </TouchableOpacity>
        </View>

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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },
  headerIcon: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#171717',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#1e293b',
    marginRight: 16,
  },
  editAvatarButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#e50914',
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#0a0d16',
  },
  userInfo: {
    marginLeft: 20,
    flex: 1,
  },
  userName: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 4,
  },
  userEmail: {
    color: '#9ca3af',
    fontSize: 14,
    marginBottom: 0, // removed bottom margin since premium badge is gone
  },
  menuGroup: {
    backgroundColor: '#171717',
    borderRadius: 16,
    paddingVertical: 8,
    marginBottom: 16,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuIcon: {
    marginRight: 16,
  },
  menuText: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
  menuRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuValue: {
    color: '#9ca3af',
    fontSize: 14,
    marginRight: 4,
  },
});
