import { sendResponse } from '../utils/apiResponse.js';

// Controller to return dynamic splash / app configuration
export const getSplashConfig = async (req, res) => {
  try {
    const splashConfig = {
      appName: 'ShopKart',
      tagline: "India's Favorite Shopping Destination",
      subTagline: '100% Secure & Authentic Indian Marketplace',
      version: '1.0.0',
      minSupportedVersion: '1.0.0',
      isUnderMaintenance: false,
      logoIcon: 'bag-handle',
      primaryColor: '#2874F0',
      accentColor: '#FFD700',
      displayDurationMs: 2200,
      features: {
        voiceSearchEnabled: true,
        flashSaleEnabled: true,
        guestCheckoutAllowed: true,
      },
    };

    return sendResponse(res, 200, true, 'Splash config fetched successfully', splashConfig);
  } catch (error) {
    console.error('Error fetching splash config:', error);
    return sendResponse(res, 500, false, 'Failed to fetch splash config');
  }
};

// Controller to return dynamic AppIntroScreen configuration
export const getAppIntroConfig = async (req, res) => {
  try {
    const introConfig = {
      languageButtonLabel: 'English / हिन्दी',
      badgeText: 'WELCOME TO SHOPKART',
      title: 'All Your Shopping Needs In One Pocket',
      subtitle:
        'Discover over 10,000+ top brand electronics, footwear, trendsetting fashion, and daily lifestyle essentials.',
      heroImageUrl:
        'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80',
      buttonText: 'Explore ShopKart ➔',
      benefits: [
        'Free Express Delivery across India',
        'Flat ₹200 OFF on your first purchase',
        '7-Day Easy Replacement & Return Policy',
      ],
    };

    return sendResponse(res, 200, true, 'App intro config fetched successfully', introConfig);
  } catch (error) {
    console.error('Error fetching app intro config:', error);
    return sendResponse(res, 500, false, 'Failed to fetch app intro config');
  }
};

// Controller to return dynamic OnboardingFlowScreen slides
export const getOnboardingFlowSlides = async (req, res) => {
  try {
    const slides = [
      {
        id: '1',
        step: 'STEP 1 OF 3',
        title: 'Discover 10,000+ Genuine Brands',
        subtitle:
          'Shop the latest trending footwear, gadgets, and apparel from global verified brands with easy size guides.',
        image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80',
        icon: 'search-outline',
        color: '#2874F0',
      },
      {
        id: '2',
        step: 'STEP 2 OF 3',
        title: 'Ultra-Fast Delivery At Your Doorstep',
        subtitle:
          'Lightning-fast delivery with live GPS order tracking and hassle-free 7 days replacement guarantee.',
        image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80',
        icon: 'flash-outline',
        color: '#FB641B',
      },
      {
        id: '3',
        step: 'STEP 3 OF 3',
        title: '100% Safe Payments & Cash on Delivery',
        subtitle:
          'Pay seamlessly with UPI, Credit/Debit cards, EMI, or simply pay in cash when the delivery agent arrives.',
        image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80',
        icon: 'shield-checkmark-outline',
        color: '#388E3C',
      },
    ];

    return sendResponse(res, 200, true, 'Onboarding slides fetched successfully', slides);
  } catch (error) {
    console.error('Error fetching onboarding slides:', error);
    return sendResponse(res, 500, false, 'Failed to fetch onboarding slides');
  }
};

