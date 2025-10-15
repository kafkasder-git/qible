/**
 * Notification utilities for prayer time reminders
 */

export interface NotificationSettings {
  enabled: boolean;
  fajr: boolean;
  dhuhr: boolean;
  asr: boolean;
  maghrib: boolean;
  isha: boolean;
  reminderMinutes: number; // Minutes before prayer time
  sound: boolean;
}

export const DEFAULT_NOTIFICATION_SETTINGS: NotificationSettings = {
  enabled: false,
  fajr: true,
  dhuhr: true,
  asr: true,
  maghrib: true,
  isha: true,
  reminderMinutes: 5,
  sound: true
};

/**
 * Check if notifications are supported
 */
export function isNotificationSupported(): boolean {
  return 'Notification' in window;
}

/**
 * Check current notification permission
 */
export function getNotificationPermission(): NotificationPermission {
  if (!isNotificationSupported()) {
    return 'denied';
  }
  
  return Notification.permission;
}

/**
 * Request notification permission
 */
export async function requestNotificationPermission(): Promise<NotificationPermission> {
  if (!isNotificationSupported()) {
    throw new Error('Bu tarayıcı bildirimleri desteklemiyor');
  }

  if (Notification.permission === 'granted') {
    return 'granted';
  }

  if (Notification.permission === 'denied') {
    throw new Error('Bildirim izni reddedilmiş. Tarayıcı ayarlarından izin verin.');
  }

  const permission = await Notification.requestPermission();
  return permission;
}

/**
 * Save notification settings to localStorage
 */
export function saveNotificationSettings(settings: NotificationSettings): void {
  if (typeof window === 'undefined') {
    return;
  }
  
  try {
    localStorage.setItem('prayer-notification-settings', JSON.stringify(settings));
  } catch (error) {
    console.error('Error saving notification settings:', error);
  }
}

/**
 * Load notification settings from localStorage
 */
export function loadNotificationSettings(): NotificationSettings {
  if (typeof window === 'undefined') {
    return DEFAULT_NOTIFICATION_SETTINGS;
  }
  
  try {
    const saved = localStorage.getItem('prayer-notification-settings');
    if (saved) {
      const parsed = JSON.parse(saved);
      return { ...DEFAULT_NOTIFICATION_SETTINGS, ...parsed };
    }
  } catch (error) {
    console.error('Error loading notification settings:', error);
  }
  
  return DEFAULT_NOTIFICATION_SETTINGS;
}

/**
 * Schedule prayer time notification
 */
export function schedulePrayerNotification(
  prayerName: string,
  prayerTime: Date,
  reminderMinutes: number = 5
): void {
  if (!isNotificationSupported() || Notification.permission !== 'granted') {
    return;
  }

  const notificationTime = new Date(prayerTime.getTime() - (reminderMinutes * 60 * 1000));
  const now = new Date();

  if (notificationTime <= now) {
    return; // Don't schedule past notifications
  }

  const timeUntilNotification = notificationTime.getTime() - now.getTime();

  setTimeout(() => {
    showPrayerNotification(prayerName, prayerTime);
  }, timeUntilNotification);
}

/**
 * Show prayer time notification
 */
function showPrayerNotification(prayerName: string, prayerTime: Date): void {
  if (!isNotificationSupported() || Notification.permission !== 'granted') {
    return;
  }

  const options: NotificationOptions = {
    body: `${prayerName} namazı ${prayerTime.toLocaleTimeString('tr-TR', { 
      hour: '2-digit', 
      minute: '2-digit' 
    })}'de başlayacak`,
    icon: '/icon-192x192.png',
    badge: '/icon-72x72.png',
    tag: `prayer-${prayerName.toLowerCase()}`,
    requireInteraction: true,
    silent: false
  };

  const notification = new Notification(`${prayerName} Namaz Vakti`, options);

  // Auto close notification after 10 seconds
  setTimeout(() => {
    notification.close();
  }, 10000);

  // Handle notification click
  notification.onclick = () => {
    window.focus();
    notification.close();
  };
}

/**
 * Clear all scheduled notifications
 */
export function clearAllNotifications(): void {
  // Clear any existing notifications
  if ('serviceWorker' in navigator && 'Notification' in window) {
    navigator.serviceWorker.ready.then((registration) => {
      registration.getNotifications().then((notifications) => {
        notifications.forEach(notification => notification.close());
      });
    });
  }
}

/**
 * Get notification settings for a specific prayer
 */
export function getPrayerNotificationEnabled(prayerName: string, settings: NotificationSettings): boolean {
  switch (prayerName.toLowerCase()) {
    case 'imsak':
    case 'fajr':
      return settings.fajr;
    case 'öğle':
    case 'dhuhr':
      return settings.dhuhr;
    case 'ikindi':
    case 'asr':
      return settings.asr;
    case 'akşam':
    case 'maghrib':
      return settings.maghrib;
    case 'yatsı':
    case 'isha':
      return settings.isha;
    default:
      return false;
  }
}

/**
 * Schedule notifications for all prayer times
 */
export function scheduleAllPrayerNotifications(
  prayerTimes: Array<{ name: string; timestamp: number }>,
  settings: NotificationSettings
): void {
  if (!settings.enabled || Notification.permission !== 'granted') {
    return;
  }

  prayerTimes.forEach(prayer => {
    if (getPrayerNotificationEnabled(prayer.name, settings)) {
      schedulePrayerNotification(
        prayer.name,
        new Date(prayer.timestamp),
        settings.reminderMinutes
      );
    }
  });
}
