'use server';

/**
 * @fileOverview An AI flow to analyze user-submitted incident reports.
 *
 * - analyzeIncident - A function that analyzes an incident description.
 * - IncidentAnalysisInput - The input type for the analyzeIncident function.
 * - IncidentAnalysisOutput - The return type for the analyzeIncident function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IncidentAnalysisInputSchema = z.object({
  description: z.string().describe('A detailed description of the incident provided by the user.'),
});
export type IncidentAnalysisInput = z.infer<typeof IncidentAnalysisInputSchema>;

const IncidentAnalysisOutputSchema = z.object({
  category: z.string().describe('The category of the incident, e.g., Theft, Vandalism, Assault, Suspicious Activity, Traffic Violation.'),
  severity: z.string().describe('The assessed severity of the incident: Low, Medium, or High.'),
  severityReasoning: z.string().describe('A brief explanation for why the severity level was assigned.'),
  recommendedActions: z.string().describe('A list of recommended actions for the user to take, formatted as a bulleted or numbered list.'),
});
export type IncidentAnalysisOutput = z.infer<typeof IncidentAnalysisOutputSchema>;

export async function analyzeIncident(input: IncidentAnalysisInput): Promise<IncidentAnalysisOutput> {
  return incidentAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'incidentAnalysisPrompt',
  input: {schema: IncidentAnalysisInputSchema},
  output: {schema: IncidentAnalysisOutputSchema},
  prompt: `You are a security expert AI assistant for a crime reporting application. Your task is to analyze an incident report submitted by a user.

  Based on the user's description, you must:
  1. Categorize the incident (e.g., Theft, Vandalism, Assault, Suspicious Activity, Traffic Violation).
  2. Assess the severity of the incident as "Low", "Medium", or "High". Consider factors like potential harm, property damage, and ongoing threats.
  3. Provide a brief (1-2 sentence) reasoning for your severity assessment.
  4. Recommend clear, actionable steps for the user. These recommendations should be practical and prioritize safety. For high-severity incidents, always recommend contacting official emergency services immediately.

  Incident Description:
  "{{{description}}}"

  Produce the analysis in the requested output format.`,
});

const incidentAnalysisFlow = ai.defineFlow(
  {
    name: 'incidentAnalysisFlow',
    inputSchema: IncidentAnalysisInputSchema,
    outputSchema: IncidentAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
