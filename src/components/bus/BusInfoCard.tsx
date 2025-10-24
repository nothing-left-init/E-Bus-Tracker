import type { Bus } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import { Clock, MapPin, Phone, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface BusInfoCardProps {
  bus: Bus;
}

export function BusInfoCard({ bus }: BusInfoCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-xl duration-300 ease-in-out transform hover:-translate-y-1">
      <CardHeader className="p-0">
        <div className="relative h-48 w-full">
          <Image
            src={bus.imageUrl}
            alt={bus.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
            data-ai-hint="bus transportation"
          />
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-1">
        <Badge variant="secondary" className="mb-2">{bus.type}</Badge>
        <CardTitle className="text-xl font-headline mb-2">{bus.name}</CardTitle>
        <div className="flex items-center text-sm text-muted-foreground mb-4">
          <MapPin className="h-4 w-4 mr-2 flex-shrink-0" />
          <span className="truncate">{bus.source}</span>
          <ArrowRight className="h-4 w-4 mx-2 flex-shrink-0" />
          <span className="truncate">{bus.destination}</span>
        </div>
        <div className="space-y-2 text-sm">
          <div className="flex items-center">
            <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
            <span>Departs: {new Date(bus.departureTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
          </div>
          <div className="flex items-center">
            <Phone className="h-4 w-4 mr-2 text-muted-foreground" />
            <span>{bus.contact}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-4 bg-muted/50">
        <Button asChild className="w-full">
          <Link href={`/track/${bus.id}`}>Track Bus</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