// Controller to return supported languages list
export const getLanguagesList = async (req, res) => {
  try {
    const languages = [
      { id: 'en', name: 'English', nativeName: 'English', popular: true },
      { id: 'hi', name: 'Hindi', nativeName: 'हिन्दी', popular: true },
      { id: 'bn', name: 'Bengali', nativeName: 'বাংলা' },
      { id: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
      { id: 'mr', name: 'Marathi', nativeName: 'मराठी' },
      { id: 'ta', name: 'Tamil', nativeName: 'தமிழ்' },
      { id: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી' },
      { id: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
      { id: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ' },
    ];

    return sendResponse(res, 200, true, 'Languages list fetched successfully', languages);
  } catch (error) {
    console.error('Error fetching languages list:', error);
    return sendResponse(res, 500, false, 'Failed to fetch languages list');
  }
};

// Helper to convert 2-letter ISO code to Flag Emoji
const isoToFlag = (iso2) => {
  if (!iso2 || typeof iso2 !== 'string' || iso2.length !== 2) return '🌐';
  const codePoints = iso2
    .toUpperCase()
    .split('')
    .map((char) => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
};

// In-memory cache for worldwide countries list to ensure fast responses
let cachedCountries = null;

// Controller to return comprehensive worldwide countries & currencies list (250 countries)
export const getCountriesList = async (req, res) => {
  try {
    if (cachedCountries && cachedCountries.length > 0) {
      return sendResponse(res, 200, true, 'Countries list fetched successfully (cached)', cachedCountries);
    }

    // Fetch full 250 worldwide countries from countriesnow.space API
    const response = await fetch('https://countriesnow.space/api/v0.1/countries/currency');
    if (response.ok) {
      const result = await response.json();
      if (result.data && Array.isArray(result.data) && result.data.length > 0) {
        // Fetch dial codes map to enrich countries with phoneCode
        let dialCodeMap = {};
        try {
          const codesRes = await fetch('https://countriesnow.space/api/v0.1/countries/codes');
          if (codesRes.ok) {
            const codesJson = await codesRes.json();
            if (Array.isArray(codesJson.data)) {
              codesJson.data.forEach((c) => {
                if (c.code && c.dial_code) {
                  dialCodeMap[c.code.toUpperCase()] = c.dial_code.startsWith('+') ? c.dial_code : `+${c.dial_code}`;
                }
              });
            }
          }
        } catch (e) {
          console.warn('Could not fetch dial codes from external API:', e);
        }

        // Map and sort countries alphabetically, keeping India at top if preferred
        const formatted = result.data
          .filter((item) => item.name && item.iso2)
          .map((item) => {
            const upperIso = item.iso2.toUpperCase();
            return {
              code: upperIso,
              name: item.name,
              currency: item.currency || 'N/A',
              flag: isoToFlag(item.iso2),
              phoneCode: dialCodeMap[upperIso] || (upperIso === 'IN' ? '+91' : upperIso === 'US' ? '+1' : '+1'),
            };
          })
          .sort((a, b) => a.name.localeCompare(b.name));

        // Prioritize India at the very top for ShopKart app
        const indiaIndex = formatted.findIndex((c) => c.code === 'IN');
        if (indiaIndex > -1) {
          const [india] = formatted.splice(indiaIndex, 1);
          formatted.unshift(india);
        }

        cachedCountries = formatted;
        return sendResponse(res, 200, true, `Fetched ${formatted.length} countries successfully`, formatted);
      }
    }

    // Fallback list of top international & Indian subcontinent countries if external API is slow or offline
    const fallbackCountries = [
      { code: 'IN', name: 'India', currency: 'INR (₹)', flag: '🇮🇳', phoneCode: '+91' },
      { code: 'AE', name: 'United Arab Emirates', currency: 'AED (د.إ)', flag: '🇦🇪', phoneCode: '+971' },
      { code: 'US', name: 'United States', currency: 'USD ($)', flag: '🇺🇸', phoneCode: '+1' },
      { code: 'GB', name: 'United Kingdom', currency: 'GBP (£)', flag: '🇬🇧', phoneCode: '+44' },
      { code: 'SG', name: 'Singapore', currency: 'SGD (S$)', flag: '🇸🇬', phoneCode: '+65' },
      { code: 'CA', name: 'Canada', currency: 'CAD (C$)', flag: '🇨🇦', phoneCode: '+1' },
      { code: 'AU', name: 'Australia', currency: 'AUD (A$)', flag: '🇦🇺', phoneCode: '+61' },
      { code: 'DE', name: 'Germany', currency: 'EUR (€)', flag: '🇩🇪', phoneCode: '+49' },
      { code: 'FR', name: 'France', currency: 'EUR (€)', flag: '🇫🇷', phoneCode: '+33' },
      { code: 'JP', name: 'Japan', currency: 'JPY (¥)', flag: '🇯🇵', phoneCode: '+81' },
      { code: 'SA', name: 'Saudi Arabia', currency: 'SAR (﷼)', flag: '🇸🇦', phoneCode: '+966' },
      { code: 'MY', name: 'Malaysia', currency: 'MYR (RM)', flag: '🇲🇾', phoneCode: '+60' },
      { code: 'NP', name: 'Nepal', currency: 'NPR (रू)', flag: '🇳🇵', phoneCode: '+977' },
      { code: 'BD', name: 'Bangladesh', currency: 'BDT (৳)', flag: '🇧🇩', phoneCode: '+880' },
      { code: 'LK', name: 'Sri Lanka', currency: 'LKR (Rs)', flag: '🇱🇰', phoneCode: '+94' },
      { code: 'QA', name: 'Qatar', currency: 'QAR (ر.ق)', flag: '🇶🇦', phoneCode: '+974' },
      { code: 'KW', name: 'Kuwait', currency: 'KWD (د.ك)', flag: '🇰🇼', phoneCode: '+965' },
      { code: 'OM', name: 'Oman', currency: 'OMR (ر.ع.)', flag: '🇴🇲', phoneCode: '+968' },
      { code: 'NZ', name: 'New Zealand', currency: 'NZD ($)', flag: '🇳🇿', phoneCode: '+64' },
      { code: 'ZA', name: 'South Africa', currency: 'ZAR (R)', flag: '🇿🇦', phoneCode: '+27' },
    ];

    return sendResponse(res, 200, true, 'Countries list fetched (fallback)', fallbackCountries);
  } catch (error) {
    console.error('Error fetching countries list:', error);
    return sendResponse(res, 500, false, 'Failed to fetch countries list');
  }
};

// Controller to return full app translation dictionary for a chosen language
export const getLanguageTranslations = async (req, res) => {
  try {
    const { lang } = req.params;

    const baseEn = {
      // Navigation & Header
      home: 'Home',
      categories: 'Categories',
      cart: 'Cart',
      wishlist: 'Wishlist',
      orders: 'Orders',
      profile: 'Profile',
      searchPlaceholder: 'Search brands, shoes, tech, clothing...',
      explorePlus: 'Explore Plus ✨',
      notifications: 'Notifications',

      // Home & Showcase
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

      // Cart & Checkout
      myCart: 'My Cart',
      priceDetails: 'Price Details',
      totalAmount: 'Total Amount',
      placeOrder: 'Place Order ➔',
      applyCoupon: 'Apply Coupon',
      freeDeliveryText: 'FREE Delivery',
      savedForLater: 'Saved For Later',

      // Wishlist & Orders
      myWishlist: 'My Wishlist',
      savedItems: 'Saved Items',
      myOrders: 'My Orders',
      trackOrder: 'Track Order',
      orderStatus: 'Order Status',

      // Profile & Account
      myAccount: 'My Account',
      deliveryAddresses: 'Delivery Addresses',
      paymentMethods: 'Payment Methods',
      helpSupport: 'Help & 24/7 Support',
      appSettings: 'Settings & Privacy',
      logOut: 'Log Out',
      editProfile: 'Edit Profile',

      // Common CTAs & Onboarding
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

    const dictionaries = {
      en: baseEn,
      hi: {
        ...baseEn,
        home: 'होम',
        categories: 'श्रेणियां',
        cart: 'कार्ट',
        wishlist: 'पसंद',
        orders: 'ऑर्डर',
        profile: 'प्रोफाइल',
        searchPlaceholder: 'ब्रांड, जूते, कपड़े और गैजेट्स खोजें...',
        explorePlus: 'एक्सप्लोर प्लस ✨',
        notifications: 'सूचनाएं',
        trendingDeals: 'आज के ट्रेंडिंग डील्स 🔥',
        trendingSubtitle: 'आपके लिए चुने गए खास डिस्काउंट्स',
        fastDelivery: 'तेज़ डिलीवरी',
        genuine100: '100% असली उत्पाद',
        easyReturns: 'आसान वापसी',
        flashSale: 'फ्लैश सेल',
        dealsOffers: 'ऑफर्स और छूट',
        topBrands: 'टॉप ब्रांड्स',
        featured: 'खास प्रोडक्ट्स',
        bestSellers: 'सबसे ज्यादा बिकने वाले',
        newArrivals: 'नए प्रोडक्ट्स',
        allCategories: 'सभी श्रेणियां',
        myCart: 'मेरी कार्ट',
        priceDetails: 'मूल्य विवरण',
        totalAmount: 'कुल राशि',
        placeOrder: 'ऑर्डर करें ➔',
        applyCoupon: 'कूपन लागू करें',
        freeDeliveryText: 'मुफ्त डिलीवरी',
        savedForLater: 'बाद के लिए सहेजा गया',
        myWishlist: 'मेरी पसंद सूची',
        savedItems: 'सहेजे गए आइटम्स',
        myOrders: 'मेरे ऑर्डर्स',
        trackOrder: 'ऑर्डर ट्रैक करें',
        orderStatus: 'ऑर्डर की स्थिति',
        myAccount: 'मेरा खाता',
        deliveryAddresses: 'डिलीवरी के पते',
        paymentMethods: 'भुगतान के तरीके',
        helpSupport: 'सहायता और 24/7 सपोर्ट',
        appSettings: 'सेटिंग्स और गोपनीयता',
        logOut: 'लॉग आउट',
        editProfile: 'प्रोफाइल संपादित करें',
        exploreShopKart: 'शॉपकार्ट एक्सप्लोर करें ➔',
        freeDelivery: 'पूरे भारत में मुफ्त एक्सप्रेस डिलीवरी',
        welcomeBadge: 'शॉपकार्ट में आपका स्वागत है',
        allShoppingNeeds: 'आपकी खरीदारी की सभी ज़रूरतें एक जगह',
        continueSelection: 'चयन के साथ जारी रखें ➔',
        chooseLanguage: 'भाषा चुनें',
        selectPreferredLanguage: 'अपनी पसंदीदा भाषा चुनें',
        selectLanguageSubtitle: 'अपनी पसंदीदा भाषा चुनें और खरीदारी शुरू करें',
        addToCart: 'कार्ट में जोड़ें',
        buyNow: 'अभी खरीदें',
        enableLocation: 'डिवाइस लोकेशन चालू करें',
        allowLocation: 'लोकेशन की अनुमति दें',
        enterAddressManually: 'पता मैन्युअल रूप से दर्ज करें',
        turnOnNotifications: 'सूचनाएं चालू करें',
        maybeLater: 'बाद में',
      },
      bn: {
        ...baseEn,
        home: 'হোম',
        categories: 'বিভাগ',
        cart: 'কার্ট',
        wishlist: 'পছন্দ',
        orders: 'অর্ডার',
        profile: 'প্রোফাইল',
        searchPlaceholder: 'পণ্য, ব্র্যান্ড ও পোশাক খুঁজুন...',
        trendingDeals: 'আজকের সেরা ডিল 🔥',
        fastDelivery: 'দ্রুত ডেলিভারি',
        genuine100: '১০০% আসল',
        easyReturns: 'সহজ রিটার্ন',
        exploreShopKart: 'শপকার্ট অন্বেষণ করুন ➔',
        chooseLanguage: 'ভাষা নির্বাচন করুন',
        selectPreferredLanguage: 'আপনার পছন্দের ভাষা বেছে নিন',
        addToCart: 'কার্টে যোগ করুন',
        buyNow: 'এখনই কিনুন',
      },
      te: {
        ...baseEn,
        home: 'హోమ్',
        categories: 'కేటగిరీలు',
        cart: 'కార్ట్',
        wishlist: 'కోరికల జాబితా',
        orders: 'ఆర్డర్లు',
        profile: 'ప్రొఫైల్',
        searchPlaceholder: 'ఉత్పత్తులు, బ్రాండ్లు మరియు మరిన్నింటిని శోధించండి...',
        trendingDeals: 'ఈ రోజు ట్రెండింగ్ డీల్స్ 🔥',
        fastDelivery: 'వేగవంతమైన డెలివరీ',
        genuine100: '100% అసలైనది',
        easyReturns: 'సులభమైన రిటర్న్స్',
        exploreShopKart: 'షాప్‌కార్ట్‌ను అన్వేషించండి ➔',
        chooseLanguage: 'భాషను ఎంచుకోండి',
        selectPreferredLanguage: 'మీ ప్రాధాన్య భాషను ఎంచుకోండి',
        addToCart: 'కార్ట్‌కు జోడించు',
        buyNow: 'ఇప్పుడే కొనండి',
      },
      mr: {
        ...baseEn,
        home: 'मुख्यपृष्ठ',
        categories: 'श्रेणी',
        cart: 'कार्ट',
        wishlist: 'आवडते',
        orders: 'ऑर्डर्स',
        profile: 'प्रोफाइल',
        searchPlaceholder: 'उत्पादने, ब्रँड्स आणि इतर शोधा...',
        trendingDeals: 'आजचे ट्रेंडिंग डील्स 🔥',
        fastDelivery: 'जलद डिलिव्हरी',
        genuine100: '१००% अस्सल',
        easyReturns: 'सोपी परतफेड',
        exploreShopKart: 'शॉपकार्ट एक्सप्लोर करा ➔',
        chooseLanguage: 'भाषा निवडा',
        selectPreferredLanguage: 'तुमची पसंतीची भाषा निवडा',
        addToCart: 'कार्टमध्ये जोडा',
        buyNow: 'आता खरेदी करा',
      },
      ta: {
        ...baseEn,
        home: 'முகப்பு',
        categories: 'வகைகள்',
        cart: 'கூடை',
        wishlist: 'விருப்பப்பட்டியல்',
        orders: 'ஆர்டர்கள்',
        profile: 'சுயவிவரம்',
        searchPlaceholder: 'பொருட்கள் மற்றும் பிராண்டுகளைத் தேடுங்கள்...',
        trendingDeals: 'இன்றைய சிறந்த டீல்கள் 🔥',
        fastDelivery: 'வேகமான டெலிவரி',
        genuine100: '100% உண்மையானது',
        easyReturns: 'எளிதான ரிட்டர்ன்',
        exploreShopKart: 'ஷாப்கார்ட்டை ஆராயுங்கள் ➔',
        chooseLanguage: 'மொழியைத் தேர்ந்தெடுக்கவும்',
        selectPreferredLanguage: 'உங்கள் விருப்ப மொழியைத் தேர்ந்தெடுக்கவும்',
        addToCart: 'கார்ட்டில் சேர்',
        buyNow: 'இப்போதே வாங்கவும்',
      },
      gu: {
        ...baseEn,
        home: 'હોમ',
        categories: 'કેટેગરીઝ',
        cart: 'કાર્ટ',
        wishlist: 'પસંદગી',
        orders: 'ઓર્ડર',
        profile: 'પ્રોફાઇલ',
        searchPlaceholder: 'પ્રોડક્ટ્સ, બ્રાન્ડ્સ અને વધુ શોધો...',
        trendingDeals: 'આજના ટ્રેન્ડિંગ ડીલ્સ 🔥',
        fastDelivery: 'ઝડપી ડિલિવરી',
        genuine100: '100% અસલ',
        easyReturns: 'સરળ રિટર્ન',
        exploreShopKart: 'શોપકાર્ટ એક્સપ્લોર કરો ➔',
        chooseLanguage: 'ભાષા પસંદ કરો',
        selectPreferredLanguage: 'તમારી પસંદગીની ભાષા પસંદ કરો',
        addToCart: 'કાર્ટમાં ઉમેરો',
        buyNow: 'હમણાં ખરીદો',
      },
      kn: {
        ...baseEn,
        home: 'ಮುಖಪುಟ',
        categories: 'ವರ್ಗಗಳು',
        cart: 'ಕಾರ್ಟ್',
        wishlist: 'ಇಷ್ಟಪಟ್ಟವು',
        orders: 'ಆರ್ಡರ್‌ಗಳು',
        profile: 'ಪ್ರೊಫೈಲ್',
        searchPlaceholder: 'ಉತ್ಪನ್ನಗಳು, ಬ್ರ್ಯಾಂಡ್‌ಗಳು ಹುಡುಕಿ...',
        trendingDeals: 'ಇಂದಿನ ಟ್ರೆಂಡಿಂಗ್ ಡೀಲ್ಸ್ 🔥',
        fastDelivery: 'ವೇಗದ ಡೆಲಿವರಿ',
        genuine100: '100% ಅಸಲಿ',
        easyReturns: 'ಸುಲಭ ರಿಟರ್ನ್ಸ್',
        exploreShopKart: 'ಶಾಪ್‌ಕಾರ್ಟ್ ಅನ್ವೇಷಿಸಿ ➔',
        chooseLanguage: 'ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
        selectPreferredLanguage: 'ನಿಮ್ಮ ಆದ್ಯತೆಯ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
        addToCart: 'ಕಾರ್ಟ್‌ಗೆ ಸೇರಿಸಿ',
        buyNow: 'ಈಗಲೇ ಖರೀದಿಸಿ',
      },
      pa: {
        ...baseEn,
        home: 'ਹੋਮ',
        categories: 'ਸ਼੍ਰੇਣੀਆਂ',
        cart: 'ਕਾਰਟ',
        wishlist: 'ਪਸੰਦ',
        orders: 'ਆਰਡਰ',
        profile: 'ਪ੍ਰੋਫਾਈਲ',
        searchPlaceholder: 'ਉਤਪਾਦ ਅਤੇ ਬ੍ਰਾਂਡ ਖੋਜੋ...',
        trendingDeals: 'ਅੱਜ ਦੇ ਟ੍ਰੈਂਡਿੰਗ ਡੀਲਸ 🔥',
        fastDelivery: 'ਤੇਜ਼ ਡਿਲੀਵਰੀ',
        genuine100: '100% ਅਸਲੀ',
        easyReturns: 'ਆਸਾਨ ਵਾਪਸੀ',
        exploreShopKart: 'ਸ਼ੌਪਕਾਰਟ ਐਕਸਪਲੋਰ ਕਰੋ ➔',
        chooseLanguage: 'ਭਾਸ਼ਾ ਚੁਣੋ',
        selectPreferredLanguage: 'ਆਪਣੀ ਪਸੰਦੀਦਾ ਭਾਸ਼ਾ ਚੁਣੋ',
        addToCart: 'ਕਾਰਟ ਵਿੱਚ ਸ਼ਾਮਲ ਕਰੋ',
        buyNow: 'ਹੁਣੇ ਖਰੀਦੋ',
      },
    };

    const strings = dictionaries[lang] || dictionaries.en;
    return sendResponse(res, 200, true, `Translations for ${lang} fetched successfully`, strings);
  } catch (error) {
    console.error('Error fetching language translations:', error);
    return sendResponse(res, 500, false, 'Failed to fetch translations');
  }
};

// Controller to return dynamic LocationPermissionScreen UI configuration
export const getLocationScreenConfig = async (req, res) => {
  try {
    const config = {
      title: 'Enable Device Location',
      subtitle:
        'Allowing location access helps us automatically detect your exact delivery address and show accurate delivery timelines.',
      icon: 'location',
      features: [
        {
          id: '1',
          icon: 'flash-outline',
          iconColor: '#2874F0',
          title: 'Accurate Delivery Timelines',
          subtitle: 'See exact arrival dates for your pin code.',
        },
        {
          id: '2',
          icon: 'navigate-outline',
          iconColor: '#FB641B',
          title: 'Auto-Fill Shipping Address',
          subtitle: 'No need to manually type city and state.',
        },
        {
          id: '3',
          icon: 'pricetag-outline',
          iconColor: '#388E3C',
          title: 'Hyperlocal Deals & Offers',
          subtitle: 'Find store discounts active in your city.',
        },
      ],
      allowButtonText: 'Allow Location Access',
      manualButtonText: 'Enter Address Manually',
      skipText: 'Not Now',
    };

    return sendResponse(res, 200, true, 'Location screen config fetched successfully', config);
  } catch (error) {
    console.error('Error fetching location screen config:', error);
    return sendResponse(res, 500, false, 'Failed to fetch location screen config');
  }
};

// Controller to detect real user location dynamically
// Priority 1: High precision GPS Coordinates via Reverse Geocoding (OpenStreetMap Nominatim)
// Priority 2: Real client IP Geolocation (ip-api.com)
export const detectLocation = async (req, res) => {
  try {
    const { latitude, longitude } = req.body || {};

    // 1. If GPS coordinates are passed from mobile device's GPS hardware
    if (latitude && longitude) {
      try {
        const osmUrl = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&addressdetails=1`;
        const osmRes = await fetch(osmUrl, {
          headers: {
            'User-Agent': 'ShopKartApp/1.0 (contact@shopkart.in)',
            'Accept-Language': 'en',
          },
        });
        if (osmRes.ok) {
          const geo = await osmRes.json();
          const addr = geo.address || {};
          const city =
            addr.city ||
            addr.town ||
            addr.village ||
            addr.county ||
            addr.suburb ||
            addr.state_district ||
            '';
          const state = addr.state || '';
          const country = addr.country || '';
          const postalCode = addr.postcode || '';
          const road = addr.road || addr.neighbourhood || '';

          const fullAddressParts = [road, city, state, postalCode, country].filter(Boolean);
          const formattedAddress = geo.display_name || fullAddressParts.join(', ');

          const detected = {
            detectedVia: 'DEVICE_HARDWARE_GPS',
            latitude: Number(latitude),
            longitude: Number(longitude),
            city: city || 'Local Area',
            state: state || 'State',
            country: country || 'India',
            countryCode: (addr.country_code || 'IN').toUpperCase(),
            postalCode: postalCode || 'N/A',
            formattedAddress: formattedAddress,
          };
          return sendResponse(res, 200, true, 'Real GPS Location detected successfully', detected);
        }
      } catch (osmErr) {
        console.warn('OSM reverse geocoding fallback to IP:', osmErr.message);
      }
    }

    // 2. Real IP-based Geolocation Detection (automatic via public internet IP of client)
    const forwardedHeader = req.headers?.['x-forwarded-for'];
    const realIpHeader = req.headers?.['x-real-ip'];
    const clientIp =
      (typeof forwardedHeader === 'string' ? forwardedHeader.split(',')[0].trim() : '') ||
      (typeof realIpHeader === 'string' ? realIpHeader.trim() : '') ||
      req.socket?.remoteAddress ||
      '';

    const isPrivateOrLocal =
      !clientIp ||
      clientIp.includes('127.0.0.1') ||
      clientIp.includes('::1') ||
      clientIp.startsWith('192.168.') ||
      clientIp.startsWith('10.') ||
      clientIp.startsWith('172.');

    const ipApiUrl = isPrivateOrLocal
      ? 'http://ip-api.com/json/' // Server's external public internet IP
      : `http://ip-api.com/json/${clientIp}`;

    const ipRes = await fetch(ipApiUrl);
    if (ipRes.ok) {
      const ipData = await ipRes.json();
      if (ipData.status === 'success') {
        const detected = {
          detectedVia: 'REAL_IP_GEOLOCATION',
          ip: ipData.query,
          latitude: ipData.lat,
          longitude: ipData.lon,
          city: ipData.city || 'Unknown City',
          state: ipData.regionName || 'Unknown State',
          country: ipData.country || 'Unknown Country',
          countryCode: ipData.countryCode || 'IN',
          postalCode: ipData.zip || '',
          formattedAddress: `${ipData.city || ''}, ${ipData.regionName || ''}, ${ipData.country || ''} ${ipData.zip ? `(${ipData.zip})` : ''}`.trim(),
        };
        return sendResponse(res, 200, true, 'Real IP Location detected successfully', detected);
      }
    }

    // 3. Failover
    return sendResponse(res, 400, false, 'Unable to detect location. Please permit GPS access or enter manually.');
  } catch (error) {
    console.error('Error detecting location:', error);
    return sendResponse(res, 500, false, 'Failed to detect location');
  }
};

// Controller to lookup City, State & District by 6-digit Indian PIN code
export const lookupPincode = async (req, res) => {
  try {
    const { pincode } = req.params;
    if (!pincode || !/^\d{6}$/.test(pincode.trim())) {
      return sendResponse(res, 400, false, 'Please enter a valid 6-digit postal PIN code');
    }

    const cleanPin = pincode.trim();
    const response = await fetch(`https://api.postalpincode.in/pincode/${cleanPin}`);
    if (response.ok) {
      const data = await response.json();
      if (Array.isArray(data) && data[0]?.Status === 'Success' && data[0]?.PostOffice?.length > 0) {
        const po = data[0].PostOffice[0];
        const postOffices = data[0].PostOffice.map((item) => item.Name);
        const result = {
          pincode: cleanPin,
          city: po.District || po.Division || po.Block,
          district: po.District,
          state: po.State,
          country: po.Country || 'India',
          areas: postOffices,
        };
        return sendResponse(res, 200, true, 'PIN code verified successfully', result);
      }
    }

    return sendResponse(res, 404, false, 'PIN code not found. Please enter city and state manually.');
  } catch (error) {
    console.error('Error looking up PIN code:', error);
    return sendResponse(res, 500, false, 'Failed to lookup PIN code');
  }
};

// In-memory notifications store (can also sync with Prisma DB)
let appNotifications = [
  {
    id: '1',
    title: 'Flash Sale Live Now! 🔥',
    message: 'Flat 50% discount on Nike shoes, smartwatches, and audio accessories. Offer ends at midnight!',
    time: 'Just now',
    type: 'offer',
    read: false,
    badge: '50% OFF',
    icon: 'flame',
    color: '#FB641B',
  },
  {
    id: '2',
    title: 'Order Confirmed 📦',
    message: 'Your order #ORD-849201 has been packed and is ready to dispatch via BlueDart express delivery.',
    time: '2 hours ago',
    type: 'order',
    read: false,
    badge: 'Dispatched',
    icon: 'cube',
    color: '#2874F0',
  },
  {
    id: '3',
    title: 'SuperCoins Credited ⭐',
    message: 'Congratulations! 100 bonus SuperCoins have been credited to your ShopKart profile wallet.',
    time: '5 hours ago',
    type: 'promotional',
    read: false,
    badge: '+100 Coins',
    icon: 'sparkles',
    color: '#FFD700',
  },
  {
    id: '4',
    title: 'Price Drop Alert 📉',
    message: 'Sony WH-1000XM5 wireless noise cancelling headphones in your wishlist is now ₹5,000 cheaper today!',
    time: 'Yesterday',
    type: 'offer',
    read: true,
    badge: 'Price Drop',
    icon: 'trending-down',
    color: '#388E3C',
  },
  {
    id: '5',
    title: 'Out for Delivery 🚚',
    message: 'Your courier executive Sunil is out for delivery with your parcel. Keep delivery OTP ready.',
    time: '2 days ago',
    type: 'order',
    read: true,
    badge: 'Out for Delivery',
    icon: 'bicycle',
    color: '#00897B',
  },
];

// Controller to return Notification Permission Screen UI Configuration
export const getNotificationScreenConfig = async (req, res) => {
  try {
    const config = {
      title: "Don't Miss Live Updates",
      subtitle:
        'Turn on notifications to get instant alerts on order delivery status, flash deals, and price drops on your favorite items.',
      icon: 'notifications',
      features: [
        {
          id: '1',
          icon: 'cube-outline',
          iconColor: '#2874F0',
          title: 'Live Order Tracking',
          subtitle: 'Get notified when your order is out for delivery.',
        },
        {
          id: '2',
          icon: 'trending-down-outline',
          iconColor: '#388E3C',
          title: 'Price Drop Alerts',
          subtitle: 'Instant notification when a wishlisted item goes on sale.',
        },
        {
          id: '3',
          icon: 'gift-outline',
          iconColor: '#FB641B',
          title: 'Exclusive Member Coupons',
          subtitle: 'Early access to Diwali & festive flash discounts.',
        },
      ],
      allowButtonText: 'Turn On Notifications',
      skipButtonText: 'Maybe Later',
    };

    return sendResponse(res, 200, true, 'Notification screen config fetched successfully', config);
  } catch (error) {
    console.error('Error fetching notification screen config:', error);
    return sendResponse(res, 500, false, 'Failed to fetch notification screen config');
  }
};

// Controller to fetch all active dynamic notifications in the app
export const getNotificationsList = async (req, res) => {
  try {
    const { type } = req.query;
    let list = appNotifications;
    if (type && type !== 'all') {
      list = list.filter((n) => n.type === type);
    }
    return sendResponse(res, 200, true, 'Notifications fetched successfully', list);
  } catch (error) {
    console.error('Error fetching notifications list:', error);
    return sendResponse(res, 500, false, 'Failed to fetch notifications');
  }
};

// Controller to mark notification as read
export const markNotificationRead = async (req, res) => {
  try {
    const { id } = req.params;
    if (id === 'all') {
      appNotifications = appNotifications.map((n) => ({ ...n, read: true }));
    } else {
      appNotifications = appNotifications.map((n) => (n.id === id ? { ...n, read: true } : n));
    }
    return sendResponse(res, 200, true, 'Notification status updated successfully', appNotifications);
  } catch (error) {
    console.error('Error updating notification status:', error);
    return sendResponse(res, 500, false, 'Failed to update notification status');
  }
};
