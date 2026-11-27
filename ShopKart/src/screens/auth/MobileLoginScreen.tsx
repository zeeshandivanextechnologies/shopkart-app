import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Modal,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING } from '../../constants/theme';
import { apiClient, CountryItem } from '../../services/apiClient';
import { showToast } from '../../utils/toast';

const DEFAULT_COUNTRIES: CountryItem[] = [
  { code: 'IN', name: 'India', currency: 'INR (₹)', flag: '🇮🇳', phoneCode: '+91' },
  { code: 'US', name: 'United States', currency: 'USD ($)', flag: '🇺🇸', phoneCode: '+1' },
  { code: 'AE', name: 'United Arab Emirates', currency: 'AED (د.إ)', flag: '🇦🇪', phoneCode: '+971' },
  { code: 'GB', name: 'United Kingdom', currency: 'GBP (£)', flag: '🇬🇧', phoneCode: '+44' },
  { code: 'CA', name: 'Canada', currency: 'CAD (C$)', flag: '🇨🇦', phoneCode: '+1' },
  { code: 'AU', name: 'Australia', currency: 'AUD (A$)', flag: '🇦🇺', phoneCode: '+61' },
  { code: 'SG', name: 'Singapore', currency: 'SGD (S$)', flag: '🇸🇬', phoneCode: '+65' },
  { code: 'SA', name: 'Saudi Arabia', currency: 'SAR (﷼)', flag: '🇸🇦', phoneCode: '+966' },
];

interface MobileLoginScreenProps {
  onSendOTP: (mobile: string) => void;
  onNavigateEmailLogin: () => void;
  onBack: () => void;
}

