"use client";

import { motion } from "motion/react";
import { FaLocationArrow, FaKaaba, FaCompass } from "react-icons/fa";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

interface CompassViewProps {
  qiblaDirection: number;
  heading: number | null;
  calibrationMessage: string | null;
  error: string | null;
  requestPermission: () => Promise<boolean>;
}

export function CompassView({ qiblaDirection, heading, calibrationMessage, error, requestPermission }: CompassViewProps) {
  const [isVisible, setIsVisible] = useState(false);
  const compassRotation = heading !== null ? -heading : 0;
  const qiblaRotation = heading !== null ? qiblaDirection - heading : qiblaDirection;

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="flex flex-col items-center space-y-8">
      {/* 3D Compass Container */}
      <div className="relative">
        {/* Outer Glow Ring */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8, type: "spring", stiffness: 260, damping: 20 }}
          className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-400/30 via-purple-400/30 to-emerald-400/30 blur-2xl scale-110"
        />
        
        {/* Main Compass */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0, rotateY: -15 }}
          animate={{ scale: 1, opacity: 1, rotateY: 0 }}
          transition={{ delay: 0.5, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="relative w-80 h-80 aspect-square rounded-full bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 dark:from-gray-700 dark:via-gray-800 dark:to-gray-900 shadow-2xl flex items-center justify-center overflow-hidden border-4 border-white/20 dark:border-gray-600/30"
          style={{
            background: `
              radial-gradient(circle at 30% 30%, rgba(255,255,255,0.3) 0%, transparent 50%),
              linear-gradient(135deg, #f8fafc 0%, #e2e8f0 50%, #cbd5e1 100%)
            `,
            boxShadow: `
              0 25px 50px -12px rgba(0, 0, 0, 0.25),
              inset 0 1px 0 rgba(255, 255, 255, 0.3),
              inset 0 -1px 0 rgba(0, 0, 0, 0.1)
            `
          }}
        >
          {/* Compass Background Ring */}
          <div className="absolute inset-6 rounded-full glass bg-white/90 dark:bg-gray-800/90 border-2 border-white/30 dark:border-gray-600/30 shadow-inner">
            {/* Direction Markers */}
            {Array.from({ length: 36 }, (_, i) => {
              const angle = i * 10;
              const isMainDirection = angle % 90 === 0;
              const isSubDirection = angle % 30 === 0;
              
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 + i * 0.01 }}
                  className={cn(
                    "absolute w-1 h-1 rounded-full",
                    isMainDirection ? "w-2 h-2 bg-gray-600 dark:bg-gray-300" :
                    isSubDirection ? "bg-gray-500 dark:bg-gray-400" :
                    "bg-gray-400 dark:bg-gray-500"
                  )}
                  style={{
                    top: '50%',
                    left: '50%',
                    transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-${isMainDirection ? 140 : isSubDirection ? 130 : 120}px)`,
                    transformOrigin: '50% 50%'
                  }}
                />
              );
            })}
            
            {/* Direction Labels */}
            {['K', 'KD', 'D', 'GD', 'G', 'GB', 'B', 'KB'].map((label, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.05 }}
                className="absolute text-sm font-bold text-gray-700 dark:text-gray-300"
                style={{
                  top: '50%',
                  left: '50%',
                  transform: `translate(-50%, -50%) rotate(${i * 45}deg) translateY(-100px)`,
                  transformOrigin: '50% 50%'
                }}
              >
                {label}
              </motion.div>
            ))}
            
            {/* Center Hub */}
            <div className="absolute top-1/2 left-1/2 w-6 h-6 bg-gradient-to-br from-red-500 to-red-600 rounded-full transform -translate-x-1/2 -translate-y-1/2 shadow-lg z-20 border-2 border-white dark:border-gray-800" />
            
            {/* Qibla Arrow with Glow */}
            <motion.div
              className="absolute top-1/2 left-1/2 w-1 h-24 bg-gradient-to-t from-green-500 via-green-400 to-green-300 transform -translate-x-1/2 -translate-y-1/2 origin-bottom shadow-lg z-10 rounded-full"
              style={{
                transformOrigin: '50% 100%',
                transform: `translate(-50%, -50%) rotate(${qiblaRotation}deg)`,
                boxShadow: '0 0 20px rgba(34, 197, 94, 0.6), 0 4px 8px rgba(0, 0, 0, 0.2)'
              }}
              animate={{
                boxShadow: [
                  '0 0 20px rgba(34, 197, 94, 0.6), 0 4px 8px rgba(0, 0, 0, 0.2)',
                  '0 0 30px rgba(34, 197, 94, 0.8), 0 6px 12px rgba(0, 0, 0, 0.3)',
                  '0 0 20px rgba(34, 197, 94, 0.6), 0 4px 8px rgba(0, 0, 0, 0.2)'
                ]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <motion.div 
                className="absolute -top-3 left-1/2 transform -translate-x-1/2"
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <FaLocationArrow className="text-green-500 text-xl drop-shadow-lg" />
              </motion.div>
            </motion.div>
            
            {/* Kaaba Icon with 3D Effect */}
            <motion.div
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30"
              style={{
                transform: `translate(-50%, -50%) rotate(${qiblaRotation}deg) translateY(-70px)`
              }}
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0],
                y: [0, -5, 0]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700 rounded-lg flex items-center justify-center shadow-2xl border-2 border-amber-400 transform rotate-12" 
                     style={{
                       boxShadow: '0 8px 25px rgba(245, 158, 11, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.3)'
                     }}>
                  <FaKaaba className="text-white text-lg" />
                </div>
                <motion.div
                  animate={{
                    opacity: [0.3, 0.6, 0.3]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute inset-0 w-12 h-12 bg-amber-400/30 rounded-lg blur-sm"
                />
              </div>
            </motion.div>
          </div>
          
          {/* Rotating Compass Ring */}
          <motion.div
            className="absolute inset-0 rounded-full shadow-lg border-4 border-transparent bg-gradient-to-r from-emerald-500 to-purple-500"
            animate={{
              rotate: compassRotation
            }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 30
            }}
          />
        </motion.div>
        
        {/* Floating Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-emerald-400/40 rounded-full"
              style={{
                left: `${50 + Math.cos(i * 45 * Math.PI / 180) * 180}px`,
                top: `${50 + Math.sin(i * 45 * Math.PI / 180) * 180}px`,
              }}
              animate={{
                y: [-20, 20, -20],
                opacity: [0, 1, 0],
                scale: [0.5, 1, 0.5]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: i * 0.5,
                ease: "easeOut"
              }}
            />
          ))}
        </div>
      </div>
      
      {/* Information Display */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0 }}
        className="text-center space-y-6 w-full max-w-md"
      >
        <div className="glass card-premium p-8 rounded-2xl border border-white/20 dark:border-gray-700/50 shadow-xl">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 20 }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-green-500/20 to-green-600/20 border border-green-400/30 mb-4"
          >
            <FaCompass className="text-2xl text-gradient-primary" />
          </motion.div>
          
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
            <span className="text-gradient-primary">Kıble</span>{" "}
            <span className="text-gradient-secondary">Yönü</span>
          </h3>
          
          <motion.div
            key={Math.round(qiblaDirection)}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="text-5xl font-black text-gradient-primary mb-2"
          >
            {Math.round(qiblaDirection)}°
          </motion.div>
          
          <p className="text-gray-600 dark:text-gray-400 font-medium">
            Mevcut konumunuzdan Kıble'ye olan yön
          </p>
        </div>
        
        {calibrationMessage && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-dark bg-yellow-500/10 border border-yellow-400/30 rounded-2xl p-6"
          >
            <p className="text-yellow-800 dark:text-yellow-200 font-medium">
              {calibrationMessage}
            </p>
          </motion.div>
        )}
        
        {error && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-dark bg-red-500/10 border border-red-400/30 rounded-2xl p-6"
          >
            <p className="text-red-800 dark:text-red-200 font-medium">
              {error}
            </p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}