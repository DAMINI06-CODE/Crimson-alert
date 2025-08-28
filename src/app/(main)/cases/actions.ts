
'use server';

import { adminDb } from '@/lib/firebase/admin';
import type { IncidentAnalysisOutput } from '@/ai/flows/incident-analysis';

export type Case = {
  id: string;
  report: {
    location: string;
    datetime: string;
    description: string;
    media?: any;
  };
  analysis: IncidentAnalysisOutput | null;
  createdAt: FirebaseFirestore.Timestamp;
};

export async function getCases(): Promise<Case[]> {
  if (!adminDb) {
    console.log("Firestore is not initialized.");
    return [];
  }

  try {
    const snapshot = await adminDb.collection('cases').orderBy('createdAt', 'desc').get();
    if (snapshot.empty) {
      return [];
    }
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Case));
  } catch (error) {
    console.error("Error fetching cases from Firestore:", error);
    return [];
  }
}
