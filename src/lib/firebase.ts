// src/lib/firebase.ts
import { initializeApp, getApps, getApp, FirebaseOptions } from 'firebase/app';
import { getAnalytics, isSupported } from 'firebase/analytics';
import { getFirestore } from 'firebase/firestore';
import { credential } from 'firebase-admin';
import * as admin from 'firebase-admin';


const firebaseConfig: FirebaseOptions = {
  "projectId": "crimson-alert-3phxq",
  "appId": "1:422733092575:web:950fa33b34c8c7564e3b6a",
  "storageBucket": "crimson-alert-3phxq.firebasestorage.app",
  "apiKey": "AIzaSyD_UelMmFJsYG5ry8XGkfxqcWulgHrRb24",
  "authDomain": "crimson-alert-3phxq.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "422733092575"
};

// Initialize Firebase
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const analytics = isSupported().then(yes => yes ? getAnalytics(app) : null);
const db = getFirestore(app);

// Initialize Firebase Admin SDK
const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT_KEY
  ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY)
  : undefined;

if (serviceAccount && !admin.apps.length) {
  admin.initializeApp({
    credential: credential.cert(serviceAccount),
    databaseURL: `https://${firebaseConfig.projectId}.firebaseio.com`,
  });
}

const adminDb = admin.apps.length ? admin.firestore() : undefined;


export { app, analytics, db, adminDb };
