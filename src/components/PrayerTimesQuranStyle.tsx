"use client";

import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface PrayerTime {
  name: string;
  arabicName: string;
  time: string;
  isCurrent: boolean;
  isNext: boolean;
}

interface PrayerTimesQuranStyleProps {
  prayerTimes: PrayerTime[];
  className?: string;
}

export function PrayerTimesQuranStyle({ prayerTimes, className }: PrayerTimesQuranStyleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`space-y-3 ${className}`}
    >
      {prayerTimes.map((prayer, index) => (
        <motion.div
          key={prayer.name}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
        >
          <Card className={`
            relative overflow-hidden transition-all duration-300
            ${prayer.isCurrent 
              ? 'bg-gradient-to-r from-[var(--islamic-green)] to-[var(--islamic-green)]/90 text-white shadow-lg shadow-[var(--islamic-green)]/25' 
              : prayer.isNext
              ? 'bg-gradient-to-r from-[var(--soft-green)] to-white border-2 border-[var(--islamic-green)]/30'
              : 'bg-white border border-[var(--islamic-gold)]/30 hover:border-[var(--islamic-gold)]'
            }
            islamic-border
          `}>
            {/* Islamic Geometric Corner */}
            <div className="absolute top-2 right-2 w-6 h-6 opacity-20">
              <svg viewBox="0 0 24 24" className="w-full h-full">
                <path
                  d="M12 2L14 8L20 8L16 12L18 18L12 14L6 18L8 12L4 8L10 8L12 2Z"
                  fill="var(--islamic-gold)"
                />
              </svg>
            </div>

            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                {/* Prayer Name */}
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    {/* Arabic Name */}
                    <div className="arabic-text text-lg font-bold text-[var(--islamic-green)]">
                      {prayer.arabicName}
                    </div>
                    
                    {/* Latin Name */}
                    <div className={`text-sm font-medium ${
                      prayer.isCurrent ? 'text-white/90' : 'text-[var(--warm-text)]'
                    }`}>
                      {prayer.name}
                    </div>
                  </div>
                  
                  {/* Status Badge */}
                  {prayer.isCurrent && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 260, damping: 20 }}
                      className="mt-2"
                    >
                      <Badge className="bg-white text-[var(--islamic-green)] text-xs px-2 py-1">
                        <motion.span
                          animate={{ opacity: [1, 0.7, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          Şu An
                        </motion.span>
                      </Badge>
                    </motion.div>
                  )}
                  
                  {prayer.isNext && !prayer.isCurrent && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 260, damping: 20 }}
                      className="mt-2"
                    >
                      <Badge className="bg-[var(--islamic-green)] text-white text-xs px-2 py-1">
                        Sonraki
                      </Badge>
                    </motion.div>
                  )}
                </div>

                {/* Time */}
                <div className="text-right">
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className={`text-2xl font-bold ${
                      prayer.isCurrent ? 'text-white' : 'text-[var(--warm-text)]'
                    }`}
                  >
                    {prayer.time}
                  </motion.div>
                  <div className={`text-xs font-medium ${
                    prayer.isCurrent ? 'text-white/70' : 'text-[var(--olive-muted)]'
                  }`}>
                    Saat
                  </div>
                </div>
              </div>
            </CardContent>

            {/* Current Prayer Glow Effect */}
            {prayer.isCurrent && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 bg-gradient-to-r from-[var(--islamic-green)]/20 to-transparent rounded-lg"
              />
            )}
          </Card>
        </motion.div>
      ))}
    </motion.div>
  );
}
