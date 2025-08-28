
"use server";

import {
  analyzeIncident as analyzeIncidentFlow,
  IncidentAnalysisInput,
  IncidentAnalysisOutput,
} from "@/ai/flows/incident-analysis";
import { adminDb } from "@/lib/firebase/admin";
import { FieldValue } from "firebase-admin/firestore";

type AnalysisResult = 
    | { success: true; data: IncidentAnalysisOutput }
    | { success: false; error: string };

type ReportFormValues = {
  location: string;
  datetime: string;
  description: string;
  media?: any;
}

export async function analyzeAndSaveIncident(
  report: ReportFormValues
): Promise<AnalysisResult> {
  try {
    // 1. Analyze the incident with AI
    const analysisResult = await analyzeIncidentFlow({ description: report.description });

    if (!adminDb) {
        throw new Error("Firestore is not initialized. Cannot save report.");
    }

    // 2. Save the report and analysis to Firestore
    const caseData = {
      report: report,
      analysis: analysisResult,
      createdAt: FieldValue.serverTimestamp(),
    };
    await adminDb.collection("cases").add(caseData);

    return { success: true, data: analysisResult };
  } catch (error) {
    console.error("Incident processing failed:", error);
    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
    return { success: false, error: `Failed to process incident: ${errorMessage}` };
  }
}
