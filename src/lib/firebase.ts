// src/lib/firebase.ts
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAnalytics, isSupported } from 'firebase/analytics';

const firebaseConfig = {
  "projectId": "crimson-alert-3phxq",
  "appId": "1:422733092575:web:950fa33b34c8c7564e3b6a",
  "storageBucket": "crimson-alert-3phxq.firebasestorage.app",
  "apiKey": "AIzaSyD_UelMmFJsYG5ry8XGkfxqcWulgHrRb24",
  "authDomain": "crimson-alert-3phxq.firebaseapp.com",
  "measurementId": "G-MEASUREMENT_ID",
  "messagingSenderId": "422733092575"
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

const analytics = isSupported().then(yes => yes ? getAnalytics(app) : null);

export { app, analytics };
