import { ToastAndroid, Platform, Alert } from 'react-native';

export const showToast = (message: string, duration: 'short' | 'long' = 'short') => {
  if (Platform.OS === 'android') {
    ToastAndroid.showWithGravityAndOffset(
      message,
      duration === 'long' ? ToastAndroid.LONG : ToastAndroid.SHORT,
      ToastAndroid.BOTTOM,
      0,
      100
    );
  } else {
    Alert.alert('', message);
  }
};

export default showToast;