export const MobileLoginScreen: React.FC<MobileLoginScreenProps> = ({
  onSendOTP,
  onNavigateEmailLogin,
  onBack,
}) => {
  const [countries, setCountries] = useState<CountryItem[]>(DEFAULT_COUNTRIES);
  const [selectedCountry, setSelectedCountry] = useState<CountryItem>(DEFAULT_COUNTRIES[0]);
  const [modalVisible, setModalVisible] = useState(false);
  const [countrySearch, setCountrySearch] = useState('');
  const [mobile, setMobile] = useState('');
  const [loading, setLoading] = useState(false);

  // Fetch all countries dynamically from backend API
  useEffect(() => {
    let isMounted = true;
    apiClient
      .getCountriesList()
      .then((res) => {
        if (isMounted && res?.data && res.data.length > 0) {
          const listWithPhone = res.data.map((c) => ({
            ...c,
            phoneCode: c.phoneCode || (c.code === 'IN' ? '+91' : c.code === 'US' ? '+1' : '+1'),
          }));
          setCountries(listWithPhone);
          const defaultInd = listWithPhone.find((c) => c.code === 'IN') || listWithPhone[0];
          if (defaultInd) setSelectedCountry(defaultInd);
        }
      })
      .catch((err) => {
        console.warn('[MobileLoginScreen] Could not load countries API:', err);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleSendCode = async () => {
    const rawNumber = mobile.trim().replace(/\D/g, '');
    if (!rawNumber || rawNumber.length < 6) {
      showToast('⚠️ Please enter a valid mobile number');
      return;
    }

    const dialCode = selectedCountry.phoneCode || '+91';
    const fullPhone = `${dialCode} ${rawNumber}`;
    setLoading(true);

    try {
      const res = await apiClient.sendMobileLoginOtp(fullPhone);
      setLoading(false);

      if (res.success) {
        showToast(`✉️ 4-Digit OTP sent to ${fullPhone}`, 'long');
        onSendOTP(fullPhone);
      } else {
        showToast(res.message || '⚠️ Failed to send mobile OTP');
      }
    } catch (err: any) {
      setLoading(false);
      showToast(err?.message || '⚠️ Unable to connect to server');
    }
  };

  const filteredCountries = countries.filter(
    (c) =>
      c.name.toLowerCase().includes(countrySearch.toLowerCase()) ||
      c.code.toLowerCase().includes(countrySearch.toLowerCase()) ||
      (c.phoneCode && c.phoneCode.includes(countrySearch))
  );

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Mobile Login</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.iconCircle}>
          <Ionicons name="phone-portrait-outline" size={40} color={COLORS.primary} />
        </View>

        <Text style={styles.title}>Fast & Passwordless</Text>
        <Text style={styles.subtitle}>
          Enter your mobile number. We will send you an OTP via SMS to sign in securely.
        </Text>

        <View style={styles.card}>
          <Text style={styles.label}>Mobile Number</Text>
          <View style={styles.phoneInputRow}>
            <TouchableOpacity
              style={styles.prefixBox}
              activeOpacity={0.8}
              onPress={() => setModalVisible(true)}>
              <Text style={styles.prefixText}>
                {selectedCountry.flag} {selectedCountry.phoneCode || '+91'}
              </Text>
              <Ionicons name="chevron-down" size={14} color={COLORS.textSecondary} style={{ marginLeft: 4 }} />
            </TouchableOpacity>

            <TextInput
              placeholder="98765 43210"
              value={mobile}
              onChangeText={setMobile}
              keyboardType="phone-pad"
              maxLength={15}
              style={styles.phoneInput}
            />
          </View>

          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={handleSendCode}
            disabled={loading}
            activeOpacity={0.85}>
            {loading ? (
              <ActivityIndicator size="small" color="#ffffff" style={{ marginRight: 8 }} />
            ) : null}
            <Text style={styles.primaryBtnText}>
              {loading ? 'Sending OTP Code...' : 'Get OTP Code ➔'}
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.emailLoginBtn} onPress={onNavigateEmailLogin}>
          <Ionicons name="mail-outline" size={16} color={COLORS.primary} style={{ marginRight: 6 }} />
          <Text style={styles.emailLoginText}>Sign in with Email & Password instead</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Dynamic Worldwide Country Picker Modal */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Country Code</Text>
              <TouchableOpacity
                onPress={() => {
                  setCountrySearch('');
                  setModalVisible(false);
                }}
                style={styles.closeBtn}>
                <Ionicons name="close" size={22} color={COLORS.text} />
              </TouchableOpacity>
            </View>

            <View style={styles.searchBox}>
              <Ionicons name="search" size={18} color={COLORS.textSecondary} style={{ marginRight: 8 }} />
              <TextInput
                placeholder="Search country name or code..."
                value={countrySearch}
                onChangeText={setCountrySearch}
                style={styles.searchInput}
                autoCorrect={false}
              />
              {countrySearch.length > 0 && (
                <TouchableOpacity onPress={() => setCountrySearch('')}>
                  <Ionicons name="close-circle" size={16} color={COLORS.textSecondary} />
                </TouchableOpacity>
              )}
            </View>

            <FlatList
              data={filteredCountries}
              keyExtractor={(item, index) => `${item.code}_${index}`}
              keyboardShouldPersistTaps="handled"
              renderItem={({ item }) => {
                const isSelected = item.code === selectedCountry.code;
                return (
                  <TouchableOpacity
                    style={[styles.countryRow, isSelected && styles.countryRowSelected]}
                    onPress={() => {
                      setSelectedCountry(item);
                      setModalVisible(false);
                      setCountrySearch('');
                    }}>
                    <Text style={styles.countryFlag}>{item.flag}</Text>
                    <View style={styles.countryInfo}>
                      <Text style={[styles.countryName, isSelected && styles.countryNameSelected]}>
                        {item.name}
                      </Text>
                      <Text style={styles.countryCodeBadge}>({item.code})</Text>
                    </View>
                    <Text style={styles.countryDialCode}>{item.phoneCode || '+1'}</Text>
                    {isSelected && (
                      <Ionicons
                        name="checkmark-circle"
                        size={18}
                        color={COLORS.primary}
                        style={{ marginLeft: 6 }}
                      />
                    )}
                  </TouchableOpacity>
                );
              }}
            />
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
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: COLORS.text },
  scroll: { padding: SPACING.lg, alignItems: 'center', gap: SPACING.md },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 14,
  },
  title: { fontSize: 22, fontWeight: 'bold', color: COLORS.text, textAlign: 'center' },
  subtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 16,
    marginBottom: 6,
  },
  card: {
    width: '100%',
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 14,
    elevation: 2,
    gap: 12,
  },
  label: { fontSize: 12, fontWeight: '600', color: COLORS.textSecondary },
  phoneInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  prefixBox: {
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 10,
    height: 46,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  prefixText: { fontSize: 13, fontWeight: 'bold', color: COLORS.text },
  phoneInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 46,
    fontSize: 15,
    backgroundColor: '#FAFAFA',
    letterSpacing: 1,
  },
  primaryBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 6,
  },
  primaryBtnText: { color: '#ffffff', fontWeight: 'bold', fontSize: 15 },
  emailLoginBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
  },
  emailLoginText: { fontSize: 13, color: COLORS.primary, fontWeight: 'bold' },
  // Modal styles for Country Picker
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '80%',
    padding: 16,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  closeBtn: {
    padding: 4,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 42,
    marginVertical: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
  },
  countryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#F0F0F0',
  },
  countryRowSelected: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: 8,
  },
  countryFlag: {
    fontSize: 22,
    marginRight: 12,
  },
  countryInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  countryName: {
    fontSize: 14,
    color: COLORS.text,
    fontWeight: '500',
  },
  countryNameSelected: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  countryCodeBadge: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  countryDialCode: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },
});
