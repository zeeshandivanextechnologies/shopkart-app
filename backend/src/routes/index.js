import { Router } from 'express';
import { sendResponse } from '../utils/apiResponse.js';
import {
  getSplashConfig,
  getAppIntroConfig,
  getOnboardingFlowSlides,
  getLanguagesList,
  getCountriesList,
  getLanguageTranslations,
  detectLocation,
  getLocationScreenConfig,
  lookupPincode,
  getNotificationScreenConfig,
  getNotificationsList,
  markNotificationRead,
} from '../controllers/appConfigController.js';
import {
  sendRegistrationOtp,
  verifyRegistrationOtp,
  resendRegistrationOtp,
  loginUser,
  sendForgotPasswordOtp,
  verifyForgotPasswordOtp,
  resetUserPassword,
  socialLogin,
  sendMobileLoginOtp,
  verifyMobileLoginOtp,
  getUserProfile,
  updateUserProfile,
  changeUserPassword,
  deleteUserAccount,
} from '../controllers/authController.js';
import adminRoutes from './adminRoutes.js';

const router = Router();

// Test Health Check Route
router.get('/health', (req, res) => {
  return sendResponse(res, 200, true, 'ShopKart Backend API is live and healthy!', {
    service: 'ShopKart Multi-Vendor API',
    database: 'PostgreSQL',
    version: '1.0.0',
    uptime: `${process.uptime().toFixed(1)} seconds`,
  });
});

// Dynamic App Splash & Onboarding Configuration Routes
router.get('/config/splash', getSplashConfig);
router.get('/config/intro', getAppIntroConfig);
router.get('/config/onboarding-slides', getOnboardingFlowSlides);
router.get('/config/languages', getLanguagesList);
router.get('/config/countries', getCountriesList);
router.get('/config/translations/:lang', getLanguageTranslations);
router.get('/config/location-screen', getLocationScreenConfig);
router.post('/location/detect', detectLocation);
router.get('/location/pincode/:pincode', lookupPincode);
router.get('/config/notification-screen', getNotificationScreenConfig);
router.get('/notifications', getNotificationsList);
router.patch('/notifications/:id/read', markNotificationRead);

// User Authentication & Dynamic OTP Registration Routes
router.post('/auth/register/send-otp', sendRegistrationOtp);
router.post('/auth/register/verify-otp', verifyRegistrationOtp);
router.post('/auth/register/resend-otp', resendRegistrationOtp);
router.post('/auth/login', loginUser);
router.post('/auth/forgot-password/send-otp', sendForgotPasswordOtp);
router.post('/auth/forgot-password/verify-otp', verifyForgotPasswordOtp);
router.post('/auth/forgot-password/reset', resetUserPassword);
router.post('/auth/social-login', socialLogin);
router.post('/auth/mobile-login/send-otp', sendMobileLoginOtp);
router.post('/auth/mobile-login/verify-otp', verifyMobileLoginOtp);
router.get('/auth/profile', getUserProfile);
router.put('/auth/profile', updateUserProfile);
router.post('/auth/change-password', changeUserPassword);
router.post('/auth/delete-account', deleteUserAccount);

// Super Admin Management Routes
router.use('/admin', adminRoutes);

export default router;
