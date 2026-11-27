import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../../context/CartContext';
import { useLanguage } from '../../context/LanguageContext';
import { COLORS, SPACING } from '../../constants/theme';
import { apiClient } from '../../services/apiClient';
import { showToast } from '../../utils/toast';
import { LogoutConfirmationModal } from '../auth/LogoutConfirmationModal';
import { EditProfileModal } from './EditProfileModal';
import { RewardsAndSettingsModal } from './RewardsAndSettingsModal';

interface ProfileScreenProps {
  onOpenOrders: () => void;
  onOpenWishlist: () => void;
  onOpenCart: () => void;
  onOpenAddresses: () => void;
  onOpenPayments: () => void;
  onOpenNotifications: () => void;
  onOpenSupport: () => void;
  onOpenSettings: () => void;
  onOpenLogin: () => void;
  onLogoutSuccess?: () => void;
  userEmail: string;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  onOpenOrders,
  onOpenWishlist,
  onOpenCart,
  onOpenAddresses,
  onOpenPayments,
  onOpenNotifications,
  onOpenSupport,
  onOpenSettings,
  onOpenLogin,
  onLogoutSuccess,
  userEmail,
}) => {
  const { orders, wishlist } = useCart();
  const { t } = useLanguage();

  const isLoggedIn = Boolean(userEmail && userEmail.trim().length > 0);

  // Dynamic user profile state fetched from PostgreSQL
  const [profileName, setProfileName] = useState('ShopKart Customer');
  const [profilePhone, setProfilePhone] = useState('');
  const [emailAddress, setEmailAddress] = useState(userEmail || '');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [loadingProfile, setLoadingProfile] = useState(false);

  // Modals
  const [logoutModalVisible, setLogoutModalVisible] = useState(false);
  const [editProfileVisible, setEditProfileVisible] = useState(false);
  const [subModalType, setSubModalType] = useState<'rewards' | 'referral' | 'reviews' | 'security' | 'delete' | null>(null);

  // Fetch real profile from backend when logged in
  useEffect(() => {
    let isMounted = true;
    setEmailAddress(userEmail || '');

    if (userEmail && userEmail.trim().length > 0) {
      setLoadingProfile(true);
      apiClient
        .getUserProfile(userEmail.trim())
        .then((res) => {
          if (isMounted && res.success && res.data?.user) {
            setProfileName(res.data.user.name || 'ShopKart Customer');
            setProfilePhone(res.data.user.phone || '');
            setEmailAddress(res.data.user.email);
            setAvatarUrl(res.data.user.avatar || '');
          } else if (isMounted) {
            setProfileName(userEmail.split('@')[0] || 'ShopKart Customer');
          }
        })
        .catch(() => {
          if (isMounted) setProfileName(userEmail.split('@')[0] || 'ShopKart Customer');
        })
        .finally(() => {
          if (isMounted) setLoadingProfile(false);
        });
    } else {
      setProfileName('Guest User');
      setProfilePhone('');
      setEmailAddress('');
      setAvatarUrl('');
    }

    return () => {
      isMounted = false;
    };
  }, [userEmail]);

  const handleSaveProfile = async (data: { name: string; phone: string; email: string; avatar?: string }) => {
    if (!isLoggedIn) {
      onOpenLogin();
      return;
    }
    setLoadingProfile(true);
    try {
      const res = await apiClient.updateUserProfile({
        currentEmail: emailAddress,
        name: data.name,
        phone: data.phone,
        email: data.email,
        avatar: data.avatar,
      });
      setLoadingProfile(false);
      if (res.success && res.data?.user) {
        setProfileName(res.data.user.name);
        setProfilePhone(res.data.user.phone || '');
        setEmailAddress(res.data.user.email);
        setAvatarUrl(res.data.user.avatar || '');
        showToast('✅ Profile updated successfully!');
        setEditProfileVisible(false);
      } else {
        showToast(res.message || '⚠️ Failed to update profile');
      }
    } catch {
      setLoadingProfile(false);
      showToast('⚠️ Unable to connect to server');
    }
  };

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Dynamic Header: Logged In vs Guest */}
        {isLoggedIn ? (
          <View style={styles.profileHeader}>
            <TouchableOpacity
              style={styles.avatarWrapper}
              activeOpacity={0.85}
              onPress={() => setEditProfileVisible(true)}>
              <View style={styles.avatarCircle}>
                {loadingProfile ? (
                  <ActivityIndicator size="small" color="#ffffff" />
                ) : avatarUrl ? (
                  <Image source={{ uri: avatarUrl }} style={styles.avatarImage} />
                ) : (
                  <Text style={styles.avatarText}>
                    {profileName ? profileName.charAt(0).toUpperCase() : 'U'}
                  </Text>
                )}
              </View>
              <View style={styles.editAvatarBadge}>
                <Ionicons name="pencil" size={13} color="#ffffff" />
              </View>
            </TouchableOpacity>

            <View style={styles.userInfo}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Text style={styles.userName}>{profileName}</Text>
                <View style={styles.vipBadge}>
                  <Text style={styles.vipText}>VERIFIED</Text>
                </View>
              </View>
              {profilePhone ? <Text style={styles.userPhone}>{profilePhone}</Text> : null}
              <Text style={styles.userEmail}>{emailAddress}</Text>
            </View>

            <TouchableOpacity
              style={styles.editProfileBtn}
              onPress={() => setEditProfileVisible(true)}>
              <Text style={styles.editProfileText}>Edit</Text>
            </TouchableOpacity>
          </View>
        ) : (
          /* Guest View: Big Prominent Sign In Banner (Jaise Amazon / Flipkart me hota hai) */
          <View style={styles.guestCard}>
            <View style={styles.guestIconCircle}>
              <Ionicons name="person-circle-outline" size={54} color={COLORS.primary} />
            </View>
            <View style={styles.guestInfo}>
              <Text style={styles.guestTitle}>Welcome to ShopKart</Text>
              <Text style={styles.guestSub}>
                Sign in to manage your orders, wishlist, and saved addresses.
              </Text>
            </View>
            <TouchableOpacity style={styles.signInPrimaryBtn} onPress={onOpenLogin} activeOpacity={0.85}>
              <Ionicons name="log-in-outline" size={18} color="#ffffff" style={{ marginRight: 6 }} />
              <Text style={styles.signInPrimaryBtnText}>Sign In / Register</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Quick Stats Strip */}
        <View style={styles.statsStrip}>
          <TouchableOpacity
            style={styles.statBox}
            onPress={isLoggedIn ? onOpenOrders : onOpenLogin}>
            <Text style={styles.statNumber}>{isLoggedIn ? orders.length : 0}</Text>
            <Text style={styles.statLabel}>Orders</Text>
          </TouchableOpacity>
          <View style={styles.statDivider} />
          <TouchableOpacity
            style={styles.statBox}
            onPress={isLoggedIn ? onOpenWishlist : onOpenLogin}>
            <Text style={styles.statNumber}>{isLoggedIn ? wishlist.length : 0}</Text>
            <Text style={styles.statLabel}>Wishlist</Text>
          </TouchableOpacity>
          <View style={styles.statDivider} />
          <TouchableOpacity
            style={styles.statBox}
            onPress={() => {
              if (isLoggedIn) setSubModalType('rewards');
              else onOpenLogin();
            }}>
            <Text style={[styles.statNumber, { color: '#F59E0B' }]}>250 🪙</Text>
            <Text style={styles.statLabel}>SuperCoins</Text>
          </TouchableOpacity>
        </View>

        {/* Special Banner: Refer & Earn ₹250 */}
        <TouchableOpacity
          style={styles.referralBanner}
          onPress={() => {
            if (isLoggedIn) setSubModalType('referral');
            else onOpenLogin();
          }}>
          <View style={styles.referralLeft}>
            <Ionicons name="gift-outline" size={24} color="#ffffff" />
            <View>
              <Text style={styles.referralTitle}>Refer & Earn ₹250 Cash</Text>
              <Text style={styles.referralSub}>Invite your friends with code SHOP2026</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#ffffff" />
        </TouchableOpacity>

        {/* Section 1: Orders & Wishlist Hub */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionHeader}>My Shopping Activity</Text>

          <TouchableOpacity
            style={styles.menuRow}
            onPress={isLoggedIn ? onOpenOrders : onOpenLogin}>
            <View style={styles.menuLeft}>
              <Ionicons name="bag-handle-outline" size={20} color={COLORS.primary} />
              <Text style={styles.menuTitle}>{t('myOrders') || 'My Orders'}</Text>
            </View>
            <View style={styles.menuRight}>
              <Text style={styles.countText}>{isLoggedIn ? orders.length : 0}</Text>
              <Ionicons name="chevron-forward" size={18} color={COLORS.textSecondary} />
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuRow}
            onPress={isLoggedIn ? onOpenWishlist : onOpenLogin}>
            <View style={styles.menuLeft}>
              <Ionicons name="heart-outline" size={20} color={COLORS.error} />
              <Text style={styles.menuTitle}>{t('myWishlist') || 'My Wishlist & Favorites'}</Text>
            </View>
            <View style={styles.menuRight}>
              <Text style={styles.countText}>{isLoggedIn ? wishlist.length : 0}</Text>
              <Ionicons name="chevron-forward" size={18} color={COLORS.textSecondary} />
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuRow}
            onPress={() => {
              if (isLoggedIn) setSubModalType('reviews');
              else onOpenLogin();
            }}>
            <View style={styles.menuLeft}>
              <Ionicons name="star-outline" size={20} color="#F59E0B" />
              <Text style={styles.menuTitle}>My Reviews & Questions</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={COLORS.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Section 2: Payments & Addresses */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionHeader}>Account & Saved Details</Text>

          <TouchableOpacity
            style={styles.menuRow}
            onPress={isLoggedIn ? onOpenAddresses : onOpenLogin}>
            <View style={styles.menuLeft}>
              <Ionicons name="location-outline" size={20} color={COLORS.primary} />
              <Text style={styles.menuTitle}>Manage Addresses</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={COLORS.textSecondary} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuRow}
            onPress={isLoggedIn ? onOpenPayments : onOpenLogin}>
            <View style={styles.menuLeft}>
              <Ionicons name="card-outline" size={20} color={COLORS.primary} />
              <Text style={styles.menuTitle}>Saved Cards & Wallets</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={COLORS.textSecondary} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.menuRow}
            onPress={() => {
              if (isLoggedIn) setSubModalType('rewards');
              else onOpenLogin();
            }}>
            <View style={styles.menuLeft}>
              <Ionicons name="ribbon-outline" size={20} color="#8B5CF6" />
              <Text style={styles.menuTitle}>My Rewards & SuperCoins</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={COLORS.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Section 3: Settings & Support */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionHeader}>Settings & Support</Text>

          <TouchableOpacity
            style={styles.menuRow}
            onPress={() => {
              if (isLoggedIn) setSubModalType('security');
              else onOpenLogin();
            }}>
            <View style={styles.menuLeft}>
              <Ionicons name="key-outline" size={20} color={COLORS.text} />
              <Text style={styles.menuTitle}>Change Password</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={COLORS.textSecondary} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuRow} onPress={onOpenNotifications}>
            <View style={styles.menuLeft}>
              <Ionicons name="notifications-outline" size={20} color={COLORS.text} />
              <Text style={styles.menuTitle}>Notification Preferences</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={COLORS.textSecondary} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuRow} onPress={onOpenSupport}>
            <View style={styles.menuLeft}>
              <Ionicons name="headset-outline" size={20} color={COLORS.primary} />
              <Text style={styles.menuTitle}>Help Center & Customer Support</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={COLORS.textSecondary} />
          </TouchableOpacity>

          {isLoggedIn ? (
            <TouchableOpacity
              style={styles.menuRow}
              onPress={() => setSubModalType('delete')}>
              <View style={styles.menuLeft}>
                <Ionicons name="trash-outline" size={20} color={COLORS.error} />
                <Text style={[styles.menuTitle, { color: COLORS.error }]}>Delete Account</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={COLORS.textSecondary} />
            </TouchableOpacity>
          ) : null}
        </View>

        {/* Sign In / Sign Out Button */}
        {isLoggedIn ? (
          <TouchableOpacity
            style={styles.logoutBtn}
            onPress={() => setLogoutModalVisible(true)}>
            <Ionicons name="log-out-outline" size={20} color={COLORS.error} />
            <Text style={styles.logoutText}>Log Out</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.signInBtn}
            onPress={onOpenLogin}
            activeOpacity={0.85}>
            <Ionicons name="log-in-outline" size={20} color={COLORS.primary} />
            <Text style={styles.signInBtnText}>Sign In / Register</Text>
          </TouchableOpacity>
        )}

        <Text style={styles.versionText}>ShopKart App v2.4.0 • Built with Expo & React Native</Text>
      </ScrollView>

      {/* Edit Profile Modal */}
      {isLoggedIn && (
        <EditProfileModal
          visible={editProfileVisible}
          name={profileName}
          phone={profilePhone}
          email={emailAddress}
          avatar={avatarUrl}
          onSave={handleSaveProfile}
          onClose={() => setEditProfileVisible(false)}
        />
      )}

      {/* Rewards, Referral, Reviews & Security Modal */}
      {subModalType && (
        <RewardsAndSettingsModal
          visible={Boolean(subModalType)}
          type={subModalType}
          userEmail={emailAddress}
          onClose={() => setSubModalType(null)}
          onConfirmDelete={() => {
            if (onLogoutSuccess) onLogoutSuccess();
            else onOpenLogin();
          }}
        />
      )}

      {/* Logout Confirmation Modal */}
      <LogoutConfirmationModal
        visible={logoutModalVisible}
        userEmail={emailAddress}
        userName={profileName}
        onConfirmLogout={() => {
          setLogoutModalVisible(false);
          if (onLogoutSuccess) onLogoutSuccess();
          else onOpenLogin();
        }}
        onCancel={() => setLogoutModalVisible(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scroll: {
    padding: SPACING.md,
    paddingBottom: 40,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: SPACING.md,
  },
  guestCard: {
    backgroundColor: COLORS.surface,
    padding: SPACING.lg,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginBottom: SPACING.md,
    alignItems: 'center',
    elevation: 2,
  },
  guestIconCircle: {
    marginBottom: 8,
  },
  guestInfo: {
    alignItems: 'center',
    marginBottom: 16,
  },
  guestTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 4,
  },
  guestSub: {
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
    paddingHorizontal: 12,
  },
  signInPrimaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 10,
    width: '100%',
    elevation: 2,
  },
  signInPrimaryBtnText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
  avatarWrapper: {
    position: 'relative',
    width: 68,
    height: 68,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 32,
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  editAvatarBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: COLORS.primary,
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#ffffff',
    elevation: 3,
  },
  userInfo: {
    flex: 1,
    marginLeft: 12,
  },
  userName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  vipBadge: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  vipText: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#166534',
  },
  userPhone: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  userEmail: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 1,
  },
  editProfileBtn: {
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  editProfileText: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: 'bold',
  },
  statsStrip: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    paddingVertical: 14,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  statLabel: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    backgroundColor: '#EEEEEE',
  },
  referralBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#4338CA',
    borderRadius: 14,
    padding: SPACING.md,
    marginBottom: SPACING.md,
  },
  referralLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  referralTitle: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  referralSub: {
    color: '#C7D2FE',
    fontSize: 11,
    marginTop: 1,
  },
  sectionCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  sectionHeader: {
    fontSize: 13,
    fontWeight: 'bold',
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  menuRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  menuTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.text,
  },
  menuRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  countText: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  logoutBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
    marginTop: 6,
  },
  logoutText: {
    color: COLORS.error,
    fontSize: 14,
    fontWeight: 'bold',
  },
  signInBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#EEF2FF',
    borderWidth: 1,
    borderColor: '#C7D2FE',
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
    marginTop: 6,
  },
  signInBtnText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: 'bold',
  },
  versionText: {
    fontSize: 11,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.md,
  },
});
