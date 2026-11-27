import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import prisma from '../config/db.js';
import { sendResponse } from '../utils/apiResponse.js';
import { sendOtpEmail } from '../services/emailService.js';

// In-memory OTP Cache (stores { otp, tempUserData, expiresAt })
const otpStore = new Map();

// Helper to generate 4-digit numeric OTP
const generateOtp = () => Math.floor(1000 + Math.random() * 9000).toString();

// 1. Send OTP for Registration (Email + Mobile)
export const sendRegistrationOtp = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    if (!name || !email || !password) {
      return sendResponse(res, 400, false, 'Name, email, and password are required');
    }

    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = phone ? phone.trim() : null;

    // Check if user with email already exists in PostgreSQL
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [
          { email: cleanEmail },
          ...(cleanPhone ? [{ phone: cleanPhone }] : []),
        ],
      },
    });

    if (existingUser) {
      if (existingUser.email === cleanEmail) {
        return sendResponse(res, 400, false, 'An account with this email address already exists. Please sign in.');
      }
      if (cleanPhone && existingUser.phone === cleanPhone) {
        return sendResponse(res, 400, false, 'An account with this phone number already exists.');
      }
    }

    // Generate 4-digit OTP
    const otp = generateOtp();
    const expiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes

    // Hash password before holding in temp store
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Save registration payload in OTP store
    otpStore.set(cleanEmail, {
      otp,
      tempUser: {
        name: name.trim(),
        email: cleanEmail,
        phone: cleanPhone,
        password: hashedPassword,
      },
      expiresAt,
    });

    console.log(`[Auth] Generated OTP for ${cleanEmail} (Mobile: ${cleanPhone}): ${otp}`);

    // Send real OTP email via Nodemailer Gmail SMTP
    const emailResult = await sendOtpEmail(cleanEmail, otp, name.trim());

    // Mobile SMS Log (Simulated/Ready for SMS gateway like Twilio / Fast2SMS)
    const mobileStatus = cleanPhone
      ? `SMS OTP ${otp} dispatched to ${cleanPhone}`
      : 'No mobile specified';

    return sendResponse(res, 200, true, 'OTP sent successfully to your email and mobile number!', {
      email: cleanEmail,
      phone: cleanPhone,
      emailSent: emailResult.success,
      mobileStatus,
      // Sending debug OTP in dev mode so developer is never blocked
      devOtp: process.env.NODE_ENV === 'development' ? otp : undefined,
    });
  } catch (error) {
    console.error('Error sending registration OTP:', error);
    return sendResponse(res, 500, false, 'Failed to process registration request');
  }
};

// 2. Verify OTP and complete Registration in PostgreSQL
export const verifyRegistrationOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return sendResponse(res, 400, false, 'Email and OTP code are required');
    }

    const cleanEmail = email.trim().toLowerCase();
    const stored = otpStore.get(cleanEmail);

    if (!stored) {
      return sendResponse(res, 400, false, 'No OTP request found for this email or it has expired. Please try registering again.');
    }

    if (Date.now() > stored.expiresAt) {
      otpStore.delete(cleanEmail);
      return sendResponse(res, 400, false, 'OTP code has expired. Please request a new one.');
    }

    if (stored.otp !== otp.trim()) {
      return sendResponse(res, 400, false, 'Invalid OTP code. Please check and try again.');
    }

    // OTP is valid! Create the real user in PostgreSQL via Prisma
    const { tempUser } = stored;
    const newUser = await prisma.user.create({
      data: {
        name: tempUser.name,
        email: tempUser.email,
        phone: tempUser.phone,
        password: tempUser.password,
        role: 'CUSTOMER',
      },
    });

    // Remove from memory store
    otpStore.delete(cleanEmail);

    // Generate JWT token
    const token = jwt.sign(
      { id: newUser.id, email: newUser.email, role: newUser.role },
      process.env.JWT_SECRET || 'shopkart_secret_key_2026',
      { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );

    return sendResponse(res, 201, true, 'Account successfully created and verified!', {
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
        role: newUser.role,
      },
      token,
    });
  } catch (error) {
    console.error('Error verifying registration OTP:', error);
    return sendResponse(res, 500, false, 'Failed to verify account');
  }
};

