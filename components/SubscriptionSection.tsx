import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Crown, Check, X } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const plans = [
  {
    id: '1',
    name: 'Mobil',
    price: '19,000',
    period: 'so\'m / oy',
    features: ['1 ta qurilmada', 'SD sifat', 'Reklamalar bilan', 'Offline yuklab olish'],
    color: '#fff',
  },
  {
    id: '2',
    name: 'Standart',
    price: '39,000',
    period: 'so\'m / oy',
    features: ['2 ta qurilmada', 'Full HD sifat', 'Reklamasiz', 'Offline yuklab olish'],
    color: '#fff',
    popular: true,
  },
  {
    id: '3',
    name: 'Premium',
    price: '59,000',
    period: 'so\'m / oy',
    features: ['4 ta qurilmada', '4K Ultra HD sifat', 'Reklamasiz', 'Offline yuklab olish'],
    color: '#fff',
  },
  {
    id: '4',
    name: 'Oilaviy',
    price: '89,000',
    period: 'so\'m / oy',
    features: ['6 ta qurilmada', '4K Ultra HD sifat', 'Reklamasiz', 'Offline yuklab olish'],
    color: '#fff',
  },
];

interface Props {
  visible: boolean;
  onClose: () => void;
}

export default function SubscriptionSection({ visible, onClose }: Props) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 600, useNativeDriver: true }),
    ]).start();
  }, [visible]);

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.modalOverlay}>
        <SafeAreaView style={styles.modalContainer}>
          <Animated.View style={[styles.container, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
            <View style={styles.header}>
              <View style={styles.headerLeft}>
                <View style={styles.iconContainer}>
                  <Crown color="#fbbf24" size={18} />
                </View>
                <Text style={styles.title}>Premium Obuna</Text>
              </View>
              
              <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                <X color="#fff" size={24} />
              </TouchableOpacity>
            </View>

            <Animated.ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.scrollContent}
              snapToInterval={280 + 12} // card width + margin
              decelerationRate="fast"
            >
        {plans.map((plan) => (
          <View 
            key={plan.id} 
            style={[
              styles.card, 
              plan.popular ? styles.cardPopular : styles.cardNormal,
              { borderColor: plan.popular ? '#e50914' : 'rgba(255,255,255,0.1)' }
            ]}
          >
            {plan.popular && (
              <View style={styles.popularBadge}>
                <Text style={styles.popularBadgeText}>ENG MASHHUR</Text>
              </View>
            )}
            
            <Text style={[styles.planName, { color: plan.color }]}>{plan.name}</Text>
            <View style={styles.priceContainer}>
              <Text style={styles.price}>{plan.price}</Text>
              <Text style={styles.period}>{plan.period}</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.featuresList}>
              {plan.features.map((feat, idx) => (
                <View key={idx} style={styles.featureItem}>
                  <Check size={14} color="#e50914" style={{ marginRight: 8 }} />
                  <Text style={styles.featureText}>{feat}</Text>
                </View>
              ))}
            </View>

            <TouchableOpacity 
              style={[styles.button, { backgroundColor: plan.popular ? '#e50914' : 'rgba(255,255,255,0.05)' }]}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>
                Tanlash
              </Text>
            </TouchableOpacity>
          </View>
        ))}
            </Animated.ScrollView>
          </Animated.View>
        </SafeAreaView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    justifyContent: 'center',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  container: { paddingVertical: 20 },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 20, marginBottom: 16,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  iconContainer: {
    width: 28, height: 28, borderRadius: 8, backgroundColor: 'rgba(251, 191, 36, 0.15)',
    borderWidth: 1, borderColor: 'rgba(251, 191, 36, 0.3)', alignItems: 'center', justifyContent: 'center', marginRight: 8,
  },
  title: { color: '#fff', fontSize: 18, fontWeight: '700' },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  scrollContent: { paddingHorizontal: 14, paddingVertical: 20, alignItems: 'center' },
  card: {
    width: 250,
    borderRadius: 12,
    padding: 20,
    marginHorizontal: 8,
    borderWidth: 1,
    position: 'relative',
    backgroundColor: '#121212',
  },
  cardNormal: {
    borderColor: 'rgba(255,255,255,0.05)',
  },
  cardPopular: {
    borderColor: '#e50914',
    backgroundColor: '#161212',
  },
  popularBadge: {
    position: 'absolute',
    top: -12,
    alignSelf: 'center',
    backgroundColor: '#e50914',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    zIndex: 10,
  },
  popularBadgeText: {
    color: '#fff',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  planName: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  price: {
    color: '#fff',
    fontSize: 32,
    fontWeight: '900',
    marginRight: 6,
  },
  period: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 12,
    fontWeight: '500',
    marginTop: 6,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.1)',
    marginVertical: 16,
  },
  featuresList: {
    gap: 10,
    marginBottom: 20,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featureText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    fontWeight: '500',
  },
  button: {
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 'auto',
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#fff',
  },
});
