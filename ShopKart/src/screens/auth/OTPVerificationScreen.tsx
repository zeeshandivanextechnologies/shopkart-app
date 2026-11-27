import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING } from '../../constants/theme';
import { apiClient } from '../../services/apiClient';
import { showToast } from '../../utils/toast';

interface OTPVerificationScreenProps {
  destination: string; // phone or email
  onVerifySuccess: (verifiedUserEmail?: string) => void;
  onResendOTP: () => void;
  onBack: () => void;
}

export const OTPVerificationScreen: React.FC<OTPVerificationScreenProps> = ({
  destination,
  onVerifySuccess,
  onResendOTP,
  onBack,
}) => {
  const [otp, setOtp] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [secondsLeft]);

  const handleVerify = async () => {
    if (otp.trim().length < 4) {
      showToast('⚠️ Please enter the 4-digit verification code');
      return;
    }

    // Check if verifying email for password reset
    const isEmail = destination.includes('@');
    setLoading(true);
    if (isEmail) {
      try {
        const res = await apiClient.verifyForgotPasswordOtp(destination.trim(), otp.trim());
        setLoading(false);
        if (res.success) {
          showToast('✅ OTP Verified Successfully!', 'short');
          onVerifySuccess();
        } else {
          showToast(res.message || '⚠️ Invalid or expired OTP code', 'long');
        }
      } catch (err: any) {
        setLoading(false);
        showToast(err?.message || '⚠️ Verification failed');
      }
    } else {
      // Mobile Login OTP verification via backend
      try {
        const res = await apiClient.verifyMobileLoginOtp(destination.trim(), otp.trim());
        setLoading(false);
        if (res.success) {
          showToast('🎉 Mobile Login Successful! Welcome', 'short');
          const realEmail = res.data?.user?.email || destination.trim();
          onVerifySuccess(realEmail);
        } else {
          showToast(res.message || '⚠️ Invalid or expired mobile OTP', 'long');
        }
      } catch (err: any) {
        setLoading(false);
        showToast(err?.message || '⚠️ Verification failed. Check server.');
      }
    }
  };

  const handleResend = async () => {
    if (secondsLeft > 0) return;
    setSecondsLeft(30);
    const isEmail = destination.includes('@');
    if (isEmail) {
      showToast('✉️ Resending OTP to your email...', 'short');
      try {
        const res = await apiClient.sendForgotPasswordOtp(destination.trim());
        if (res.success) {
          showToast('✉️ New OTP sent to your Gmail!', 'long');
        } else {
          showToast(res.message || '⚠️ Failed to resend code');
        }
      } catch {
        showToast('⚠️ Failed to resend OTP');
      }
    } else {
      showToast('✉️ Resending OTP to your mobile...', 'short');
      try {
        const res = await apiClient.sendMobileLoginOtp(destination.trim());
        if (res.success) {
          showToast(`✉️ Fresh OTP sent to ${destination}!`, 'long');
        } else {
          showToast(res.message || '⚠️ Failed to resend mobile OTP');
        }
      } catch {
        showToast('⚠️ Failed to resend mobile OTP');
      }
    }
  };

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>OTP Verification</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.iconCircle}>
          <Ionicons name="shield-checkmark-outline" size={42} color={COLORS.success} />
        </View>

        <Text style={styles.title}>Enter Verification Code</Text>
        <Text style={styles.subtitle}>
          We sent a 4-digit security code to{' '}
          <Text style={{ fontWeight: 'bold', color: COLORS.text }}>{destination}</Text>
        </Text>

        <View style={styles.card}>
          <Text style={styles.label}>4-Digit OTP Code</Text>
          <View style={styles.inputBox}>
            <TextInput
              placeholder="••••"
              value={otp}
              onChangeText={setOtp}
              keyboardType="numeric"
              maxLength={4}
              style={styles.otpInput}
              autoFocus
            />
          </View>

          <TouchableOpacity
            style={styles.verifyBtn}
            onPress={handleVerify}
            disabled={loading}
            activeOpacity={0.85}>
            {loading ? (
              <ActivityIndicator size="small" color="#ffffff" style={{ marginRight: 8 }} />
            ) : null}
            <Text style={styles.verifyBtnText}>
              {loading ? 'Verifying OTP...' : 'Verify & Proceed ➔'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Resend Timer Strip */}
        <View style={styles.timerRow}>
          {secondsLeft > 0 ? (
            <Text style={styles.timerText}>
              Resend OTP in <Text style={{ fontWeight: 'bold' }}>00:{secondsLeft < 10 ? `0${secondsLeft}` : secondsLeft}</Text>
            </Text>
          ) : (
            <TouchableOpacity onPress={handleResend}>
              <Text style={styles.resendActiveText}>Resend Code Now</Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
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
    backgroundColor: '#E8F5E9',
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
    gap: 14,
  },
  label: { fontSize: 12, fontWeight: '600', color: COLORS.textSecondary, textAlign: 'center' },
  inputBox: {
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    borderRadius: 12,
    backgroundColor: '#F8F9FA',
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
  },
  otpInput: {
    fontSize: 26,
    fontWeight: 'bold',
    letterSpacing: 12,
    textAlign: 'center',
    color: COLORS.text,
    width: '100%',
  },
  verifyBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 4,
  },
  verifyBtnText: { color: '#ffffff', fontWeight: 'bold', fontSize: 15 },
  timerRow: { marginTop: 12 },
  timerText: { fontSize: 13, color: COLORS.textSecondary },
  resendActiveText: { fontSize: 13, color: COLORS.primary, fontWeight: 'bold' },
});
