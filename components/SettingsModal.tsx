import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, ScrollView, Alert, Linking, SafeAreaView } from 'react-native';
import { X, Globe, Palette, Phone, User, Info, LogOut, ChevronRight } from 'lucide-react-native';

interface SettingsModalProps {
  visible: boolean;
  onClose: () => void;
}

export default function SettingsModal({ visible, onClose }: SettingsModalProps) {
  
  const handlePress = (id: string) => {
    switch(id) {
      case 'language':
        Alert.alert("Tillar", "Ilova tilini tanlang:\n\n- O'zbekcha\n- Русский\n- English");
        break;
      case 'theme':
        Alert.alert("Fon sozlamalari", "Tez orada Tungi va Kunduzgi rejim to'liq ishga tushadi.");
        break;
      case 'contact':
        Linking.openURL('mailto:support@holo.uz').catch(() => {
          Alert.alert("Xato", "Pochta ilovasi topilmadi.");
        });
        break;
      case 'account':
        Alert.alert("Hisob", "Sizning shaxsiy ma'lumotlaringiz yuklanmoqda...");
        break;
      case 'about':
        Alert.alert("Ilova haqida", "Holo TV versiya 1.0.0\nBarcha huquqlar himoyalangan.");
        break;
    }
  };

  const handleLogout = () => {
    Alert.alert("Tizimdan chiqish", "Haqiqatan ham hisobdan chiqmoqchimisiz?", [
      { text: "Yo'q", style: "cancel" },
      { text: "Ha", style: "destructive", onPress: () => {
        Alert.alert("Muvaffaqiyatli", "Hisobingizdan chiqildi.");
        onClose();
      }}
    ]);
  };

  const settingsOptions = [
    { id: 'language', icon: Globe, title: 'Tillar', subtitle: "Ilova tilini o'zgartirish" },
    { id: 'theme', icon: Palette, title: 'Fon', subtitle: "Tungi yoki kunduzgi rejim" },
    { id: 'contact', icon: Phone, title: 'Biz bilan aloqa', subtitle: "Qo'llab-quvvatlash xizmati" },
    { id: 'account', icon: User, title: 'Hisob sozlamalari', subtitle: "Shaxsiy ma'lumotlar" },
    { id: 'about', icon: Info, title: 'Ilova haqida', subtitle: "Versiya 1.0.0" },
  ];

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={false}
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <X color="#fff" size={28} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Sozlamalar</Text>
          <View style={{ width: 28 }} />
        </View>

        {/* Settings List */}
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.listContainer}>
            {settingsOptions.map((item) => (
              <TouchableOpacity 
                key={item.id} 
                style={styles.optionItem} 
                activeOpacity={0.7}
                onPress={() => handlePress(item.id)}
              >
                <View style={styles.iconContainer}>
                  <item.icon color="#e50914" size={22} />
                </View>
                <View style={styles.textContainer}>
                  <Text style={styles.optionTitle}>{item.title}</Text>
                  <Text style={styles.optionSubtitle}>{item.subtitle}</Text>
                </View>
                <ChevronRight color="#64748b" size={20} />
              </TouchableOpacity>
            ))}
          </View>

          {/* Logout Button */}
          <TouchableOpacity 
            style={styles.logoutButton} 
            activeOpacity={0.7}
            onPress={handleLogout}
          >
            <LogOut color="#ef4444" size={20} />
            <Text style={styles.logoutText}>Tizimdan chiqish</Text>
          </TouchableOpacity>
          
          <Text style={styles.versionText}>Holo App v1.0.0</Text>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0d16', // Ilova bilan bir xil to'q fon
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  closeButton: {
    padding: 5,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  listContainer: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 16,
    overflow: 'hidden',
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(229, 9, 20, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  textContainer: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  optionSubtitle: {
    fontSize: 13,
    color: '#94a3b8',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    marginTop: 30,
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.3)',
  },
  logoutText: {
    color: '#ef4444',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  versionText: {
    textAlign: 'center',
    color: '#64748b',
    marginTop: 20,
    marginBottom: 40,
    fontSize: 12,
  }
});
