import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { colors } from '../theme/colors';

const SavedLocationItem = ({ item, onPress, onDelete }) => {
  const iconUrl = `https://openweathermap.org/img/wn/${item.icon}@2x.png`;

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Image source={{ uri: iconUrl }} style={styles.icon} />

      <View style={styles.info}>
        <Text style={styles.city} numberOfLines={1}>
          {item.city}
          {item.country ? `, ${item.country}` : ''}
        </Text>
        <Text style={styles.description} numberOfLines={1}>
          {item.description}
        </Text>
      </View>

      <View style={styles.right}>
        <Text style={styles.temp}>{Math.round(item.temperature)}°</Text>
        <TouchableOpacity onPress={onDelete} hitSlop={12} style={styles.deleteBtn}>
          <Text style={styles.delete}>✕</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  icon: {
    width: 50,
    height: 50,
  },
  info: {
    flex: 1,
    marginLeft: 8,
  },
  city: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  description: {
    fontSize: 13,
    color: colors.textLight,
    textTransform: 'capitalize',
    marginTop: 2,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  temp: {
    fontSize: 22,
    fontWeight: '600',
    color: colors.primary,
    marginRight: 12,
  },
  deleteBtn: {
    padding: 4,
  },
  delete: {
    fontSize: 18,
    color: colors.textLight,
  },
});

export default React.memo(SavedLocationItem);
