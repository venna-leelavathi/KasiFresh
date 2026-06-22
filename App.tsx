import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, Platform } from 'react-native';
import Login from './screens/login';
import VerifyOtp from './screens/verifyotp';
import HomeScreen from './screens/homepage';
import Cart from './screens/cart';

type AppScreen = 'splash' | 'login' | 'verify' | 'dashboard' | 'cart';

const getInitialScreen = (): AppScreen => {
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    const path = window.location.pathname;
    if (path === '/cart') return 'cart';
    if (path === '/verify') return 'verify';
    if (path === '/login') return 'login';
    if (path === '/' || path === '/dashboard') return 'dashboard';
  }
  return 'login';
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>(getInitialScreen);
  const [phoneNumber, setPhoneNumber] = useState('');

  const navigateTo = (screen: AppScreen, path: string) => {
    setCurrentScreen(screen);
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      window.history.pushState(null, '', path);
    }
  };

  useEffect(() => {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      const handlePopState = () => {
        const path = window.location.pathname;
        if (path === '/cart') {
          setCurrentScreen('cart');
        } else if (path === '/verify') {
          setCurrentScreen('verify');
        } else if (path === '/login') {
          setCurrentScreen('login');
        } else {
          setCurrentScreen('dashboard');
        }
      };

      window.addEventListener('popstate', handlePopState);
      return () => {
        window.removeEventListener('popstate', handlePopState);
      };
    }
  }, []);

  const handleSendOtp = (phone: string) => {
    setPhoneNumber(phone);
    navigateTo('verify', '/verify');
  };

  const handleVerifyOtp = (otp: string) => {
    navigateTo('dashboard', '/');
  };

  const handleBackToLogin = () => {
    navigateTo('login', '/login');
  };

  const handleLogout = () => {
    setPhoneNumber('');
    navigateTo('login', '/login');
  };

  if (currentScreen === 'login') {
    return <Login onNavigateToOtp={handleSendOtp} />;
  }

  if (currentScreen === 'verify') {
    return (
      <VerifyOtp
        phoneNumber={phoneNumber}
        onVerify={handleVerifyOtp}
        onBack={handleBackToLogin}
      />
    );
  }

  if (currentScreen === 'cart') {
    return (
      <Cart
        onNavigateToHome={() => navigateTo('dashboard', '/')}
        onNavigateToLogin={() => navigateTo('login', '/login')}
      />
    );
  }

  return (
    <HomeScreen
      isLoggedIn={true}
      phoneNumber={phoneNumber}
      onLogout={handleLogout}
      onLoginPress={() => navigateTo('login', '/login')}
      onNavigateToCart={() => navigateTo('cart', '/cart')}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FDF5',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: '800',
    color: '#2E7D32',
    marginBottom: 8,
  },
  phoneInfo: {
    fontSize: 14,
    color: '#666',
    marginBottom: 32,
    fontWeight: '500',
  },
  logoutButton: {
    backgroundColor: '#F57C00',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
    shadowColor: '#F57C00',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  logoutText: {
    color: 'white',
    fontSize: 15,
    fontWeight: '700',
  },
});
