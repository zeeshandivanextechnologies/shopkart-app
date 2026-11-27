import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { COLORS, SPACING } from '../../constants/theme';
import {
  apiClient,
  LocationData,
  LocationScreenConfig,
} from '../../services/apiClient';

interface LocationPermissionScreenProps {
  onAllow: (detectedLocation?: LocationData) => void;
  onSkip: () => void;
  onBack?: () => void;
}

const DEFAULT_CONFIG: LocationScreenConfig = {
  title: 'Enable Device Location',
  subtitle:
    'Allowing location access helps us automatically detect your exact delivery address and show accurate delivery timelines.',
  icon: 'location',
  features: [
    {
      id: '1',
      icon: 'flash-outline',
      iconColor: COLORS.primary,
      title: 'Accurate Delivery Timelines',
      subtitle: 'See exact arrival dates for your pin code.',
    },
    {
      id: '2',
      icon: 'navigate-outline',
      iconColor: COLORS.secondary,
      title: 'Auto-Fill Shipping Address',
      subtitle: 'No need to manually type city and state.',
    },
    {
      id: '3',
      icon: 'pricetag-outline',
      iconColor: COLORS.success,
      title: 'Hyperlocal Deals & Offers',
      subtitle: 'Find store discounts active in your city.',
    },
  ],
  allowButtonText: 'Allow Location Access',
  manualButtonText: 'Enter Address Manually',
  skipText: 'Not Now',
};

