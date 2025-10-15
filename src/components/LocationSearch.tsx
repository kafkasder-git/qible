"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { FaMapMarkerAlt, FaSearch, FaTimes } from "react-icons/fa";

interface LocationSearchProps {
  onLocationSelect: (latitude: number, longitude: number, cityName: string) => void;
  currentCity?: string;
  className?: string;
}

interface CityOption {
  name: string;
  latitude: number;
  longitude: number;
  country: string;
}

// Predefined major Turkish cities
const TURKISH_CITIES: CityOption[] = [
  { name: "İstanbul", latitude: 41.0082, longitude: 28.9784, country: "Türkiye" },
  { name: "Ankara", latitude: 39.9334, longitude: 32.8597, country: "Türkiye" },
  { name: "İzmir", latitude: 38.4192, longitude: 27.1287, country: "Türkiye" },
  { name: "Bursa", latitude: 40.1826, longitude: 29.0665, country: "Türkiye" },
  { name: "Antalya", latitude: 36.8969, longitude: 30.7133, country: "Türkiye" },
  { name: "Adana", latitude: 37.0000, longitude: 35.3213, country: "Türkiye" },
  { name: "Konya", latitude: 37.8667, longitude: 32.4833, country: "Türkiye" },
  { name: "Gaziantep", latitude: 37.0662, longitude: 37.3833, country: "Türkiye" },
  { name: "Şanlıurfa", latitude: 37.1591, longitude: 38.7969, country: "Türkiye" },
  { name: "Kocaeli", latitude: 40.8533, longitude: 29.8815, country: "Türkiye" },
  { name: "Mersin", latitude: 36.8000, longitude: 34.6333, country: "Türkiye" },
  { name: "Diyarbakır", latitude: 37.9144, longitude: 40.2306, country: "Türkiye" },
  { name: "Hatay", latitude: 36.4018, longitude: 36.3498, country: "Türkiye" },
  { name: "Manisa", latitude: 38.6191, longitude: 27.4289, country: "Türkiye" },
  { name: "Kayseri", latitude: 38.7312, longitude: 35.4787, country: "Türkiye" }
];

export function LocationSearch({ onLocationSelect, currentCity, className }: LocationSearchProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredCities, setFilteredCities] = useState<CityOption[]>([]);

  useEffect(() => {
    if (searchTerm.trim()) {
      const filtered = TURKISH_CITIES.filter(city =>
        city.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredCities(filtered);
    } else {
      setFilteredCities(TURKISH_CITIES);
    }
  }, [searchTerm]);

  const handleCitySelect = (city: CityOption) => {
    onLocationSelect(city.latitude, city.longitude, city.name);
    setIsOpen(false);
    setSearchTerm("");
  };

  return (
    <div className={`relative ${className}`}>
      {/* Current Location Display */}
      <div className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-3">
          <FaMapMarkerAlt className="text-blue-500 text-lg" />
          <div>
            <p className="font-medium text-gray-900 dark:text-white">
              {currentCity || "Konum seçilmedi"}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {currentCity ? "Mevcut konum" : "Şehir seçin"}
            </p>
          </div>
        </div>
        
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center space-x-2"
        >
          <FaSearch className="text-sm" />
          <span>Değiştir</span>
        </Button>
      </div>

      {/* Search Dropdown */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-lg z-50"
        >
          {/* Search Input */}
          <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <div className="relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm" />
              <input
                type="text"
                placeholder="Şehir ara..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-10 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                autoFocus
              />
              <button
                onClick={() => setIsOpen(false)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <FaTimes className="text-sm" />
              </button>
            </div>
          </div>

          {/* City List */}
          <div className="max-h-60 overflow-y-auto">
            {filteredCities.length > 0 ? (
              filteredCities.map((city, index) => (
                <motion.button
                  key={`${city.name}-${city.latitude}-${city.longitude}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => handleCitySelect(city)}
                  className="w-full text-left p-3 hover:bg-gray-50 dark:hover:bg-gray-700 border-b border-gray-100 dark:border-gray-700 last:border-b-0 focus:outline-none focus:bg-gray-50 dark:focus:bg-gray-700"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {city.name}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {city.country}
                      </p>
                    </div>
                    <FaMapMarkerAlt className="text-gray-400 text-sm" />
                  </div>
                </motion.button>
              ))
            ) : (
              <div className="p-4 text-center text-gray-500 dark:text-gray-400">
                <FaSearch className="mx-auto text-2xl mb-2 opacity-50" />
                <p>Şehir bulunamadı</p>
                <p className="text-sm">Farklı bir arama terimi deneyin</p>
              </div>
            )}
          </div>
        </motion.div>
      )}

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}
