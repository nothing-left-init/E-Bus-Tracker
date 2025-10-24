"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { getAdjustedEta } from '@/app/actions';
import type { AdjustArrivalTimeEstimateOutput } from '@/ai/flows/adjust-arrival-time-estimate';
import type { Bus } from '@/lib/types';
import { Lightbulb, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

interface EtaAdjustmentToolProps {
  bus: Bus;
}

export function EtaAdjustmentTool({ bus }: EtaAdjustmentToolProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AdjustArrivalTimeEstimateOutput | null>(null);
  const { toast } = useToast();

  const handleGetEta = async () => {
    setIsLoading(true);
    setResult(null);
    try {
      const adjustedEta = await getAdjustedEta({
        currentLatitude: bus.currentLatitude,
        currentLongitude: bus.currentLongitude,
        destinationLatitude: bus.destinationLatitude,
        destinationLongitude: bus.destinationLongitude,
        estimatedArrivalTime: bus.estimatedArrivalTime,
        historicalLingerTimes: bus.historicalLingerTimes,
      });
      setResult(adjustedEta);
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not fetch adjusted ETA. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline">AI-Powered ETA</CardTitle>
        <CardDescription>Get an AI-adjusted arrival time based on real-time data.</CardDescription>
      </CardHeader>
      <CardContent>
        {result && (
          <Alert className="bg-secondary/50">
            <Lightbulb className="h-4 w-4" />
            <AlertTitle className="font-semibold">New ETA: {new Date(result.adjustedArrivalTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</AlertTitle>
            <AlertDescription className="mt-2">
              {result.reasoning}
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={handleGetEta} disabled={isLoading} className="w-full">
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Adjusting...
            </>
          ) : (
            'Adjust Arrival Time'
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
