"use client";

import { useState, useEffect, useCallback } from 'react';
import {
  fetchPrayerTimes,
  processPrayerTimes,
  getNextPrayerTime,
  formatTimeDifference,
  formatDates,
  PrayerTime,
  CALCULATION_METHODS
} from '@/lib/prayerTimes';

export interface PrayerTimesState {
  prayerTimes: PrayerTime[];
  nextPrayer: PrayerTime | null;
  countdown: string;
  hijriDate: string;
  gregorianDate: string;
  loading: boolean;
  error: string | null;
  location: {
    latitude: number;
    longitude: number;
    cityName: string;
  } | null;
}

export function usePrayerTimes() {
  const [state, setState] = useState<PrayerTimesState>({
    prayerTimes: [],
    nextPrayer: null,
    countdown: '',
    hijriDate: '',
    gregorianDate: '',
    loading: false,
    error: null,
    location: null
  });

  const [calculationMethod, setCalculationMethod] = useState<string>('Turkey');

  // Update countdown every second
  useEffect(() => {
    if (!state.nextPrayer) return;

    const interval = setInterval(() => {
      const countdown = formatTimeDifference(state.nextPrayer!.timestamp);
      setState(prev => ({ ...prev, countdown }));
    }, 1000);

    return () => clearInterval(interval);
  }, [state.nextPrayer]);

  const loadPrayerTimes = useCallback(async (
    latitude: number,
    longitude: number,
    cityName: string
  ) => {
    setState(prev => ({ ...prev, loading: true, error: null }));

    try {
      const data = await fetchPrayerTimes(latitude, longitude, calculationMethod);
      const prayerTimes = processPrayerTimes(data);
      const nextPrayer = getNextPrayerTime(prayerTimes);
      const countdown = nextPrayer ? formatTimeDifference(nextPrayer.timestamp) : '';
      const dates = formatDates(data);

      setState(prev => ({
        ...prev,
        prayerTimes,
        nextPrayer,
        countdown,
        hijriDate: dates.hijri,
        gregorianDate: dates.gregorian,
        location: { latitude, longitude, cityName },
        loading: false
      }));
    } catch (error) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: error instanceof Error ? error.message : 'Bilinmeyen bir hata oluştu'
      }));
    }
  }, [calculationMethod]);

  const refreshPrayerTimes = useCallback(() => {
    if (state.location) {
      loadPrayerTimes(state.location.latitude, state.location.longitude, state.location.cityName);
    }
  }, [state.location, loadPrayerTimes]);

  const changeCalculationMethod = useCallback((method: string) => {
    setCalculationMethod(method);
    if (state.location) {
      loadPrayerTimes(state.location.latitude, state.location.longitude, state.location.cityName);
    }
  }, [state.location, loadPrayerTimes]);

  return {
    ...state,
    calculationMethod,
    loadPrayerTimes,
    refreshPrayerTimes,
    changeCalculationMethod,
    calculationMethods: CALCULATION_METHODS
  };
}
