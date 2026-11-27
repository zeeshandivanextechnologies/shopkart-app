import React, { createContext, useContext, useState, useEffect } from 'react';
import { apiClient, TranslationStrings } from '../services/apiClient';

interface LanguageContextType {
  currentLanguage: string;
  translations: TranslationStrings;
  t: (key: keyof TranslationStrings) => string;
  changeLanguage: (langId: string) => Promise<void>;
  loading: boolean;
}

const DEFAULT_TRANSLATIONS: TranslationStrings = {
  home: 'Home',
  categories: 'Categories',
  cart: 'Cart',
  wishlist: 'Wishlist',
  orders: 'Orders',
  profile: 'Profile',
  searchPlaceholder: 'Search brands, shoes, tech, clothing...',
  explorePlus: 'Explore Plus ✨',
  notifications: 'Notifications',

  trendingDeals: 'Trending Deals of the Day 🔥',
  trendingSubtitle: 'Special handpicked discounts for you',
  fastDelivery: 'Fast Delivery',
  genuine100: '100% Genuine',
  easyReturns: 'Easy Returns',
  flashSale: 'Flash Sale',
  dealsOffers: 'Deals & Offers',
  topBrands: 'Top Brands',
  featured: 'Featured',
  bestSellers: 'Best Sellers',
  newArrivals: 'New Arrivals',
  allCategories: 'All Categories',

  myCart: 'My Cart',
  priceDetails: 'Price Details',
  totalAmount: 'Total Amount',
  placeOrder: 'Place Order ➔',
  applyCoupon: 'Apply Coupon',
  freeDeliveryText: 'FREE Delivery',
  savedForLater: 'Saved For Later',

  myWishlist: 'My Wishlist',
  savedItems: 'Saved Items',
  myOrders: 'My Orders',
  trackOrder: 'Track Order',
  orderStatus: 'Order Status',

  myAccount: 'My Account',
  deliveryAddresses: 'Delivery Addresses',
  paymentMethods: 'Payment Methods',
  helpSupport: 'Help & 24/7 Support',
  appSettings: 'Settings & Privacy',
  logOut: 'Log Out',
  editProfile: 'Edit Profile',

  exploreShopKart: 'Explore ShopKart ➔',
  freeDelivery: 'Free Express Delivery across India',
  welcomeBadge: 'WELCOME TO SHOPKART',
  allShoppingNeeds: 'All Your Shopping Needs In One Pocket',
  continueSelection: 'Continue with Selection ➔',
  chooseLanguage: 'Choose Language',
  selectPreferredLanguage: 'Select Your Preferred Language',
  selectLanguageSubtitle: 'अपनी पसंदीदा भाषा चुनें और खरीदारी शुरू करें',
  addToCart: 'Add to Cart',
  buyNow: 'Buy Now',
  enableLocation: 'Enable Device Location',
  allowLocation: 'Allow Location Access',
  enterAddressManually: 'Enter Address Manually',
  turnOnNotifications: 'Turn On Notifications',
  maybeLater: 'Maybe Later',
};

const LanguageContext = createContext<LanguageContextType>({
  currentLanguage: 'en',
  translations: DEFAULT_TRANSLATIONS,
  t: (key) => DEFAULT_TRANSLATIONS[key] || String(key),
  changeLanguage: async () => {},
  loading: false,
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState<string>('en');
  const [translations, setTranslations] = useState<TranslationStrings>(DEFAULT_TRANSLATIONS);
  const [loading, setLoading] = useState(false);

  const changeLanguage = async (langId: string) => {
    setCurrentLanguage(langId);
    setLoading(true);
    try {
      const res = await apiClient.getTranslations(langId);
      if (res.data) {
        setTranslations(res.data);
      }
    } catch (err) {
      console.warn('Failed to load translations for', langId, err);
    } finally {
      setLoading(false);
    }
  };

  const t = (key: keyof TranslationStrings): string => {
    return translations[key] || DEFAULT_TRANSLATIONS[key] || String(key);
  };

  return (
    <LanguageContext.Provider
      value={{
        currentLanguage,
        translations,
        t,
        changeLanguage,
        loading,
      }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
