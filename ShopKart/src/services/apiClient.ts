// ShopKart Mobile App API Service
// Connects React Native app to Local Node.js + PostgreSQL Backend

import { Platform } from 'react-native';

const DEV_MACHINE_IP = '192.168.1.8';
const BASE_URL =
  Platform.OS === 'android'
    ? `http://${DEV_MACHINE_IP}:5000/api`
    : 'http://localhost:5000/api';

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
}

export interface SplashConfig {
  appName: string;
  tagline: string;
  subTagline: string;
  version: string;
  minSupportedVersion: string;
  isUnderMaintenance: boolean;
  logoIcon: string;
  primaryColor: string;
  accentColor: string;
  displayDurationMs: number;
}

export interface AppIntroConfig {
  languageButtonLabel: string;
  badgeText: string;
  title: string;
  subtitle: string;
  heroImageUrl: string;
  buttonText: string;
  benefits: string[];
}

export interface OnboardingSlide {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  image: string;
  icon: string;
  color: string;
}

export interface LanguageItem {
  id?: string;
  code?: string;
  name: string;
  nativeName: string;
  badge?: string;
  popular?: boolean;
}

export interface TranslationStrings {
  home?: string;
  categories?: string;
  cart?: string;
  wishlist?: string;
  orders?: string;
  profile?: string;
  search_placeholder?: string;
  [key: string]: any;
}

export interface CountryItem {
  code: string;
  name: string;
  nativeName?: string;
  currency: string;
  symbol?: string;
  phoneCode?: string;
  flag: string;
}

export interface LocationScreenConfig {
  badgeText?: string;
  title: string;
  subtitle: string;
  icon?: string;
  primaryButtonText?: string;
  secondaryButtonText?: string;
  allowButtonText?: string;
  manualButtonText?: string;
  skipText?: string;
  whyLocationHeading?: string;
  whyLocationPoints?: string[];
  features?: Array<{
    id: string;
    icon: string;
    iconColor?: string;
    title: string;
    subtitle: string;
  }>;
}

export interface LocationData {
  city: string;
  state: string;
  pincode?: string;
  postalCode?: string;
  district?: string;
  country: string;
  countryCode?: string;
  formattedAddress: string;
  latitude: number;
  longitude: number;
  accuracy?: string;
  detectedAt?: string;
  detectedVia?: string;
  detectionMethod?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  type: string;
  read: boolean;
  actionUrl?: string;
  badge?: string;
  imageUrl?: string;
  icon?: string;
  color?: string;
}

export interface NotificationScreenConfig {
  badgeText?: string;
  title: string;
  subtitle: string;
  icon?: string;
  featuresTitle?: string;
  allowButtonText?: string;
  skipButtonText?: string;
  primaryButtonText?: string;
  secondaryButtonText?: string;
  footerNote?: string;
  features?: Array<{
    id: string;
    icon: string;
    iconColor?: string;
    title: string;
    subtitle: string;
    badge?: string;
    color?: string;
  }>;
}

