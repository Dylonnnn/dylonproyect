import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getDatabase } from 'firebase/database';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyDekShGJtZMrOWJfByKJKRnCDNcJ0vOl94",
  authDomain: "xddd-104d9.firebaseapp.com",
  projectId: "xddd-104d9",
  storageBucket: "xddd-104d9.firebasestorage.app",
  messagingSenderId: "663194282799",
  appId: "1:663194282799:web:3405ba1931f7b3749c0fda",
  measurementId: "G-J68V33XM54"
};

const app = initializeApp(firebaseConfig);

// Auth con persistencia en AsyncStorage para que el login se mantenga
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export const database = getDatabase(app);
export default app;