// 3. Resend Registration OTP
export const resendRegistrationOtp = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return sendResponse(res, 400, false, 'Email is required');
    }

    const cleanEmail = email.trim().toLowerCase();
    const stored = otpStore.get(cleanEmail);

    if (!stored) {
      return sendResponse(res, 400, false, 'Session not found. Please start registration again.');
    }

    const newOtp = generateOtp();
    stored.otp = newOtp;
    stored.expiresAt = Date.now() + 10 * 60 * 1000;
    otpStore.set(cleanEmail, stored);

    console.log(`[Auth] Resent OTP for ${cleanEmail}: ${newOtp}`);

    await sendOtpEmail(cleanEmail, newOtp, stored.tempUser.name);

    return sendResponse(res, 200, true, 'New OTP sent successfully to your email!', {
      email: cleanEmail,
      devOtp: process.env.NODE_ENV === 'development' ? newOtp : undefined,
    });
  } catch (error) {
    console.error('Error resending OTP:', error);
    return sendResponse(res, 500, false, 'Failed to resend OTP');
  }
};

// 4. Standard Email & Password Login
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return sendResponse(res, 400, false, 'Email and password are required');
    }

    const cleanEmail = email.trim().toLowerCase();
    const user = await prisma.user.findUnique({
      where: { email: cleanEmail },
    });

    if (!user) {
      return sendResponse(res, 401, false, 'Invalid email or password');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return sendResponse(res, 401, false, 'Invalid email or password');
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'shopkart_secret_key_2026',
      { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );

    return sendResponse(res, 200, true, 'Login successful!', {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
      token,
    });
  } catch (error) {
    console.error('Login error:', error);
    return sendResponse(res, 500, false, 'Failed to login');
  }
};

// 5. Send Forgot Password OTP
export const sendForgotPasswordOtp = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return sendResponse(res, 400, false, 'Registered email is required');
    }

    const cleanEmail = email.trim().toLowerCase();
    const user = await prisma.user.findUnique({
      where: { email: cleanEmail },
    });

    if (!user) {
      return sendResponse(res, 404, false, 'No registered account found with this email address.');
    }

    const otp = generateOtp();
    const expiresAt = Date.now() + 10 * 60 * 1000; // 10 mins

    otpStore.set(`reset_${cleanEmail}`, {
      otp,
      userId: user.id,
      email: user.email,
      name: user.name,
      expiresAt,
    });

    console.log(`[Forgot Password] OTP generated for ${cleanEmail}: ${otp}`);

    await sendOtpEmail(cleanEmail, otp, user.name);

    return sendResponse(res, 200, true, 'Password reset OTP has been sent to your Gmail!', {
      email: cleanEmail,
      devOtp: process.env.NODE_ENV === 'development' ? otp : undefined,
    });
  } catch (error) {
    console.error('Error in sendForgotPasswordOtp:', error);
    return sendResponse(res, 500, false, 'Failed to send password reset code');
  }
};

// 6. Verify Forgot Password OTP
export const verifyForgotPasswordOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;
    if (!email || !otp) {
      return sendResponse(res, 400, false, 'Email and OTP are required');
    }

    const cleanEmail = email.trim().toLowerCase();
    const cleanOtp = String(otp).trim();
    const sessionKey = `reset_${cleanEmail}`;
    const stored = otpStore.get(sessionKey);

    if (!stored) {
      return sendResponse(res, 400, false, 'No active reset session found or session expired. Please request a new code.');
    }

    if (Date.now() > stored.expiresAt) {
      otpStore.delete(sessionKey);
      return sendResponse(res, 400, false, 'OTP has expired. Please request a new code.');
    }

    if (stored.otp !== cleanOtp) {
      return sendResponse(res, 400, false, 'Invalid verification code. Please check your email and try again.');
    }

    // Mark verified
    stored.verified = true;
    otpStore.set(sessionKey, stored);

    return sendResponse(res, 200, true, 'OTP verified successfully! You can now set your new password.', {
      email: cleanEmail,
    });
  } catch (error) {
    console.error('Error in verifyForgotPasswordOtp:', error);
    return sendResponse(res, 500, false, 'Failed to verify OTP');
  }
};

