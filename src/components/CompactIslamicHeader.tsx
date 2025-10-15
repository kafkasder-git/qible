"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { FaMapMarkerAlt, FaClock, FaCalendarAlt } from "react-icons/fa";

interface CompactIslamicHeaderProps {
  currentTime?: string;
  location?: string;
  hijriDate?: string;
  gregorianDate?: string;
}

export function CompactIslamicHeader({ 
  currentTime, 
  location, 
  hijriDate, 
  gregorianDate 
}: CompactIslamicHeaderProps) {
  const [time, setTime] = useState(currentTime || new Date().toLocaleTimeString('tr-TR', { 
    hour: '2-digit', 
    minute: '2-digit' 
  }));

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString('tr-TR', { 
        hour: '2-digit', 
        minute: '2-digit' 
      }));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative h-48 bg-gradient-to-br from-[var(--islamic-green)] to-[var(--islamic-gold)] overflow-hidden"
    >
      {/* Mosque Silhouette Background */}
      <div className="absolute inset-0 mosque-pattern opacity-10" />
      
      {/* Islamic Geometric Pattern */}
      <div className="absolute top-0 right-0 w-32 h-32 opacity-20">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <motion.path
            d="M50 10L60 30L80 30L65 45L70 65L50 50L30 65L35 45L20 30L40 30L50 10Z"
            fill="var(--islamic-gold)"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-white px-4">
        {/* Current Time */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-center mb-4"
        >
          <div className="flex items-center justify-center mb-2">
            <FaClock className="mr-2 text-sm" />
            <span className="text-sm font-medium">Şu An</span>
          </div>
          <motion.div
            key={time}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
            className="text-3xl font-bold tracking-wider"
          >
            {time}
          </motion.div>
        </motion.div>

        {/* Location */}
        {location && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="flex items-center justify-center mb-3"
          >
            <FaMapMarkerAlt className="mr-2 text-sm" />
            <span className="text-sm font-medium">{location}</span>
          </motion.div>
        )}

        {/* Dates */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="flex flex-col sm:flex-row items-center gap-4 text-xs"
        >
          {hijriDate && (
            <div className="flex items-center">
              <FaCalendarAlt className="mr-1" />
              <span className="font-medium">Hicri: {hijriDate}</span>
            </div>
          )}
          {gregorianDate && (
            <div className="flex items-center">
              <FaCalendarAlt className="mr-1" />
              <span className="font-medium">Miladi: {gregorianDate}</span>
            </div>
          )}
        </motion.div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-[var(--cream-bg)] to-transparent" />
    </motion.div>
  );
}
