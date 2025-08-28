// src/lib/firebase/admin.ts
import { credential } from 'firebase-admin';
import * as admin from 'firebase-admin';
import { firebaseConfig } from './client';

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

export { adminDb };
