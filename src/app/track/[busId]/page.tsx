import { notFound } from 'next/navigation';
import { mockBuses } from '@/lib/data';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Clock, MapPin, Bus as BusIcon } from 'lucide-react';
import { EtaAdjustmentTool } from '@/components/bus/EtaAdjustmentTool';
import { Separator } from '@/components/ui/separator';
import type { Bus as BusType } from '@/lib/types';
import { Badge } from '@/components/ui/badge';

export default function TrackBusPage({ params }: { params: { busId: string } }) {
  const bus = mockBuses.find((b) => b.id === params.busId) as BusType | undefined;
  const mapImage = PlaceHolderImages.find((img) => img.id === 'map-placeholder');

  if (!bus) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="overflow-hidden shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Live Bus Location</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative aspect-video w-full rounded-lg overflow-hidden border">
                {mapImage && (
                  <Image
                    src={mapImage.imageUrl}
                    alt="Map placeholder"
                    fill
                    className="object-cover"
                    data-ai-hint={mapImage.imageHint}
                  />
                )}
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                   <div className="relative flex items-center justify-center">
                    <div className="absolute h-16 w-16 rounded-full bg-blue-400/50 animate-ping"></div>
                    <BusIcon className="h-10 w-10 text-white drop-shadow-lg" />
                   </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="space-y-8">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline">Trip Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start">
                <BusIcon className="h-5 w-5 mr-3 mt-1 text-muted-foreground" />
                <div>
                  <p className="font-semibold">{bus.name}</p>
                  <Badge variant="secondary" className="mt-1">{bus.type}</Badge>
                </div>
              </div>
              <Separator />
              <div className="flex items-start">
                <MapPin className="h-5 w-5 mr-3 mt-1 text-muted-foreground" />
                <div>
                  <p className="font-semibold">{bus.source} to {bus.destination}</p>
                  <p className="text-sm text-muted-foreground">Route</p>
                </div>
              </div>
              <Separator />
              <div className="flex items-start">
                <Clock className="h-5 w-5 mr-3 mt-1 text-muted-foreground" />
                <div>
                  <p className="font-semibold">{new Date(bus.estimatedArrivalTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                  <p className="text-sm text-muted-foreground">Original ETA</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <EtaAdjustmentTool bus={bus} />
        </div>
      </div>
    </div>
  );
}
