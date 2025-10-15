"use client";

import { useState, useEffect, useCallback } from 'react';
import { normalizeHeading, getCompassAccuracy, getCalibrationMessage } from '@/lib/qibla';

export interface CompassData {
  heading: number;
  accuracy: number | null;
  calibration: 'high' | 'medium' | 'low' | 'unknown';
  calibrationMessage: string;
  isSupported: boolean;
}

export function useCompass() {
  const [compassData, setCompassData] = useState<CompassData>({
    heading: 0,
    accuracy: null,
    calibration: 'unknown',
    calibrationMessage: 'Pusula kalibrasyonu bilinmiyor',
    isSupported: false
  });

  const [error, setError] = useState<string | null>(null);

  const handleOrientationChange = useCallback((event: DeviceOrientationEvent) => {
    if (event.alpha !== null) {
      const heading = normalizeHeading(event.alpha);
      const accuracy = (event as any).webkitCompassAccuracy !== undefined ? (event as any).webkitCompassAccuracy : null;
      const calibration = getCompassAccuracy(accuracy || 0);
      const calibrationMessage = getCalibrationMessage(calibration);

      setCompassData({
        heading,
        accuracy,
        calibration,
        calibrationMessage,
        isSupported: true
      });
    }
  }, []);

  useEffect(() => {
    // Check if device orientation is supported
    if (!window.DeviceOrientationEvent) {
      setError('Bu cihaz pusula sensörünü desteklemiyor');
      return;
    }

    // Request permission for iOS 13+
    if ((DeviceOrientationEvent as any).requestPermission) {
      (DeviceOrientationEvent as any).requestPermission()
        .then((response: string) => {
          if (response === 'granted') {
            window.addEventListener('deviceorientationabsolute', handleOrientationChange, true);
            window.addEventListener('deviceorientation', handleOrientationChange, true);
          } else {
            setError('Pusula izni reddedildi');
          }
        })
        .catch(() => {
          setError('Pusula izni alınamadı');
        });
    } else {
      // For Android and older iOS
      window.addEventListener('deviceorientationabsolute', handleOrientationChange, true);
      window.addEventListener('deviceorientation', handleOrientationChange, true);
    }

    return () => {
      window.removeEventListener('deviceorientationabsolute', handleOrientationChange, true);
      window.removeEventListener('deviceorientation', handleOrientationChange, true);
    };
  }, [handleOrientationChange]);

  const requestPermission = useCallback(async (): Promise<boolean> => {
    if ((DeviceOrientationEvent as any).requestPermission) {
      try {
        const response: string = await (DeviceOrientationEvent as any).requestPermission();
        if (response === 'granted') {
          window.addEventListener('deviceorientationabsolute', handleOrientationChange, true);
          window.addEventListener('deviceorientation', handleOrientationChange, true);
          setError(null);
          return true;
        } else {
          setError('Pusula izni reddedildi');
          return false;
        }
      } catch (error) {
        setError('Pusula izni alınamadı');
        return false;
      }
    }
    return true;
  }, [handleOrientationChange]);

  return {
    ...compassData,
    error,
    requestPermission
  };
}