export const apiClient = {
  // 1. Fetch Dynamic Splash Config
  getSplashConfig: async (): Promise<ApiResponse<SplashConfig>> => {
    try {
      const response = await fetch(`${BASE_URL}/config/splash`);
      return await response.json();
    } catch (error) {
      console.warn('API getSplashConfig network error, falling back to local defaults:', error);
      return {
        success: false,
        data: {
          appName: 'ShopKart',
          tagline: 'India’s #1 Hyperlocal Marketplace',
          subTagline: 'Fastest Delivery • Best Prices • Verified Local Stores',
          version: '2.4.0',
          minSupportedVersion: '1.0.0',
          isUnderMaintenance: false,
          logoIcon: 'bag-handle',
          primaryColor: '#2874F0',
          accentColor: '#FB641B',
          displayDurationMs: 2500,
        },
      };
    }
  },

  // 2. Fetch App Intro Config
  getAppIntroConfig: async (): Promise<ApiResponse<AppIntroConfig>> => {
    try {
      const response = await fetch(`${BASE_URL}/config/intro`);
      return await response.json();
    } catch (error) {
      console.warn('API getAppIntroConfig network error, using local fallback:', error);
      return {
        success: false,
        data: {
          languageButtonLabel: 'English',
          badgeText: 'INDIA’S TRUSTED SHOPPING APP',
          title: 'Shop Daily Needs\nIn Just 10 Minutes',
          subtitle: 'Over 50,000+ top-rated products from authentic local verified merchants with express delivery at your doorstep.',
          heroImageUrl: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&q=80',
          buttonText: 'Get Started ➔',
          benefits: [
            '⚡ 10-Min Lightning Delivery',
            '🛡️ 100% Genuine & Quality Guaranteed',
            '💵 Best Price & Daily Fresh Deals',
            '🔄 Easy Instant Returns & Refunds',
          ],
        },
      };
    }
  },

  // 3. Fetch Onboarding 3-Step Slides
  getOnboardingSlides: async (): Promise<ApiResponse<OnboardingSlide[]>> => {
    try {
      const response = await fetch(`${BASE_URL}/config/onboarding-slides`);
      return await response.json();
    } catch (error) {
      console.warn('API getOnboardingSlides network error, using local fallback:', error);
      return {
        success: false,
        data: [
          {
            id: '1',
            step: 'DISCOVER',
            title: 'Thousands of Local Stores Around You',
            subtitle: 'Browse daily groceries, fresh vegetables, electronics, fashion and household items directly from verified local shops.',
            image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80',
            icon: 'storefront-outline',
            color: '#2874F0',
          },
          {
            id: '2',
            step: 'HYPERFAST',
            title: 'Instant Delivery to Your Doorstep',
            subtitle: 'Live order tracking with real-time GPS coordinates. Your package delivered safely in minutes, not days.',
            image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80',
            icon: 'flash-outline',
            color: '#FB641B',
          },
          {
            id: '3',
            step: 'SAVINGS',
            title: 'Unbeatable Discounts & Cashbacks',
            subtitle: 'Enjoy daily exclusive flash sales, bank instant card discounts, UPI cashbacks and zero delivery fees on your orders.',
            image: 'https://images.unsplash.com/photo-1607082349566-187342175e2f?w=800&q=80',
            icon: 'wallet-outline',
            color: '#388E3C',
          },
        ],
      };
    }
  },

  // 4. Fetch All Available Languages
  getLanguages: async (): Promise<ApiResponse<LanguageItem[]>> => {
    return apiClient.getLanguagesList();
  },
  getLanguagesList: async (): Promise<ApiResponse<LanguageItem[]>> => {
    try {
      const response = await fetch(`${BASE_URL}/config/languages`);
      return await response.json();
    } catch (error) {
      console.warn('API getLanguagesList network error, using local fallback:', error);
      return {
        success: false,
        data: [
          { id: 'en', code: 'en', name: 'English', nativeName: 'English', badge: 'Default', popular: true },
          { id: 'hi', code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', badge: 'Popular', popular: true },
          { id: 'ur', code: 'ur', name: 'Urdu', nativeName: 'اردو', badge: 'Popular', popular: true },
          { id: 'bn', code: 'bn', name: 'Bengali', nativeName: 'বাংলা', popular: true },
          { id: 'mr', code: 'mr', name: 'Marathi', nativeName: 'मराठी', popular: true },
          { id: 'te', code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
          { id: 'ta', code: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
          { id: 'gu', code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી' },
          { id: 'kn', code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
          { id: 'ml', code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം' },
          { id: 'pa', code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ' },
          { id: 'or', code: 'or', name: 'Odia', nativeName: 'ଓଡ଼ିଆ' },
        ],
      };
    }
  },

  // 5. Fetch Full Translation Bundle for a specific language
  getTranslations: async (langCode: string): Promise<ApiResponse<Record<string, string>>> => {
    try {
      const response = await fetch(`${BASE_URL}/config/translations/${langCode}`);
      return await response.json();
    } catch (error) {
      console.warn(`API getTranslations(${langCode}) network error:`, error);
      return { success: false, data: {} };
    }
  },

  // 6. Fetch Supported Countries List
  getCountries: async (): Promise<ApiResponse<CountryItem[]>> => {
    return apiClient.getCountriesList();
  },
  getCountriesList: async (): Promise<ApiResponse<CountryItem[]>> => {
    try {
      const response = await fetch(`${BASE_URL}/config/countries`);
      return await response.json();
    } catch (error) {
      console.warn('API getCountriesList network error, using local fallback:', error);
      return {
        success: false,
        data: [
          { code: 'IN', name: 'India', nativeName: 'भारत', currency: 'INR', symbol: '₹', phoneCode: '+91', flag: '🇮🇳' },
          { code: 'AE', name: 'United Arab Emirates', nativeName: 'دولة الإمارات العربية المتحدة', currency: 'AED', symbol: 'AED', phoneCode: '+971', flag: '🇦🇪' },
          { code: 'US', name: 'United States', nativeName: 'United States', currency: 'USD', symbol: '$', phoneCode: '+1', flag: '🇺🇸' },
          { code: 'GB', name: 'United Kingdom', nativeName: 'United Kingdom', currency: 'GBP', symbol: '£', phoneCode: '+44', flag: '🇬🇧' },
          { code: 'CA', name: 'Canada', nativeName: 'Canada', currency: 'CAD', symbol: 'CA$', phoneCode: '+1', flag: '🇨🇦' },
          { code: 'AU', name: 'Australia', nativeName: 'Australia', currency: 'AUD', symbol: 'A$', phoneCode: '+61', flag: '🇦🇺' },
          { code: 'SG', name: 'Singapore', nativeName: 'Singapore', currency: 'SGD', symbol: 'S$', phoneCode: '+65', flag: '🇸🇬' },
          { code: 'SA', name: 'Saudi Arabia', nativeName: 'المملكة العربية السعودية', currency: 'SAR', symbol: 'SAR', phoneCode: '+966', flag: '🇸🇦' },
        ],
      };
    }
  },

  // 7. Fetch Location Permission Screen Content
  getLocationScreenConfig: async (): Promise<ApiResponse<LocationScreenConfig>> => {
    return apiClient.getLocationPermissionConfig();
  },
  getLocationPermissionConfig: async (): Promise<ApiResponse<LocationScreenConfig>> => {
    try {
      const response = await fetch(`${BASE_URL}/config/location-screen`);
      return await response.json();
    } catch (error) {
      console.warn('API getLocationPermissionConfig network error, using fallback:', error);
      return {
        success: false,
        data: {
          badgeText: 'PRECISION HYPERLOCAL DELIVERY',
          title: 'Discover Stores & Fast Delivery Near You',
          subtitle: 'Allow ShopKart to access your device location to show real-time product stock, accurate delivery time estimates, and local shop deals.',
          primaryButtonText: 'Use Current Location 📍',
          secondaryButtonText: 'Enter Address Manually',
          whyLocationHeading: 'Why do we need your location?',
          whyLocationPoints: [
            'Show items available in your exact neighborhood warehouse',
            'Calculate exact lightning delivery time down to 10-15 minutes',
            'Connect directly with nearby verified local neighborhood merchants',
            'Provide accurate doorstep GPS delivery tracking without calling for directions',
          ],
        },
      };
    }
  },

  // 8. Auto-Detect User's Location from IP / GPS Coordinates
  detectLocation: async (coords?: { latitude: number; longitude: number }): Promise<ApiResponse<LocationData>> => {
    try {
      const response = await fetch(`${BASE_URL}/location/detect`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(coords || {}),
      });
      return await response.json();
    } catch (error) {
      console.warn('API detectLocation network error, returning fallback:', error);
      return {
        success: false,
        data: {
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400001',
          postalCode: '400001',
          district: 'Mumbai South',
          country: 'India',
          formattedAddress: 'Fort, Mumbai, Maharashtra 400001, India',
          latitude: 18.9322,
          longitude: 72.8347,
          accuracy: 'Estimated via Local Network',
          detectedAt: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
          detectedVia: 'Network IP',
          detectionMethod: 'Fallback Local Geocoder',
        },
      };
    }
  },

  // 9. Lookup Pincode
  lookupPincode: async (pincode: string): Promise<ApiResponse<{ pincode: string; city: string; state: string; district: string; areas: string[] }>> => {
    try {
      const response = await fetch(`${BASE_URL}/location/pincode/${pincode.trim()}`);
      return await response.json();
    } catch (error) {
      console.warn('API lookupPincode error:', error);
      return { success: false, message: 'Failed to lookup PIN code' };
    }
  },

  // 10. Fetch Notification Permission Screen Configuration
  getNotificationScreenConfig: async (): Promise<ApiResponse<NotificationScreenConfig>> => {
    try {
      const response = await fetch(`${BASE_URL}/config/notification-screen`);
      return await response.json();
    } catch (error) {
      console.warn('API getNotificationPermissionConfig error, using fallback:', error);
      return {
        success: false,
        data: {
          badgeText: 'STAY UPDATED IN REAL-TIME',
          title: 'Never Miss Order Updates & Big Flash Deals',
          subtitle: 'Enable notifications to receive minute-by-minute order tracking, delivery rider location alerts, and exclusive price drop deals.',
          featuresTitle: 'Why turn on notifications?',
          features: [
            {
              id: 'order_status',
              icon: 'bicycle-outline',
              title: 'Live Order Tracking',
              subtitle: 'Instant updates when rider picks up your order and arrives at your door',
              badge: 'Real-Time',
              color: '#2874F0',
            },
            {
              id: 'price_drop',
              icon: 'trending-down-outline',
              title: 'Flash Sale & Price Drops',
              subtitle: 'Early VIP access to 50-80% discounts and limited-time lightning deals',
              badge: 'Savings',
              color: '#FB641B',
            },
            {
              id: 'wallet_alerts',
              icon: 'wallet-outline',
              title: 'Refund & Wallet Cashbacks',
              subtitle: 'Get notified immediately whenever cashback or refund is credited',
              badge: 'Instant',
              color: '#388E3C',
            },
            {
              id: 'security_alerts',
              icon: 'shield-checkmark-outline',
              title: 'Account Security Alerts',
              subtitle: 'Prompt OTP and login notifications to keep your ShopKart account secure',
              badge: 'Security',
              color: '#8E24AA',
            },
          ],
          primaryButtonText: 'Allow Notifications 🔔',
          secondaryButtonText: 'Skip for Now',
          footerNote: 'You can change notification preferences anytime in Settings',
        },
      };
    }
  },

  // 11. Fetch Real App Notifications List
  getNotifications: async (): Promise<ApiResponse<NotificationItem[]>> => {
    return apiClient.getNotificationsList();
  },
  getNotificationsList: async (): Promise<ApiResponse<NotificationItem[]>> => {
    try {
      const response = await fetch(`${BASE_URL}/notifications`);
      return await response.json();
    } catch (error) {
      console.warn('API getNotificationsList error, using local fallback:', error);
      return {
        success: false,
        data: [
          {
            id: 'notif_1',
            title: 'Order Out for Delivery! 🚚',
            message: 'Your order #ORD-8492 is out for delivery. Rider Rahul is 6 mins away.',
            time: '5 mins ago',
            type: 'order',
            read: false,
            badge: 'Live Tracking',
          },
          {
            id: 'notif_2',
            title: 'Flash Sale Live Now! 🔥',
            message: 'Up to 70% off on Smart Electronics and Mobiles. Ends in 2 hours!',
            time: '1 hour ago',
            type: 'promo',
            read: false,
            badge: 'Flash Deal',
          },
          {
            id: 'notif_3',
            title: 'Cashback Credited 💵',
            message: '₹75 cashback credited to your ShopKart Wallet for UPI payment.',
            time: 'Yesterday',
            type: 'wallet',
            read: true,
          },
        ],
      };
    }
  },

  // 12. Mark a Notification as Read
  markNotificationRead: async (notificationId: string): Promise<ApiResponse<{ id: string; read: boolean }>> => {
    try {
      const response = await fetch(`${BASE_URL}/notifications/${notificationId}/read`, {
        method: 'PATCH',
      });
      return await response.json();
    } catch (error) {
      console.warn('API markNotificationRead network error:', error);
      return { success: false };
    }
  },

  // 13. Send OTP for User Registration via Gmail & Mobile
  sendRegistrationOtp: async (payload: {
    name: string;
    email: string;
    phone?: string;
    password: string;
  }): Promise<ApiResponse<{ email: string; phone?: string; devOtp?: string }>> => {
    try {
      const response = await fetch(`${BASE_URL}/auth/register/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      return await response.json();
    } catch (error) {
      console.error('sendRegistrationOtp Network Error:', error);
      return { success: false, message: 'Server unreachable. Please check backend connection.' };
    }
  },

  // 14. Verify Registration OTP and Create User in PostgreSQL
  verifyRegistrationOtp: async (payload: {
    email: string;
    otp: string;
  }): Promise<ApiResponse<{ user: { id: string; name: string; email: string; phone?: string; role: string }; token: string }>> => {
    try {
      const response = await fetch(`${BASE_URL}/auth/register/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      return await response.json();
    } catch (error) {
      console.error('verifyRegistrationOtp Network Error:', error);
      return { success: false, message: 'Server unreachable. Please check backend connection.' };
    }
  },

  // 15. Resend Registration OTP
  resendRegistrationOtp: async (email: string): Promise<ApiResponse<{ email: string; devOtp?: string }>> => {
    try {
      const response = await fetch(`${BASE_URL}/auth/register/resend-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      return await response.json();
    } catch (error) {
      console.error('resendRegistrationOtp Network Error:', error);
      return { success: false, message: 'Server unreachable. Please check backend connection.' };
    }
  },

  // 16. Fetch Products from PostgreSQL
  getProducts: async (): Promise<ApiResponse> => {
    try {
      const response = await fetch(`${BASE_URL}/products`);
      return await response.json();
    } catch (error) {
      console.error('Fetch Products Error:', error);
      return { success: false, data: [] };
    }
  },

  // 17. User Login
  login: async (email: string, password: string): Promise<ApiResponse> => {
    try {
      const response = await fetch(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      return await response.json();
    } catch (error) {
      console.error('Login Error:', error);
      return { success: false, message: 'Login failed' };
    }
  },

  // 18. Forgot Password - Send OTP to Gmail
  sendForgotPasswordOtp: async (email: string): Promise<ApiResponse> => {
    try {
      const response = await fetch(`${BASE_URL}/auth/forgot-password/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      return await response.json();
    } catch (error) {
      console.error('sendForgotPasswordOtp Error:', error);
      return { success: false, message: 'Unable to connect to server. Please check backend connection.' };
    }
  },

  // 19. Forgot Password - Verify OTP
  verifyForgotPasswordOtp: async (email: string, otp: string): Promise<ApiResponse> => {
    try {
      const response = await fetch(`${BASE_URL}/auth/forgot-password/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });
      return await response.json();
    } catch (error) {
      console.error('verifyForgotPasswordOtp Error:', error);
      return { success: false, message: 'Unable to connect to server. Please check backend connection.' };
    }
  },

  // 20. Reset Password
  resetPassword: async (email: string, newPassword: string, otp?: string): Promise<ApiResponse> => {
    try {
      const response = await fetch(`${BASE_URL}/auth/forgot-password/reset`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, newPassword, otp }),
      });
      return await response.json();
    } catch (error) {
      console.error('resetPassword Error:', error);
      return { success: false, message: 'Unable to connect to server. Please check backend connection.' };
    }
  },

  // 21. Social Login (Google / Apple / Facebook)
  socialLogin: async (payload: {
    provider: 'Google' | 'Apple' | 'Facebook';
    email: string;
    name?: string;
    avatar?: string;
  }): Promise<ApiResponse<{ user: { id: string; name: string; email: string; phone?: string; role: string }; token: string }>> => {
    try {
      const response = await fetch(`${BASE_URL}/auth/social-login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      return await response.json();
    } catch (error) {
      console.error('socialLogin Error:', error);
      return { success: false, message: 'Unable to connect to server. Please check backend connection.' };
    }
  },

  // 22. Mobile Login - Send OTP
  sendMobileLoginOtp: async (phone: string): Promise<ApiResponse<{ phone: string; otp?: string; isExistingUser: boolean }>> => {
    try {
      const response = await fetch(`${BASE_URL}/auth/mobile-login/send-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone }),
      });
      return await response.json();
    } catch (error) {
      console.error('sendMobileLoginOtp Error:', error);
      return { success: false, message: 'Unable to connect to server. Please check backend connection.' };
    }
  },

  // 23. Mobile Login - Verify OTP
  verifyMobileLoginOtp: async (
    phone: string,
    otp: string
  ): Promise<ApiResponse<{ user: { id: string; name: string; email: string; phone?: string; role: string }; token: string }>> => {
    try {
      const response = await fetch(`${BASE_URL}/auth/mobile-login/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, otp }),
      });
      return await response.json();
    } catch (error) {
      console.error('verifyMobileLoginOtp Error:', error);
      return { success: false, message: 'Unable to connect to server. Please check backend connection.' };
    }
  },

  // 24. Get User Profile from PostgreSQL
  getUserProfile: async (email: string): Promise<ApiResponse<{ user: { id: string; name: string; email: string; phone?: string; role: string; avatar?: string } }>> => {
    try {
      const response = await fetch(`${BASE_URL}/auth/profile?email=${encodeURIComponent(email)}`);
      return await response.json();
    } catch (error) {
      console.error('getUserProfile Error:', error);
      return { success: false, message: 'Failed to fetch user profile' };
    }
  },

  // 25. Update User Profile in PostgreSQL
  updateUserProfile: async (payload: {
    currentEmail: string;
    name?: string;
    phone?: string;
    email?: string;
    avatar?: string;
  }): Promise<ApiResponse<{ user: { id: string; name: string; email: string; phone?: string; role: string; avatar?: string } }>> => {
    try {
      const response = await fetch(`${BASE_URL}/auth/profile`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      return await response.json();
    } catch (error) {
      console.error('updateUserProfile Error:', error);
      return { success: false, message: 'Failed to update user profile' };
    }
  },

  // 26. Change User Password in PostgreSQL
  changePassword: async (payload: {
    email: string;
    currentPassword: string;
    newPassword: string;
  }): Promise<ApiResponse> => {
    try {
      const response = await fetch(`${BASE_URL}/auth/change-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      return await response.json();
    } catch (error) {
      console.error('changePassword Error:', error);
      return { success: false, message: 'Failed to update password' };
    }
  },

  // 27. Delete Account Permanently from PostgreSQL
  deleteAccount: async (payload: {
    email: string;
    reason?: string;
  }): Promise<ApiResponse> => {
    try {
      const response = await fetch(`${BASE_URL}/auth/delete-account`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      return await response.json();
    } catch (error) {
      console.error('deleteAccount Error:', error);
      return { success: false, message: 'Failed to delete account' };
    }
  },
};

export default apiClient;
