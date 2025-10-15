"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface PrayerTimeCardProps {
  name: string;
  time: string;
  isCurrent: boolean;
  isNext: boolean;
  className?: string;
}

export function PrayerTimeCard({ name, time, isCurrent, isNext, className }: PrayerTimeCardProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ 
        opacity: 1, 
        y: 0, 
        scale: 1,
        rotateY: isVisible ? 0 : 5,
      }}
      transition={{ 
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
        delay: Math.random() * 0.2
      }}
      whileHover={{ 
        y: -8,
        scale: 1.02,
        transition: { duration: 0.3 }
      }}
      whileTap={{ scale: 0.98 }}
    >
      <Card className={cn(
        "relative overflow-hidden transition-all duration-500 backdrop-blur-xl border-2",
        isCurrent 
          ? "bg-gradient-to-br from-emerald-500/90 to-emerald-600/90 text-white border-emerald-400/30 shadow-2xl shadow-emerald-500/25" 
          : isNext
          ? "bg-gradient-to-br from-amber-500/20 to-purple-500/20 border-amber-400/30 text-gray-900 dark:text-white shadow-lg"
          : "bg-white/10 dark:bg-gray-800/10 border-white/20 dark:border-gray-700/30 text-gray-900 dark:text-white hover:bg-white/20 dark:hover:bg-gray-800/20",
        className
      )}>
        {/* Animated background pattern */}
        <div className="absolute inset-0 pattern-islamic opacity-5" />
        
        {/* Gradient overlay */}
        <div className={cn(
          "absolute inset-0 bg-gradient-to-br from-white/10 to-transparent",
          isCurrent ? "from-white/20" : "from-transparent"
        )} />

        {/* Status badges */}
        {isCurrent && (
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ 
              type: "spring", 
              stiffness: 260, 
              damping: 20,
              delay: 0.3
            }}
            className="absolute -top-2 -right-2 z-20"
          >
            <Badge className="bg-gradient-to-r from-green-400 to-green-500 text-white text-xs px-3 py-1.5 rounded-full font-semibold shadow-lg animate-pulse">
              <motion.span
                animate={{ opacity: [1, 0.7, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Şimdi
              </motion.span>
            </Badge>
          </motion.div>
        )}
        
        {isNext && !isCurrent && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ 
              type: "spring", 
              stiffness: 260, 
              damping: 20,
              delay: 0.4
            }}
            className="absolute -top-2 -right-2 z-20"
          >
            <Badge className="bg-gradient-to-r from-blue-400 to-blue-500 text-white text-xs px-3 py-1.5 rounded-full font-semibold shadow-lg">
              Sonraki
            </Badge>
          </motion.div>
        )}

        <CardContent className="relative z-10 flex items-center justify-between p-6">
          <div className="space-y-2">
            <motion.h3 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className={cn(
                "font-bold text-xl tracking-tight",
                isCurrent ? "text-white" : "text-gray-900 dark:text-white"
              )}
            >
              {name}
            </motion.h3>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className={cn(
                "text-sm font-medium",
                isCurrent ? "text-white/80" : "text-gray-600 dark:text-gray-400"
              )}
            >
              {isCurrent ? "Şu anki namaz vakti" : isNext ? "Sonraki namaz vakti" : "Namaz vakti"}
            </motion.p>
          </div>
          
          <div className="text-right">
            <motion.div 
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ 
                type: "spring", 
                stiffness: 260, 
                damping: 20,
                delay: 0.4
              }}
              className={cn(
                "text-3xl font-black tracking-tight",
                isCurrent ? "text-white" : "text-gray-900 dark:text-white"
              )}
            >
              {time}
            </motion.div>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className={cn(
                "text-xs font-medium mt-1 tracking-wide uppercase",
                isCurrent ? "text-white/70" : "text-gray-500 dark:text-gray-500"
              )}
            >
              Saat
            </motion.div>
          </div>
        </CardContent>

        {/* Islamic geometric decoration */}
        <motion.div 
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="absolute -bottom-4 -right-4"
        >
          <svg width="80" height="80" viewBox="0 0 80 80" className="fill-current">
            <motion.path 
              d="M40 0L45 25L65 25L50 40L55 65L40 50L25 65L30 40L15 25L35 25L40 0Z"
              animate={{ 
                rotate: [0, 360],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          </svg>
        </motion.div>

        {/* Glow effect for current prayer */}
        {isCurrent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-gradient-to-r from-emerald-400/20 to-emerald-600/20 rounded-2xl blur-xl"
          />
        )}

        {/* Hover effect */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent rounded-2xl"
        />
      </Card>
    </motion.div>
  );
}