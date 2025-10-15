"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CompassView } from "@/components/CompassView";
import { LocationSearch } from "@/components/LocationSearch";
import { useCompass } from "@/hooks/useCompass";
import { useGeolocation } from "@/hooks/useGeolocation";
import { calculateQiblaDirection } from "@/lib/qibla";
import { FaMapMarkerAlt, FaExclamationTriangle } from "react-icons/fa";

export default function QiblaPage() {
  const [qiblaDirection, setQiblaDirection] = useState<number>(0);
  const [userLocation, setUserLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  
  const compass = useCompass();
  const geolocation = useGeolocation();

  // Calculate Qibla direction when location changes
  useEffect(() => {
    if (userLocation) {
      const qiblaInfo = calculateQiblaDirection(userLocation);
      setQiblaDirection(qiblaInfo.direction);
    }
  }, [userLocation]);

  // Auto-load location on first visit
  useEffect(() => {
    if (!userLocation && !geolocation.loading) {
      geolocation.getLocation().then((locationData) => {
        if (locationData) {
          setUserLocation({
            latitude: locationData.latitude,
            longitude: locationData.longitude
          });
        }
      });
    }
  }, [userLocation, geolocation]);

  const handleLocationSelect = (latitude: number, longitude: number, cityName: string) => {
    setUserLocation({ latitude, longitude });
  };

  const handleUseCurrentLocation = () => {
    geolocation.getLocation().then((locationData) => {
      if (locationData) {
        setUserLocation({
          latitude: locationData.latitude,
          longitude: locationData.longitude
        });
      }
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 pb-20">
      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 260, damping: 20 }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-400/30 mb-6"
          >
            <FaMapMarkerAlt className="text-3xl text-blue-500" />
          </motion.div>
          
          <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Qibla Compass
            </span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 font-medium">
            Find the direction to Mecca with your phone
          </p>
        </motion.div>

        {/* Location Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <Card className="bg-white/10 dark:bg-gray-800/10 border-white/20 dark:border-gray-700/30 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-center text-gray-900 dark:text-white">
                Select Your Location
              </CardTitle>
            </CardHeader>
            <CardContent>
              <LocationSearch
                onLocationSelect={handleLocationSelect}
                currentCity={geolocation.cityName}
              />
              
              {geolocation.error && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg"
                >
                  <p className="text-red-800 dark:text-red-200 text-sm">
                    {geolocation.error}
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleUseCurrentLocation}
                    className="mt-2"
                  >
                    <FaMapMarkerAlt className="mr-2" />
                    Try Again
                  </Button>
                </motion.div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Compass Error */}
        {compass.error && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-6"
          >
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
              <div className="flex items-start">
                <FaExclamationTriangle className="text-yellow-600 dark:text-yellow-400 text-lg mr-3 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-1">
                    Pusula Hatası
                  </h3>
                  <p className="text-yellow-700 dark:text-yellow-300 text-sm mb-3">
                    {compass.error}
                  </p>
                  {(DeviceOrientationEvent as any).requestPermission && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={compass.requestPermission}
                      className="text-yellow-800 border-yellow-300 hover:bg-yellow-100 dark:text-yellow-200 dark:border-yellow-600 dark:hover:bg-yellow-900/30"
                    >
                      İzin Ver
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Compass */}
        {userLocation && compass.isSupported ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <CompassView
              heading={compass.heading}
              qiblaDirection={qiblaDirection}
              calibrationMessage={compass.calibrationMessage}
              error={compass.error}
              requestPermission={compass.requestPermission}
            />
          </motion.div>
        ) : userLocation && !compass.isSupported ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 text-center"
          >
            <FaExclamationTriangle className="mx-auto text-4xl text-gray-400 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Pusula Desteklenmiyor
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Bu cihaz pusula sensörünü desteklemiyor
            </p>
            <div className="bg-white dark:bg-gray-700 rounded-lg p-4 text-left max-w-md mx-auto">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                Statik Kıble Yönü
              </h4>
              <p className="text-2xl font-bold text-red-500 mb-2">
                {Math.round(qiblaDirection)}°
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Bu yöne doğru dönerek namaz kılabilirsiniz
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 text-center"
          >
            <FaMapMarkerAlt className="mx-auto text-4xl text-gray-400 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Konum Seçin
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Kıble yönünü bulmak için konumunuzu seçin
            </p>
            <Button onClick={handleUseCurrentLocation}>
              <FaMapMarkerAlt className="mr-2" />
              Mevcut Konumu Kullan
            </Button>
          </motion.div>
        )}

        {/* Additional Information */}
        {userLocation && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-8 bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6"
          >
            <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-3">
              Kullanım Bilgileri
            </h3>
            <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-2">
              <li>• Telefonu düz bir zemine paralel tutun</li>
              <li>• Kırmızı ok Kıble yönünü gösterir</li>
              <li>• Yeşil nokta telefonunuzun yönünü gösterir</li>
              <li>• Kalibrasyon düşükse cihazı 8 şeklinde hareket ettirin</li>
              <li>• Daha doğru sonuç için açık alanda kullanın</li>
              <li>• Manyetik alanlardan uzak durun</li>
            </ul>
          </motion.div>
        )}
      </div>
    </div>
  );
}
