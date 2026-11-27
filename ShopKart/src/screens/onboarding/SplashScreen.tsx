import React, { useEffect, useState, useRef } from 'react';
import { StyleSheet, View, Text, Animated, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../constants/theme';
import { apiClient, SplashConfig } from '../../services/apiClient';

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  // Dynamic state fetched from backend
  const [config, setConfig] = useState<SplashConfig>({
    appName: 'ShopKart',
    tagline: "India's Favorite Shopping Destination",
    subTagline: '100% Secure & Authentic',
    version: '1.0.0',
    minSupportedVersion: '1.0.0',
    isUnderMaintenance: false,
    logoIcon: 'bag-handle',
    primaryColor: COLORS.primary,
    accentColor: '#FFD700',
    displayDurationMs: 2200,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Entrance animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 900,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 5,
        useNativeDriver: true,
      }),
    ]).start();

    // 2. Fetch live splash configuration from backend
    const loadBackendConfig = async () => {
      try {
        const res = await apiClient.getSplashConfig();
        if (res.data) {
          setConfig(res.data);
        }
      } catch (e) {
        console.warn('Failed to load live splash config:', e);
      } finally {
        setLoading(false);
      }
    };

    loadBackendConfig();

    // 3. Navigate forward after dynamic duration
    const timer = setTimeout(() => {
      onFinish();
    }, 2400);

    return () => clearTimeout(timer);
  }, [fadeAnim, scaleAnim, onFinish]);

  return (
    <View style={[styles.container, { backgroundColor: config.primaryColor || COLORS.primary }]}>
      <Animated.View
        style={[
          styles.logoBox,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}>
        <View style={styles.iconCircle}>
          <Ionicons
            name={(config.logoIcon as any) || 'bag-handle'}
            size={50}
            color="#ffffff"
          />
        </View>

        {/* Dynamic Brand Title from Backend */}
        <Text style={styles.brandTitle}>{config.appName}</Text>

        {/* Dynamic Tagline from Backend */}
        <Text style={[styles.brandTagline, { color: config.accentColor || '#FFD700' }]}>
          {config.tagline}
        </Text>

        {loading && (
          <View style={styles.loaderContainer}>
            <ActivityIndicator size="small" color="#ffffff" />
          </View>
        )}
      </Animated.View>

      {/* Dynamic Footer Subtagline from Backend */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>{config.subTagline}</Text>
        <Text style={styles.versionText}>v{config.version}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoBox: {
    alignItems: 'center',
  },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  brandTitle: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#ffffff',
    letterSpacing: 1,
  },
  brandTagline: {
    fontSize: 13,
    marginTop: 6,
    fontWeight: '500',
  },
  loaderContainer: {
    marginTop: 18,
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    alignItems: 'center',
  },
  footerText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    letterSpacing: 0.5,
    fontWeight: '500',
  },
  versionText: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 10,
    marginTop: 4,

  },
});