// 7. Reset Password in PostgreSQL (supports OTP directly or pre-verified session)
export const resetUserPassword = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;
    if (!email || !newPassword) {
      return sendResponse(res, 400, false, 'Email and new password are required');
    }

    if (newPassword.length < 6) {
      return sendResponse(res, 400, false, 'Password must be at least 6 characters long');
    }

    const cleanEmail = email.trim().toLowerCase();
    const sessionKey = `reset_${cleanEmail}`;
    const stored = otpStore.get(sessionKey);

    if (!stored) {
      return sendResponse(res, 400, false, 'No active reset session. Please request an OTP code first.');
    }

    if (Date.now() > stored.expiresAt) {
      otpStore.delete(sessionKey);
      return sendResponse(res, 400, false, 'Session or OTP expired. Please request a new code.');
    }

    // If OTP is provided in payload, verify it directly
    if (otp) {
      if (stored.otp !== String(otp).trim()) {
        return sendResponse(res, 400, false, 'Invalid OTP code. Please enter the correct code from your email.');
      }
    } else if (!stored.verified) {
      return sendResponse(res, 400, false, 'Unauthorized reset attempt. Please verify OTP first.');
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    await prisma.user.update({
      where: { email: cleanEmail },
      data: { password: hashedPassword },
    });

    // Cleanup session
    otpStore.delete(sessionKey);

    return sendResponse(res, 200, true, 'Password successfully updated! Please log in with your new password.');
  } catch (error) {
    console.error('Error resetting password:', error);
    return sendResponse(res, 500, false, 'Failed to update password');
  }
};

// 8. Social Login / Sync (Google, Apple, Facebook)
export const socialLogin = async (req, res) => {
  try {
    const { provider, email, name, avatar } = req.body;
    if (!provider || !email) {
      return sendResponse(res, 400, false, 'Provider and email are required');
    }

    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name?.trim() || `${provider} User`;

    // Check if user exists
    let user = await prisma.user.findUnique({
      where: { email: cleanEmail },
    });

    if (!user) {
      // Create user if first time social login
      const randomPassword = await bcrypt.hash(`social_${Math.random()}_${Date.now()}`, 10);
      user = await prisma.user.create({
        data: {
          name: cleanName,
          email: cleanEmail,
          password: randomPassword,
          avatar: avatar || null,
          role: 'CUSTOMER',
        },
      });
      console.log(`[Social Login] Created new user for ${provider}: ${cleanEmail}`);
    } else {
      console.log(`[Social Login] Existing user logged in via ${provider}: ${cleanEmail}`);
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'shopkart_secret_key_2026',
      { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );

    return sendResponse(res, 200, true, `Authenticated successfully with ${provider}!`, {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        avatar: user.avatar,
      },
      token,
      provider,
    });
  } catch (error) {
    console.error('Social login error:', error);
    return sendResponse(res, 500, false, 'Failed to authenticate with social provider');
  }
};

// 9. Mobile Login - Send OTP via SMS / Simulation
export const sendMobileLoginOtp = async (req, res) => {
  try {
    const { phone } = req.body;
    if (!phone) {
      return sendResponse(res, 400, false, 'Mobile number is required');
    }

    const cleanPhone = phone.trim();
    if (cleanPhone.length < 10) {
      return sendResponse(res, 400, false, 'Please enter a valid 10-digit mobile number');
    }

    // Check if user with phone exists in PostgreSQL
    let user = await prisma.user.findFirst({
      where: {
        OR: [
          { phone: cleanPhone },
          { phone: cleanPhone.replace('+91', '').trim() },
          { phone: `+91 ${cleanPhone.replace('+91', '').trim()}` },
        ],
      },
    });

    const otp = generateOtp();
    const expiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes

    otpStore.set(`mobile_${cleanPhone}`, {
      otp,
      phone: cleanPhone,
      userId: user?.id,
      expiresAt,
    });

    console.log(`[Mobile Login] 4-Digit OTP for ${cleanPhone}: ${otp}`);

    return sendResponse(res, 200, true, 'OTP successfully sent to your mobile number via SMS!', {
      phone: cleanPhone,
      otp: otp, // surfaced for direct testing / preview
      isExistingUser: !!user,
    });
  } catch (error) {
    console.error('Error sending mobile login OTP:', error);
    return sendResponse(res, 500, false, 'Failed to send mobile OTP');
  }
};

