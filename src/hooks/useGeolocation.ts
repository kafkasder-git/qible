"use client";

import { useState, useEffect, useCallback } from 'react';
import {
  getCurrentLocation,
  getCityFromCoordinates,
  isGeolocationSupported,
  checkLocationPermission,
  LocationData,
  LocationError
} from '@/lib/geolocation';

export interface GeolocationState {
  location: LocationData | null;
  cityName: string;
  loading: boolean;
  error: string | null;
  permission: 'granted' | 'denied' | 'prompt' | 'unknown';
  isSupported: boolean;
}

export function useGeolocation() {
  const [state, setState] = useState<GeolocationState>({
    location: null,
    cityName: '',
    loading: false,
    error: null,
    permission: 'unknown',
    isSupported: false
  });

  // Check geolocation support and permission on mount
  useEffect(() => {
    const checkSupport = async () => {
      const supported = isGeolocationSupported();
      const permission = await checkLocationPermission();
      
      setState(prev => ({
        ...prev,
        isSupported: supported,
        permission
      }));
    };

    checkSupport();
  }, []);

  const getLocation = useCallback(async () => {
    if (!state.isSupported) {
      setState(prev => ({
        ...prev,
        error: 'Bu tarayıcı konum hizmetlerini desteklemiyor'
      }));
      return null;
    }

    setState(prev => ({ ...prev, loading: true, error: null }));

    try {
      const location = await getCurrentLocation();
      
      // Get city name from coordinates
      const cityName = await getCityFromCoordinates(location.latitude, location.longitude);
      
      setState(prev => ({
        ...prev,
        location,
        cityName,
        loading: false,
        permission: 'granted'
      }));

      return { ...location, cityName };
    } catch (error) {
      const locationError = error as LocationError;
      setState(prev => ({
        ...prev,
        loading: false,
        error: locationError.message,
        permission: locationError.code === 1 ? 'denied' : 'prompt'
      }));
      return null;
    }
  }, [state.isSupported]);

  const clearLocation = useCallback(() => {
    setState(prev => ({
      ...prev,
      location: null,
      cityName: '',
      error: null
    }));
  }, []);

  const setManualLocation = useCallback((latitude: number, longitude: number, cityName: string) => {
    setState(prev => ({
      ...prev,
      location: { latitude, longitude },
      cityName,
      error: null
    }));
  }, []);

  return {
    ...state,
    getLocation,
    clearLocation,
    setManualLocation
  };
}
