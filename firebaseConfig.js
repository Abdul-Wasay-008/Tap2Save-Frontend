import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth, initializeAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { Platform } from 'react-native';

let getReactNativePersistence, ReactNativeAsyncStorage;

const firebaseConfig = {
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

let auth;

if (Platform.OS === 'web') {
  auth = getAuth(app);
} else {
  getReactNativePersistence = require('firebase/auth').getReactNativePersistence;
  ReactNativeAsyncStorage = require('@react-native-async-storage/async-storage').default;

  try {
    auth = getAuth(app);
  } catch (error) {
    auth = initializeAuth(app, {
      persistence: getReactNativePersistence(ReactNativeAsyncStorage),
    });
  }
}

const db = getFirestore(app);

export { app, auth, db };
