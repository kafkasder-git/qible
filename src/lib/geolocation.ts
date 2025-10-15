/**
 * Geolocation utilities for getting user location
 */

export interface LocationData {
  latitude: number;
  longitude: number;
  accuracy?: number;
  timestamp?: number;
}

export interface LocationError {
  code: number;
  message: string;
}

export interface LocationOptions {
  enableHighAccuracy?: boolean;
  timeout?: number;
  maximumAge?: number;
}

/**
 * Get current user location using browser's geolocation API
 */
export function getCurrentLocation(options: LocationOptions = {}): Promise<LocationData> {
  const defaultOptions: LocationOptions = {
    enableHighAccuracy: true,
    timeout: 10000,
    maximumAge: 300000, // 5 minutes
    ...options
  };

  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject({
        code: 0,
        message: 'Bu tarayıcı konum hizmetlerini desteklemiyor'
      });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          timestamp: position.timestamp
        });
      },
      (error) => {
        let message = 'Konum alınamadı';
        
        switch (error.code) {
          case error.PERMISSION_DENIED:
            message = 'Konum izni reddedildi. Lütfen tarayıcı ayarlarından konum iznini etkinleştirin.';
            break;
          case error.POSITION_UNAVAILABLE:
            message = 'Konum bilgisi mevcut değil.';
            break;
          case error.TIMEOUT:
            message = 'Konum alma işlemi zaman aşımına uğradı.';
            break;
          default:
            message = 'Bilinmeyen bir hata oluştu.';
            break;
        }
        
        reject({
          code: error.code,
          message
        });
      },
      defaultOptions
    );
  });
}

/**
 * Watch user location for changes
 */
export function watchLocation(
  onSuccess: (location: LocationData) => void,
  onError: (error: LocationError) => void,
  options: LocationOptions = {}
): number | null {
  if (!navigator.geolocation) {
    onError({
      code: 0,
      message: 'Bu tarayıcı konum hizmetlerini desteklemiyor'
    });
    return null;
  }

  const defaultOptions: LocationOptions = {
    enableHighAccuracy: true,
    timeout: 10000,
    maximumAge: 60000, // 1 minute
    ...options
  };

  return navigator.geolocation.watchPosition(
    (position) => {
      onSuccess({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy,
        timestamp: position.timestamp
      });
    },
    (error) => {
      let message = 'Konum alınamadı';
      
      switch (error.code) {
        case error.PERMISSION_DENIED:
          message = 'Konum izni reddedildi.';
          break;
        case error.POSITION_UNAVAILABLE:
          message = 'Konum bilgisi mevcut değil.';
          break;
        case error.TIMEOUT:
          message = 'Konum alma işlemi zaman aşımına uğradı.';
          break;
        default:
          message = 'Bilinmeyen bir hata oluştu.';
          break;
      }
      
      onError({
        code: error.code,
        message
      });
    },
    defaultOptions
  );
}

/**
 * Stop watching location
 */
export function clearLocationWatch(watchId: number): void {
  if (navigator.geolocation && watchId) {
    navigator.geolocation.clearWatch(watchId);
  }
}

/**
 * Reverse geocoding to get city name from coordinates
 */
export async function getCityFromCoordinates(latitude: number, longitude: number): Promise<string> {
  try {
    const response = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=tr`
    );
    
    if (!response.ok) {
      throw new Error('Geocoding API error');
    }
    
    const data = await response.json();
    
    // Return city name in Turkish if available, otherwise use English
    return data.locality || data.city || data.principalSubdivision || 'Bilinmeyen Konum';
  } catch (error) {
    console.error('Error getting city name:', error);
    return 'Bilinmeyen Konum';
  }
}

/**
 * Check if geolocation is supported
 */
export function isGeolocationSupported(): boolean {
  return 'geolocation' in navigator;
}

/**
 * Check if location permission is granted
 */
export async function checkLocationPermission(): Promise<PermissionState> {
  if (!('permissions' in navigator)) {
    return 'prompt' as PermissionState;
  }

  try {
    const permission = await navigator.permissions.query({ name: 'geolocation' as PermissionName });
    return permission.state;
  } catch (error) {
    console.error('Error checking location permission:', error);
    return 'prompt' as PermissionState;
  }
}

/**
 * Request location permission (modern browsers)
 */
export async function requestLocationPermission(): Promise<PermissionState> {
  if (!('permissions' in navigator)) {
    return 'prompt' as PermissionState;
  }

  try {
    // Note: permissions.request() is not widely supported yet
    // This is a placeholder for future implementation
    return 'prompt' as PermissionState;
  } catch (error) {
    console.error('Error requesting location permission:', error);
    return 'prompt' as PermissionState;
  }
}
