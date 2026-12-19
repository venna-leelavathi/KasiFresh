import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Platform,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Import all screens
import LanguageSelection from './screens/lanuageselection';
import Login from './screens/login';
import VerifyOtp from './screens/verifyotp';
import HomeScreen from './screens/homepage';
import ProductDetailsScreen from './screens/Productdetails';
import Cart from './screens/cart';
import OrderConfirmationScreen from './screens/orderconfirmation';
import MyOrders from './screens/myorders';
import Profile from './screens/profile';
import HelpSupport from './screens/helpsupport';
import AddressScreen from './screens/addressscreen';
import CategoriesScreen from './screens/categories';
import FaqsScreen from './screens/faqs';
import FreshCartLayout, { Page } from './screens/sidebar';

// Define the available screens
type AppScreen =
  | 'languageselection'
  | 'login'
  | 'verify'
  | 'dashboard'
  | 'productdetails'
  | 'cart'
  | 'orderconfirmation'
  | 'orders'
  | 'profile'
  | 'helpsupport'
  | 'address'
  | 'categories'
  | 'faqs'
  | 'sidebar';

// Define route matching
interface Route {
  path: string;
  screen: AppScreen;
  label: string;
  icon: string;
}

const ROUTES: Route[] = [
  { path: '/languageselection', screen: 'languageselection', label: 'Language Selection', icon: 'globe-outline' },
  { path: '/login', screen: 'login', label: 'Login', icon: 'log-in-outline' },
  { path: '/verify', screen: 'verify', label: 'Verify OTP', icon: 'shield-checkmark-outline' },
  { path: '/', screen: 'dashboard', label: 'Home Page', icon: 'home-outline' },
  { path: '/productdetails', screen: 'productdetails', label: 'Product Details', icon: 'search-outline' },
  { path: '/cart', screen: 'cart', label: 'Cart', icon: 'cart-outline' },
  { path: '/orderconfirmation', screen: 'orderconfirmation', label: 'Order Confirmation', icon: 'checkmark-circle-outline' },
  { path: '/orders', screen: 'orders', label: 'My Orders', icon: 'receipt-outline' },
  { path: '/profile', screen: 'profile', label: 'Profile', icon: 'person-outline' },
  { path: '/helpsupport', screen: 'helpsupport', label: 'Help & Support', icon: 'help-circle-outline' },
  { path: '/address', screen: 'address', label: 'Saved Addresses', icon: 'map-outline' },
  { path: '/categories', screen: 'categories', label: 'Categories Grid', icon: 'grid-outline' },
  { path: '/faqs', screen: 'faqs', label: 'FAQs Accordion', icon: 'information-circle-outline' },
  { path: '/sidebar', screen: 'sidebar', label: 'Sidebar Layout', icon: 'menu-outline' },
];

const getScreenFromPath = (path: string): AppScreen => {
  const match = ROUTES.find((r) => r.path === path);
  if (match) return match.screen;
  if (path === '/home' || path === '/dashboard') return 'dashboard';
  return 'languageselection'; // Default landing screen
};

const getPathFromScreen = (screen: AppScreen): string => {
  const match = ROUTES.find((r) => r.screen === screen);
  return match ? match.path : '/';
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>(() => {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      return getScreenFromPath(window.location.pathname);
    }
    return 'languageselection';
  });

  const [phoneNumber, setPhoneNumber] = useState('9876543210');
  const [devOtp, setDevOtp] = useState<string | undefined>(undefined);

  // Router Navigate function
  const navigateTo = (screen: AppScreen, path?: string) => {
    setCurrentScreen(screen);
    const targetPath = path || getPathFromScreen(screen);
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      window.history.pushState(null, '', targetPath);
    }
  };

  // Sync browser back/forward buttons
  useEffect(() => {
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      const handlePopState = () => {
        const screen = getScreenFromPath(window.location.pathname);
        setCurrentScreen(screen);
      };
      window.addEventListener('popstate', handlePopState);
      return () => window.removeEventListener('popstate', handlePopState);
    }
  }, []);

  // Back button callbacks
  const handleBackToLogin = () => navigateTo('login');
  const handleLogout = () => {
    setPhoneNumber('');
    navigateTo('login');
  };

  const mapAppScreenToPage = (screen: AppScreen): Page | null => {
    const mapping: Partial<Record<AppScreen, Page>> = {
      dashboard: "home",
      categories: "categories",
      productdetails: "productdetails",
      cart: "cart",
      orderconfirmation: "orderconfirmation",
      orders: "orders",
      profile: "account",
      helpsupport: "help",
      address: "addresses",
      faqs: "faqs",
      sidebar: "home",
    };
    return mapping[screen] || null;
  };

  // Render active screen
  const renderScreen = () => {
    const page = mapAppScreenToPage(currentScreen);
    if (page) {
      return (
        <FreshCartLayout
          activePage={page}
          onNavigate={(targetPage, targetPath) => {
            const backMapping: Record<Page, AppScreen> = {
              home: "dashboard",
              categories: "categories",
              productdetails: "productdetails",
              cart: "cart",
              orderconfirmation: "orderconfirmation",
              orders: "orders",
              account: "profile",
              help: "helpsupport",
              addresses: "address",
              faqs: "faqs",
              payment: "sidebar",
              offers: "sidebar",
            };
            navigateTo(backMapping[targetPage] || "dashboard", targetPath);
          }}
          onLogout={handleLogout}
        />
      );
    }

    switch (currentScreen) {
      case 'languageselection':
        return <LanguageSelection onContinue={() => navigateTo('login')} />;
      case 'login':
        return (
          <Login
            onNavigateToOtp={(phone, otp) => {
              setPhoneNumber(phone);
              setDevOtp(otp);
              navigateTo('verify');
            }}
          />
        );
      case 'verify':
        return (
          <VerifyOtp
            phoneNumber={phoneNumber}
            devOtp={devOtp}
            onVerify={() => navigateTo('dashboard')}
            onBack={handleBackToLogin}
          />
        );
      default:
        return <LanguageSelection onContinue={() => navigateTo('login')} />;
    }
  };

  return (
    <SafeAreaView style={styles.appShell}>
      <StatusBar style="auto" />
      
      {/* Active Screen Render */}
      <View style={styles.screenWrapper}>{renderScreen()}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  appShell: {
    flex: 1,
    backgroundColor: '#F8FDF5',
  },
  screenWrapper: {
    flex: 1,
  },
});
