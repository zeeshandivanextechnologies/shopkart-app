import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING } from '../../constants/theme';
import { apiClient, LocationData } from '../../services/apiClient';

interface ManualAddressScreenProps {
  onSave: (location: LocationData) => void;
  onBack: () => void;
}

export const ManualAddressScreen: React.FC<ManualAddressScreenProps> = ({
  onSave,
  onBack,
}) => {
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [pincode, setPincode] = useState('');
  const [houseNo, setHouseNo] = useState('');
  const [areaStreet, setAreaStreet] = useState('');
  const [landmark, setLandmark] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [addressType, setAddressType] = useState<'Home' | 'Work' | 'Other'>('Home');

  const [loadingPin, setLoadingPin] = useState(false);
  const [pinVerified, setPinVerified] = useState(false);

  // Auto-fetch City and State when user enters 6-digit PIN code
  const handlePincodeChange = async (val: string) => {
    const numeric = val.replace(/[^0-9]/g, '');
    setPincode(numeric);

    if (numeric.length === 6) {
      setLoadingPin(true);
      try {
        const res = await apiClient.lookupPincode(numeric);
        if (res.success && res.data) {
          setCity(res.data.city || res.data.district || '');
          setState(res.data.state || '');
          setPinVerified(true);
        } else {
          setPinVerified(false);
        }
      } catch (err) {
        setPinVerified(false);
      } finally {
        setLoadingPin(false);
      }
    } else {
      setPinVerified(false);
    }
  };

  const handleSaveAddress = () => {
    if (!pincode || pincode.length !== 6) {
      Alert.alert('Invalid PIN Code', 'Please enter a valid 6-digit postal PIN code.');
      return;
    }
    if (!houseNo.trim()) {
      Alert.alert('Required Field', 'Please enter Flat / House No. / Building Name.');
      return;
    }
    if (!areaStreet.trim()) {
      Alert.alert('Required Field', 'Please enter Area / Street / Sector.');
      return;
    }
    if (!city.trim() || !state.trim()) {
      Alert.alert('Required Field', 'Please enter City and State.');
      return;
    }

    const fullFormatted = [
      houseNo.trim(),
      areaStreet.trim(),
      landmark ? `Near ${landmark.trim()}` : null,
      city.trim(),
      state.trim(),
      pincode.trim(),
      'India',
    ]
      .filter(Boolean)
      .join(', ');

    const manualLocation: LocationData = {
      detectedVia: 'MANUAL_ENTRY',
      latitude: 0,
      longitude: 0,
      city: city.trim(),
      state: state.trim(),
      country: 'India',
      countryCode: 'IN',
      postalCode: pincode.trim(),
      formattedAddress: fullFormatted,
    };

    onSave(manualLocation);
  };

  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Enter Delivery Address</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        {/* Banner */}
        <View style={styles.topBanner}>
          <Ionicons name="location-outline" size={24} color={COLORS.primary} />
          <View style={{ flex: 1, marginLeft: 10 }}>
            <Text style={styles.bannerTitle}>Manual Address Entry</Text>
            <Text style={styles.bannerSub}>Enter your complete address for accurate doorstep delivery.</Text>
          </View>
        </View>

        {/* Form Card */}
        <View style={styles.formCard}>
          {/* PIN code input with live auto-lookup */}
          <Text style={styles.label}>PIN CODE *</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="mail-outline" size={18} color={COLORS.textSecondary} style={styles.inputIcon} />
            <TextInput
              style={styles.textInput}
              placeholder="e.g. 110001, 302021"
              value={pincode}
              onChangeText={handlePincodeChange}
              keyboardType="number-pad"
              maxLength={6}
              placeholderTextColor="#999"
            />
            {loadingPin && <ActivityIndicator size="small" color={COLORS.primary} style={{ marginRight: 8 }} />}
            {pinVerified && (
              <View style={styles.verifiedTag}>
                <Ionicons name="checkmark-circle" size={16} color={COLORS.success} />
                <Text style={styles.verifiedText}>Found</Text>
              </View>
            )}
          </View>

          {/* City & State (Auto-filled or manual) */}
          <View style={styles.row}>
            <View style={{ flex: 1, marginRight: 8 }}>
              <Text style={styles.label}>CITY / DISTRICT *</Text>
              <TextInput
                style={styles.textInputRow}
                placeholder="City"
                value={city}
                onChangeText={setCity}
                placeholderTextColor="#999"
              />
            </View>
            <View style={{ flex: 1, marginLeft: 8 }}>
              <Text style={styles.label}>STATE *</Text>
              <TextInput
                style={styles.textInputRow}
                placeholder="State"
                value={state}
                onChangeText={setState}
                placeholderTextColor="#999"
              />
            </View>
          </View>

          {/* House No / Building */}
          <Text style={styles.label}>FLAT, HOUSE NO, BUILDING *</Text>
          <TextInput
            style={styles.textInputSingle}
            placeholder="e.g. Flat 402, Royal Residency"
            value={houseNo}
            onChangeText={setHouseNo}
            placeholderTextColor="#999"
          />

          {/* Area / Street / Sector */}
          <Text style={styles.label}>AREA, STREET, SECTOR, VILLAGE *</Text>
          <TextInput
            style={styles.textInputSingle}
            placeholder="e.g. Sector 18, MG Road"
            value={areaStreet}
            onChangeText={setAreaStreet}
            placeholderTextColor="#999"
          />

          {/* Landmark */}
          <Text style={styles.label}>LANDMARK (OPTIONAL)</Text>
          <TextInput
            style={styles.textInputSingle}
            placeholder="e.g. Near City Mall or Metro Gate 2"
            value={landmark}
            onChangeText={setLandmark}
            placeholderTextColor="#999"
          />

          {/* Contact Person Details (Optional on onboarding) */}
          <View style={styles.row}>
            <View style={{ flex: 1, marginRight: 8 }}>
              <Text style={styles.label}>NAME (OPTIONAL)</Text>
              <TextInput
                style={styles.textInputRow}
                placeholder="Your Name"
                value={fullName}
                onChangeText={setFullName}
                placeholderTextColor="#999"
              />
            </View>
            <View style={{ flex: 1, marginLeft: 8 }}>
              <Text style={styles.label}>PHONE (OPTIONAL)</Text>
              <TextInput
                style={styles.textInputRow}
                placeholder="10-digit Mobile"
                value={phoneNumber}
                onChangeText={setPhoneNumber}
                keyboardType="phone-pad"
                maxLength={10}
                placeholderTextColor="#999"
              />
            </View>
          </View>

          {/* Address Tag */}
          <Text style={styles.label}>SAVE ADDRESS AS</Text>
          <View style={styles.tagRow}>
            {(['Home', 'Work', 'Other'] as const).map((type) => {
              const isSelected = addressType === type;
              return (
                <TouchableOpacity
                  key={type}
                  style={[styles.tagChip, isSelected && styles.tagChipActive]}
                  onPress={() => setAddressType(type)}>
                  <Ionicons
                    name={type === 'Home' ? 'home-outline' : type === 'Work' ? 'briefcase-outline' : 'location-outline'}
                    size={15}
                    color={isSelected ? '#ffffff' : COLORS.text}
                    style={{ marginRight: 6 }}
                  />
                  <Text style={[styles.tagText, isSelected && styles.tagTextActive]}>{type}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.saveBtn} onPress={handleSaveAddress} activeOpacity={0.85}>
          <Text style={styles.saveBtnText}>Save Address & Continue ➔</Text>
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
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    elevation: 2,
  },
  backBtn: { padding: 4 },
  headerTitle: { fontSize: 16, fontWeight: 'bold', color: COLORS.text },
  scroll: { padding: SPACING.lg, paddingBottom: 120 },
  topBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E3F2FD',
    padding: 14,
    borderRadius: 12,
    marginBottom: 16,
  },
  bannerTitle: { fontSize: 13, fontWeight: 'bold', color: COLORS.primary },
  bannerSub: { fontSize: 11, color: COLORS.textSecondary, marginTop: 2 },
  formCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    padding: 16,
    elevation: 2,
  },
  label: {
    fontSize: 11,
    fontWeight: 'bold',
    color: COLORS.textSecondary,
    marginTop: 14,
    marginBottom: 6,
    letterSpacing: 0.5,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    paddingHorizontal: 12,
  },
  inputIcon: { marginRight: 8 },
  textInput: {
    flex: 1,
    height: 44,
    fontSize: 14,
    color: COLORS.text,
  },
  verifiedTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    gap: 4,
  },
  verifiedText: { fontSize: 11, fontWeight: 'bold', color: COLORS.success },
  row: { flexDirection: 'row', alignItems: 'center' },
  textInputRow: {
    height: 44,
    backgroundColor: '#F8F9FA',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    paddingHorizontal: 12,
    fontSize: 13,
    color: COLORS.text,
  },
  textInputSingle: {
    height: 44,
    backgroundColor: '#F8F9FA',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    paddingHorizontal: 12,
    fontSize: 13,
    color: COLORS.text,
  },
  tagRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  tagChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    backgroundColor: '#F8F9FA',
  },
  tagChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  tagText: { fontSize: 12, fontWeight: '600', color: COLORS.text },
  tagTextActive: { color: '#ffffff' },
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
  },
  saveBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveBtnText: { color: '#ffffff', fontSize: 15, fontWeight: 'bold' },
});