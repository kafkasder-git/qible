"use client";

import { motion } from "motion/react";
import { FaKaaba, FaCompass, FaBook, FaCog } from "react-icons/fa";
import { usePathname } from "next/navigation";
import Link from "next/link";

const navItems = [
  {
    name: "Namaz Vakitleri",
    href: "/",
    icon: FaKaaba,
    description: "Günlük namaz vakitleri"
  },
  {
    name: "Kıble",
    href: "/qibla", 
    icon: FaCompass,
    description: "Kıble yönü bulma"
  },
  {
    name: "Kuran",
    href: "/quran",
    icon: FaBook,
    description: "Kuran-ı Kerim"
  },
  {
    name: "Ayarlar",
    href: "/settings",
    icon: FaCog,
    description: "Uygulama ayarları"
  }
];

export function IslamicNavigation() {
  const pathname = usePathname();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t-2 border-[var(--islamic-gold)]/30 shadow-lg"
    >
      <div className="grid grid-cols-4 h-16">
        {navItems.map((item, index) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          
          return (
            <Link key={item.href} href={item.href}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`
                  flex flex-col items-center justify-center h-full px-2 py-2 cursor-pointer
                  transition-all duration-300 relative
                  ${isActive 
                    ? 'bg-[var(--soft-green)] text-[var(--islamic-green)]' 
                    : 'text-[var(--olive-muted)] hover:text-[var(--islamic-green)] hover:bg-[var(--soft-green)]/50'
                  }
                `}
              >
                {/* Active Indicator */}
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute top-0 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-[var(--islamic-green)] rounded-b-full"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}

                {/* Icon */}
                <motion.div
                  animate={{ 
                    scale: isActive ? 1.1 : 1,
                    rotate: isActive ? [0, 5, -5, 0] : 0
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <Icon className={`text-lg ${isActive ? 'text-[var(--islamic-green)]' : ''}`} />
                </motion.div>

                {/* Label */}
                <motion.span
                  animate={{ 
                    fontSize: isActive ? '0.7rem' : '0.65rem',
                    fontWeight: isActive ? 600 : 400
                  }}
                  className="text-xs font-medium mt-1 text-center leading-tight"
                >
                  {item.name}
                </motion.span>

                {/* Islamic Geometric Decoration */}
                {isActive && (
                  <div className="absolute top-1 right-1 w-2 h-2 opacity-30">
                    <svg viewBox="0 0 8 8" className="w-full h-full">
                      <path
                        d="M4 0L5 2L7 2L5.5 3L6 5L4 4L2 5L2.5 3L1 2L3 2L4 0Z"
                        fill="var(--islamic-gold)"
                      />
                    </svg>
                  </div>
                )}
              </motion.div>
            </Link>
          );
        })}
      </div>

      {/* Islamic Pattern Border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--islamic-gold)] to-transparent" />
    </motion.div>
  );
}