export const LocationPermissionScreen: React.FC<LocationPermissionScreenProps> = ({
  onAllow,
  onSkip,
  onBack,
}) => {
  const [config, setConfig] = useState<LocationScreenConfig>(DEFAULT_CONFIG);
  const [configLoading, setConfigLoading] = useState(false);
  const [detecting, setDetecting] = useState(false);
  const [detectedLoc, setDetectedLoc] = useState<LocationData | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  // Load dynamic UI configuration from backend
  useEffect(() => {
    let isMounted = true;
    const fetchConfig = async () => {
      try {
        setConfigLoading(true);
        const res = await apiClient.getLocationScreenConfig();
        if (isMounted && res.data) {
          setConfig(res.data);
        }
      } catch (err) {
        console.warn('Failed to load location screen config:', err);
      } finally {
        if (isMounted) setConfigLoading(false);
      }
    };

    fetchConfig();
    return () => {
      isMounted = false;
    };
  }, []);

  // Real location detection handler
  const handleDetectLocation = async () => {
    setDetecting(true);
    try {
      // 1. Ask real device GPS Permission via expo-location
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status === 'granted') {
        // Fetch real device latitude & longitude from device GPS chip
        const position = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });

        const { latitude, longitude } = position.coords;
        console.log('[Location] Real GPS coords from device:', latitude, longitude);

        // Send real coordinates to backend reverse-geocoding
        const res = await apiClient.detectLocation({ latitude, longitude });
        finishLocationDetection(res.data);
      } else {
        // User denied GPS hardware permission -> fallback to real IP Geolocation from backend
        console.log('[Location] GPS permission denied, detecting via real IP...');
        const res = await apiClient.detectLocation();
        finishLocationDetection(res.data);
      }
    } catch (err: any) {
      console.warn('GPS hardware access warning, attempting IP detection:', err?.message);
      try {
        const res = await apiClient.detectLocation();
        finishLocationDetection(res.data);
      } catch (fallbackErr) {
        setDetecting(false);
        Alert.alert(
          'Location Access',
          'Please allow GPS permission or enter your address manually.',
          [{ text: 'OK', onPress: () => onAllow() }]
        );
      }
    }
  };

  const finishLocationDetection = (locationData?: LocationData) => {
    setDetecting(false);
    if (locationData) {
      setDetectedLoc(locationData);
      setModalVisible(true);
    } else {
      onAllow();
    }
  };

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        {onBack ? (
          <TouchableOpacity onPress={onBack} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={24} color={COLORS.text} />
          </TouchableOpacity>
        ) : (
          <View style={{ width: 24 }} />
        )}
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          {configLoading && (
            <ActivityIndicator size="small" color={COLORS.primary} style={{ marginRight: 8 }} />
          )}
          <TouchableOpacity onPress={onSkip}>
            <Text style={styles.skipText}>{config.skipText}</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.iconCircle}>
          <Ionicons name={config.icon as any || 'location'} size={48} color={COLORS.primary} />
        </View>

        <Text style={styles.title}>{config.title}</Text>
        <Text style={styles.subtitle}>{config.subtitle}</Text>

        {detectedLoc && (
          <View style={styles.detectedBanner}>
            <Ionicons name="location-sharp" size={20} color={COLORS.success} />
            <View style={{ flex: 1, marginLeft: 8 }}>
              <Text style={styles.detectedTitle}>Detected: {detectedLoc.city}, {detectedLoc.state}</Text>
              <Text style={styles.detectedSub} numberOfLines={2}>{detectedLoc.formattedAddress}</Text>
            </View>
          </View>
        )}

        <View style={styles.card}>
          {(config.features || []).map((feature, idx) => (
            <React.Fragment key={feature.id || idx}>
              <View style={styles.row}>
                <Ionicons
                  name={(feature.icon as any) || 'flash-outline'}
                  size={22}
                  color={feature.iconColor || COLORS.primary}
                />
                <View style={styles.rowText}>
                  <Text style={styles.rowTitle}>{feature.title}</Text>
                  <Text style={styles.rowSub}>{feature.subtitle}</Text>
                </View>
              </View>
              {idx !== (config.features || []).length - 1 && <View style={styles.divider} />}
            </React.Fragment>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.allowBtn}
          disabled={detecting}
          onPress={handleDetectLocation}>
          {detecting ? (
            <ActivityIndicator size="small" color="#ffffff" style={{ marginRight: 8 }} />
          ) : (
            <Ionicons name="locate-outline" size={18} color="#ffffff" style={{ marginRight: 6 }} />
          )}
          <Text style={styles.allowBtnText}>
            {detecting ? 'Detecting Real Location...' : config.allowButtonText}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.manualBtn} onPress={onSkip}>
          <Text style={styles.manualBtnText}>{config.manualButtonText}</Text>
        </TouchableOpacity>
      </View>

      {/* Premium Custom Location Detected Alert Modal */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            {/* Top Icon Badge */}
            <View style={styles.modalIconRing}>
              <View style={styles.modalIconBubble}>
                <Ionicons name="location-sharp" size={32} color="#ffffff" />
              </View>
            </View>

            <View style={styles.modalHeader}>
              <View style={styles.modalLivePill}>
                <View style={styles.modalLiveDot} />
                <Text style={styles.modalLiveText}>LIVE GPS DETECTED</Text>
              </View>
              <Text style={styles.modalTitle}>Your Location Found!</Text>
              <Text style={styles.modalSub}>
                We will use this address for delivering your orders with accurate timelines.
              </Text>
            </View>

            {detectedLoc && (
              <View style={styles.locationDetailBox}>
                <View style={styles.detailRow}>
                  <Ionicons name="business" size={18} color={COLORS.primary} style={{ marginTop: 2 }} />
                  <View style={{ flex: 1, marginLeft: 10 }}>
                    <Text style={styles.detailLabel}>CITY & REGION</Text>
                    <Text style={styles.detailValue}>
                      {detectedLoc.city}, {detectedLoc.state}
                    </Text>
                  </View>
                  {detectedLoc.postalCode ? (
                    <View style={styles.pinTag}>
                      <Text style={styles.pinTagText}>PIN {detectedLoc.postalCode}</Text>
                    </View>
                  ) : null}
                </View>

                <View style={styles.modalDivider} />

                <View style={styles.detailRow}>
                  <Ionicons name="navigate-circle" size={18} color={COLORS.secondary} style={{ marginTop: 2 }} />
                  <View style={{ flex: 1, marginLeft: 10 }}>
                    <Text style={styles.detailLabel}>FULL ADDRESS</Text>
                    <Text style={styles.detailAddressText} numberOfLines={3}>
                      {detectedLoc.formattedAddress}
                    </Text>
                  </View>
                </View>
              </View>
            )}

            {/* Modal Buttons */}
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.modalConfirmBtn}
                activeOpacity={0.85}
                onPress={() => {
                  setModalVisible(false);
                  onAllow(detectedLoc || undefined);
                }}>
                <Text style={styles.modalConfirmText}>Confirm & Continue ➔</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.modalChangeBtn}
                activeOpacity={0.7}
                onPress={() => {
                  setModalVisible(false);
                  onSkip();
                }}>
                <Text style={styles.modalChangeText}>Enter Manually Instead</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.surface,
  },
  backBtn: { padding: 4 },
  skipText: { fontSize: 13, color: COLORS.textSecondary, fontWeight: '600' },
  scroll: { padding: SPACING.lg, alignItems: 'center', paddingBottom: 120 },
  iconCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 16,
    elevation: 2,
  },
  title: { fontSize: 22, fontWeight: 'bold', color: COLORS.text, textAlign: 'center' },
  subtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 12,
    marginTop: 8,
    marginBottom: 20,
  },
  detectedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    backgroundColor: '#E8F5E9',
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#C8E6C9',
  },
  detectedTitle: { fontSize: 13, fontWeight: 'bold', color: '#2E7D32' },
  detectedSub: { fontSize: 11, color: '#388E3C', marginTop: 2 },
  card: {
    width: '100%',
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 14,
    elevation: 1,
    gap: 12,
  },
  row: { flexDirection: 'row', alignItems: 'center' },
  rowText: { flex: 1, marginLeft: 12 },
  rowTitle: { fontSize: 13, fontWeight: 'bold', color: COLORS.text },
  rowSub: { fontSize: 11, color: COLORS.textSecondary, marginTop: 2 },
  divider: { height: 1, backgroundColor: '#F0F0F0' },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.surface,
    padding: SPACING.lg,
    gap: 10,
    elevation: 10,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  allowBtn: {
    flexDirection: 'row',
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  allowBtnText: { color: '#ffffff', fontWeight: 'bold', fontSize: 15 },
  manualBtn: {
    paddingVertical: 8,
    alignItems: 'center',
  },
  manualBtnText: { color: COLORS.textSecondary, fontSize: 13, fontWeight: '600' },
  // Custom Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.lg,
  },
  modalCard: {
    width: '100%',
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 22,
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
  },
  modalIconRing: {
    width: 74,
    height: 74,
    borderRadius: 37,
    backgroundColor: '#E3F2FD',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -8,
    marginBottom: 12,
  },
  modalIconBubble: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },
  modalHeader: {
    alignItems: 'center',
    marginBottom: 16,
  },
  modalLivePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 8,
  },
  modalLiveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#2E7D32',
    marginRight: 6,
  },
  modalLiveText: { fontSize: 10, fontWeight: 'bold', color: '#2E7D32', letterSpacing: 0.5 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: COLORS.text, textAlign: 'center' },
  modalSub: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
    marginTop: 4,
    paddingHorizontal: 8,
  },
  locationDetailBox: {
    width: '100%',
    backgroundColor: '#F8F9FA',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#EAEAEA',
    marginBottom: 18,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  detailLabel: { fontSize: 10, fontWeight: 'bold', color: COLORS.textSecondary, letterSpacing: 0.5 },
  detailValue: { fontSize: 14, fontWeight: 'bold', color: COLORS.text, marginTop: 2 },
  pinTag: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    alignSelf: 'center',
  },
  pinTagText: { fontSize: 11, fontWeight: 'bold', color: COLORS.primary },
  modalDivider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 10,
  },
  detailAddressText: {
    fontSize: 12,
    color: COLORS.text,
    lineHeight: 17,
    marginTop: 2,
  },
  modalActions: {
    width: '100%',
    gap: 8,
  },
  modalConfirmBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  modalConfirmText: { color: '#ffffff', fontSize: 15, fontWeight: 'bold' },
  modalChangeBtn: {
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalChangeText: { color: COLORS.textSecondary, fontSize: 13, fontWeight: '600' },
});
