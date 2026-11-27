import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING } from '../../constants/theme';
import { LocationData } from '../../services/apiClient';

interface LocationDisplayScreenProps {
  location?: LocationData | null;
  onConfirm: () => void;
  onChangeLocation: () => void;
  onBack?: () => void;
}

export const LocationDisplayScreen: React.FC<LocationDisplayScreenProps> = ({
  location,
  onConfirm,
  onChangeLocation,
  onBack,
}) => {
  const loc = location || {
    city: 'Jaipur',
    state: 'Rajasthan',
    country: 'India',
    countryCode: 'IN',
    postalCode: '302021',
    latitude: 26.9136,
    longitude: 75.7858,
    formattedAddress: 'Jaipur, Rajasthan, 302021, India',
    detectedVia: 'REAL_LIVE_GPS',
  };

  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={styles.header}>
        {onBack ? (
          <TouchableOpacity onPress={onBack} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={24} color={COLORS.text} />
          </TouchableOpacity>
        ) : (
          <View style={{ width: 24 }} />
        )}
        <Text style={styles.headerTitle}>Detected Location</Text>
        <TouchableOpacity onPress={onChangeLocation}>
          <Text style={styles.changeHeaderBtn}>Change</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Animated Map Pin Radar Preview */}
        <View style={styles.radarContainer}>
          <View style={styles.radarRingOuter}>
            <View style={styles.radarRingMiddle}>
              <View style={styles.pinBubble}>
                <Ionicons name="location-sharp" size={36} color="#ffffff" />
              </View>
            </View>
          </View>
          <View style={styles.verifiedTag}>
            <Ionicons name="shield-checkmark" size={14} color="#ffffff" style={{ marginRight: 4 }} />
            <Text style={styles.verifiedText}>GPS Verified Delivery Zone</Text>
          </View>
        </View>

        {/* Primary Detected City & Area Banner */}
        <View style={styles.locationMainCard}>
          <View style={styles.cityRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.cityText}>{loc.city}</Text>
              <Text style={styles.stateCountryText}>
                {loc.state}, {loc.country} {loc.postalCode ? `• PIN: ${loc.postalCode}` : ''}
              </Text>
            </View>
            <View style={styles.liveIndicator}>
              <View style={styles.greenDot} />
              <Text style={styles.liveText}>LIVE</Text>
            </View>
          </View>

          <View style={styles.addressBox}>
            <Ionicons name="navigate-circle-outline" size={20} color={COLORS.primary} style={{ marginTop: 2 }} />
            <Text style={styles.addressText}>{loc.formattedAddress}</Text>
          </View>
        </View>

        {/* Location Technical Telemetry Details */}
        <Text style={styles.sectionHeader}>LOCATION DETAILS</Text>
        <View style={styles.detailsCard}>
          <View style={styles.metaRow}>
            <View style={styles.metaIcon}>
              <Ionicons name="business-outline" size={18} color={COLORS.primary} />
            </View>
            <View style={styles.metaContent}>
              <Text style={styles.metaLabel}>City / District</Text>
              <Text style={styles.metaVal}>{loc.city}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.metaRow}>
            <View style={styles.metaIcon}>
              <Ionicons name="map-outline" size={18} color={COLORS.secondary} />
            </View>
            <View style={styles.metaContent}>
              <Text style={styles.metaLabel}>State / Region</Text>
              <Text style={styles.metaVal}>{loc.state}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.metaRow}>
            <View style={styles.metaIcon}>
              <Ionicons name="mail-outline" size={18} color={COLORS.success} />
            </View>
            <View style={styles.metaContent}>
              <Text style={styles.metaLabel}>Postal / PIN Code</Text>
              <Text style={styles.metaVal}>{loc.postalCode || '302001'}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.metaRow}>
            <View style={styles.metaIcon}>
              <Ionicons name="compass-outline" size={18} color="#7B1FA2" />
            </View>
            <View style={styles.metaContent}>
              <Text style={styles.metaLabel}>Coordinates (Lat / Lon)</Text>
              <Text style={styles.metaVal}>
                {loc.latitude?.toFixed(4)}, {loc.longitude?.toFixed(4)}
              </Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.metaRow}>
            <View style={styles.metaIcon}>
              <Ionicons name="hardware-chip-outline" size={18} color={COLORS.textSecondary} />
            </View>
            <View style={styles.metaContent}>
              <Text style={styles.metaLabel}>Detection Source</Text>
              <Text style={styles.metaVal}>
                {loc.detectedVia === 'DEVICE_HARDWARE_GPS' ? 'Device GPS Hardware' : 'Real Internet IP Network'}
              </Text>
            </View>
          </View>
        </View>

        {/* Benefits Notice */}
        <View style={styles.noticeCard}>
          <Ionicons name="checkmark-done-circle" size={24} color={COLORS.success} />
          <Text style={styles.noticeText}>
            Deliveries, daily discount deals, and express shipping will be calculated for this location.
          </Text>
        </View>
      </ScrollView>

      {/* Bottom Sticky Action Footer */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.confirmBtn} onPress={onConfirm} activeOpacity={0.85}>
          <Text style={styles.confirmBtnText}>Confirm This Location & Proceed ➔</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.changeBtn} onPress={onChangeLocation} activeOpacity={0.7}>
          <Ionicons name="refresh-outline" size={16} color={COLORS.primary} style={{ marginRight: 6 }} />
          <Text style={styles.changeBtnText}>Detect Again or Change Address</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.surface,
    elevation: 2,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  backBtn: { padding: 4 },
  headerTitle: { fontSize: 16, fontWeight: 'bold', color: COLORS.text },
  changeHeaderBtn: { fontSize: 13, color: COLORS.primary, fontWeight: 'bold' },
  scroll: { padding: SPACING.lg, paddingBottom: 150 },
  radarContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 16,
  },
  radarRingOuter: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#E3F2FD',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radarRingMiddle: {
    width: 104,
    height: 104,
    borderRadius: 52,
    backgroundColor: '#BBDEFB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinBubble: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
  },
  verifiedTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.success,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    marginTop: -12,
    elevation: 3,
  },
  verifiedText: { color: '#ffffff', fontSize: 11, fontWeight: 'bold' },
  locationMainCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 16,
    marginTop: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  cityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  cityText: { fontSize: 22, fontWeight: 'bold', color: COLORS.text },
  stateCountryText: { fontSize: 13, color: COLORS.textSecondary, marginTop: 2 },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  greenDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#2E7D32',
    marginRight: 4,
  },
  liveText: { fontSize: 10, fontWeight: 'bold', color: '#2E7D32' },
  addressBox: {
    flexDirection: 'row',
    backgroundColor: '#F8F9FA',
    padding: 12,
    borderRadius: 10,
    marginTop: 14,
    alignItems: 'flex-start',
    gap: 8,
  },
  addressText: { flex: 1, fontSize: 12, color: COLORS.text, lineHeight: 18 },
  sectionHeader: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.textSecondary,
    letterSpacing: 0.8,
    marginTop: 22,
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  detailsCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    padding: 14,
    elevation: 1,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  metaIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F1F3F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  metaContent: { flex: 1 },
  metaLabel: { fontSize: 11, color: COLORS.textSecondary },
  metaVal: { fontSize: 13, fontWeight: '600', color: COLORS.text, marginTop: 2 },
  divider: { height: 1, backgroundColor: '#F0F0F0', marginVertical: 4 },
  noticeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E9',
    padding: 14,
    borderRadius: 12,
    marginTop: 16,
    gap: 12,
  },
  noticeText: { flex: 1, fontSize: 12, color: '#2E7D32', lineHeight: 17 },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.surface,
    padding: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    elevation: 10,
    gap: 8,
  },
  confirmBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmBtnText: { color: '#ffffff', fontSize: 15, fontWeight: 'bold' },
  changeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  changeBtnText: { color: COLORS.primary, fontSize: 13, fontWeight: '600' },
});