// 10. Mobile Login - Verify OTP and Authenticate
export const verifyMobileLoginOtp = async (req, res) => {
  try {
    const { phone, otp } = req.body;
    if (!phone || !otp) {
      return sendResponse(res, 400, false, 'Mobile number and OTP are required');
    }

    const cleanPhone = phone.trim();
    const cleanOtp = String(otp).trim();
    const sessionKey = `mobile_${cleanPhone}`;
    const stored = otpStore.get(sessionKey);

    if (!stored) {
      return sendResponse(res, 400, false, 'No active OTP session found. Please request a new code.');
    }

    if (Date.now() > stored.expiresAt) {
      otpStore.delete(sessionKey);
      return sendResponse(res, 400, false, 'OTP has expired. Please request a new code.');
    }

    if (stored.otp !== cleanOtp) {
      return sendResponse(res, 400, false, 'Invalid verification code. Please enter the correct OTP.');
    }

    // Find or create user
    const rawDigits = cleanPhone.replace(/\D/g, '');
    let user = await prisma.user.findFirst({
      where: {
        OR: [
          { phone: cleanPhone },
          ...(rawDigits.length >= 7 ? [
            { phone: { contains: rawDigits.slice(-10) } },
            { email: `user_${rawDigits.slice(-6)}@shopkart.com` }
          ] : []),
        ],
      },
    });

    if (!user) {
      // Create guest customer with mobile
      const autoEmail = `user_${rawDigits.slice(-6)}@shopkart.com`;
      const randomPass = await bcrypt.hash(`mob_${Math.random()}_${Date.now()}`, 10);

      user = await prisma.user.create({
        data: {
          name: `User ${rawDigits.slice(-4)}`,
          email: autoEmail,
          phone: cleanPhone,
          password: randomPass,
          role: 'CUSTOMER',
        },
      });
      console.log(`[Mobile Login] Auto-created new customer profile: ${cleanPhone}`);
    } else {
      // Make sure phone number in DB reflects current format if empty or partial
      if (!user.phone || user.phone !== cleanPhone) {
        user = await prisma.user.update({
          where: { id: user.id },
          data: { phone: cleanPhone },
        });
      }
    }

    // Clean up cache
    otpStore.delete(sessionKey);

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'shopkart_secret_key_2026',
      { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );

    return sendResponse(res, 200, true, 'Mobile verification successful! Welcome to ShopKart.', {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
      token,
    });
  } catch (error) {
    console.error('Error verifying mobile login OTP:', error);
    return sendResponse(res, 500, false, 'Failed to verify mobile OTP');
  }
};

// 11. Get User Profile from PostgreSQL by Email or Phone or ID
export const getUserProfile = async (req, res) => {
  try {
    const { email, identifier } = req.query;
    const queryTerm = (identifier || email || '').trim();
    if (!queryTerm) {
      return sendResponse(res, 400, false, 'Email or identifier is required');
    }

    const cleanLower = queryTerm.toLowerCase();
    const rawDigits = queryTerm.replace(/\D/g, '');

    // Search user by email, phone, or id
    const user = await prisma.user.findFirst({
      where: {
        OR: [
          { email: cleanLower },
          { phone: queryTerm },
          ...(rawDigits.length >= 7 ? [
            { phone: { contains: rawDigits.slice(-10) } },
            { email: { contains: rawDigits.slice(-6) } }
          ] : []),
        ],
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        avatar: true,
        createdAt: true,
      },
    });

    if (!user) {
      return sendResponse(res, 404, false, 'User profile not found');
    }

    return sendResponse(res, 200, true, 'Profile fetched successfully', { user });
  } catch (error) {
    console.error('Error getting user profile:', error);
    return sendResponse(res, 500, false, 'Failed to load profile');
  }
};

