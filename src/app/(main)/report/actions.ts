"use server";

import {
  analyzeIncident as analyzeIncidentFlow,
  IncidentAnalysisInput,
  IncidentAnalysisOutput,
} from "@/ai/flows/incident-analysis";

type ActionResult = 
    | { success: true; data: IncidentAnalysisOutput }
    | { success: false; error: string };

export async function analyzeIncident(input: IncidentAnalysisInput): Promise<ActionResult> {
  try {
    const result = await analyzeIncidentFlow(input);
    return { success: true, data: result };
  } catch (error) {
    console.error("Incident analysis failed:", error);
    return { success: false, error: "Failed to analyze incident. Please try again later." };
  }
}
