/**
 * Qibla direction calculation utilities
 */

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface QiblaInfo {
  direction: number; // Degrees from north
  distance: number;  // Distance to Kaaba in kilometers
  bearing: number;   // Bearing to Kaaba
}

// Kaaba coordinates in Mecca
const KABA_LAT = 21.4225241;
const KABA_LON = 39.8261818;

/**
 * Calculate Qibla direction from user's coordinates
 */
export function calculateQiblaDirection(userCoords: Coordinates): QiblaInfo {
  const { latitude, longitude } = userCoords;
  
  // Convert degrees to radians
  const lat1 = toRadians(latitude);
  const lon1 = toRadians(longitude);
  const lat2 = toRadians(KABA_LAT);
  const lon2 = toRadians(KABA_LON);

  // Calculate bearing using spherical law of cosines
  const deltaLon = lon2 - lon1;
  
  const y = Math.sin(deltaLon) * Math.cos(lat2);
  const x = Math.cos(lat1) * Math.sin(lat2) - 
            Math.sin(lat1) * Math.cos(lat2) * Math.cos(deltaLon);
  
  let bearing = Math.atan2(y, x);
  bearing = toDegrees(bearing);
  bearing = (bearing + 360) % 360; // Normalize to 0-360

  // Calculate distance using Haversine formula
  const distance = calculateDistance(userCoords, { latitude: KABA_LAT, longitude: KABA_LON });

  return {
    direction: bearing,
    distance,
    bearing
  };
}

/**
 * Calculate distance between two coordinates using Haversine formula
 */
function calculateDistance(coord1: Coordinates, coord2: Coordinates): number {
  const R = 6371; // Earth's radius in kilometers
  
  const lat1 = toRadians(coord1.latitude);
  const lon1 = toRadians(coord1.longitude);
  const lat2 = toRadians(coord2.latitude);
  const lon2 = toRadians(coord2.longitude);
  
  const deltaLat = lat2 - lat1;
  const deltaLon = lon2 - lon1;
  
  const a = Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) +
            Math.cos(lat1) * Math.cos(lat2) *
            Math.sin(deltaLon / 2) * Math.sin(deltaLon / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  
  return R * c;
}

/**
 * Convert degrees to radians
 */
function toRadians(degrees: number): number {
  return degrees * (Math.PI / 180);
}

/**
 * Convert radians to degrees
 */
function toDegrees(radians: number): number {
  return radians * (180 / Math.PI);
}

/**
 * Normalize compass heading to 0-360 range
 */
export function normalizeHeading(heading: number): number {
  return ((heading % 360) + 360) % 360;
}

/**
 * Calculate the difference between user's heading and Qibla direction
 */
export function calculateHeadingDifference(userHeading: number, qiblaDirection: number): number {
  const diff = qiblaDirection - userHeading;
  return normalizeHeading(diff);
}

/**
 * Get compass direction text (N, NE, E, SE, S, SW, W, NW)
 */
export function getDirectionText(degrees: number): string {
  const directions = [
    { name: 'Kuzey', min: 0, max: 22.5 },
    { name: 'Kuzeydoğu', min: 22.5, max: 67.5 },
    { name: 'Doğu', min: 67.5, max: 112.5 },
    { name: 'Güneydoğu', min: 112.5, max: 157.5 },
    { name: 'Güney', min: 157.5, max: 202.5 },
    { name: 'Güneybatı', min: 202.5, max: 247.5 },
    { name: 'Batı', min: 247.5, max: 292.5 },
    { name: 'Kuzeybatı', min: 292.5, max: 337.5 },
    { name: 'Kuzey', min: 337.5, max: 360 }
  ];

  for (const direction of directions) {
    if (degrees >= direction.min && degrees < direction.max) {
      return direction.name;
    }
  }
  
  return 'Kuzey';
}

/**
 * Check if compass is calibrated (iOS specific)
 */
export function getCompassAccuracy(accuracy: number): 'high' | 'medium' | 'low' | 'unknown' {
  if (accuracy <= 0) return 'unknown';
  if (accuracy <= 10) return 'high';
  if (accuracy <= 20) return 'medium';
  return 'low';
}

/**
 * Get calibration message based on accuracy
 */
export function getCalibrationMessage(accuracy: 'high' | 'medium' | 'low' | 'unknown'): string {
  switch (accuracy) {
    case 'high':
      return 'Pusula doğru kalibre edilmiş';
    case 'medium':
      return 'Pusula kalibrasyonu orta seviyede';
    case 'low':
      return 'Pusula kalibrasyonu düşük. Cihazı 8 şeklinde hareket ettirin';
    case 'unknown':
    default:
      return 'Pusula kalibrasyonu bilinmiyor';
  }
}
