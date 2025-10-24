"use client";

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface BusSearchFormProps {
  onSearch: (source: string, destination: string) => void;
}

export function BusSearchForm({ onSearch }: BusSearchFormProps) {
  const [source, setSource] = useState('New York');
  const [destination, setDestination] = useState('Boston');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(source, destination);
  };

  return (
    <Card className="max-w-3xl mx-auto shadow-lg bg-background/80 backdrop-blur">
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-4">
          <div className="w-full">
            <label htmlFor="source" className="sr-only">Source</label>
            <Input
              id="source"
              type="text"
              placeholder="Source"
              value={source}
              onChange={(e) => setSource(e.target.value)}
              className="w-full"
              aria-label="Source"
            />
          </div>
          <div className="w-full">
            <label htmlFor="destination" className="sr-only">Destination</label>
            <Input
              id="destination"
              type="text"
              placeholder="Destination"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full"
              aria-label="Destination"
            />
          </div>
          <Button type="submit" className="w-full sm:w-auto flex-shrink-0">
            <Search className="mr-2 h-4 w-4" />
            Search Buses
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
