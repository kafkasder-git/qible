"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

interface CountdownTimerProps {
  countdown: string;
  nextPrayerName: string;
  className?: string;
}

export function CountdownTimer({ countdown, nextPrayerName, className }: CountdownTimerProps) {
  const isUrgent = countdown.includes('sn') && !countdown.includes('d');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
      animate={{ 
        opacity: 1, 
        scale: 1, 
        rotateY: 0,
        y: 0
      }}
      transition={{ 
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      className={cn(
        "relative overflow-hidden rounded-3xl p-8 text-center",
        "backdrop-blur-2xl border border-white/20",
        isUrgent 
          ? "glass bg-gradient-to-br from-red-500/90 via-pink-500/90 to-red-600/90 text-white shadow-2xl shadow-red-500/25" 
          : "glass bg-gradient-to-br from-emerald-500/90 via-emerald-600/90 to-purple-500/90 text-white shadow-2xl shadow-emerald-500/25",
        className
      )}
    >
      {/* Animated background patterns */}
      <div className="absolute inset-0 pattern-geometric opacity-10" />
      <motion.div
        animate={{ 
          backgroundPosition: ['0% 0%', '100% 100%'],
          backgroundSize: ['200% 200%', '200% 200%']
        }}
        transition={{ 
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5"
      />

      {/* Floating particles */}
      {isUrgent && (
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white/30 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [-20, -40],
                opacity: [0, 1, 0],
                scale: [0.5, 1, 0.5]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.5,
                ease: "easeOut"
              }}
            />
          ))}
        </div>
      )}

      <div className="relative z-10">
        <motion.div
          key={countdown}
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ 
            duration: 0.6,
            ease: [0.25, 0.46, 0.45, 0.94]
          }}
          className="space-y-4"
        >
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl font-semibold text-white/90 tracking-wide"
          >
            Sonraki Namaz
          </motion.h3>
          
          <motion.div 
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ 
              type: "spring", 
              stiffness: 260, 
              damping: 20,
              delay: 0.3
            }}
            className="relative"
          >
            <motion.div
              animate={{ 
                scale: isUrgent ? [1, 1.05, 1] : [1, 1.02, 1],
                rotate: isUrgent ? [0, 1, -1, 0] : 0
              }}
              transition={{ 
                duration: isUrgent ? 1 : 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="text-5xl md:text-6xl font-black tracking-tight bg-gradient-to-r from-white via-white/90 to-white/80 bg-clip-text text-transparent"
            >
              {countdown}
            </motion.div>
            
            {/* Glow effect */}
            <motion.div
              animate={{ 
                opacity: isUrgent ? [0.5, 1, 0.5] : [0.3, 0.6, 0.3]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute inset-0 text-5xl md:text-6xl font-black tracking-tight text-white blur-sm"
            >
              {countdown}
            </motion.div>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-2xl font-bold tracking-wide"
          >
            {nextPrayerName}
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className={cn(
              "text-sm font-medium tracking-wider uppercase",
              isUrgent ? "text-white/90 animate-pulse" : "text-white/80"
            )}
          >
            {isUrgent ? 'Vakit yaklaşıyor!' : 'Namaz vaktine kadar'}
          </motion.div>
        </motion.div>
      </div>

      {/* Urgent pulse overlay */}
      {isUrgent && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-red-400/30 to-pink-400/30 rounded-3xl"
          animate={{ 
            scale: [1, 1.02, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ 
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      )}

      {/* Border glow */}
      <motion.div
        animate={{ 
          opacity: isUrgent ? [0.5, 1, 0.5] : [0.3, 0.6, 0.3]
        }}
        transition={{ 
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className={cn(
          "absolute inset-0 rounded-3xl border-2 blur-sm",
          isUrgent ? "border-red-400" : "border-emerald-400"
        )}
      />

      {/* Islamic star decoration */}
      <motion.div 
        initial={{ opacity: 0, scale: 0, rotate: -180 }}
        animate={{ opacity: 0.15, scale: 1, rotate: 0 }}
        transition={{ delay: 0.8, duration: 1 }}
        className="absolute -top-6 -right-6"
      >
        <svg width="100" height="100" viewBox="0 0 100 100" className="fill-current">
          <motion.path 
            d="M50 0L58 35L93 35L67 58L75 93L50 70L25 93L33 58L7 35L42 35L50 0Z"
            animate={{ 
              rotate: [0, 360],
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              duration: 15,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        </svg>
      </motion.div>
    </motion.div>
  );
}
