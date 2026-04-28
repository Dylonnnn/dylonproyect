import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

const WeatherCard = ({ weather }) => {
  if (!weather) return null;

  const iconUrl = `https://openweathermap.org/img/wn/${weather.icon}@4x.png`;

  return (
    <View style={styles.card}>
      <Text style={styles.city}>
        {weather.city}
        {weather.country ? `, ${weather.country}` : ''}
      </Text>

      <Image source={{ uri: iconUrl }} style={styles.icon} />

      <Text style={styles.temp}>{Math.round(weather.temperature)}°</Text>
      <Text style={styles.description}>{weather.description}</Text>

      <View style={styles.details}>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Sensación</Text>
          <Text style={styles.detailValue}>
            {weather.feels_like ? `${Math.round(weather.feels_like)}°` : '-'}
          </Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Humedad</Text>
          <Text style={styles.detailValue}>{weather.humidity}%</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Viento</Text>
          <Text style={styles.detailValue}>{weather.wind_speed} m/s</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.primary,
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 6,
  },
  city: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.white,
    marginBottom: 6,
    textAlign: 'center',
  },
  icon: {
    width: 130,
    height: 130,
  },
  temp: {
    fontSize: 70,
    fontWeight: '300',
    color: colors.white,
    marginVertical: 4,
    lineHeight: 80,
  },
  description: {
    fontSize: 18,
    color: colors.white,
    textTransform: 'capitalize',
    marginBottom: 20,
    textAlign: 'center',
  },
  details: {
    flexDirection: 'row',
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderRadius: 12,
    paddingVertical: 12,
    justifyContent: 'space-around',
  },
  detailItem: {
    flex: 1,
    alignItems: 'center',
  },
  divider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.3)',
    marginVertical: 4,
  },
  detailLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.85)',
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.white,
  },
});

export default React.memo(WeatherCard);