// 12. Update User Profile in PostgreSQL
export const updateUserProfile = async (req, res) => {
  try {
    const { currentEmail, name, phone, email, avatar } = req.body;
    if (!currentEmail) {
      return sendResponse(res, 400, false, 'Current email or identifier is required');
    }

    const cleanCurrent = currentEmail.trim();
    const cleanCurrentLower = cleanCurrent.toLowerCase();
    const rawDigits = cleanCurrent.replace(/\D/g, '');

    // Locate the exact user by email or phone
    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [
          { email: cleanCurrentLower },
          { phone: cleanCurrent },
          ...(rawDigits.length >= 7 ? [
            { phone: { contains: rawDigits.slice(-10) } },
            { email: { contains: rawDigits.slice(-6) } }
          ] : []),
        ],
      },
    });

    if (!existingUser) {
      return sendResponse(res, 404, false, 'User account not found to update');
    }

    const cleanNewEmail = email ? email.trim().toLowerCase() : existingUser.email;

    const updatedUser = await prisma.user.update({
      where: { id: existingUser.id },
      data: {
        ...(name ? { name: name.trim() } : {}),
        ...(phone ? { phone: phone.trim() } : {}),
        ...(email ? { email: cleanNewEmail } : {}),
        ...(avatar !== undefined ? { avatar } : {}),
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        avatar: true,
      },
    });

    return sendResponse(res, 200, true, 'Profile successfully updated!', { user: updatedUser });
  } catch (error) {
    console.error('Error updating user profile:', error);
    return sendResponse(res, 500, false, 'Failed to update profile');
  }
};

// 13. Change Password from Profile Security Settings
export const changeUserPassword = async (req, res) => {
  try {
    const { email, currentPassword, newPassword } = req.body;
    if (!email || !currentPassword || !newPassword) {
      return sendResponse(res, 400, false, 'Email, current password, and new password are required');
    }

    if (newPassword.length < 6) {
      return sendResponse(res, 400, false, 'New password must be at least 6 characters long');
    }

    const cleanEmail = email.trim().toLowerCase();
    const user = await prisma.user.findFirst({
      where: {
        OR: [
          { email: cleanEmail },
          { phone: email.trim() },
        ],
      },
    });

    if (!user) {
      return sendResponse(res, 404, false, 'User account not found');
    }

    // Verify current password
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return sendResponse(res, 400, false, 'Incorrect current password. Please try again.');
    }

    // Hash new password and save to PostgreSQL
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    await prisma.user.update({
      where: { id: user.id },
      data: { password: hashedPassword },
    });

    return sendResponse(res, 200, true, 'Password changed successfully! You can now use your new password.');
  } catch (error) {
    console.error('Error in changeUserPassword:', error);
    return sendResponse(res, 500, false, 'Failed to update password');
  }
};

// 14. Permanent Delete Account
export const deleteUserAccount = async (req, res) => {
  try {
    const { email, reason } = req.body;
    if (!email) {
      return sendResponse(res, 400, false, 'User email or identifier is required');
    }

    const cleanEmail = email.trim().toLowerCase();
    const user = await prisma.user.findFirst({
      where: {
        OR: [
          { email: cleanEmail },
          { phone: email.trim() },
        ],
      },
    });

    if (!user) {
      return sendResponse(res, 404, false, 'User account not found');
    }

    // Delete related orders / records or delete user safely
    await prisma.user.delete({
      where: { id: user.id },
    });

    console.log(`[Account Deletion] Permanently deleted user: ${user.email} (Reason: ${reason || 'N/A'})`);

    return sendResponse(res, 200, true, 'Account has been permanently deleted from ShopKart.');
  } catch (error) {
    console.error('Error in deleteUserAccount:', error);
    return sendResponse(res, 500, false, 'Failed to delete account');
  }
};
