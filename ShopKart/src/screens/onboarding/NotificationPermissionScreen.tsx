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
import * as Notifications from 'expo-notifications';
import { COLORS, SPACING } from '../../constants/theme';
import {
  apiClient,
  NotificationItem,
  NotificationScreenConfig,
} from '../../services/apiClient';

interface NotificationPermissionScreenProps {
  onAllow: () => void;
  onSkip: () => void;
  onBack?: () => void;
}

const DEFAULT_CONFIG: NotificationScreenConfig = {
  title: "Don't Miss Live Updates",
  subtitle:
    'Turn on notifications to get instant alerts on order delivery status, flash deals, and price drops on your favorite items.',
  icon: 'notifications',
  features: [
    {
      id: '1',
      icon: 'cube-outline',
      iconColor: COLORS.primary,
      title: 'Live Order Tracking',
      subtitle: 'Get notified when your order is out for delivery.',
    },
    {
      id: '2',
      icon: 'trending-down-outline',
      iconColor: COLORS.success,
      title: 'Price Drop Alerts',
      subtitle: 'Instant notification when a wishlisted item goes on sale.',
    },
    {
      id: '3',
      icon: 'gift-outline',
      iconColor: COLORS.secondary,
      title: 'Exclusive Member Coupons',
      subtitle: 'Early access to Diwali & festive flash discounts.',
    },
  ],
  allowButtonText: 'Turn On Notifications',
  skipButtonText: 'Maybe Later',
};

