"use client";

import { motion } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FaBookmark, FaBookOpen } from "react-icons/fa";

interface QuranDailyVerseProps {
  arabicText: string;
  translation: string;
  surahName: string;
  verseNumber: number;
  onBookmark?: () => void;
  isBookmarked?: boolean;
  className?: string;
}

export function QuranDailyVerse({
  arabicText,
  translation,
  surahName,
  verseNumber,
  onBookmark,
  isBookmarked = false,
  className
}: QuranDailyVerseProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={className}
    >
      <Card className="bg-white border-2 border-[var(--islamic-gold)]/30 islamic-border">
        {/* Header */}
        <div className="bg-gradient-to-r from-[var(--islamic-green)] to-[var(--islamic-gold)] p-3 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FaBookOpen className="text-sm" />
              <span className="text-sm font-medium">Günlük Ayet</span>
            </div>
            {onBookmark && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onBookmark}
                className="text-white hover:bg-white/20 p-2"
              >
                <FaBookmark className={`text-sm ${isBookmarked ? 'fill-current' : ''}`} />
              </Button>
            )}
          </div>
        </div>

        <CardContent className="p-6">
          {/* Arabic Text */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mb-6"
          >
            <div className="quran-text text-center leading-relaxed">
              {arabicText}
            </div>
          </motion.div>

          {/* Translation */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="mb-4"
          >
            <div className="text-[var(--warm-text)] text-center leading-relaxed font-medium">
              "{translation}"
            </div>
          </motion.div>

          {/* Surah Reference */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 bg-[var(--soft-green)] px-4 py-2 rounded-full">
              <span className="text-[var(--islamic-green)] font-semibold text-sm">
                {surahName}
              </span>
              <span className="text-[var(--olive-muted)] text-sm">
                {verseNumber}. Ayet
              </span>
            </div>
          </motion.div>

          {/* Islamic Geometric Decoration */}
          <div className="absolute top-4 right-4 w-8 h-8 opacity-10">
            <svg viewBox="0 0 24 24" className="w-full h-full">
              <path
                d="M12 2L14 8L20 8L16 12L18 18L12 14L6 18L8 12L4 8L10 8L12 2Z"
                fill="var(--islamic-gold)"
              />
            </svg>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
