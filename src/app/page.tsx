'use client';

import { useState } from 'react';
import { BusSearchForm } from '@/components/bus/BusSearchForm';
import { BusInfoCard } from '@/components/bus/BusInfoCard';
import type { Bus } from '@/lib/types';
import { mockBuses } from '@/lib/data';

export default function Home() {
  const [searchResults, setSearchResults] = useState<Bus[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (source: string, destination: string) => {
    // Mock search logic
    const results = mockBuses.filter(
      (bus) =>
        bus.source.toLowerCase().includes(source.toLowerCase()) &&
        bus.destination.toLowerCase().includes(destination.toLowerCase())
    );
    setSearchResults(results);
    setHasSearched(true);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="text-center py-16">
        <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">
          Your Journey, Our Priority
        </h1>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Find your bus, track its location in real-time, and get accurate arrival times.
        </p>
        <BusSearchForm onSearch={handleSearch} />
      </section>

      {hasSearched && (
        <section className="pb-16">
          <h2 className="text-3xl font-bold font-headline mb-8 text-center">
            {searchResults.length > 0 ? 'Available Buses' : 'No Buses Found'}
          </h2>
          {searchResults.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {searchResults.map((bus) => (
                <BusInfoCard key={bus.id} bus={bus} />
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-8">
              We couldn't find any buses for the selected route. Try another search.
            </p>
          )}
        </section>
      )}
    </div>
  );
}
