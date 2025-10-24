export type Bus = {
  id: string;
  name: string;
  type: 'Sleeper' | 'Semi-Sleeper' | 'Seater';
  source: string;
  destination: string;
  departureTime: string;
  estimatedArrivalTime: string;
  contact: string;
  currentLatitude: number;
  currentLongitude: number;
  destinationLatitude: number;
  destinationLongitude: number;
  historicalLingerTimes: number[];
  imageUrl: string;
};

export type Role = 'user' | 'driver' | 'admin';