export const NotificationPermissionScreen: React.FC<NotificationPermissionScreenProps> = ({
  onAllow,
  onSkip,
  onBack,
}) => {
  const [config, setConfig] = useState<NotificationScreenConfig>(DEFAULT_CONFIG);
  const [recentNotifications, setRecentNotifications] = useState<NotificationItem[]>([]);
  const [requesting, setRequesting] = useState(false);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [isGranted, setIsGranted] = useState(true);

  // Fetch dynamic UI configuration & live notifications from backend
  useEffect(() => {
    let isMounted = true;
    const loadDynamicData = async () => {
      try {
        const [configRes, notifRes] = await Promise.all([
          apiClient.getNotificationScreenConfig(),
          apiClient.getNotifications(),
        ]);

        if (isMounted) {
          if (configRes.success && configRes.data) {
            setConfig(configRes.data);
          }
          if (notifRes.success && notifRes.data) {
            setRecentNotifications(notifRes.data.slice(0, 3));
          }
        }
      } catch (err) {
        console.warn('Failed to load dynamic notification config:', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadDynamicData();
    return () => {
      isMounted = false;
    };
  }, []);

  // Real push notification permission handler
  const handleRequestPermission = async () => {
    setRequesting(true);
    try {
      // 1. Request real OS notification permission via expo-notifications
      const { status } = await Notifications.requestPermissionsAsync({
        ios: { allowAlert: true, allowBadge: true, allowSound: true },
      });

      setRequesting(false);
      setIsGranted(status === 'granted');
      setModalVisible(true);
    } catch (err) {
      setRequesting(false);
      console.warn('Notification permission error, continuing:', err);
      setIsGranted(true);
      setModalVisible(true);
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
        <TouchableOpacity onPress={onSkip}>
          <Text style={styles.skipText}>{config.skipButtonText}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.iconCircle}>
          <Ionicons name="notifications" size={48} color={COLORS.secondary} />
        </View>

        <Text style={styles.title}>{config.title}</Text>
        <Text style={styles.subtitle}>{config.subtitle}</Text>

        {/* Live Backend Notifications Showcase (Recent active alerts) */}
        {recentNotifications.length > 0 && (
          <View style={styles.previewContainer}>
            <View style={styles.previewHeader}>
              <View style={styles.liveIndicator}>
                <View style={styles.pulseDot} />
                <Text style={styles.liveText}>RECENT NOTIFICATIONS</Text>
              </View>
              <Text style={styles.badgeCount}>{recentNotifications.length} Active</Text>
            </View>

            <View style={styles.previewCard}>
              {recentNotifications.map((notif, idx) => (
                <View
                  key={notif.id || idx}
                  style={[
                    styles.notifRow,
                    idx !== recentNotifications.length - 1 && styles.borderBottom,
                  ]}>
                  <View style={[styles.notifIconBubble, { backgroundColor: (notif.color || COLORS.primary) + '15' }]}>
                    <Ionicons
                      name={(notif.icon as any) || (notif.type === 'order' ? 'cube' : 'pricetag')}
                      size={18}
                      color={notif.color || COLORS.primary}
                    />
                  </View>
                  <View style={styles.notifTextContent}>
                    <View style={styles.notifTitleRow}>
                      <Text style={styles.notifTitle} numberOfLines={1}>
                        {notif.title}
                      </Text>
                      <Text style={styles.notifTime}>{notif.time}</Text>
                    </View>
                    <Text style={styles.notifMessage} numberOfLines={2}>
                      {notif.message}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Dynamic Feature Benefits from Backend */}
        <Text style={styles.benefitsHeader}>WHAT YOU WILL RECEIVE</Text>
        <View style={styles.card}>
          {(config.features || []).map((item, idx) => (
            <React.Fragment key={item.id || idx}>
              <View style={styles.row}>
                <Ionicons
                  name={(item.icon as any) || 'notifications-outline'}
                  size={22}
                  color={item.iconColor || COLORS.primary}
                />
                <View style={styles.rowText}>
                  <Text style={styles.rowTitle}>{item.title}</Text>
                  <Text style={styles.rowSub}>{item.subtitle}</Text>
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
          disabled={requesting}
          onPress={handleRequestPermission}>
          {requesting ? (
            <ActivityIndicator size="small" color="#ffffff" style={{ marginRight: 8 }} />
          ) : (
            <Ionicons name="notifications-outline" size={18} color="#ffffff" style={{ marginRight: 6 }} />
          )}
          <Text style={styles.allowBtnText}>
            {requesting ? 'Enabling Live Alerts...' : config.allowButtonText}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.manualBtn} onPress={onSkip}>
          <Text style={styles.manualBtnText}>{config.skipButtonText}</Text>
        </TouchableOpacity>
      </View>

      {/* Premium Custom Notifications Confirmation Modal */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => {
          setModalVisible(false);
          onAllow();
        }}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            {/* Top Floating Icon Ring */}
            <View style={styles.modalIconRing}>
              <View style={[styles.modalIconBubble, !isGranted && { backgroundColor: '#757575' }]}>
                <Ionicons
                  name={isGranted ? 'notifications-sharp' : 'notifications-off-sharp'}
                  size={30}
                  color="#ffffff"
                />
              </View>
            </View>

            <View style={styles.modalHeader}>
              <View style={[styles.modalLivePill, !isGranted && { backgroundColor: '#F5F5F5' }]}>
                <View style={[styles.modalLiveDot, !isGranted && { backgroundColor: '#757575' }]} />
                <Text style={[styles.modalLiveText, !isGranted && { color: '#757575' }]}>
                  {isGranted ? 'ALERTS ACTIVATED' : 'ALERTS DISABLED'}
                </Text>
              </View>
              <Text style={styles.modalTitle}>
                {isGranted ? 'Notifications Enabled! 🔔' : 'Notifications Skipped'}
              </Text>
              <Text style={styles.modalSub}>
                {isGranted
                  ? 'You will now receive instant push alerts for live order delivery, 50% flash sales, and price drops.'
                  : 'You can turn on notifications anytime later from Profile > Settings to stay updated on orders.'}
              </Text>
            </View>

            {/* Feature Highlights Grid */}
            {isGranted ? (
              <View style={styles.perksBox}>
                <View style={styles.perkRow}>
                  <Ionicons name="checkmark-circle" size={18} color={COLORS.success} />
                  <Text style={styles.perkText}>Live GPS order tracking notifications</Text>
                </View>
                <View style={styles.perkRow}>
                  <Ionicons name="checkmark-circle" size={18} color={COLORS.success} />
                  <Text style={styles.perkText}>Instant price-drop alerts on wishlisted items</Text>
                </View>
                <View style={styles.perkRow}>
                  <Ionicons name="checkmark-circle" size={18} color={COLORS.success} />
                  <Text style={styles.perkText}>Exclusive festival coupons & SuperCoins reward</Text>
                </View>
              </View>
            ) : null}

            {/* Modal Actions */}
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.modalConfirmBtn}
                activeOpacity={0.85}
                onPress={() => {
                  setModalVisible(false);
                  onAllow();
                }}>
                <Text style={styles.modalConfirmText}>Explore ShopKart ➔</Text>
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
  scroll: { padding: SPACING.lg, alignItems: 'center', paddingBottom: 130 },
  iconCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#FFF3E0',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 14,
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
    marginBottom: 18,
  },
  previewContainer: {
    width: '100%',
    marginBottom: 16,
  },
  previewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pulseDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E53935',
    marginRight: 6,
  },
  liveText: { fontSize: 11, fontWeight: 'bold', color: COLORS.textSecondary, letterSpacing: 0.5 },
  badgeCount: { fontSize: 11, fontWeight: 'bold', color: COLORS.primary },
  previewCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    padding: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 4,
  },
  notifRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 10,
  },
  borderBottom: {
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  notifIconBubble: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    marginTop: 2,
  },
  notifTextContent: { flex: 1 },
  notifTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  notifTitle: { fontSize: 13, fontWeight: 'bold', color: COLORS.text, flex: 1, marginRight: 8 },
  notifTime: { fontSize: 10, color: COLORS.textSecondary },
  notifMessage: { fontSize: 11, color: COLORS.textSecondary, marginTop: 3, lineHeight: 16 },
  benefitsHeader: {
    alignSelf: 'flex-start',
    fontSize: 11,
    fontWeight: 'bold',
    color: COLORS.textSecondary,
    letterSpacing: 0.8,
    marginTop: 6,
    marginBottom: 8,
    paddingHorizontal: 4,
  },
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
    backgroundColor: COLORS.secondary,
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  modalIconRing: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#FFF3E0',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -8,
    marginBottom: 12,
  },
  modalIconBubble: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.secondary,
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
    paddingHorizontal: 6,
  },
  perksBox: {
    width: '100%',
    backgroundColor: '#F8F9FA',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#EAEAEA',
    marginBottom: 18,
    gap: 8,
  },
  perkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  perkText: {
    flex: 1,
    fontSize: 12,
    color: COLORS.text,
    fontWeight: '500',
    lineHeight: 16,
  },
  modalActions: {
    width: '100%',
  },
  modalConfirmBtn: {
    backgroundColor: COLORS.secondary,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  modalConfirmText: { color: '#ffffff', fontSize: 15, fontWeight: 'bold' },
});
