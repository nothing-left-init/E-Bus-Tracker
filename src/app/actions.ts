'use server';

import { adjustArrivalTimeEstimate, AdjustArrivalTimeEstimateInput, AdjustArrivalTimeEstimateOutput } from '@/ai/flows/adjust-arrival-time-estimate';

export async function getAdjustedEta(input: AdjustArrivalTimeEstimateInput): Promise<AdjustArrivalTimeEstimateOutput> {
  try {
    const result = await adjustArrivalTimeEstimate(input);
    return result;
  } catch (error) {
    console.error(error);
    // In a real app, you'd want more robust error handling and logging
    throw new Error('Failed to get adjusted ETA from AI model.');
  }
}
