import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, Search, Tv, User, Clapperboard } from 'lucide-react-native';

// Ekranlar
import SplashScreen from './components/SplashScreen';
import HomeScreen from './screens/HomeScreen';
import SearchScreen from './screens/SearchScreen';
import MoviesScreen from './screens/MoviesScreen';
import LiveScreen from './screens/LiveScreen';
import ProfileScreen from './screens/ProfileScreen';

const Tab = createBottomTabNavigator();

const HoloTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: '#0a0d16',
    card: '#0a0d16', // Tab bar color
    border: '#1e293b',
    primary: '#e50914', // Active tab color (Holo Red)
  },
};

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  return (
    <>
      <StatusBar style="light" />
      <NavigationContainer theme={HoloTheme}>
        <Tab.Navigator
          screenOptions={{
            headerShown: false,
            tabBarStyle: {
              backgroundColor: '#0a0d16', // Saytdagi kabi to'q rang
              borderTopWidth: 1, 
              borderTopColor: 'rgba(255,255,255,0.05)', // Juda yupqa border
              paddingTop: 8,
              paddingBottom: 8,
              minHeight: 65,
              elevation: 20,
              shadowColor: '#e50914',
              shadowOffset: { width: 0, height: -10 },
              shadowOpacity: 0.1,
              shadowRadius: 20,
            },
            tabBarActiveTintColor: '#e50914', // Holo Qizil aktiv rang
            tabBarInactiveTintColor: '#64748b', // Kulrang nofaol rang
            tabBarLabelStyle: {
              fontSize: 11,
              fontWeight: '600',
              marginTop: 4,
            }
          }}
        >
          <Tab.Screen 
            name="Asosiy" 
            component={HomeScreen} 
            options={{
              tabBarIcon: ({ color, size }) => <Home size={size} color={color} />
            }}
          />
          <Tab.Screen 
            name="Qidiruv" 
            component={SearchScreen} 
            options={{
              tabBarIcon: ({ color, size }) => <Search size={size} color={color} />
            }}
          />
          <Tab.Screen 
            name="Filmlar" 
            component={MoviesScreen} 
            options={{
              tabBarIcon: ({ color, size }) => <Clapperboard size={size} color={color} />
            }}
          />
          <Tab.Screen 
            name="Jonli TV" 
            component={LiveScreen} 
            options={{
              tabBarIcon: ({ color, size }) => <Tv size={size} color={color} />
            }}
          />
          <Tab.Screen 
            name="Profil" 
            component={ProfileScreen} 
            options={{
              tabBarIcon: ({ color, size }) => <User size={size} color={color} />
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </>
  );
}
