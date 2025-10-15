"use client";

import { motion, AnimatePresence } from "motion/react";
import { useLoop } from "@/components/ui/skiper-ui/skiper62";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FaMoon, FaSun, FaCloudSun, FaCloudMoon } from "react-icons/fa";

interface PrayerTime {
  name: string;
  time: string;
  icon: React.ReactNode;
  color: string;
}

interface AnimatedPrayerTimesProps {
  prayerTimes: PrayerTime[];
  currentPrayer?: string;
  nextPrayer?: string;
}

export function AnimatedPrayerTimes({ 
  prayerTimes, 
  currentPrayer, 
  nextPrayer 
}: AnimatedPrayerTimesProps) {
  const { key } = useLoop(3000); // 3 second delay
  const currentItem = prayerTimes[key % prayerTimes.length];

  return (
    <div className="w-full max-w-md mx-auto">
      <Card className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 border-slate-700/50 backdrop-blur-xl">
        <CardContent className="p-8">
          <div className="text-center mb-6">
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 1.1 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="flex flex-col items-center space-y-4"
            >
              <motion.div
                animate={{ 
                  rotate: [0, 360],
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="text-4xl text-emerald-400"
              >
                {currentItem.icon}
              </motion.div>
              
              <div className="space-y-2">
                <motion.h3 
                  key={`name-${key}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-2xl font-bold text-white"
                >
                  {currentItem.name}
                </motion.h3>
                
                <motion.div
                  key={`time-${key}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-4xl font-black text-emerald-400"
                >
                  {currentItem.time}
                </motion.div>
              </div>
            </motion.div>
          </div>

          <div className="flex justify-center space-x-2">
            {prayerTimes.map((prayer, index) => (
              <motion.div
                key={prayer.name}
                animate={{
                  scale: index === (key % prayerTimes.length) ? 1.2 : 1,
                  opacity: index === (key % prayerTimes.length) ? 1 : 0.5
                }}
                transition={{ duration: 0.3 }}
                className="w-3 h-3 rounded-full bg-emerald-400"
              />
            ))}
          </div>

          {/* Status badges */}
          <div className="flex justify-center mt-6 space-x-2">
            {currentPrayer === currentItem.name && (
              <Badge className="bg-green-500 text-white animate-pulse">
                Şimdi
              </Badge>
            )}
            {nextPrayer === currentItem.name && (
              <Badge className="bg-blue-500 text-white">
                Sonraki
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Default prayer times with icons and colors
export const defaultPrayerTimes: PrayerTime[] = [
  {
    name: "Fajr",
    time: "05:30",
    icon: <FaMoon />,
    color: "text-blue-400"
  },
  {
    name: "Dhuhr", 
    time: "12:15",
    icon: <FaSun />,
    color: "text-yellow-400"
  },
  {
    name: "Asr",
    time: "15:45", 
    icon: <FaCloudSun />,
    color: "text-orange-400"
  },
  {
    name: "Maghrib",
    time: "18:20",
    icon: <FaCloudMoon />,
    color: "text-purple-400"
  },
  {
    name: "Isha",
    time: "19:45",
    icon: <FaMoon />,
    color: "text-indigo-400"
  }
];
