'use server';

/**
 * @fileOverview Risk assessment tool using AI to analyze user location and provide safety advice.
 *
 * - getRiskAssessment - A function that handles the risk assessment process.
 * - RiskAssessmentInput - The input type for the getRiskAssessment function.
 * - RiskAssessmentOutput - The return type for the getRiskAssessment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RiskAssessmentInputSchema = z.object({
  location: z
    .string()
    .describe(
      'The current location of the user. Must be a geocode (latitude, longitude).'
    ),
});
export type RiskAssessmentInput = z.infer<typeof RiskAssessmentInputSchema>;

const RiskAssessmentOutputSchema = z.object({
  riskLevel: z
    .string()
    .describe(
      'Overall risk level assessment of the provided location, e.g., low, medium, high.'
    ),
  details: z
    .string()
    .describe(
      'Detailed analysis of the location, including potential risks and safety recommendations.'
    ),
});
export type RiskAssessmentOutput = z.infer<typeof RiskAssessmentOutputSchema>;

export async function getRiskAssessment(input: RiskAssessmentInput): Promise<RiskAssessmentOutput> {
  return riskAssessmentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'riskAssessmentPrompt',
  input: {schema: RiskAssessmentInputSchema},
  output: {schema: RiskAssessmentOutputSchema},
  prompt: `You are an AI assistant designed to assess the risk level of a given location and provide safety recommendations.

  Analyze the provided location and consider factors such as crime rates, environmental hazards, and other relevant information to determine the risk level.

  Location: {{{location}}}

  Provide a detailed analysis and specific safety recommendations for the user.
  Format the output with riskLevel and details fields as requested in the output schema.`,
});

const riskAssessmentFlow = ai.defineFlow(
  {
    name: 'riskAssessmentFlow',
    inputSchema: RiskAssessmentInputSchema,
    outputSchema: RiskAssessmentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
