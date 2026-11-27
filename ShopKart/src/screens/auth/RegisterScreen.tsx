import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING } from '../../constants/theme';
import { apiClient } from '../../services/apiClient';
import { showToast } from '../../utils/toast';

interface RegisterScreenProps {
  onRegisterSuccess: (user: { name: string; email: string }) => void;
  onNavigateLogin: (prefillEmail?: string) => void;
  onNavigateSocialLogin: () => void;
  onBack?: () => void;
}

export const RegisterScreen: React.FC<RegisterScreenProps> = ({
  onRegisterSuccess,
  onNavigateLogin,
  onNavigateSocialLogin,
  onBack,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Loading & Real OTP Modal States
  const [loading, setLoading] = useState(false);
  const [otpModalVisible, setOtpModalVisible] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [verifyingOtp, setVerifyingOtp] = useState(false);
  const [resendingOtp, setResendingOtp] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(30);

  // Countdown timer for Resend OTP
  useEffect(() => {
    if (!otpModalVisible || secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [otpModalVisible, secondsLeft]);

  // Strong Password Strength Calculator
  const getPasswordStrength = (pass: string) => {
    if (!pass) return { score: 0, label: '', color: '#E0E0E0' };
    let score = 0;
    if (pass.length >= 8) score += 1;
    if (/[A-Z]/.test(pass)) score += 1;
    if (/[0-9]/.test(pass)) score += 1;
    if (/[^A-Za-z0-9]/.test(pass)) score += 1;

    switch (score) {
      case 1:
        return { score: 1, label: 'Weak', color: '#EF4444' };
      case 2:
        return { score: 2, label: 'Fair', color: '#F59E0B' };
      case 3:
        return { score: 3, label: 'Good', color: '#3B82F6' };
      case 4:
        return { score: 4, label: 'Strong', color: '#10B981' };
      default:
        return { score: 0, label: 'Too short', color: '#EF4444' };
    }
  };

  const strength = getPasswordStrength(password);

  // Step 1: Send Real OTP to user's Gmail via Nodemailer and mobile number
  const handleRegister = async () => {
    if (!name.trim() || !email.trim() || !phone.trim() || !password.trim()) {
      showToast('⚠️ Please fill all details (Name, Email, Mobile, Password)');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      showToast('⚠️ Please enter a valid email address');
      return;
    }
    if (password.length < 8) {
      showToast('⚠️ Password must be at least 8 characters long');
      return;
    }
    if (!/[A-Z]/.test(password)) {
      showToast('⚠️ Password must contain at least 1 uppercase letter (A-Z)');
      return;
    }
    if (!/[0-9]/.test(password)) {
      showToast('⚠️ Password must contain at least 1 number (0-9)');
      return;
    }
    if (!/[^A-Za-z0-9]/.test(password)) {
      showToast('⚠️ Password must contain at least 1 special character (@, #, $, etc.)');
      return;
    }
    if (password !== confirmPassword) {
      showToast('⚠️ Confirm password does not match');
      return;
    }

    setLoading(true);
    try {
      const res = await apiClient.sendRegistrationOtp({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        password,
      });

      setLoading(false);
      if (res.success) {
        setSecondsLeft(30);
        setOtpCode('');
        setOtpModalVisible(true);
        showToast('✉️ 4-Digit OTP sent to your Gmail & SMS!', 'long');
      } else {
        showToast(res.message || '⚠️ Unable to register at this moment', 'long');
      }
    } catch (err: any) {
      setLoading(false);
      showToast(err?.message || '⚠️ Failed to connect to server');
    }
  };

  // Step 2: Verify 4-digit OTP and complete registration in PostgreSQL
  const handleVerifyOtp = async () => {
    if (otpCode.trim().length !== 4) {
      showToast('⚠️ Please enter the 4-digit verification code');
      return;
    }

    setVerifyingOtp(true);
    try {
      const res = await apiClient.verifyRegistrationOtp({
        email: email.trim(),
        otp: otpCode.trim(),
      });

      setVerifyingOtp(false);
      if (res.success && res.data?.user) {
        setOtpModalVisible(false);
        const registeredEmail = res.data.user.email;
        const registeredName = res.data.user.name;

        showToast(`🎉 Registration Successful! Welcome ${registeredName}`, 'long');
        onNavigateLogin(registeredEmail);
      } else {
        showToast(res.message || '⚠️ Invalid or expired OTP', 'long');
      }
    } catch (err: any) {
      setVerifyingOtp(false);
      showToast(err?.message || '⚠️ Failed to verify OTP');
    }
  };

  // Step 3: Resend OTP to Gmail
  const handleResendOtp = async () => {
    if (secondsLeft > 0) return;
    setResendingOtp(true);
    try {
      const res = await apiClient.resendRegistrationOtp(email.trim());
      setResendingOtp(false);
      if (res.success) {
        setSecondsLeft(30);
        showToast('✉️ Fresh OTP sent to your email!', 'long');
      } else {
        showToast(res.message || '⚠️ Unable to resend OTP');
      }
    } catch (err: any) {
      setResendingOtp(false);
      showToast(err?.message || '⚠️ Failed to resend OTP');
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
        <Text style={styles.headerTitle}>Create Account</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={styles.heroBox}>
          <Text style={styles.heroTitle}>Join ShopKart Family ✨</Text>
          <Text style={styles.heroSub}>Get exclusive 50% discount on first purchase</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Full Name</Text>
            <View style={styles.inputBox}>
              <Ionicons name="person-outline" size={20} color={COLORS.textSecondary} style={{ marginRight: 8 }} />
              <TextInput
                placeholder="John Doe"
                value={name}
                onChangeText={setName}
                style={styles.input}
                placeholderTextColor="#999"
              />
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Email Address</Text>
            <View style={styles.inputBox}>
              <Ionicons name="mail-outline" size={20} color={COLORS.textSecondary} style={{ marginRight: 8 }} />
              <TextInput
                placeholder="john@example.com"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
                placeholderTextColor="#999"
              />
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Mobile Number</Text>
            <View style={styles.inputBox}>
              <Ionicons name="call-outline" size={20} color={COLORS.textSecondary} style={{ marginRight: 8 }} />
              <TextInput
                placeholder="+91 98765 43210"
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                style={styles.input}
                placeholderTextColor="#999"
              />
            </View>
          </View>

          <View style={styles.inputContainer}>
            <View style={styles.passwordHeaderRow}>
              <Text style={styles.label}>Create Password</Text>
              {password.length > 0 ? (
                <Text style={[styles.strengthBadge, { color: strength.color }]}>
                  {strength.label}
                </Text>
              ) : null}
            </View>
            <View style={styles.inputBox}>
              <Ionicons name="lock-closed-outline" size={20} color={COLORS.textSecondary} style={{ marginRight: 8 }} />
              <TextInput
                placeholder="Min 8 characters (A-Z, 0-9, @#)"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                style={styles.input}
                placeholderTextColor="#999"
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Ionicons
                  name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                  size={20}
                  color={COLORS.textSecondary}
                />
              </TouchableOpacity>
            </View>

            {/* Visual Password Strength Bar */}
            {password.length > 0 ? (
              <View style={styles.strengthBarTrack}>
                <View
                  style={[
                    styles.strengthBarFill,
                    {
                      width: `${(strength.score / 4) * 100}%`,
                      backgroundColor: strength.color,
                    },
                  ]}
                />
              </View>
            ) : null}
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Confirm Password</Text>
            <View style={styles.inputBox}>
              <Ionicons name="shield-checkmark-outline" size={20} color={COLORS.textSecondary} style={{ marginRight: 8 }} />
              <TextInput
                placeholder="Re-enter password"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={!showConfirmPassword}
                style={styles.input}
                placeholderTextColor="#999"
              />
              <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                <Ionicons
                  name={showConfirmPassword ? 'eye-off-outline' : 'eye-outline'}
                  size={20}
                  color={COLORS.textSecondary}
                />
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity
            style={styles.primaryBtn}
            disabled={loading}
            onPress={handleRegister}
            activeOpacity={0.85}>
            {loading ? (
              <ActivityIndicator size="small" color="#ffffff" style={{ marginRight: 8 }} />
            ) : null}
            <Text style={styles.primaryBtnText}>
              {loading ? 'Sending OTP Code...' : 'Register with OTP ➔'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.socialLinkBtn} onPress={onNavigateSocialLogin}>
            <Ionicons name="finger-print-outline" size={18} color={COLORS.primary} style={{ marginRight: 6 }} />
            <Text style={styles.socialLinkText}>Or sign up with Google / Apple</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footerRow}>
          <Text style={styles.footerText}>Already have an account? </Text>
          <TouchableOpacity onPress={() => onNavigateLogin()}>
            <Text style={styles.loginLink}>Sign In</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Real Email & Mobile OTP Verification Modal */}
      <Modal
        visible={otpModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setOtpModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalIconRing}>
              <View style={styles.modalIconBubble}>
                <Ionicons name="mail-unread" size={30} color="#ffffff" />
              </View>
            </View>

            <Text style={styles.modalTitle}>Verify Your Account</Text>
            <Text style={styles.modalSubtitle}>
              We sent a 4-digit verification OTP code to your Gmail:
            </Text>
            <Text style={styles.destinationText}>{email}</Text>
            {phone ? <Text style={styles.mobileSubText}>and via SMS to {phone}</Text> : null}

            {/* 4-Digit OTP Input Box */}
            <View style={styles.otpInputWrapper}>
              <TextInput
                style={styles.otpInputBox}
                placeholder="••••"
                value={otpCode}
                onChangeText={setOtpCode}
                keyboardType="numeric"
                maxLength={4}
                autoFocus
                placeholderTextColor="#bbb"
              />
            </View>

            {/* Verify CTA */}
            <TouchableOpacity
              style={styles.verifyModalBtn}
              disabled={verifyingOtp}
              onPress={handleVerifyOtp}
              activeOpacity={0.85}>
              {verifyingOtp ? (
                <ActivityIndicator size="small" color="#ffffff" style={{ marginRight: 8 }} />
              ) : null}
              <Text style={styles.verifyModalBtnText}>
                {verifyingOtp ? 'Verifying...' : 'Verify & Complete Registration ➔'}
              </Text>
            </TouchableOpacity>

            {/* Resend Timer & Link */}
            <View style={styles.timerRow}>
              {secondsLeft > 0 ? (
                <Text style={styles.timerText}>
                  Resend code in <Text style={{ fontWeight: 'bold' }}>00:{secondsLeft < 10 ? `0${secondsLeft}` : secondsLeft}</Text>
                </Text>
              ) : (
                <TouchableOpacity onPress={handleResendOtp} disabled={resendingOtp}>
                  <Text style={styles.resendActiveText}>
                    {resendingOtp ? 'Resending...' : 'Resend OTP to Gmail'}
                  </Text>
                </TouchableOpacity>
              )}
            </View>

            {/* Close / Edit */}
            <TouchableOpacity
              style={styles.cancelModalBtn}
              onPress={() => setOtpModalVisible(false)}>
              <Text style={styles.cancelModalBtnText}>Change Email / Details</Text>
            </TouchableOpacity>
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
  scroll: { padding: SPACING.lg, gap: SPACING.md },
  heroBox: { marginVertical: 6 },
  heroTitle: { fontSize: 20, fontWeight: 'bold', color: COLORS.text },
  heroSub: { fontSize: 12, color: COLORS.textSecondary, marginTop: 4 },
  card: {
    backgroundColor: COLORS.surface,
    padding: 16,
    borderRadius: 14,
    elevation: 2,
    gap: 12,
  },
  inputContainer: {},
  label: { fontSize: 12, fontWeight: '600', color: COLORS.textSecondary, marginBottom: 6 },
  passwordHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  strengthBadge: { fontSize: 11, fontWeight: 'bold' },
  strengthBarTrack: {
    height: 4,
    backgroundColor: '#E5E7EB',
    borderRadius: 2,
    marginTop: 6,
    overflow: 'hidden',
  },
  strengthBarFill: {
    height: '100%',
    borderRadius: 2,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 46,
    backgroundColor: '#FAFAFA',
  },
  input: { flex: 1, fontSize: 14, color: COLORS.text },
  primaryBtn: {
    flexDirection: 'row',
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
    elevation: 2,
  },
  primaryBtnText: { color: '#ffffff', fontWeight: 'bold', fontSize: 15 },
  socialLinkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  socialLinkText: { fontSize: 12, color: COLORS.primary, fontWeight: '600' },
  footerRow: { flexDirection: 'row', justifyContent: 'center', marginTop: 8 },
  footerText: { fontSize: 13, color: COLORS.textSecondary },
  loginLink: { fontSize: 13, color: COLORS.primary, fontWeight: 'bold' },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.lg,
  },
  modalCard: {
    width: '100%',
    backgroundColor: COLORS.surface,
    borderRadius: 22,
    padding: 24,
    alignItems: 'center',
    elevation: 10,
  },
  modalIconRing: {
    width: 74,
    height: 74,
    borderRadius: 37,
    backgroundColor: '#E3F2FD',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  modalIconBubble: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: COLORS.text, textAlign: 'center' },
  modalSubtitle: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 6,
  },
  destinationText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginTop: 2,
    textAlign: 'center',
  },
  mobileSubText: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 2,
    textAlign: 'center',
  },
  otpInputWrapper: {
    width: '100%',
    alignItems: 'center',
    marginVertical: 18,
  },
  otpInputBox: {
    width: 180,
    height: 52,
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.primary,
    textAlign: 'center',
    fontSize: 26,
    fontWeight: 'bold',
    letterSpacing: 12,
    color: COLORS.text,
  },
  verifyModalBtn: {
    flexDirection: 'row',
    width: '100%',
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  verifyModalBtnText: { color: '#ffffff', fontSize: 14, fontWeight: 'bold' },
  timerRow: { marginVertical: 14 },
  timerText: { fontSize: 12, color: COLORS.textSecondary },
  resendActiveText: { fontSize: 13, color: COLORS.secondary, fontWeight: 'bold' },
  cancelModalBtn: { paddingVertical: 4 },
  cancelModalBtnText: { fontSize: 12, color: COLORS.textSecondary, fontWeight: '600' },
});
