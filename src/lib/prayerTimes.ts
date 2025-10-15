export interface PrayerTime {
  name: string;
  time: string;
  timestamp: number;
  isCurrent: boolean;
}

export interface PrayerTimesData {
  fajr: string;      // İmsak
  sunrise: string;   // Güneş
  dhuhr: string;     // Öğle
  asr: string;       // İkindi
  maghrib: string;   // Akşam
  isha: string;      // Yatsı
}

export interface PrayerTimesResponse {
  data: {
    timings: PrayerTimesData;
    date: {
      hijri: {
        date: string;
        day: string;
        month: {
          en: string;
          ar: string;
          number: number;
        };
        year: string;
      };
      gregorian: {
        date: string;
        day: string;
        month: {
          en: string;
          number: number;
        };
        year: string;
      };
    };
  };
}

// Prayer time names in Turkish
export const PRAYER_NAMES = {
  fajr: 'İmsak',
  sunrise: 'Güneş',
  dhuhr: 'Öğle',
  asr: 'İkindi',
  maghrib: 'Akşam',
  isha: 'Yatsı'
} as const;

// Calculation methods
export const CALCULATION_METHODS = {
  DIANET: 'Turkey',
  IGMG: 'Germany',
  MWL: 'Muslim World League',
  ISNA: 'Islamic Society of North America',
  UMM_AL_QURA: 'Umm al-Qura, Makkah',
  EGYPT: 'Egyptian General Authority of Survey',
  KARACHI: 'University of Islamic Sciences, Karachi',
  TEHRAN: 'Institute of Geophysics, University of Tehran',
  JAFARI: 'Shia Ithna-Ansari'
} as const;

/**
 * Fetch prayer times from Aladhan API
 */
export async function fetchPrayerTimes(
  latitude: number,
  longitude: number,
  method: string = 'Turkey'
): Promise<PrayerTimesResponse> {
  const today = new Date();
  const date = `${today.getDate()}-${today.getMonth() + 1}-${today.getFullYear()}`;
  
  const url = new URL('http://api.aladhan.com/v1/timings');
  url.searchParams.set('latitude', latitude.toString());
  url.searchParams.set('longitude', longitude.toString());
  url.searchParams.set('method', method);
  url.searchParams.set('date', date);

  try {
    const response = await fetch(url.toString());
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching prayer times:', error);
    throw new Error('Namaz vakitleri alınamadı. Lütfen internet bağlantınızı kontrol edin.');
  }
}

/**
 * Convert prayer times to Turkish format and determine current prayer
 */
export function processPrayerTimes(data: PrayerTimesResponse): PrayerTime[] {
  const { timings } = data.data;
  const now = new Date();
  const currentTime = now.getTime();

  // Validate that we have all required timing data
  if (!timings || !timings.fajr || !timings.sunrise || !timings.dhuhr || 
      !timings.asr || !timings.maghrib || !timings.isha) {
    throw new Error('Namaz vakitleri verisi eksik veya geçersiz');
  }

  const prayerTimes: PrayerTime[] = [
    {
      name: PRAYER_NAMES.fajr,
      time: timings.fajr,
      timestamp: getTimestampFromTime(timings.fajr, now),
      isCurrent: false
    },
    {
      name: PRAYER_NAMES.sunrise,
      time: timings.sunrise,
      timestamp: getTimestampFromTime(timings.sunrise, now),
      isCurrent: false
    },
    {
      name: PRAYER_NAMES.dhuhr,
      time: timings.dhuhr,
      timestamp: getTimestampFromTime(timings.dhuhr, now),
      isCurrent: false
    },
    {
      name: PRAYER_NAMES.asr,
      time: timings.asr,
      timestamp: getTimestampFromTime(timings.asr, now),
      isCurrent: false
    },
    {
      name: PRAYER_NAMES.maghrib,
      time: timings.maghrib,
      timestamp: getTimestampFromTime(timings.maghrib, now),
      isCurrent: false
    },
    {
      name: PRAYER_NAMES.isha,
      time: timings.isha,
      timestamp: getTimestampFromTime(timings.isha, now),
      isCurrent: false
    }
  ];

  // Determine current prayer time
  for (let i = 0; i < prayerTimes.length; i++) {
    const currentPrayer = prayerTimes[i];
    const nextPrayer = prayerTimes[i + 1] || prayerTimes[0]; // Next day's first prayer

    if (currentTime >= currentPrayer.timestamp && currentTime < nextPrayer.timestamp) {
      currentPrayer.isCurrent = true;
      break;
    }
  }

  return prayerTimes;
}

/**
 * Get next prayer time
 */
export function getNextPrayerTime(prayerTimes: PrayerTime[]): PrayerTime | null {
  const now = new Date().getTime();
  
  for (const prayer of prayerTimes) {
    if (prayer.timestamp > now) {
      return prayer;
    }
  }
  
  // If no prayer time is found for today, return tomorrow's first prayer
  return prayerTimes[0];
}

/**
 * Convert time string to timestamp for today
 */
function getTimestampFromTime(timeString: string, date: Date): number {
  if (!timeString || typeof timeString !== 'string') {
    return date.getTime();
  }
  
  const parts = timeString.split(':');
  if (parts.length < 2) {
    return date.getTime();
  }
  
  const hours = parseInt(parts[0], 10);
  const minutes = parseInt(parts[1], 10);
  
  if (isNaN(hours) || isNaN(minutes) || hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
    return date.getTime();
  }
  
  const timestamp = new Date(date);
  timestamp.setHours(hours, minutes, 0, 0);
  return timestamp.getTime();
}

/**
 * Format time difference for countdown
 */
export function formatTimeDifference(timestamp: number): string {
  const now = new Date().getTime();
  const difference = timestamp - now;

  if (difference <= 0) {
    return 'Vakit geldi';
  }

  const hours = Math.floor(difference / (1000 * 60 * 60));
  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((difference % (1000 * 60)) / 1000);

  if (hours > 0) {
    return `${hours}s ${minutes}d ${seconds}sn`;
  } else if (minutes > 0) {
    return `${minutes}d ${seconds}sn`;
  } else {
    return `${seconds}sn`;
  }
}

/**
 * Get formatted date strings
 */
export function formatDates(data: PrayerTimesResponse): { hijri: string; gregorian: string } {
  const { hijri, gregorian } = data.data.date;
  
  const hijriFormatted = `${hijri.day} ${hijri.month.en} ${hijri.year}`;
  const gregorianFormatted = `${gregorian.day} ${gregorian.month.en} ${gregorian.year}`;
  
  return {
    hijri: hijriFormatted,
    gregorian: gregorianFormatted
  };
}
