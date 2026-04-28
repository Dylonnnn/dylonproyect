import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  getWeatherByCity,
  getWeatherByCoords,
} from '../../services/weatherApi';
import {
  saveLocation,
  getSavedLocations,
  deleteLocation,
} from '../../services/database';

// Convierte la respuesta de la API a un formato más simple
const formatWeather = (data) => ({
  city: data.name,
  country: data.sys?.country || '',
  temperature: data.main.temp,
  feels_like: data.main.feels_like,
  description: data.weather[0].description,
  icon: data.weather[0].icon,
  humidity: data.main.humidity,
  wind_speed: data.wind.speed,
});

export const fetchWeatherByCity = createAsyncThunk(
  'weather/fetchByCity',
  async (city, { rejectWithValue }) => {
    try {
      const data = await getWeatherByCity(city);
      return formatWeather(data);
    } catch (error) {
      const msg =
        error.response?.status === 404
          ? 'Ciudad no encontrada'
          : 'No se pudo obtener el clima';
      return rejectWithValue(msg);
    }
  }
);

export const fetchWeatherByCoords = createAsyncThunk(
  'weather/fetchByCoords',
  async ({ lat, lon }, { rejectWithValue }) => {
    try {
      const data = await getWeatherByCoords(lat, lon);
      return formatWeather(data);
    } catch (error) {
      return rejectWithValue('No se pudo obtener el clima por ubicación');
    }
  }
);

export const saveCurrentWeather = createAsyncThunk(
  'weather/save',
  async ({ weather, userId }, { dispatch, rejectWithValue }) => {
    try {
      await saveLocation(weather, userId);
      dispatch(loadSavedLocations(userId));
      return true;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const loadSavedLocations = createAsyncThunk(
  'weather/loadSaved',
  async (userId, { rejectWithValue }) => {
    try {
      const locations = await getSavedLocations(userId);
      return locations;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const removeSavedLocation = createAsyncThunk(
  'weather/remove',
  async ({ id, userId }, { dispatch, rejectWithValue }) => {
    try {
      await deleteLocation(id);
      dispatch(loadSavedLocations(userId));
      return id;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const weatherSlice = createSlice({
  name: 'weather',
  initialState: {
    current: null,
    saved: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearWeather: (state) => {
      state.current = null;
      state.error = null;
      state.saved = [];
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeatherByCity.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWeatherByCity.fulfilled, (state, action) => {
        state.loading = false;
        state.current = action.payload;
      })
      .addCase(fetchWeatherByCity.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchWeatherByCoords.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchWeatherByCoords.fulfilled, (state, action) => {
        state.loading = false;
        state.current = action.payload;
      })
      .addCase(fetchWeatherByCoords.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(loadSavedLocations.fulfilled, (state, action) => {
        state.saved = action.payload;
      });
  },
});

export const { clearWeather, clearError } = weatherSlice.actions;
export default weatherSlice.reducer;
