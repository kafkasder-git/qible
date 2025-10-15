"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { LocationSearch } from "@/components/LocationSearch";
import { CompactIslamicHeader } from "@/components/CompactIslamicHeader";
import { PrayerTimesQuranStyle } from "@/components/PrayerTimesQuranStyle";
import { QuranDailyVerse } from "@/components/QuranDailyVerse";
import { AdhanPlayer } from "@/components/AdhanPlayer";
import { IslamicNavigation } from "@/components/IslamicNavigation";
import { usePrayerTimes } from "@/hooks/usePrayerTimes";
import { useGeolocation } from "@/hooks/useGeolocation";
import { FaMapMarkerAlt } from "react-icons/fa";

export default function PrayerTimesPage() {
  const [isInitialized, setIsInitialized] = useState(false);
  const prayerTimes = usePrayerTimes();
  const geolocation = useGeolocation();

  // Auto-load location on first visit
  useEffect(() => {
    if (!isInitialized && !prayerTimes.location && !prayerTimes.loading) {
      setIsInitialized(true);
      geolocation.getLocation().then((locationData) => {
        if (locationData) {
          prayerTimes.loadPrayerTimes(
            locationData.latitude,
            locationData.longitude,
            locationData.cityName
          );
        }
      });
    }
  }, [isInitialized, prayerTimes, geolocation]);

  const handleLocationSelect = (latitude: number, longitude: number, cityName: string) => {
    prayerTimes.loadPrayerTimes(latitude, longitude, cityName);
  };

  const handleUseCurrentLocation = () => {
    geolocation.getLocation().then((locationData) => {
      if (locationData) {
        prayerTimes.loadPrayerTimes(
          locationData.latitude,
          locationData.longitude,
          locationData.cityName
        );
      }
    });
  };

  // Sample prayer times data for Islamic style
  const islamicPrayerTimes = [
    { name: "Fajr", arabicName: "الفجر", time: "05:30", isCurrent: false, isNext: true },
    { name: "Dhuhr", arabicName: "الظهر", time: "12:15", isCurrent: true, isNext: false },
    { name: "Asr", arabicName: "العصر", time: "15:45", isCurrent: false, isNext: false },
    { name: "Maghrib", arabicName: "المغرب", time: "18:20", isCurrent: false, isNext: false },
    { name: "Isha", arabicName: "العشاء", time: "19:45", isCurrent: false, isNext: false }
  ];

  return (
    <main className="min-h-screen bg-[var(--cream-bg)] pb-20" role="main">
      {/* Compact Islamic Header */}
      <header role="banner">
        <CompactIslamicHeader
          currentTime={new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
          location={prayerTimes.location?.cityName}
          hijriDate={prayerTimes.hijriDate}
          gregorianDate={prayerTimes.gregorianDate}
        />
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6 space-y-6">
        {/* Quran Daily Verse */}
        <section aria-labelledby="daily-verse-heading">
          <h1 id="daily-verse-heading" className="sr-only">Günlük Ayet</h1>
          <QuranDailyVerse
            arabicText="وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا"
            translation="Kim Allah'tan sakınırsa, Allah ona bir çıkış yolu gösterir"
            surahName="Talak"
            verseNumber={2}
            onBookmark={() => console.log('Bookmarked')}
            isBookmarked={false}
          />
        </section>

        {/* Prayer Times - Islamic Style */}
        <section aria-labelledby="prayer-times-heading">
          <h2 id="prayer-times-heading" className="sr-only">Namaz Vakitleri</h2>
          <PrayerTimesQuranStyle prayerTimes={islamicPrayerTimes} />
        </section>

        {/* Adhan Player */}
        <section aria-labelledby="adhan-player-heading">
          <h2 id="adhan-player-heading" className="sr-only">Ezan Çalıcı</h2>
          <AdhanPlayer />
        </section>

        {/* Location Section */}
        <section aria-labelledby="location-heading">
          <h2 id="location-heading" className="sr-only">Konum Seçimi</h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <div className="bg-white border-2 border-[var(--islamic-gold)]/30 islamic-border rounded-lg p-4">
              <LocationSearch
                onLocationSelect={handleLocationSelect}
                currentCity={prayerTimes.location?.cityName}
              />
              
              {geolocation.error && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg"
                  role="alert"
                  aria-live="polite"
                >
                  <p className="text-red-800 text-sm font-medium">
                    {geolocation.error}
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleUseCurrentLocation}
                    className="mt-3"
                    aria-label="Konum hizmetlerini tekrar dene"
                  >
                    <FaMapMarkerAlt className="mr-2" aria-hidden="true" />
                    Konumu Tekrar Dene
                  </Button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </section>
      </div>

      {/* Islamic Navigation */}
      <nav role="navigation" aria-label="Ana menü">
        <IslamicNavigation />
      </nav>
    </main>
  );
}