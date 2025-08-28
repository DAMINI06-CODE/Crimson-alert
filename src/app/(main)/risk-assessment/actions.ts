"use server";

import {
  getRiskAssessment as getRiskAssessmentFlow,
  RiskAssessmentInput,
  RiskAssessmentOutput,
} from "@/ai/flows/risk-assessment";

type ActionResult = 
    | { success: true; data: RiskAssessmentOutput }
    | { success: false; error: string };

export async function getRiskAssessment(input: RiskAssessmentInput): Promise<ActionResult> {
  try {
    const result = await getRiskAssessmentFlow(input);
    return { success: true, data: result };
  } catch (error) {
    console.error("Risk assessment failed:", error);
    return { success: false, error: "Failed to get risk assessment. Please try again later." };
  }
}
