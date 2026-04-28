import * as SQLite from 'expo-sqlite';

let db;

// Inicializa la base de datos y crea la tabla si no existe
export const initDatabase = async () => {
  if (db) return db;

  db = await SQLite.openDatabaseAsync('weather.db');

  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS saved_locations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      city TEXT NOT NULL,
      country TEXT,
      temperature REAL,
      description TEXT,
      icon TEXT,
      humidity INTEGER,
      wind_speed REAL,
      created_at TEXT NOT NULL,
      user_id TEXT
    );
  `);

  return db;
};

// Guarda una ubicación con su clima en SQLite
export const saveLocation = async (location, userId) => {
  if (!db) await initDatabase();

  // Si ya existe la ciudad para este usuario, no la duplica
  const existing = await db.getFirstAsync(
    `SELECT id FROM saved_locations WHERE city = ? AND user_id = ?`,
    [location.city, userId || 'guest']
  );
  if (existing) return existing.id;

  const result = await db.runAsync(
    `INSERT INTO saved_locations
      (city, country, temperature, description, icon, humidity, wind_speed, created_at, user_id)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      location.city,
      location.country || '',
      location.temperature,
      location.description,
      location.icon,
      location.humidity,
      location.wind_speed,
      new Date().toISOString(),
      userId || 'guest',
    ]
  );
  return result.lastInsertRowId;
};

// Devuelve todas las ubicaciones guardadas del usuario
export const getSavedLocations = async (userId) => {
  if (!db) await initDatabase();

  const rows = await db.getAllAsync(
    `SELECT * FROM saved_locations WHERE user_id = ? ORDER BY created_at DESC`,
    [userId || 'guest']
  );
  return rows;
};

// Elimina una ubicación guardada
export const deleteLocation = async (id) => {
  if (!db) await initDatabase();
  await db.runAsync(`DELETE FROM saved_locations WHERE id = ?`, [id]);
};

// Limpia todas las ubicaciones de un usuario (útil al cerrar sesión)
export const clearUserLocations = async (userId) => {
  if (!db) await initDatabase();
  await db.runAsync(
    `DELETE FROM saved_locations WHERE user_id = ?`,
    [userId || 'guest']
  );
};
