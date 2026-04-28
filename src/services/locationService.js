import * as Location from 'expo-location';

// Pide permiso de ubicación al usuario
export const requestLocationPermission = async () => {
  const { status } = await Location.requestForegroundPermissionsAsync();
  return status === 'granted';
};

// Obtiene la ubicación actual del dispositivo
export const getCurrentLocation = async () => {
  const granted = await requestLocationPermission();
  if (!granted) {
    throw new Error('Permiso de ubicación denegado');
  }

  const location = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.Balanced,
  });

  return {
    lat: location.coords.latitude,
    lon: location.coords.longitude,
  };
};
