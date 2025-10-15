"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { usePrayerTimes } from "@/hooks/usePrayerTimes";
import { 
  loadNotificationSettings, 
  saveNotificationSettings, 
  requestNotificationPermission,
  getNotificationPermission,
  isNotificationSupported
} from "@/lib/notifications";
import { 
  DEFAULT_NOTIFICATION_SETTINGS, 
  NotificationSettings 
} from "@/lib/notifications";
import { FaBell, FaBellSlash, FaMoon, FaSun, FaGlobe, FaCalculator } from "react-icons/fa";

// Force dynamic rendering
export const dynamic = 'force-dynamic';

export default function SettingsPage() {
  const [notificationSettings, setNotificationSettings] = useState<NotificationSettings>(DEFAULT_NOTIFICATION_SETTINGS);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [language, setLanguage] = useState<'tr' | 'en'>('tr');
  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission>('default');
  const [isClient, setIsClient] = useState(false);
  
  const prayerTimes = usePrayerTimes();

  // Ensure client-side rendering
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Load settings on mount
  useEffect(() => {
    if (!isClient) return;
    
    const savedSettings = loadNotificationSettings();
    setNotificationSettings(savedSettings);
    
    // Check notification permission
    if (isNotificationSupported()) {
      setNotificationPermission(getNotificationPermission());
    }
    
    // Check dark mode
    setIsDarkMode(document.documentElement.classList.contains('dark'));
  }, [isClient]);

  const handleNotificationToggle = async () => {
    if (notificationSettings.enabled) {
      // Disable notifications
      const newSettings = { ...notificationSettings, enabled: false };
      setNotificationSettings(newSettings);
      saveNotificationSettings(newSettings);
    } else {
      // Request permission and enable notifications
      try {
        const permission = await requestNotificationPermission();
        setNotificationPermission(permission);
        
        if (permission === 'granted') {
          const newSettings = { ...notificationSettings, enabled: true };
          setNotificationSettings(newSettings);
          saveNotificationSettings(newSettings);
        }
      } catch (error) {
        console.error('Notification permission error:', error);
      }
    }
  };

  const handlePrayerNotificationToggle = (prayer: keyof Omit<NotificationSettings, 'enabled' | 'reminderMinutes' | 'sound'>) => {
    const newSettings = { ...notificationSettings, [prayer]: !notificationSettings[prayer] };
    setNotificationSettings(newSettings);
    saveNotificationSettings(newSettings);
  };

  const handleReminderMinutesChange = (minutes: number) => {
    const newSettings = { ...notificationSettings, reminderMinutes: minutes };
    setNotificationSettings(newSettings);
    saveNotificationSettings(newSettings);
  };

  const handleSoundToggle = () => {
    const newSettings = { ...notificationSettings, sound: !notificationSettings.sound };
    setNotificationSettings(newSettings);
    saveNotificationSettings(newSettings);
  };

  const handleThemeToggle = () => {
    const newDarkMode = !isDarkMode;
    setIsDarkMode(newDarkMode);
    
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    
    // Save to localStorage
    localStorage.setItem('theme', newDarkMode ? 'dark' : 'light');
  };

  const handleLanguageChange = (newLanguage: 'tr' | 'en') => {
    setLanguage(newLanguage);
    localStorage.setItem('language', newLanguage);
  };

  const handleCalculationMethodChange = (method: string) => {
    prayerTimes.changeCalculationMethod(method);
  };

  if (!isClient) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 pb-20">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Ayarlar
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Yükleniyor...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 pb-20">
      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Ayarlar
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Uygulama tercihlerinizi yönetin
          </p>
        </motion.div>

        <div className="space-y-6">
          {/* Prayer Time Calculation Method */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center mb-4">
              <FaCalculator className="text-blue-500 text-xl mr-3" />
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Namaz Vakti Hesaplama Yöntemi
              </h2>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Namaz vakitlerinin hesaplanmasında kullanılacak yöntemi seçin
            </p>
            <select
              value={prayerTimes.calculationMethod}
              onChange={(e) => handleCalculationMethodChange(e.target.value)}
              className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {Object.entries(prayerTimes.calculationMethods).map(([key, value]) => (
                <option key={key} value={key}>
                  {value}
                </option>
              ))}
            </select>
          </motion.div>

          {/* Notifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <FaBell className="text-green-500 text-xl mr-3" />
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Bildirimler
                </h2>
              </div>
              <Button
                variant={notificationSettings.enabled ? "default" : "outline"}
                onClick={handleNotificationToggle}
                disabled={!isNotificationSupported()}
              >
                {notificationSettings.enabled ? (
                  <>
                    <FaBell className="mr-2" />
                    Açık
                  </>
                ) : (
                  <>
                    <FaBellSlash className="mr-2" />
                    Kapalı
                  </>
                )}
              </Button>
            </div>

            {!isNotificationSupported() && (
              <p className="text-red-600 dark:text-red-400 text-sm mb-4">
                Bu tarayıcı bildirimleri desteklemiyor
              </p>
            )}

            {notificationPermission === 'denied' && (
              <p className="text-red-600 dark:text-red-400 text-sm mb-4">
                Bildirim izni reddedilmiş. Tarayıcı ayarlarından izin verin.
              </p>
            )}

            {notificationSettings.enabled && (
              <div className="space-y-4">
                {/* Prayer-specific notifications */}
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-white mb-3">
                    Namaz Vakitleri
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { key: 'fajr', name: 'İmsak' },
                      { key: 'dhuhr', name: 'Öğle' },
                      { key: 'asr', name: 'İkindi' },
                      { key: 'maghrib', name: 'Akşam' },
                      { key: 'isha', name: 'Yatsı' }
                    ].map((prayer) => (
                      <label key={prayer.key} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={notificationSettings[prayer.key as keyof typeof notificationSettings] as boolean}
                          onChange={() => handlePrayerNotificationToggle(prayer.key as keyof Omit<NotificationSettings, 'enabled' | 'reminderMinutes' | 'sound'>)}
                          className="mr-2 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="text-gray-700 dark:text-gray-300">
                          {prayer.name}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Reminder time */}
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-white mb-2">
                    Hatırlatma Süresi
                  </h3>
                  <select
                    value={notificationSettings.reminderMinutes}
                    onChange={(e) => handleReminderMinutesChange(Number(e.target.value))}
                    className="p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value={0}>Vaktinde</option>
                    <option value={5}>5 dakika önce</option>
                    <option value={10}>10 dakika önce</option>
                    <option value={15}>15 dakika önce</option>
                    <option value={30}>30 dakika önce</option>
                  </select>
                </div>

                {/* Sound */}
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={notificationSettings.sound}
                    onChange={handleSoundToggle}
                    className="mr-2 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-gray-700 dark:text-gray-300">
                    Bildirim sesi
                  </span>
                </label>
              </div>
            )}
          </motion.div>

          {/* Appearance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                {isDarkMode ? (
                  <FaMoon className="text-purple-500 text-xl mr-3" />
                ) : (
                  <FaSun className="text-yellow-500 text-xl mr-3" />
                )}
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Görünüm
                </h2>
              </div>
              <Button variant="outline" onClick={handleThemeToggle}>
                {isDarkMode ? (
                  <>
                    <FaMoon className="mr-2" />
                    Karanlık
                  </>
                ) : (
                  <>
                    <FaSun className="mr-2" />
                    Aydınlık
                  </>
                )}
              </Button>
            </div>
          </motion.div>

          {/* Language */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700"
          >
            <div className="flex items-center mb-4">
              <FaGlobe className="text-blue-500 text-xl mr-3" />
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Dil
              </h2>
            </div>
            <div className="flex space-x-3">
              <Button
                variant={language === 'tr' ? "default" : "outline"}
                onClick={() => handleLanguageChange('tr')}
              >
                Türkçe
              </Button>
              <Button
                variant={language === 'en' ? "default" : "outline"}
                onClick={() => handleLanguageChange('en')}
              >
                English
              </Button>
            </div>
          </motion.div>

          {/* App Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700 text-center"
          >
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Qibla Prayer Times
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-2">
              Namaz vakitleri ve kıble pusulası uygulaması
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-500">
              Versiyon 1.0.0
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}