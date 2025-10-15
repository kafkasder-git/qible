"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaClock, FaCompass, FaCog } from "react-icons/fa";
import { cn } from "@/lib/utils";

const navigationItems = [
  {
    name: "Vakitler",
    href: "/",
    icon: FaClock,
  },
  {
    name: "Kıble",
    href: "/qibla",
    icon: FaCompass,
  },
  {
    name: "Ayarlar",
    href: "/settings",
    icon: FaCog,
  },
];

export function Navigation() {
  const pathname = usePathname();

  return (
    <motion.nav 
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.5, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="fixed bottom-4 left-4 right-4 z-50"
    >
      <div className="max-w-md mx-auto">
        <div className="glass card-premium backdrop-blur-2xl bg-white/80 dark:bg-gray-800/80 border border-white/20 dark:border-gray-700/50 rounded-2xl shadow-2xl p-2">
          <div className="flex justify-around">
            {navigationItems.map((item, index) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className="relative flex-1"
                >
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 1.7 + index * 0.1, type: "spring", stiffness: 260, damping: 20 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={cn(
                      "flex flex-col items-center justify-center px-4 py-3 rounded-xl transition-all duration-300 relative overflow-hidden",
                      isActive
                        ? "bg-gradient-to-r from-emerald-500/20 to-purple-500/20"
                        : "hover:bg-white/10 dark:hover:bg-gray-700/20"
                    )}
                  >
                    {/* Active indicator */}
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-purple-500/10 rounded-xl border border-emerald-400/20"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                    
                    {/* Icon */}
                    <motion.div
                      animate={{
                        scale: isActive ? [1, 1.1, 1] : 1,
                        rotate: isActive ? [0, 5, -5, 0] : 0
                      }}
                      transition={{
                        duration: 2,
                        repeat: isActive ? Infinity : 0,
                        ease: "easeInOut"
                      }}
                      className="relative z-10"
                    >
                      <Icon className={cn(
                        "text-2xl mb-1 transition-colors duration-300",
                        isActive
                          ? "text-gradient-primary"
                          : "text-gray-600 dark:text-gray-400"
                      )} />
                    </motion.div>
                    
                    {/* Label */}
                    <span className={cn(
                      "text-xs font-semibold transition-colors duration-300 relative z-10",
                      isActive
                        ? "text-gradient-primary"
                        : "text-gray-600 dark:text-gray-400"
                    )}>
                      {item.name}
                    </span>
                    
                    {/* Glow effect for active tab */}
                    {isActive && (
                      <motion.div
                        animate={{
                          opacity: [0.3, 0.6, 0.3]
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                        className="absolute inset-0 bg-gradient-to-r from-emerald-400/20 to-purple-400/20 rounded-xl blur-sm"
                      />
                    )}
                  </motion.div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
