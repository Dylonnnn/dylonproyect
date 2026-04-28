import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Alert,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  fetchWeatherByCity,
  fetchWeatherByCoords,
  saveCurrentWeather,
  loadSavedLocations,
  removeSavedLocation,
  clearWeather,
} from '../store/slices/weatherSlice';
import { logoutUser } from '../store/slices/authSlice';
import { getCurrentLocation } from '../services/locationService';
import WeatherCard from '../components/WeatherCard';
import SavedLocationItem from '../components/SavedLocationItem';
import { colors } from '../theme/colors';

const WeatherScreen = () => {
  const [searchText, setSearchText] = useState('');

  const dispatch = useDispatch();
  const { current, saved, loading, error } = useSelector(
    (state) => state.weather
  );
  const { user } = useSelector((state) => state.auth);
  const userId = user?.uid || 'guest';

  // Carga las zonas guardadas al entrar a la pantalla
  useEffect(() => {
    dispatch(loadSavedLocations(userId));
  }, [userId, dispatch]);

  // Muestra alertas de error
  useEffect(() => {
    if (error) {
      Alert.alert('Aviso', error);
    }
  }, [error]);

  const handleSearch = () => {
    const trimmed = searchText.trim();
    if (!trimmed) {
      Alert.alert('Búsqueda vacía', 'Escribe el nombre de una ciudad');
      return;
    }
    dispatch(fetchWeatherByCity(trimmed));
  };

  const handleUseLocation = async () => {
    try {
      const coords = await getCurrentLocation();
      dispatch(fetchWeatherByCoords(coords));
    } catch (err) {
      Alert.alert('Ubicación', err.message);
    }
  };

  const handleSave = () => {
    if (current) {
      dispatch(saveCurrentWeather({ weather: current, userId }));
      Alert.alert('Guardado', `${current.city} agregada a tus zonas`);
    }
  };

  const handleSelectSaved = useCallback(
    (item) => {
      dispatch(fetchWeatherByCity(item.city));
    },
    [dispatch]
  );

  const handleDeleteSaved = useCallback(
    (id) => {
      dispatch(removeSavedLocation({ id, userId }));
    },
    [dispatch, userId]
  );

  const handleLogout = () => {
    Alert.alert('Cerrar sesión', '¿Seguro que quieres salir?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Salir',
        onPress: () => {
          dispatch(clearWeather());
          dispatch(logoutUser());
        },
      },
    ]);
  };

  // renderItem y keyExtractor con useCallback para optimizar la FlatList
  const renderItem = useCallback(
    ({ item }) => (
      <SavedLocationItem
        item={item}
        onPress={() => handleSelectSaved(item)}
        onDelete={() => handleDeleteSaved(item.id)}
      />
    ),
    [handleSelectSaved, handleDeleteSaved]
  );

  const keyExtractor = useCallback((item) => String(item.id), []);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={{ flex: 1 }}>
            <Text style={styles.greeting}>Hola 👋</Text>
            <Text style={styles.email} numberOfLines={1}>
              {user?.email || 'Invitado'}
            </Text>
          </View>
          <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn}>
            <Text style={styles.logoutText}>Salir</Text>
          </TouchableOpacity>
        </View>

        {/* Search bar */}
        <View style={styles.searchRow}>
          <TextInput
            style={styles.searchInput}
            value={searchText}
            onChangeText={setSearchText}
            placeholder="Buscar ciudad..."
            placeholderTextColor={colors.textLight}
            onSubmitEditing={handleSearch}
            returnKeyType="search"
            autoCorrect={false}
          />
          <TouchableOpacity style={styles.searchBtn} onPress={handleSearch}>
            <Text style={styles.iconText}>🔍</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.locationBtn}
            onPress={handleUseLocation}
          >
            <Text style={styles.iconText}>📍</Text>
          </TouchableOpacity>
        </View>

        {/* List with header that contains the weather card */}
        <FlatList
          data={saved}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          initialNumToRender={6}
          maxToRenderPerBatch={8}
          windowSize={10}
          removeClippedSubviews
          ListHeaderComponent={
            <View>
              {loading && (
                <Text style={styles.loadingText}>Cargando clima...</Text>
              )}
              {current && !loading && (
                <View>
                  <WeatherCard weather={current} />
                  <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
                    <Text style={styles.saveBtnText}>＋ Guardar zona</Text>
                  </TouchableOpacity>
                </View>
              )}
              {!current && !loading && (
                <View style={styles.emptyHero}>
                  <Text style={styles.emptyEmoji}>🌤️</Text>
                  <Text style={styles.emptyTitle}>Busca el clima</Text>
                  <Text style={styles.emptyText}>
                    Escribe una ciudad o usa tu ubicación
                  </Text>
                </View>
              )}
              <Text style={styles.sectionTitle}>
                Zonas guardadas{' '}
                {saved.length > 0 ? `(${saved.length})` : ''}
              </Text>
            </View>
          }
          ListEmptyComponent={
            <Text style={styles.emptyList}>
              No tienes zonas guardadas todavía
            </Text>
          }
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  greeting: {
    fontSize: 14,
    color: colors.textLight,
  },
  email: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    maxWidth: 220,
  },
  logoutBtn: {
    backgroundColor: colors.white,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  logoutText: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '500',
  },
  searchRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  searchInput: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 15,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: 8,
  },
  searchBtn: {
    width: 48,
    height: 48,
    backgroundColor: colors.primary,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  locationBtn: {
    width: 48,
    height: 48,
    backgroundColor: colors.accent,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    fontSize: 20,
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  loadingText: {
    textAlign: 'center',
    color: colors.textLight,
    paddingVertical: 40,
    fontSize: 15,
  },
  saveBtn: {
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 12,
  },
  saveBtnText: {
    color: colors.primary,
    fontSize: 15,
    fontWeight: '600',
  },
  emptyHero: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  emptyEmoji: {
    fontSize: 56,
    marginBottom: 8,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text,
  },
  emptyText: {
    fontSize: 14,
    color: colors.textLight,
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: colors.text,
    marginTop: 24,
    marginBottom: 12,
  },
  emptyList: {
    textAlign: 'center',
    color: colors.textLight,
    fontStyle: 'italic',
    paddingVertical: 20,
    fontSize: 14,
  },
});

export default WeatherScreen;
