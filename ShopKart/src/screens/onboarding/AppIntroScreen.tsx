import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING } from '../../constants/theme';
import { apiClient, AppIntroConfig } from '../../services/apiClient';

interface AppIntroScreenProps {
  onGetStarted: () => void;
  onSelectLanguage: () => void;
}

export const AppIntroScreen: React.FC<AppIntroScreenProps> = ({
  onGetStarted,
  onSelectLanguage,
}) => {
  // Dynamic state fetched from backend
  const [loading, setLoading] = useState(false);
  const [introData, setIntroData] = useState<AppIntroConfig>({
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
  });

  useEffect(() => {
    let isMounted = true;
    const loadIntroData = async () => {
      try {
        setLoading(true);
        const res = await apiClient.getAppIntroConfig();
        if (isMounted && res.data) {
          setIntroData(res.data);
        }
      } catch (err) {
        console.warn('Failed to load intro config from backend:', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadIntroData();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <View style={styles.container}>
      {/* Top Language Switch Header */}
      <View style={styles.topBar}>
        {loading ? (
          <ActivityIndicator size="small" color={COLORS.primary} style={{ marginLeft: 8 }} />
        ) : (
          <View />
        )}
        <TouchableOpacity style={styles.langBtn} onPress={onSelectLanguage}>
          <Ionicons name="globe-outline" size={16} color={COLORS.primary} />
          <Text style={styles.langText}>{introData.languageButtonLabel}</Text>
        </TouchableOpacity>
      </View>

      {/* Hero Visual Card */}
      <View style={styles.heroWrapper}>
        <View style={styles.imageBox}>
          <Image
            source={{ uri: introData.heroImageUrl }}
            style={styles.heroImg}
            resizeMode="cover"
          />
        </View>
      </View>

      {/* Content & Benefits */}
      <View style={styles.content}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{introData.badgeText}</Text>
        </View>

        <Text style={styles.title}>{introData.title}</Text>
        <Text style={styles.subtitle}>{introData.subtitle}</Text>

        <View style={styles.benefitList}>
          {introData.benefits.map((benefit, index) => (
            <View style={styles.benefitItem} key={index}>
              <Ionicons name="checkmark-circle" size={18} color={COLORS.success} />
              <Text style={styles.benefitText}>{benefit}</Text>
            </View>
          ))}
        </View>

        {/* Action Button */}
        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.startBtn}
          onPress={onGetStarted}>
          <Text style={styles.startBtnText}>{introData.buttonText}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.surface,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
  },
  langBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 6,
  },
  langText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: 'bold',
  },
  heroWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
  },
  imageBox: {
    width: '100%',
    height: '90%',
    borderRadius: 24,
    overflow: 'hidden',
    elevation: 4,
  },
  heroImg: {
    width: '100%',
    height: '100%',
  },
  content: {
    padding: SPACING.lg,
    paddingBottom: 24,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFF3E0',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 8,
  },
  badgeText: {
    color: COLORS.secondary,
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
    lineHeight: 30,
  },
  subtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 6,
    lineHeight: 18,
  },
  benefitList: {
    marginVertical: 14,
    gap: 8,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  benefitText: {
    fontSize: 13,
    color: '#444',
    fontWeight: '500',
  },
  startBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
    elevation: 3,
  },
  startBtnText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
