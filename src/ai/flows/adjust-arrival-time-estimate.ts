'use server';

/**
 * @fileOverview Adjusts the estimated time of arrival (ETA) of buses based on real-time location data and historical linger times.
 *
 * - adjustArrivalTimeEstimate - A function that adjusts the ETA.
 * - AdjustArrivalTimeEstimateInput - The input type for the adjustArrivalTimeEstimate function.
 * - AdjustArrivalTimeEstimateOutput - The return type for the adjustArrivalTimeEstimate function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdjustArrivalTimeEstimateInputSchema = z.object({
  currentLatitude: z.number().describe('The current latitude of the bus.'),
  currentLongitude: z.number().describe('The current longitude of the bus.'),
  destinationLatitude: z.number().describe('The destination latitude of the bus.'),
  destinationLongitude: z.number().describe('The destination longitude of the bus.'),
  estimatedArrivalTime: z.string().describe('The current estimated time of arrival (ETA) in ISO format (e.g., 2024-04-23T10:30:00Z).'),
  historicalLingerTimes: z.array(z.number()).describe('An array of historical linger times in seconds at previous stops.'),
});

export type AdjustArrivalTimeEstimateInput = z.infer<typeof AdjustArrivalTimeEstimateInputSchema>;

const AdjustArrivalTimeEstimateOutputSchema = z.object({
  adjustedArrivalTime: z.string().describe('The adjusted estimated time of arrival (ETA) in ISO format (e.g., 2024-04-23T10:45:00Z).'),
  reasoning: z.string().describe('The reasoning behind the adjusted ETA.'),
});

export type AdjustArrivalTimeEstimateOutput = z.infer<typeof AdjustArrivalTimeEstimateOutputSchema>;

export async function adjustArrivalTimeEstimate(
  input: AdjustArrivalTimeEstimateInput
): Promise<AdjustArrivalTimeEstimateOutput> {
  return adjustArrivalTimeEstimateFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adjustArrivalTimeEstimatePrompt',
  input: {schema: AdjustArrivalTimeEstimateInputSchema},
  output: {schema: AdjustArrivalTimeEstimateOutputSchema},
  prompt: `You are an AI assistant specialized in predicting bus arrival times. 

Given the bus's current location (latitude: {{currentLatitude}}, longitude: {{currentLongitude}}), its destination (latitude: {{destinationLatitude}}, longitude: {{destinationLongitude}}), the current estimated arrival time ({{estimatedArrivalTime}}), and historical linger times at previous stops ({{historicalLingerTimes}}), adjust the estimated arrival time to be more accurate. Consider that the bus may linger at upcoming stops as well, and these historical times are in seconds.

Output the adjusted arrival time in ISO format (e.g., 2024-04-23T10:45:00Z) and provide a brief reasoning for the adjustment.

Ensure the adjustedArrivalTime is a valid ISO format and is a time in the future.

Adjusted Arrival Time:`,
});

const adjustArrivalTimeEstimateFlow = ai.defineFlow(
  {
    name: 'adjustArrivalTimeEstimateFlow',
    inputSchema: AdjustArrivalTimeEstimateInputSchema,
    outputSchema: AdjustArrivalTimeEstimateOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
